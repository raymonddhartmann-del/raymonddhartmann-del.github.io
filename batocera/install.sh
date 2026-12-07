#!/bin/bash
# Hartmann Apps for Batocera — installer
#
# Install with one line in Batocera's XTerm (F1 > Applications > XTerm):
#
#   curl -L https://raymonddhartmann-del.github.io/batocera/install.sh | bash
#
# Safe to re-run: it just refreshes the menu program, the GUI files and
# their Ports launcher. Everything is installed under /userdata —
# nothing on the system partition is touched.
#
# HARTMANN_NONINTERACTIVE=1 (set by hartmann-apps.sh --self-update when
# run from the GUI) suppresses all prompts: defaults are taken and the
# final "open the menu now" offer is skipped.

set -u

SITE="https://raymonddhartmann-del.github.io"
MENU_URL="$SITE/batocera/hartmann-apps.sh"
GUI_URL="$SITE/batocera/gui.py"
GUIHTML_URL="$SITE/batocera/gui.html"
ICON_URL="$SITE/store/icon-512-v2.png"
MEADOW_URL="$SITE/batocera/backdrop-meadow.jpg"
KINGDOM_URL="$SITE/batocera/backdrop-kingdom.jpg"
CHROMIUM_ID="org.chromium.Chromium"

# ask "prompt" "default" -> echoes the answer (or the default).
# Reads from /dev/tty when a controlling terminal exists — important here,
# because when this script arrives via `curl | bash`, stdin is the script
# itself. Falls back to stdin so piped answers work in tests.
ask() {
  local prompt="$1" default="$2" ans=""
  # Non-interactive runs (the GUI's self-update sets
  # HARTMANN_NONINTERACTIVE=1) never prompt: take the default at once.
  # The defaults are chosen for this — Chromium prompt defaults to No
  # (the GUI installs Chromium itself), and the final "open now"
  # offer is skipped entirely in that mode (see the end of the script).
  if [ "${HARTMANN_NONINTERACTIVE:-}" = "1" ]; then
    printf '%s' "$default"
    return 0
  fi
  # The prompt must NOT go to stdout: callers capture ask's stdout as the
  # answer, so a stdout prompt would contaminate the answer and every
  # y/N check would fail. Prompt goes to the tty, else stderr.
  if ( exec 9</dev/tty ) 2>/dev/null; then
    printf '%s' "$prompt" >/dev/tty
    read -r ans </dev/tty || ans=""
  else
    printf '%s' "$prompt" >&2
    read -r ans || ans=""
  fi
  printf '%s' "${ans:-$default}"
}

echo "======================================"
echo " Hartmann Apps for Batocera — install"
echo "======================================"

# --- Where is userdata? ------------------------------------------------------
if [ -n "${HARTMANN_USERDATA:-}" ]; then
  ROOT="$HARTMANN_USERDATA"
elif [ -d /userdata ]; then
  ROOT="/userdata"
else
  echo "ERROR: /userdata was not found, so this does not look like Batocera." >&2
  echo "Nothing was installed. Run this on the Batocera console itself" >&2
  echo "(XTerm: F1 > Applications > XTerm)." >&2
  exit 1
fi

APPS_DIR="$ROOT/hartmann-apps"
BIN_DIR="$APPS_DIR/bin"
ASSETS_DIR="$APPS_DIR/assets"
PORTS_DIR="$ROOT/roms/ports"
GAMELIST="$PORTS_DIR/gamelist.xml"
MENU="$BIN_DIR/hartmann-apps.sh"
GUI_PY="$BIN_DIR/gui.py"
GUI_HTML="$BIN_DIR/gui.html"
GUI_LAUNCHER="$BIN_DIR/hartmann-gui.sh"
STORE_ICON="$ASSETS_DIR/store-icon.png"

mkdir -p "$BIN_DIR" "$APPS_DIR/games" "$APPS_DIR/stamps" "$ASSETS_DIR" "$PORTS_DIR"

