#!/bin/bash
# Hartmann Apps — Batocera menu & game installer
#
# Lists the Games from the Hartmann Apps store catalog, installs/updates
# them as local files under /userdata/hartmann-apps/, and generates
# EmulationStation Ports launchers that run them fullscreen in Chromium.
#
# Usage:
#   hartmann-apps.sh                  interactive menu
#   hartmann-apps.sh --list           list games + install state
#   hartmann-apps.sh --install <id>   install or update a game
#   hartmann-apps.sh --update <id>    same as --install
#   hartmann-apps.sh --uninstall <id> remove a game completely
#   hartmann-apps.sh --store          open the web store in Chromium
#   hartmann-apps.sh --json           machine-readable game list (for the GUI)
#   hartmann-apps.sh --install-chromium
#                                     install Chromium from Flathub (GUI system app)
#   hartmann-apps.sh --repair-launchers
#                                     regenerate Ports launchers for installed games
#   hartmann-apps.sh --self-update    download + run the latest install.sh
#
# Everything lives under $HARTMANN_USERDATA (testing) or /userdata.

set -u

SITE="https://raymonddhartmann-del.github.io"
CATALOG_URL="$SITE/store/catalog.json"
STORE_URL="$SITE/store/"
CHROMIUM_ID="org.chromium.Chromium"

# --- Resolve the userdata root -------------------------------------------
if [ -n "${HARTMANN_USERDATA:-}" ]; then
  ROOT="$HARTMANN_USERDATA"
elif [ -d /userdata ]; then
  ROOT="/userdata"
else
  echo "ERROR: no userdata folder found." >&2
  echo "This script is meant to run on Batocera (where /userdata exists)." >&2
  echo "For testing, set HARTMANN_USERDATA to a scratch folder." >&2
  exit 1
fi

APPS_DIR="$ROOT/hartmann-apps"
BIN_DIR="$APPS_DIR/bin"
GAMES_DIR="$APPS_DIR/games"
STAMPS_DIR="$APPS_DIR/stamps"
CACHE_CATALOG="$APPS_DIR/catalog.json"
PROFILE_DIR="$APPS_DIR/chromium-profile"
PORTS_DIR="$ROOT/roms/ports"
GAMELIST="$PORTS_DIR/gamelist.xml"

# --- Tool checks -----------------------------------------------------------
if ! command -v python3 >/dev/null 2>&1; then
  echo "ERROR: python3 is required but was not found on this system." >&2
  echo "Batocera normally ships python3 — if this persists, the catalog" >&2
  echo "cannot be read and no games can be installed." >&2
  exit 1
fi
if ! command -v curl >/dev/null 2>&1; then
  echo "ERROR: curl is required but was not found on this system." >&2
  exit 1
fi

mkdir -p "$BIN_DIR" "$GAMES_DIR" "$STAMPS_DIR" "$PORTS_DIR"

# --- Small helpers -----------------------------------------------------------

