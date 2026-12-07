#!/usr/bin/env python3
"""Hartmann Apps — Batocera GUI server.

A tiny python3 (stdlib-only) local web server that powers the graphical
Hartmann Apps front-end on the console:

  * Serves the GUI page (gui.html, kept next to this file) on
    http://127.0.0.1:8770/ — bound to localhost only. The listen port
    comes from the HARTMANN_GUI_PORT environment variable (default
    8770, which is what the store GUI in hartmann-gui.sh uses).
  * Serves installed games over HTTP at /play/<id>/ (files from
    hartmann-apps/games/<id>/, index.html at the bare route). The
    Chromium flatpak sandbox cannot see /userdata file paths — on
    the console, file:// launches failed with ERR_FILE_NOT_FOUND
    even though the game files were on disk — but Chromium can
    reach this server, so the per-game Ports launchers start their
    own gui.py instance on a deterministic per-game port and open
    http://127.0.0.1:<port>/play/<id>/ instead. The per-game port
    also partitions localStorage: all games share one Chromium
    profile, but origins include the port, so saves cannot collide.
  * Relays game state from hartmann-apps.sh --json (catalog games in
    "games", built-in system apps like Chromium in "systemApps").
  * Runs installs/uninstalls by calling hartmann-apps.sh in a worker
    thread, streaming its output into a status log the page polls.
    A system-app install maps to `hartmann-apps.sh --install-chromium`;
    Play/Uninstall are rejected for system apps.
  * Play/Quit/Relaunch are hand-offs to the launcher loop
    (hartmann-gui.sh): Play writes $ROOT/hartmann-apps/play-request,
    Quit writes quit-flag, Relaunch (after a self-update) writes
    relaunch-flag; the server then closes the GUI's Chromium
    (flatpak kill) so the launcher can act on the flag.
  * Self-update runs `hartmann-apps.sh --self-update` through the
    same background worker + status log as installs.
  * Gamepad input comes from a server-side evdev bridge, not
    Chromium's Gamepad API: with the --device=all flatpak override
    set, /dev/input inside the sandbox is fully populated, yet the
    pad does nothing in the GUI — Chromium enumerates pads via
    udev, which does not exist inside the sandbox. This server
    runs as root on the host, so a background thread reads
    /dev/input/event* itself, translates gamepad signals (D-pad
    hat, face buttons, left stick) into navigation events, and the
    page drains them from GET /api/pad into its focus system.

Nothing here serves files off disk except the GUI page itself, the
store icon, the two optional backdrop images, and installed games'
own files under /play/<id>/ (strictly confined to that game's
folder — traversal attempts are refused). Every other path is 404.
Backdrops are looked up in $ROOT/hartmann-apps/assets/ first
(where install.sh puts them), then next to this script (local testing).
"""

import json
import os
import re
import select
import struct
import subprocess
import sys
import threading
import time
from collections import deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

try:
    PORT = int(os.environ.get("HARTMANN_GUI_PORT", "8770"))
except ValueError:
    PORT = 8770
CHROMIUM_ID = "org.chromium.Chromium"
ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]*$")

# --- Resolve the userdata root (same convention as the shell scripts) ---
if os.environ.get("HARTMANN_USERDATA"):
    ROOT = os.environ["HARTMANN_USERDATA"]
elif os.path.isdir("/userdata"):
    ROOT = "/userdata"
else:
    sys.stderr.write(
        "ERROR: no userdata folder found (set HARTMANN_USERDATA for testing).\n"
    )
    sys.exit(1)