# --- Local checkout (testing / offline) ---------------------------------------
# When HARTMANN_USERDATA is set and this script runs from a real file,
# copy sibling files instead of downloading — this makes sandbox testing
# possible. On the console (curl | bash) everything is downloaded.
LOCAL_DIR=""
SCRIPT_FILE="${BASH_SOURCE[0]:-}"
if [ -n "${HARTMANN_USERDATA:-}" ] && [ -f "$SCRIPT_FILE" ]; then
  _dir="$(cd "$(dirname "$SCRIPT_FILE")" 2>/dev/null && pwd)"
  [ -n "$_dir" ] && [ -f "$_dir/hartmann-apps.sh" ] && LOCAL_DIR="$_dir"
fi

# fetch_file URL DEST LOCAL_NAME REQUIRED(1|0)
fetch_file() {
  local url="$1" dest="$2" local_name="$3" required="$4"
  if [ -n "$LOCAL_DIR" ] && [ -f "$LOCAL_DIR/$local_name" ]; then
    cp "$LOCAL_DIR/$local_name" "$dest"
    return 0
  fi
  if curl -fsSL --max-time 60 "$url" -o "$dest.tmp" 2>/dev/null && [ -s "$dest.tmp" ]; then
    mv "$dest.tmp" "$dest"
    return 0
  fi
  rm -f "$dest.tmp"
  if [ "$required" = "1" ]; then
    echo "ERROR: could not download $url" >&2
    echo "Check the console's internet connection and re-run this installer." >&2
    exit 1
  fi
  echo "WARNING: could not download $url — continuing without it." >&2
  return 1
}

# --- Get the programs ------------------------------------------------------------
if [ -n "$LOCAL_DIR" ]; then
  echo "Using local files from: $LOCAL_DIR"
fi
fetch_file "$MENU_URL" "$MENU" "hartmann-apps.sh" 1
chmod +x "$MENU"
echo "Menu program installed: $MENU"

# Refresh the Ports launchers of any already-installed games, so fixes
# in the launcher template (e.g. Chromium flags) reach games that were
# installed by an older version — no uninstall/reinstall needed.
HARTMANN_USERDATA="$ROOT" "$MENU" --repair-launchers || \
  echo "WARNING: could not refresh installed game launchers (continuing)."

fetch_file "$GUI_URL" "$GUI_PY" "gui.py" 1
fetch_file "$GUIHTML_URL" "$GUI_HTML" "gui.html" 1
echo "GUI installed: $GUI_PY + $GUI_HTML"

# Store icon — used by the GUI header and as the Ports entry's artwork.
if [ -n "$LOCAL_DIR" ] && [ -f "$LOCAL_DIR/../store/icon-512-v2.png" ]; then
  cp "$LOCAL_DIR/../store/icon-512-v2.png" "$STORE_ICON"
elif fetch_file "$ICON_URL" "$STORE_ICON" "icon-512-v2.png" 0; then
  :
fi
if [ -f "$STORE_ICON" ]; then
  echo "Store icon installed: $STORE_ICON"
fi

# GUI backdrops (optional eye candy — the GUI falls back to a solid
# midnight background when they are missing).
if fetch_file "$MEADOW_URL" "$ASSETS_DIR/backdrop-meadow.jpg" "backdrop-meadow.jpg" 0; then
  echo "Backdrop installed: $ASSETS_DIR/backdrop-meadow.jpg"
fi
if fetch_file "$KINGDOM_URL" "$ASSETS_DIR/backdrop-kingdom.jpg" "backdrop-kingdom.jpg" 0; then
  echo "Backdrop installed: $ASSETS_DIR/backdrop-kingdom.jpg"
fi