# ask "prompt" "default" -> echoes the answer (or the default).
# Reads from /dev/tty when a controlling terminal exists (so prompts work
# even when the script itself arrived via `curl | bash`), else from stdin
# (so piped answers work in tests).
ask() {
  local prompt="$1" default="$2" ans=""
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

version_lt() {
  # version_lt A B -> success if A < B
  local a="$1" b="$2"
  [ "$a" = "$b" ] && return 1
  if printf '%s' "$a" | grep -qE '^[0-9]+$' && printf '%s' "$b" | grep -qE '^[0-9]+$'; then
    [ "$a" -lt "$b" ] && return 0 || return 1
  fi
  # Non-numeric versions: any difference counts as "older".
  return 0
}

installed_version() {
  local f="$STAMPS_DIR/$1.version"
  if [ -f "$f" ]; then tr -d '[:space:]' < "$f"; else printf ''; fi
}

game_name_for() {
  # $1 = id -> display name from the install-time stamp, else the id
  local f="$STAMPS_DIR/$1.name"
  if [ -f "$f" ]; then tr -d '\n' < "$f"; else printf '%s' "$1"; fi
}

status_for() {
  # $1 = installed version (may be empty), $2 = catalog version
  local inst="$1" cat="$2"
  if [ -z "$inst" ]; then
    printf 'not installed'
  elif version_lt "$inst" "$cat"; then
    printf 'UPDATE AVAILABLE'
  elif [ "$inst" = "$cat" ]; then
    printf 'up to date'
  else
    printf 'installed (ahead of catalog)'
  fi
}

# --- Catalog -----------------------------------------------------------------

fetch_catalog() {
  # Refresh the cached catalog from the store; fall back to the cache.
  # Returns 0 if a usable catalog exists afterwards.
  local tmp="$CACHE_CATALOG.tmp"
  if curl -fsSL --max-time 30 "$CATALOG_URL" -o "$tmp" 2>/dev/null \
     && python3 -c 'import json,sys; json.load(open(sys.argv[1]))' "$tmp" 2>/dev/null; then
    mv "$tmp" "$CACHE_CATALOG"
    return 0
  fi
  rm -f "$tmp"
  if [ -f "$CACHE_CATALOG" ]; then
    echo "(offline — using the last downloaded catalog)" >&2
    return 0
  fi
  echo "ERROR: could not download the catalog from $CATALOG_URL" >&2
  echo "Check the console's internet connection and try again." >&2
  return 1
}

catalog_games() {
  # Emits one TAB-separated line per store game:
  # id <TAB> name <TAB> latest-version <TAB> base-url <TAB> tagline
  python3 - "$CACHE_CATALOG" "$SITE" <<'PYEOF'
import json, sys, urllib.parse

path, site = sys.argv[1], sys.argv[2]
with open(path) as fh:
    data = json.load(fh)
store_base = site + "/store/"

def clean(value):
    return str(value or "").replace("\t", " ").replace("\n", " ").strip()

for app in data.get("apps", []):
    if app.get("origin") != "house":
        continue
    if "Games" not in (app.get("categories") or []):
        continue
    history = app.get("history") or []
    version = history[0].get("version", "") if history else ""
    base = urllib.parse.urljoin(store_base, app.get("folder") or "")
    print("\t".join([
        clean(app.get("id")),
        clean(app.get("name")),
        clean(version),
        base,
        clean(app.get("tagline")),
    ]))
PYEOF
}

game_row() {
  # $1 = id -> the catalog row for that game (empty if unknown)
  catalog_games | awk -F '\t' -v want="$1" '$1 == want'
}

# --- Downloads -----------------------------------------------------------------

dl() {
  # dl URL DEST REQUIRED(1|0)
  local url="$1" dest="$2" required="$3"
  if curl -fsSL --max-time 300 "$url" -o "$dest.tmp" 2>/dev/null && [ -s "$dest.tmp" ]; then
    mv "$dest.tmp" "$dest"
    return 0
  fi
  rm -f "$dest.tmp"
  if [ "$required" = "1" ]; then
    echo "ERROR: download failed: $url" >&2
    return 1
  fi
  echo "  (optional file not found, skipped: ${url##*/})"
  return 0
}

# --- Ports launcher + gamelist -------------------------------------------------

write_game_launcher() {
  # $1 = id, $2 = display name
  local id="$1" name="$2" f="$PORTS_DIR/$2.sh"
  # Deterministic per-game port for the gui.py instance that serves
  # this game: 8800 + (sum of the id byte values % 200). It is baked
  # into the generated launcher (GAME_PORT) — never computed there.
  local _sum=0 _i _ord
  for (( _i=0; _i<${#id}; _i++ )); do
    printf -v _ord '%d' "'${id:_i:1}"
    _sum=$(( _sum + _ord ))
  done
  local port=$(( 8800 + (_sum % 200) ))
  mkdir -p "$PORTS_DIR"
  {
    printf '%s\n' '#!/bin/bash'
    printf '# Hartmann Apps launcher: %s\n' "$name"
    printf '# Generated by hartmann-apps.sh — re-run Install to regenerate.\n'
    printf '%s\n' '# The game is served over HTTP by gui.py, not file:// — the'
    printf '%s\n' '# Chromium flatpak sandbox cannot see /userdata file paths'
    printf '%s\n' '# (console, Dec 6, 2026: ERR_FILE_NOT_FOUND even though the'
    printf '%s\n' '# game files were on disk), but it can reach the local server'
    printf '%s\n' '# on 127.0.0.1. This launcher starts a gui.py instance on'
    printf '%s\n' '# GAME_PORT if one is not already answering, opens the game'
    printf '%s\n' '# in Chromium, and stops the server again afterwards if (and'
    printf '%s\n' '# only if) it started it.'
    printf '%s\n' '# GAME_PORT is deterministic for this game and doubles as its'
    printf '%s\n' '# localStorage partition: all games share one Chromium profile,'
    printf '%s\n' '# but origins include the port, so each game keeps its own'
    printf '%s\n' '# saves and cannot collide with another game.'
    printf '%s\n' '# --no-sandbox: Batocera runs everything as root, and Chromium refuses'
    printf '%s\n' '# to start as root with its sandbox on (console error captured Dec 6,'
    printf '%s\n' '# 2026: "Running as root without --no-sandbox is not supported").'
    printf '%s\n' '# --disable-gpu --disable-dev-shm-usage: kept as protection — GPU-'
    printf '%s\n' '# accelerated flatpak Chromium is crash-prone on the RTX 5060 console;'
    printf '%s\n' '# software rendering is fine here.'
    printf 'GAME_ID="%s"\n' "$id"
    printf 'GAME_PORT=%s\n' "$port"
    printf 'GUI_PY="%s/bin/gui.py"\n' "$APPS_DIR"
    printf 'GAME_FILE="%s/games/%s/index.html"\n' "$APPS_DIR" "$id"
    printf 'PROFILE="%s"\n' "$PROFILE_DIR"
    printf '%s\n' 'if command -v unclutter-remote >/dev/null 2>&1; then unclutter-remote -s; fi'
    printf '%s\n' 'if command -v flatpak >/dev/null 2>&1 && flatpak info org.chromium.Chromium >/dev/null 2>&1; then'
    printf '%s\n' '  mkdir -p "$PROFILE"'
    printf '%s\n' '  # The flatpak sandbox hides game controllers from Chromium — grant'
    printf '%s\n' '  # device access so the Gamepad API can see the pad. Idempotent.'
    printf '%s\n' '  flatpak override --user org.chromium.Chromium --device=all >/dev/null 2>&1 || true'
    printf '%s\n' '  if [ -f "$GUI_PY" ]; then'
    printf '%s\n' '    SERVER_PID=""'
    printf '%s\n' '    if ! curl -fs --max-time 2 "http://127.0.0.1:$GAME_PORT/api/status" >/dev/null 2>&1; then'
    printf '%s\n' '      HARTMANN_GUI_PORT="$GAME_PORT" python3 "$GUI_PY" >/dev/null 2>&1 &'
    printf '%s\n' '      SERVER_PID=$!'
    printf '%s\n' '      for _ in 1 2 3 4 5 6 7 8 9 10; do'
    printf '%s\n' '        if curl -fs --max-time 2 "http://127.0.0.1:$GAME_PORT/api/status" >/dev/null 2>&1; then break; fi'
    printf '%s\n' '        sleep 0.5'
    printf '%s\n' '      done'
    printf '%s\n' '    fi'
    printf '%s\n' '    flatpak run org.chromium.Chromium --no-sandbox --disable-gpu --disable-dev-shm-usage --user-data-dir="$PROFILE" --kiosk "http://127.0.0.1:$GAME_PORT/play/$GAME_ID/"'
    printf '%s\n' '    if [ -n "$SERVER_PID" ]; then kill "$SERVER_PID" 2>/dev/null; fi'
    printf '%s\n' '  else'
    printf '%s\n' '    # gui.py is missing (an install from before the GUI existed) —'
    printf '%s\n' '    # fall back to the old file:// launch so nothing regresses.'
    printf '%s\n' '    flatpak run org.chromium.Chromium --no-sandbox --disable-gpu --disable-dev-shm-usage --user-data-dir="$PROFILE" --kiosk --app="file://$GAME_FILE"'
    printf '%s\n' '  fi'
    printf '%s\n' 'else'
    printf '%s\n' '  echo "Chromium is not installed yet, so this game cannot start."'
    printf '%s\n' '  echo "Install it from the Hartmann Apps menu (Ports > Hartmann Apps),"'
    printf '%s\n' '  echo "or run this in a terminal:"'
    printf '%s\n' '  echo "  flatpak install -y flathub org.chromium.Chromium"'
    printf '%s\n' '  sleep 10'
    printf '%s\n' 'fi'
    printf '%s\n' 'if command -v unclutter-remote >/dev/null 2>&1; then unclutter-remote -h; fi'
  } > "$f"
  chmod +x "$f"
}

gamelist_op() {
  # gamelist_op add|remove RELPATH NAME DESC IMAGE
  python3 - "$GAMELIST" "$@" <<'PYEOF'
import os, sys
import xml.etree.ElementTree as ET

gamelist = sys.argv[1]
op = sys.argv[2]
relpath = sys.argv[3]
name = sys.argv[4] if len(sys.argv) > 4 else ""
desc = sys.argv[5] if len(sys.argv) > 5 else ""
image = sys.argv[6] if len(sys.argv) > 6 else ""

os.makedirs(os.path.dirname(gamelist), exist_ok=True)
if os.path.exists(gamelist) and os.path.getsize(gamelist) > 0:
    tree = ET.parse(gamelist)
    root = tree.getroot()
else:
    root = ET.Element("gameList")
    tree = ET.ElementTree(root)

# Drop any existing entry for this path (add = replace, remove = delete).
for game in list(root.findall("game")):
    path_el = game.find("path")
    if path_el is not None and (path_el.text or "").strip() == relpath:
        root.remove(game)

if op == "add":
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

stage_media_icon() {
  # $1 = filename in the Ports media folder, $2 = source icon path.
  # EmulationStation resolves gamelist artwork relative to the roms
  # folder, so icons are staged into $PORTS_DIR/media/ and entries
  # reference ./media/<file> (absolute paths showed no artwork in ES).
  # Echoes the relative path, or nothing when there is no icon to stage.
  local dest="$PORTS_DIR/media/$1"
  if [ -f "$2" ]; then
    mkdir -p "$PORTS_DIR/media"
    cp "$2" "$dest" 2>/dev/null || true
  fi
  [ -f "$dest" ] && printf '%s\n' "./media/$1"
  return 0
}

# --- Chromium ------------------------------------------------------------------

chromium_ready() {
  command -v flatpak >/dev/null 2>&1 && flatpak info "$CHROMIUM_ID" >/dev/null 2>&1
}

chromium_ensure() {
  if ! command -v flatpak >/dev/null 2>&1; then
    echo "Flatpak was not found on this system, so Chromium cannot be"
    echo "installed automatically. Batocera normally includes Flatpak —"
    echo "the games need a Chromium browser, so check that Flatpak is"
    echo "enabled (or install Chromium another way) and try again."
    return 1
  fi
  if chromium_ready; then
    echo "Chromium is installed and ready."
    return 0
  fi
  echo "Chromium is the browser the games run in, and it is not installed yet."
  local ans
  ans="$(ask 'Install Chromium now from Flathub? [y/N] ' 'n')"
  case "$ans" in
    y|Y|yes|YES)
      flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo || true
      if flatpak install -y flathub "$CHROMIUM_ID"; then
        echo "Chromium installed."
        return 0
      fi
      echo "Chromium install failed — check the internet connection and retry."
      return 1
      ;;
    *)
      echo "Skipped. Games will remind you again when you try to launch one."
      return 1
      ;;
  esac
}

# --- Commands ------------------------------------------------------------------

cmd_list() {
  fetch_catalog || exit 1
  local found=0 id name ver base tag inst st
  while IFS=$'\t' read -r id name ver base tag; do
    [ -n "$id" ] || continue
    found=1
    inst="$(installed_version "$id")"
    st="$(status_for "$inst" "$ver")"
    if [ -n "$inst" ]; then
      printf '%s | %s | catalog v%s | installed v%s | %s\n' "$id" "$name" "$ver" "$inst" "$st"
    else
      printf '%s | %s | catalog v%s | not installed | %s\n' "$id" "$name" "$ver" "$st"
    fi
  done < <(catalog_games)
  [ "$found" = "1" ] || echo "No games in the catalog right now."
}

cmd_install() {
  local id="$1"
  fetch_catalog || exit 1
  local row name ver base tag
  row="$(game_row "$id")"
  if [ -z "$row" ]; then
    echo "ERROR: unknown game id: $id" >&2
    echo "Known game ids:" >&2
    catalog_games | awk -F '\t' '{print "  " $1}' >&2
    exit 1
  fi
  IFS=$'\t' read -r _id name ver base tag <<< "$row"

  local inst
  inst="$(installed_version "$id")"
  if [ "$inst" = "$ver" ] && [ -f "$GAMES_DIR/$id/index.html" ]; then
    echo "$name is already installed at v$ver — nothing to do."
    # Still repair the launcher/gamelist in case they were deleted by hand.
    write_game_launcher "$id" "$name"
    gamelist_op add "./$name.sh" "$name" "$tag" "$(stage_media_icon "$id.png" "$GAMES_DIR/$id/icon-512-v2.png")" || true
    return 0
  fi

  if [ -n "$inst" ]; then
    echo "Updating $name: v$inst -> v$ver ..."
  else
    echo "Installing $name v$ver ..."
  fi

  local dest="$GAMES_DIR/$id"
  mkdir -p "$dest"
  dl "$base/index.html"           "$dest/index.html"           1 || exit 1
  dl "$base/manifest.webmanifest" "$dest/manifest.webmanifest" 1 || exit 1
  dl "$base/sw.js"                "$dest/sw.js"                0 || true
  dl "$base/icon-512-v2.png"      "$dest/icon-512-v2.png"      0 || true
  dl "$base/icon-192-v2.png"      "$dest/icon-192-v2.png"      0 || true
  dl "$base/icon-maskable-512.png" "$dest/icon-maskable-512.png" 0 || true

  printf '%s\n' "$ver"  > "$STAMPS_DIR/$id.version"
  printf '%s\n' "$name" > "$STAMPS_DIR/$id.name"

  write_game_launcher "$id" "$name"
  gamelist_op add "./$name.sh" "$name" "$tag" "$(stage_media_icon "$id.png" "$dest/icon-512-v2.png")" || \
    echo "WARNING: could not update gamelist.xml (the game is still in Ports after a refresh)." >&2

  echo "$name v$ver installed."
  echo "In EmulationStation: START > Game Settings > Refresh Gamelists (or restart it),"
  echo "then find \"$name\" in the Ports menu."
  chromium_ready || echo "Note: Chromium is not installed yet — the game will guide you when launched."
}

cmd_uninstall() {
  local id="$1"
  local inst name
  inst="$(installed_version "$id")"
  name="$(game_name_for "$id")"
  if [ -z "$inst" ] && [ ! -d "$GAMES_DIR/$id" ]; then
    echo "$id is not installed — nothing to remove."
    return 0
  fi
  echo "Uninstalling $name ..."
  rm -rf "$GAMES_DIR/$id"
  rm -f "$STAMPS_DIR/$id.version" "$STAMPS_DIR/$id.name"
  rm -f "$PORTS_DIR/$name.sh"
  if [ -f "$GAMELIST" ]; then
    gamelist_op remove "./$name.sh" "" "" "" || \
      echo "WARNING: could not clean gamelist.xml — remove the \"$name\" entry by hand if it lingers." >&2
  fi
  echo "$name removed. Refresh the gamelists in EmulationStation to update the Ports menu."
}

cmd_install_chromium() {
  # Installs Chromium from Flathub — the GUI's "system app" action.
  # Progress goes to stdout (the GUI streams it into its progress log);
  # failures exit non-zero so the GUI can surface the error + fallback.
  if ! command -v flatpak >/dev/null 2>&1; then
    echo "ERROR: Flatpak was not found on this system, so Chromium cannot" >&2
    echo "be installed this way. Use Batocera's Flatpak Config instead:" >&2
    echo "F1 > Applications > Flatpak Config." >&2
    return 1
  fi
  if chromium_ready; then
    # Still (re-)apply the gamepad device override — it is idempotent.
    flatpak override --user "$CHROMIUM_ID" --device=all >/dev/null 2>&1 || true
    echo "Chromium is already installed — nothing to do."
    return 0
  fi
  echo "Adding the Flathub remote (if needed) ..."
  flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo || true
  echo "Installing Chromium Web Browser from Flathub — this is a large"
  echo "download and can take a few minutes ..."
  if flatpak install -y flathub "$CHROMIUM_ID"; then
    echo "Chromium installed."
    # The flatpak sandbox hides game controllers from Chromium — grant
    # device access so the GUI and the games can see the pad.
    flatpak override --user "$CHROMIUM_ID" --device=all >/dev/null 2>&1 || true
    echo "Controller access granted to Chromium (flatpak device override)."
    return 0
  fi
  echo "ERROR: Flatpak could not install Chromium (see the messages above)." >&2
  echo "Fallback: F1 > Applications > Flatpak Config, search for" >&2
  echo "\"Chromium Web Browser\", and choose Install." >&2
  return 1
}

cmd_json() {
  # Machine-readable state for the GUI (gui.py relays this verbatim):
  # {"chromiumReady": bool, "games": [{id, name, tagline, icon, categories,
  #   primaryCategory, catalogVersion, installedVersion|null,
  #   status: not-installed|up-to-date|update-available}],
  #  "systemApps": [{id: "chromium", name, tagline, tile, categories,
  #   primaryCategory, installed: bool, version|null}]}
  # categories mirrors the web store's tag list (first tag = primary).
  # Chromium is NOT a catalog game — it rides along as a system app.
  fetch_catalog || exit 1
  local chromium=0 cver=""
  if chromium_ready; then
    chromium=1
    cver="$(flatpak info "$CHROMIUM_ID" 2>/dev/null | awk -F': *' '/^Version:/{print $2; exit}')"
  fi
  HA_JSON_CHROMIUM="$chromium" HA_JSON_CHROMIUM_VERSION="$cver" HA_JSON_STAMPS="$STAMPS_DIR" \
  python3 - "$CACHE_CATALOG" "$SITE" <<'PYEOF'
import json, os, sys, urllib.parse

path, site = sys.argv[1], sys.argv[2]
stamps = os.environ.get("HA_JSON_STAMPS", "")
with open(path) as fh:
    data = json.load(fh)
store_base = site + "/store/"

def clean(value):
    return str(value or "").replace("\n", " ").strip()

def version_lt(a, b):
    if a == b:
        return False
    if a.isdigit() and b.isdigit():
        return int(a) < int(b)
    # Non-numeric versions: any difference counts as "older".
    return True

games = []
for app in data.get("apps", []):
    if app.get("origin") != "house":
        continue
    if "Games" not in (app.get("categories") or []):
        continue
    gid = clean(app.get("id"))
    history = app.get("history") or []
    catalog_version = clean(history[0].get("version", "")) if history else ""
    installed = None
    stamp = os.path.join(stamps, gid + ".version")
    if os.path.isfile(stamp):
        with open(stamp) as fh:
            installed = fh.read().strip() or None
    if installed is None:
        status = "not-installed"
    elif version_lt(installed, catalog_version):
        status = "update-available"
    else:
        status = "up-to-date"
    icon = app.get("icon") or ""
    if not icon and app.get("folder"):
        icon = (app.get("folder") or "") + "icon-512-v2.png"
    games.append({
        "id": gid,
        "name": clean(app.get("name")),
        "tagline": clean(app.get("tagline")),
        "icon": urllib.parse.urljoin(store_base, icon),
        "categories": [clean(c) for c in (app.get("categories") or [])],
        "primaryCategory": clean((app.get("categories") or [""])[0]),
        "catalogVersion": catalog_version,
        "installedVersion": installed,
        "status": status,
    })

chromium_ready = os.environ.get("HA_JSON_CHROMIUM", "0") == "1"
chromium_version = os.environ.get("HA_JSON_CHROMIUM_VERSION", "").strip() or None
system_apps = [{
    "id": "chromium",
    "name": "Chromium Web Browser",
    "tagline": "The browser every game runs in.",
    "icon": "",
    "tile": "chromium",
    "categories": ["Utilities"],
    "primaryCategory": "Utilities",
    "installed": chromium_ready,
    "version": chromium_version if chromium_ready else None,
}]

print(json.dumps({
    "chromiumReady": chromium_ready,
    "games": games,
    "systemApps": system_apps,
}))
PYEOF
}

cmd_repair_launchers() {
  # Regenerate the Ports launcher (and, when the catalog is reachable,
  # the gamelist entry) for every already-installed game. install.sh
  # runs this on every re-run, so launcher fixes (e.g. new Chromium
  # flags) reach installed games without an uninstall/reinstall.
  local stamp id name row tag repaired=0
  fetch_catalog || true
  for stamp in "$STAMPS_DIR"/*.version; do
    [ -f "$stamp" ] || continue
    id="$(basename "$stamp" .version)"
    name="$(game_name_for "$id")"
    write_game_launcher "$id" "$name"
    if [ -f "$CACHE_CATALOG" ]; then
      row="$(game_row "$id" 2>/dev/null || true)"
      if [ -n "$row" ]; then
        IFS=$'\t' read -r _ _ _ _ tag <<< "$row"
        gamelist_op add "./$name.sh" "$name" "$tag" "$(stage_media_icon "$id.png" "$GAMES_DIR/$id/icon-512-v2.png")" || true
      fi
    fi
    repaired=$((repaired + 1))
    echo "Launcher refreshed: $name"
  done
  # Re-assert the store's own Ports entry as well: EmulationStation keeps
  # gamelist.xml in memory while it runs and can overwrite external edits
  # when it exits, so a repair run always restores the store's artwork.
  local self_img
  self_img="$(stage_media_icon "hartmann-apps.png" "$APPS_DIR/assets/store-icon.png")"
  if [ -n "$self_img" ]; then
    gamelist_op add "./Hartmann Apps.sh" "Hartmann Apps" \
      "Install and play games from the Hartmann Apps store" "$self_img" || true
    echo "Ports entry refreshed: Hartmann Apps"
  fi
  echo "Refreshed $repaired installed game launcher(s)."
}

cmd_self_update() {
  # Downloads the latest install.sh from the live site and runs it.
  # The installer is idempotent: it refreshes this script, the GUI,
  # the Ports launchers, and (via --repair-launchers) the launchers
  # of installed games. HARTMANN_NONINTERACTIVE=1 keeps the installer
  # from prompting, so this is safe to run from the GUI server.
  # NOTE: the installer replaces THIS script file while it runs —
  # keep the code after the installer call to a minimum (bash reads
  # the script incrementally; a long tail could be misread).
  local tmp rc
  tmp="$(mktemp)" || return 1
  echo "Downloading the latest Hartmann Apps installer ..."
  if ! curl -fsSL --max-time 60 "$SITE/batocera/install.sh" -o "$tmp" || [ ! -s "$tmp" ]; then
    echo "ERROR: could not download $SITE/batocera/install.sh" >&2
    echo "Check the console's internet connection and try again." >&2
    rm -f "$tmp"
    return 1
  fi
  echo "Running the installer ..."
  HARTMANN_NONINTERACTIVE=1 bash "$tmp"
  rc=$?
  rm -f "$tmp"
  if [ "$rc" -eq 0 ]; then
    echo "Hartmann Apps is up to date."
  else
    echo "ERROR: the installer exited with status $rc — Hartmann Apps may be only partly updated. Re-running the update (or the curl one-liner) is safe." >&2
  fi
  return "$rc"
}

cmd_store() {
  if chromium_ready; then
    [ -z "${DISPLAY:-}" ] && export DISPLAY=:0
    mkdir -p "$PROFILE_DIR"
    echo "Opening the Hartmann Apps store ..."
    # The flatpak sandbox hides game controllers from Chromium — grant
    # device access so the Gamepad API can see the pad. Idempotent.
    flatpak override --user "$CHROMIUM_ID" --device=all >/dev/null 2>&1 || true
    # --no-sandbox: Batocera runs as root; Chromium refuses to start as root without it.
    flatpak run "$CHROMIUM_ID" --no-sandbox --disable-gpu --disable-dev-shm-usage --user-data-dir="$PROFILE_DIR" --kiosk "$STORE_URL" &
  else
    echo "Chromium is not installed yet, so the store cannot open."
    chromium_ensure || true
  fi
}

# --- Interactive menu ------------------------------------------------------------

menu() {
  local choice id name ver base tag inst st ans action i
  while true; do
    fetch_catalog || return 1
    local ids=() names=() vers=()
    while IFS=$'\t' read -r id name ver base tag; do
      [ -n "$id" ] || continue
      ids+=("$id"); names+=("$name"); vers+=("$ver")
    done < <(catalog_games)

    if [ -t 1 ]; then clear 2>/dev/null || true; fi
    echo "======================================"
    echo " Hartmann Apps — Batocera"
    echo " Games from your Hartmann Apps store"
    echo "======================================"
    if [ "${#ids[@]}" -eq 0 ]; then
      echo " (no games in the catalog right now)"
    else
      for i in "${!ids[@]}"; do
        inst="$(installed_version "${ids[$i]}")"
        st="$(status_for "$inst" "${vers[$i]}")"
        if [ -n "$inst" ]; then
          printf ' %d) %-28s v%s  [installed v%s — %s]\n' "$((i+1))" "${names[$i]}" "${vers[$i]}" "$inst" "$st"
        else
          printf ' %d) %-28s v%s  [%s]\n' "$((i+1))" "${names[$i]}" "${vers[$i]}" "$st"
        fi
      done
    fi
    echo "--------------------------------------"
    echo " C) Chromium check / install"
    echo " S) Open the web store"
    echo " R) Refresh catalog"
    echo " U) Update Hartmann Apps (downloads the latest installer)"
    echo " Q) Quit"
    printf 'Choose a game number or an option: '
    read -r choice || break
    case "$choice" in
      q|Q) echo "Bye."; break ;;
      u|U)
        cmd_self_update || true
        echo "Restarting the menu with the refreshed version ..."
        exec bash "$BIN_DIR/hartmann-apps.sh"
        ;;
      r|R) fetch_catalog || true ;;
      s|S) cmd_store ;;
      c|C) chromium_ensure || true ;;
      ''|*[!0-9]*) echo "Please enter a game number, or C / S / R / Q." ;;
      *)
        local n=$((choice - 1))
        if [ "$n" -lt 0 ] || [ "$n" -ge "${#ids[@]}" ]; then
          echo "No game with that number."
          continue
        fi
        id="${ids[$n]}"; name="${names[$n]}"; ver="${vers[$n]}"
        inst="$(installed_version "$id")"
        st="$(status_for "$inst" "$ver")"
        echo "--------------------------------------"
        printf '%s — catalog v%s, %s\n' "$name" "$ver" "$st"
        echo " I) Install / Update"
        echo " U) Uninstall"
        echo " B) Back"
        printf 'Action: '
        read -r action || break
        case "$action" in
          i|I) cmd_install "$id" ;;
          u|U)
            ans="$(ask "Remove $name completely? [y/N] " 'n')"
            case "$ans" in y|Y|yes|YES) cmd_uninstall "$id" ;; *) echo "Kept $name." ;; esac
            ;;
          *) : ;;
        esac
        ;;
    esac
    printf 'Press Enter to continue... '
    read -r _ || break
  done
}

usage() {
  cat <<EOF
Hartmann Apps for Batocera

  hartmann-apps.sh                  interactive menu
  hartmann-apps.sh --list           list games + install state
  hartmann-apps.sh --install <id>   install or update a game
  hartmann-apps.sh --update <id>    same as --install
  hartmann-apps.sh --uninstall <id> remove a game completely
  hartmann-apps.sh --store          open the web store in Chromium
  hartmann-apps.sh --json           game list + Chromium state as JSON (for the GUI)
  hartmann-apps.sh --install-chromium
                                    install Chromium from Flathub (GUI system app)
  hartmann-apps.sh --repair-launchers
                                    regenerate Ports launchers for installed games
                                    (run by install.sh on every re-run)
  hartmann-apps.sh --self-update    download the latest install.sh from the
                                    live site and run it (non-interactive)
EOF
}

# --- Entry point -------------------------------------------------------------------

case "${1:-}" in
  "")          menu ;;
  --list)      cmd_list ;;
  --install)   [ -n "${2:-}" ] || { echo "Usage: $0 --install <id>" >&2; exit 2; }; cmd_install "$2" ;;
  --update)    [ -n "${2:-}" ] || { echo "Usage: $0 --update <id>" >&2; exit 2; }; cmd_install "$2" ;;
  --uninstall) [ -n "${2:-}" ] || { echo "Usage: $0 --uninstall <id>" >&2; exit 2; }; cmd_uninstall "$2" ;;
  --store)     cmd_store ;;
  --json)      cmd_json ;;
  --install-chromium) cmd_install_chromium ;;
  --repair-launchers) cmd_repair_launchers ;;
  --self-update) cmd_self_update ;;
  -h|--help)   usage ;;
  *)           usage >&2; exit 2 ;;
esac