APPS_DIR = os.path.join(ROOT, "hartmann-apps")
GAMES_DIR = os.path.join(APPS_DIR, "games")
MENU = os.path.join(APPS_DIR, "bin", "hartmann-apps.sh")
STORE_ICON = os.path.join(APPS_DIR, "assets", "store-icon.png")
BACKDROPS = {
    "/asset/backdrop-meadow.jpg": "backdrop-meadow.jpg",
    "/asset/backdrop-kingdom.jpg": "backdrop-kingdom.jpg",
}
GAME_CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".webmanifest": "application/manifest+json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
    ".txt": "text/plain; charset=utf-8",
}
PLAY_REQUEST = os.path.join(APPS_DIR, "play-request")
QUIT_FLAG = os.path.join(APPS_DIR, "quit-flag")
RELAUNCH_FLAG = os.path.join(APPS_DIR, "relaunch-flag")
HERE = os.path.dirname(os.path.abspath(__file__))
GUI_HTML = os.path.join(HERE, "gui.html")


def run_menu(args, **kwargs):
    """Run hartmann-apps.sh, tolerating a missing +x bit."""
    try:
        return subprocess.run([MENU] + args, **kwargs)
    except PermissionError:
        return subprocess.run(["bash", MENU] + args, **kwargs)


def fetch_games():
    """Return the parsed --json object from hartmann-apps.sh."""
    proc = run_menu(
        ["--json"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        timeout=120,
    )
    if proc.returncode != 0:
        raise RuntimeError(
            "hartmann-apps.sh --json failed: " + (proc.stderr or "").strip()[:300]
        )
    return json.loads(proc.stdout)


def known_entry(entry_id):
    """Return (entry dict, is_system) from the current state, or (None, False).

    Catalog games live in "games"; built-in system apps (Chromium) live
    in "systemApps" — they are installable through the same machinery
    but are not games (no Play/Uninstall).
    """
    data = fetch_games()
    for game in data.get("games", []):
        if game.get("id") == entry_id:
            return game, False
    for app in data.get("systemApps", []):
        if app.get("id") == entry_id:
            return app, True
    return None, False


def close_gui_chromium():
    """Close the GUI's Chromium so the launcher loop can proceed.

    The game (if any) is not running yet at this point, so killing the
    Chromium flatpak only ends the GUI window. Failures are ignored —
    worst case the launcher loop's own wait handles it.
    """
    try:
        subprocess.run(
            ["flatpak", "kill", CHROMIUM_ID],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=10,
        )
    except Exception:
        pass


# --- Operation state (install / uninstall run in a worker thread) --------
state_lock = threading.Lock()
state = {
    "busy": False,
    "action": None,
    "id": None,
    "log": deque(maxlen=80),
    "lastResult": None,
}


def worker(action, entry_id, argv):
    env = dict(os.environ)
    with state_lock:
        state["log"].clear()
    try:
        proc = subprocess.Popen(
            argv,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            env=env,
        )
    except PermissionError:
        proc = subprocess.Popen(
            ["bash"] + argv,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            env=env,
        )
    assert proc.stdout is not None
    for line in proc.stdout:
        with state_lock:
            state["log"].append(line.rstrip("\n"))
    code = proc.wait()
    if action == "self-update":
        label = "Self-update"
    elif entry_id == "chromium":
        label = "Chromium install"
    else:
        label = "Install" if action == "install" else "Uninstall"
    with state_lock:
        state["busy"] = False
        state["lastResult"] = {
            "ok": code == 0,
            "action": action,
            "id": entry_id,
            "message": label + (" finished." if code == 0 else " failed — see the log above."),
        }


# --- Gamepad bridge (server-side evdev reader) ---------------------------
# Console evidence (Dec 6, 2026): with the --device=all flatpak
# override in place, `flatpak override --user --show` reports
# devices=all and /dev/input inside the Chromium sandbox is fully
# populated (event0–event22, js0, js1, by-id, by-path) — yet the pad
# does nothing in the GUI. Chromium's Gamepad API enumerates pads
# via udev, and there is no udev inside the flatpak sandbox, so the
# devices never reach the page. gui.py runs as root on the host,
# OUTSIDE the sandbox, so it reads the pads itself: a background
# thread parses evdev input_event records from every
# /dev/input/event* device and translates gamepad signals into
# navigation events, which the page polls from /api/pad and feeds
# into the same focus system the keyboard uses. Only gamepad
# signals are translated (D-pad hat, face buttons, left stick);
# keyboard KEY_* and mouse BTN_* codes are ignored.

EV_KEY = 0x01
EV_ABS = 0x03
ABS_X, ABS_Y = 0, 1
ABS_HAT0X, ABS_HAT0Y = 16, 17
BTN_SOUTH, BTN_EAST, BTN_NORTH, BTN_WEST = 304, 305, 307, 308
STICK_DEADZONE = 20000  # of ±32767 — edge-triggered zone threshold
PAD_EVENT_MAX_AGE_MS = 2000

# struct input_event: (sec, usec, type, code, value). Native 'l' is
# 8 bytes on 64-bit (24-byte records, "llHHI") and 4 bytes on
# 32-bit (16-byte records, matching "iiHHI"), so one native Struct
# fits both word sizes.
INPUT_EVENT = struct.Struct("llHHI")

# axis code -> (event for zone -1, event for zone +1)
PAD_AXES = {
    ABS_HAT0X: ("left", "right"),
    ABS_HAT0Y: ("up", "down"),
    ABS_X: ("left", "right"),
    ABS_Y: ("up", "down"),
}
PAD_BUTTONS = {
    BTN_SOUTH: "activate",
    BTN_EAST: "back",
    BTN_NORTH: "activate",  # activate-alt, treated as activate
    BTN_WEST: "search",
}


class PadBridge:
    """Reads /dev/input/event* and queues gamepad navigation events."""

    def __init__(self, input_dir="/dev/input"):
        self.input_dir = input_dir
        self._queue = deque(maxlen=64)
        self._lock = threading.Lock()
        self._fds = {}      # path -> fd
        self._buffers = {}  # path -> bytearray (partial records)
        self._zones = {}    # (path, axis code) -> -1 | 0 | 1

    # -- translation ------------------------------------------------------
    def translate(self, path, ev_type, code, value):
        """Translate one input_event into a nav event name, or None."""
        if ev_type == EV_KEY:
            if value != 1:  # presses only (0 = release, 2 = autorepeat)
                return None
            return PAD_BUTTONS.get(code)
        if ev_type == EV_ABS and code in PAD_AXES:
            if code in (ABS_X, ABS_Y):
                if -STICK_DEADZONE <= value <= STICK_DEADZONE:
                    zone = 0
                else:
                    zone = 1 if value > 0 else -1
            else:  # hat switches report -1 / 0 / 1 directly
                zone = max(-1, min(1, value))
            key = (path, code)
            prev = self._zones.get(key, 0)
            self._zones[key] = zone
            if zone != 0 and zone != prev:
                return PAD_AXES[code][0 if zone < 0 else 1]
        return None

    def feed(self, path, data):
        """Parse raw bytes read from a device; queue any nav events."""
        buf = self._buffers.setdefault(path, bytearray())
        buf += data
        size = INPUT_EVENT.size
        while len(buf) >= size:
            _sec, _usec, ev_type, code, value = INPUT_EVENT.unpack(
                bytes(buf[:size])
            )
            del buf[:size]
            if value >= 0x80000000:  # value is __s32; "I" unpacks unsigned
                value -= 0x100000000
            name = self.translate(path, ev_type, code, value)
            if name:
                with self._lock:
                    self._queue.append(
                        {"type": name, "t": int(time.time() * 1000)}
                    )

    def drain(self):
        """Pop all pending nav events (dropping stale ones) + pad state."""
        now = int(time.time() * 1000)
        with self._lock:
            events = [
                e for e in self._queue if now - e["t"] <= PAD_EVENT_MAX_AGE_MS
            ]
            self._queue.clear()
        return {
            "events": events,
            "connected": len(self._fds) > 0,
            "devices": len(self._fds),
        }

    # -- device thread ------------------------------------------------------
    def _scan(self):
        try:
            names = sorted(os.listdir(self.input_dir))
        except OSError:
            return
        for name in names:
            if not re.match(r"^event\d+$", name):
                continue
            path = os.path.join(self.input_dir, name)
            if path in self._fds:
                continue
            try:
                self._fds[path] = os.open(path, os.O_RDONLY | os.O_NONBLOCK)
            except OSError:
                continue  # busy / no permission — skip silently
            self._buffers[path] = bytearray()

    def _drop(self, path):
        fd = self._fds.pop(path, None)
        if fd is not None:
            try:
                os.close(fd)
            except OSError:
                pass
        self._buffers.pop(path, None)
        for key in [k for k in self._zones if k[0] == path]:
            del self._zones[key]

    def run(self):
        last_scan = 0.0
        while True:
            try:
                now = time.time()
                if now - last_scan >= 5:
                    self._scan()
                    last_scan = now
                if not self._fds:
                    time.sleep(0.25)
                    continue
                try:
                    readable, _, _ = select.select(
                        list(self._fds.values()), [], [], 0.25
                    )
                except (OSError, ValueError):
                    continue
                by_fd = {fd: path for path, fd in self._fds.items()}
                for fd in readable:
                    path = by_fd.get(fd)
                    if path is None:
                        continue
                    try:
                        data = os.read(fd, 4096)
                    except BlockingIOError:
                        continue
                    except OSError:
                        data = b""
                    if not data:
                        self._drop(path)  # disconnected — never fatal
                        continue
                    self.feed(path, data)
            except Exception:
                time.sleep(0.25)  # the bridge must never kill the server


pad_bridge = PadBridge()


class Handler(BaseHTTPRequestHandler):
    server_version = "HartmannAppsGUI/1.0"

    def log_message(self, fmt, *args):  # keep the console quiet
        sys.stderr.write("gui: " + (fmt % args) + "\n")

    # -- helpers ---------------------------------------------------------
    def send_json(self, code, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_file(self, path, content_type):
        try:
            with open(path, "rb") as fh:
                body = fh.read()
        except OSError:
            return self.send_json(404, {"error": "not found"})
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def serve_game(self, raw_id, raw_rel):
        """Serve one installed game's files under /play/<id>/.

        The id must be a plain slug and the game folder must exist;
        the requested path is URL-decoded and fully resolved, and is
        only served if it stays inside that game's folder (so `..`,
        absolute paths, and encoded traversal all end at 404). The
        bare route serves the game's index.html.
        """
        game_id = unquote(raw_id)
        if not ID_RE.match(game_id):
            return self.send_json(404, {"error": "not found"})
        game_dir = os.path.realpath(os.path.join(GAMES_DIR, game_id))
        if not os.path.isdir(game_dir):
            return self.send_json(404, {"error": "not found"})
        rel = unquote(raw_rel or "")
        if rel in ("", "/"):
            rel = "index.html"
        target = os.path.realpath(os.path.join(game_dir, rel))
        if target != game_dir and not target.startswith(game_dir + os.sep):
            return self.send_json(404, {"error": "not found"})
        if os.path.isdir(target):
            target = os.path.join(target, "index.html")
        if not os.path.isfile(target):
            return self.send_json(404, {"error": "not found"})
        ext = os.path.splitext(target)[1].lower()
        content_type = GAME_CONTENT_TYPES.get(ext, "application/octet-stream")
        return self.send_file(target, content_type)

    # -- GET -------------------------------------------------------------
    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/":
            return self.send_file(GUI_HTML, "text/html; charset=utf-8")
        if path == "/asset/store-icon.png":
            return self.send_file(STORE_ICON, "image/png")
        if path in BACKDROPS:
            name = BACKDROPS[path]
            asset = os.path.join(APPS_DIR, "assets", name)
            if not os.path.isfile(asset):
                asset = os.path.join(HERE, name)
            return self.send_file(asset, "image/jpeg")
        play = re.match(r"^/play/([^/]+)(?:/(.*))?$", path)
        if play:
            return self.serve_game(play.group(1), play.group(2))
        if path == "/api/games":
            try:
                return self.send_json(200, fetch_games())
            except Exception as exc:  # catalog offline etc.
                return self.send_json(502, {"error": str(exc)})
        if path == "/api/pad":
            return self.send_json(200, pad_bridge.drain())
        if path == "/api/status":
            with state_lock:
                return self.send_json(200, {
                    "busy": state["busy"],
                    "action": state["action"],
                    "id": state["id"],
                    "log": list(state["log"])[-14:],
                    "lastResult": state["lastResult"],
                })
        return self.send_json(404, {"error": "not found"})

    # -- POST ------------------------------------------------------------
    def do_POST(self):
        path = urlparse(self.path).path
        if path == "/api/quit":
            with open(QUIT_FLAG, "w") as fh:
                fh.write("quit\n")
            self.send_json(200, {"ok": True})
            threading.Timer(0.4, close_gui_chromium).start()
            return
        if path == "/api/relaunch":
            # Used after a successful self-update: the launcher loop
            # sees the flag and loops back into a fresh GUI.
            with open(RELAUNCH_FLAG, "w") as fh:
                fh.write("relaunch\n")
            self.send_json(200, {"ok": True})
            threading.Timer(0.4, close_gui_chromium).start()
            return
        if path == "/api/self-update":
            with state_lock:
                if state["busy"]:
                    return self.send_json(409, {"error": "another operation is running"})
                state["busy"] = True
                state["action"] = "self-update"
                state["id"] = "self"
                state["lastResult"] = None
            threading.Thread(
                target=worker,
                args=("self-update", "self", [MENU, "--self-update"]),
                daemon=True,
            ).start()
            return self.send_json(202, {"ok": True, "action": "self-update", "id": "self"})
        match = re.match(r"^/api/(install|uninstall|play)/([^/]+)$", path)
        if not match:
            return self.send_json(404, {"error": "not found"})
        action, game_id = match.group(1), unquote(match.group(2))
        if not ID_RE.match(game_id):
            return self.send_json(400, {"error": "bad game id"})
        try:
            entry, is_system = known_entry(game_id)
        except Exception as exc:
            return self.send_json(502, {"error": str(exc)})
        if entry is None:
            return self.send_json(404, {"error": "unknown game id: " + game_id})
        if is_system and action in ("play", "uninstall"):
            return self.send_json(
                409, {"error": "system apps cannot be played or uninstalled here"}
            )

        if action == "play":
            if not entry.get("installedVersion"):
                return self.send_json(409, {"error": "game is not installed"})
            with open(PLAY_REQUEST, "w") as fh:
                fh.write(game_id + "\n")
            self.send_json(200, {"ok": True})
            threading.Timer(0.4, close_gui_chromium).start()
            return

        if is_system:  # install action on a system app (Chromium)
            argv = [MENU, "--install-chromium"]
        else:
            argv = [MENU, "--" + action, game_id]
        with state_lock:
            if state["busy"]:
                return self.send_json(409, {"error": "another operation is running"})
            state["busy"] = True
            state["action"] = action
            state["id"] = game_id
            state["lastResult"] = None
        threading.Thread(target=worker, args=(action, game_id, argv), daemon=True).start()
        return self.send_json(202, {"ok": True, "action": action, "id": game_id})


def main():
    os.makedirs(APPS_DIR, exist_ok=True)
    threading.Thread(target=pad_bridge.run, daemon=True).start()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    sys.stderr.write("Hartmann Apps GUI server on http://127.0.0.1:%d/\n" % PORT)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