# --- GUI launcher (the loop the Ports entry runs) ---------------------------------
{
  printf '%s\n' '#!/bin/bash'
  printf '%s\n' '# Hartmann Apps GUI launcher — generated by install.sh'
  printf '%s\n' '# Opens the graphical front-end (gui.py + Chromium kiosk). Falls back'
  printf '%s\n' '# to the text menu when Chromium or the GUI files are missing.'
  printf '%s\n' '# Play/Quit hand off via flag files written by gui.py — see README.'
  printf '%s\n' '# Chromium is launched with --no-sandbox: Batocera runs everything as'
  printf '%s\n' '# root, and Chromium refuses to start as root with its sandbox on.'
  printf 'APPS_DIR="%s"\n' "$APPS_DIR"
  printf 'MENU="%s"\n' "$MENU"
  printf 'GUI_PY="%s"\n' "$GUI_PY"
  printf 'PORTS_DIR="%s"\n' "$PORTS_DIR"
  printf '%s\n' 'GUI_PROFILE="$APPS_DIR/gui-profile"'
  printf '%s\n' 'PLAY_REQUEST="$APPS_DIR/play-request"'
  printf '%s\n' 'QUIT_FLAG="$APPS_DIR/quit-flag"'
  printf '%s\n' 'RELAUNCH_FLAG="$APPS_DIR/relaunch-flag"'
  printf '%s\n' 'CHROMIUM_ID="org.chromium.Chromium"'
  printf '%s\n' 'export DISPLAY="${DISPLAY:-:0}"'
  printf '%s\n' ''
  printf '%s\n' 'chromium_ready() { command -v flatpak >/dev/null 2>&1 && flatpak info "$CHROMIUM_ID" >/dev/null 2>&1; }'
  printf '%s\n' ''
  printf '%s\n' 'text_menu() {'
  printf '%s\n' '  if command -v xterm >/dev/null 2>&1; then'
  printf '%s\n' '    exec xterm -title "Hartmann Apps" -e "$MENU"'
  printf '%s\n' '  else'
  printf '%s\n' '    exec "$MENU"'
  printf '%s\n' '  fi'
  printf '%s\n' '}'
  printf '%s\n' ''
  printf '%s\n' 'if ! chromium_ready || [ ! -f "$GUI_PY" ]; then'
  printf '%s\n' '  text_menu'
  printf '%s\n' 'fi'
  printf '%s\n' ''
  printf '%s\n' 'rm -f "$PLAY_REQUEST" "$QUIT_FLAG" "$RELAUNCH_FLAG"'
  printf '%s\n' 'mkdir -p "$GUI_PROFILE"'
  printf '%s\n' 'GUI_PID=""'
  printf '%s\n' 'cleanup() { [ -n "$GUI_PID" ] && kill "$GUI_PID" 2>/dev/null; rm -f "$PLAY_REQUEST" "$QUIT_FLAG" "$RELAUNCH_FLAG"; }'
  printf '%s\n' 'trap cleanup EXIT'
  printf '%s\n' ''
  printf '%s\n' 'start_server() {'
  printf '%s\n' '  python3 "$GUI_PY" &'
  printf '%s\n' '  GUI_PID=$!'
  printf '%s\n' '  # Wait briefly for the server to accept connections. If it never'
  printf '%s\n' '  # answers, carry on anyway — a dead server beats hanging here.'
  printf '%s\n' '  for _ in 1 2 3 4 5 6 7 8 9 10; do'
  printf '%s\n' '    if curl -fs --max-time 2 http://127.0.0.1:8770/api/status >/dev/null 2>&1; then break; fi'
  printf '%s\n' '    sleep 0.5'
  printf '%s\n' '  done'
  printf '%s\n' '}'
  printf '%s\n' ''
  printf '%s\n' 'restart_server() {'
  printf '%s\n' '  # A self-update replaces gui.py on disk, but the running process'
  printf '%s\n' '  # keeps serving the OLD code — a relaunch must restart the server'
  printf '%s\n' '  # too, not just Chromium. (Console lesson, Dec 6 2026: the new pad'
  printf '%s\n' '  # bridge read "not detected" until a full quit + fresh start,'
  printf '%s\n' '  # because the relaunch loop only restarted the browser.)'
  printf '%s\n' '  kill "$GUI_PID" 2>/dev/null'
  printf '%s\n' '  wait "$GUI_PID" 2>/dev/null'
  printf '%s\n' '  start_server'
  printf '%s\n' '}'
  printf '%s\n' ''
  printf '%s\n' 'start_server'
  printf '%s\n' ''
  printf '%s\n' '# The flatpak sandbox hides game controllers from Chromium (the pad'
  printf '%s\n' '# works in EmulationStation but is invisible to the Gamepad API) —'
  printf '%s\n' '# grant device access before launching. Idempotent, never fatal.'
  printf '%s\n' 'flatpak override --user "$CHROMIUM_ID" --device=all >/dev/null 2>&1 || true'
  printf '%s\n' ''
  printf '%s\n' 'i=0'
  printf '%s\n' 'while [ "$i" -lt 50 ]; do'
  printf '%s\n' '  i=$((i+1))'
  printf '%s\n' '  flatpak run "$CHROMIUM_ID" --no-sandbox --disable-gpu --disable-dev-shm-usage --user-data-dir="$GUI_PROFILE" --kiosk http://127.0.0.1:8770/'
  printf '%s\n' '  if [ -f "$QUIT_FLAG" ]; then'
  printf '%s\n' '    break'
  printf '%s\n' '  fi'
  printf '%s\n' '  if [ -f "$RELAUNCH_FLAG" ]; then'
  printf '%s\n' '    # GUI asked for a relaunch (e.g. after a self-update): restart'
  printf '%s\n' '    # the server first, so the freshly installed gui.py code is'
  printf '%s\n' '    # what actually runs, then loop back into a fresh Chromium.'
  printf '%s\n' '    rm -f "$RELAUNCH_FLAG"'
  printf '%s\n' '    restart_server'
  printf '%s\n' '    continue'
  printf '%s\n' '  fi'
  printf '%s\n' '  if [ -f "$PLAY_REQUEST" ]; then'
  printf '%s\n' '    GAME_ID="$(tr -d "[:space:]" < "$PLAY_REQUEST")"'
  printf '%s\n' '    rm -f "$PLAY_REQUEST"'
  printf '%s\n' '    GAME_NAME=""'
  printf '%s\n' '    if [ -f "$APPS_DIR/stamps/$GAME_ID.name" ]; then'
  printf '%s\n' '      GAME_NAME="$(tr -d "\n" < "$APPS_DIR/stamps/$GAME_ID.name")"'
  printf '%s\n' '    fi'
  printf '%s\n' '    if [ -n "$GAME_NAME" ] && [ -f "$PORTS_DIR/$GAME_NAME.sh" ]; then'
  printf '%s\n' '      "$PORTS_DIR/$GAME_NAME.sh"'
  printf '%s\n' '    fi'
  printf '%s\n' '    if [ -f "$QUIT_FLAG" ]; then break; fi'
  printf '%s\n' '    continue'
  printf '%s\n' '  fi'
  printf '%s\n' '  # Chromium closed without Play/Quit (crash, window closed) — leave.'
  printf '%s\n' '  break'
  printf '%s\n' 'done'
  printf '%s\n' 'exit 0'
} > "$GUI_LAUNCHER"
chmod +x "$GUI_LAUNCHER"
echo "GUI launcher created: $GUI_LAUNCHER"

# --- Ports launcher for Hartmann Apps ----------------------------------------------
LAUNCHER="$PORTS_DIR/Hartmann Apps.sh"
{
  printf '%s\n' '#!/bin/bash'
  printf '%s\n' '# Hartmann Apps launcher — generated by install.sh'
  printf '%s\n' '# Opens the GUI; hartmann-gui.sh falls back to the text menu itself'
  printf '%s\n' '# when Chromium is not installed yet.'
  printf 'exec "%s"\n' "$GUI_LAUNCHER"
} > "$LAUNCHER"
chmod +x "$LAUNCHER"
echo "Ports launcher created: $LAUNCHER"

# --- Gamelist entry for the Ports icon ----------------------------------------------
# Same embedded-python pattern as hartmann-apps.sh's gamelist helper:
# add/replace the entry for ./Hartmann Apps.sh, preserving other entries.
# ES resolves gamelist artwork relative to the roms folder, so the icon is
# copied into ports/media/ and the entry references ./media/hartmann-apps.png
# (an absolute path into hartmann-apps/assets/ showed no artwork in ES).
SELF_IMAGE="./media/hartmann-apps.png"
gamelist_add_self() {
  mkdir -p "$PORTS_DIR/media"
  cp "$STORE_ICON" "$PORTS_DIR/media/hartmann-apps.png" || return 1
  python3 - "$GAMELIST" "./Hartmann Apps.sh" "Hartmann Apps" \
    "Install and play games from the Hartmann Apps store" "$SELF_IMAGE" <<'PYEOF'
import os, sys
import xml.etree.ElementTree as ET

gamelist, relpath, name, desc, image = sys.argv[1:6]
os.makedirs(os.path.dirname(gamelist), exist_ok=True)
if os.path.exists(gamelist) and os.path.getsize(gamelist) > 0:
    tree = ET.parse(gamelist)
    root = tree.getroot()
else:
    root = ET.Element("gameList")
    tree = ET.ElementTree(root)
for game in list(root.findall("game")):
    path_el = game.find("path")
    if path_el is not None and (path_el.text or "").strip() == relpath:
        root.remove(game)
game = ET.SubElement(root, "game")
ET.SubElement(game, "path").text = relpath
ET.SubElement(game, "name").text = name
if desc:
    ET.SubElement(game, "desc").text = desc
if image:
    ET.SubElement(game, "image").text = image
try:
    ET.indent(tree, space="  ")
except Exception:
    pass
tree.write(gamelist, encoding="utf-8", xml_declaration=True)
PYEOF
}

if [ -f "$STORE_ICON" ]; then
  gamelist_add_self || \
    echo "WARNING: could not add the Hartmann Apps gamelist entry (the Ports entry still works)." >&2
  echo "Ports icon set: gamelist entry with the store icon."
fi

# --- Chromium (the browser the games run in) --------------------------------------
if ! command -v flatpak >/dev/null 2>&1; then
  echo ""
  echo "NOTE: Flatpak was not found on this system, so Chromium could not"
  echo "be checked. The games run in Chromium — if launches complain that"
  echo "Chromium is missing, install it with Flatpak:"
  echo "  flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo"
  echo "  flatpak install -y flathub $CHROMIUM_ID"
  echo "(Continuing — the Hartmann Apps menu can also do this check later.)"
elif flatpak info "$CHROMIUM_ID" >/dev/null 2>&1; then
  echo "Chromium is already installed — games are ready to run."
else
  echo ""
  echo "The games run fullscreen in Chromium, which is not installed yet."
  ans="$(ask 'Install Chromium now from Flathub? [y/N] ' 'n')"
  case "$ans" in
    y|Y|yes|YES)
      flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo || true
      if flatpak install -y flathub "$CHROMIUM_ID"; then
        echo "Chromium installed."
      else
        echo "Chromium install failed — no problem, the Hartmann Apps menu"
        echo "can retry it later (option C)."
      fi
      ;;
    *)
      echo "No problem — the Hartmann Apps menu can install Chromium later (option C),"
      echo "and games will remind you when launched."
      ;;
  esac
fi

# The flatpak sandbox hides game controllers from Chromium: the pad works in
# EmulationStation but is invisible to the browser's Gamepad API without a
# device override. Grant it once here (idempotent; every launcher also
# re-applies it before launching Chromium, so this can never break a run).
if command -v flatpak >/dev/null 2>&1 && flatpak info "$CHROMIUM_ID" >/dev/null 2>&1; then
  flatpak override --user "$CHROMIUM_ID" --device=all >/dev/null 2>&1 || true
  echo "Controller access granted to Chromium (flatpak device override)."
fi

# --- Done -------------------------------------------------------------------------
echo ""
echo "======================================"
echo " Hartmann Apps is installed."
echo "======================================"
echo "Next steps:"
echo "  1. Restart EmulationStation, or press START > Game Settings >"
echo "     Refresh Gamelists."
echo "  2. Open the Ports menu and choose \"Hartmann Apps\" — the graphical"
echo "     store opens (or the text menu, until Chromium is installed)."
echo "  3. Pick a game and install it — it gets its own Ports entry."
echo ""
echo "You can re-open Hartmann Apps any time from Ports > Hartmann Apps."

if [ "${HARTMANN_NONINTERACTIVE:-}" = "1" ]; then
  echo "(Non-interactive run — not opening the menu. It is in Ports > Hartmann Apps.)"
elif [ -t 0 ] || ( exec 9</dev/tty ) 2>/dev/null; then
  ans="$(ask 'Open Hartmann Apps now? [Y/n] ' 'y')"
  case "$ans" in
    n|N|no|NO) echo "Okay — find it later in Ports > Hartmann Apps." ;;
    *)
      echo "Opening Hartmann Apps ..."
      if ( exec 9</dev/tty ) 2>/dev/null; then
        "$GUI_LAUNCHER" </dev/tty
      else
        "$GUI_LAUNCHER"
      fi
      ;;
  esac
fi
