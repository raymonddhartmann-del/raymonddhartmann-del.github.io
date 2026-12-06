# Hartmann Apps for Batocera

Play the games from the [Hartmann Apps store](https://raymonddhartmann-del.github.io/store/)
on the Batocera console — installed locally, launched from the Ports menu,
running fullscreen and fully offline. Modeled on how Batocera Unofficial
Add-ons (BUA) works, but everything comes from our own site.

## Install

On the console: **F1 → Applications → XTerm**, then paste:

```bash
curl -L https://raymonddhartmann-del.github.io/batocera/install.sh | bash
```

It's safe to re-run — it just refreshes the menu program and its launcher.

Then restart EmulationStation (or **START → Game Settings → Refresh
Gamelists**) and open **Ports → Hartmann Apps**. The menu lists every game
in the store catalog with its installed state; pick one to install or
update it. Each installed game gets its own Ports entry and launches
straight into the game.

## What it installs

| Piece | Where |
|---|---|
| This installer | (runs from the web, installs the two items below) |
| Menu program | `/userdata/hartmann-apps/bin/hartmann-apps.sh` |
| Menu's Ports launcher | `/userdata/roms/ports/Hartmann Apps.sh` |
| Downloaded games | `/userdata/hartmann-apps/games/<id>/` |
| Installed-version stamps | `/userdata/hartmann-apps/stamps/<id>.version` |
| Cached store catalog | `/userdata/hartmann-apps/catalog.json` |
| Chromium profile (game saves live here) | `/userdata/hartmann-apps/chromium-profile/` |
| Per-game Ports launcher | `/userdata/roms/ports/<Game Name>.sh` |
| Per-game gamelist entry | `/userdata/roms/ports/gamelist.xml` |

Everything lives in `/userdata` — the system partition is never touched,
and the whole setup survives Batocera upgrades.

The menu reads the store's live catalog
(`https://raymonddhartmann-del.github.io/store/catalog.json`), so new
games and new versions appear automatically; a cached copy is kept so
installed games still list correctly offline. Updates work like BUA's:
the menu compares the catalog version against the installed stamp and
flags **UPDATE AVAILABLE**.

Scriptable, too:

```bash
/userdata/hartmann-apps/bin/hartmann-apps.sh --list
/userdata/hartmann-apps/bin/hartmann-apps.sh --install black-knight
/userdata/hartmann-apps/bin/hartmann-apps.sh --uninstall black-knight
/userdata/hartmann-apps/bin/hartmann-apps.sh --store
```

## Chromium / Flatpak note

The games are web apps (single HTML files), so they run in **Chromium**
in kiosk mode against the local copy — that's what makes them work
offline with gamepad support via the Gamepad API. Chromium comes from
Flathub via Flatpak (built into Batocera). The installer offers to
install it if it's missing, the menu can do it later (option **C**), and
a game launcher will remind you if you try to play without it.

One deliberate choice: games launch with a **dedicated Chromium profile**
at `/userdata/hartmann-apps/chromium-profile/`. Game saves live in the
page's local storage, so the profile must persist — don't delete that
folder unless you want to lose save data.

## Uninstall everything

1. Remove the apps folder:
   ```bash
   rm -rf /userdata/hartmann-apps
   ```
2. Remove the Ports launchers it created from `/userdata/roms/ports/`:
   `Hartmann Apps.sh` plus one `<Game Name>.sh` per installed game.
3. Remove the games' entries from `/userdata/roms/ports/gamelist.xml`
   (or delete the file if it only contained Hartmann Apps entries —
   EmulationStation regenerates it).
4. Refresh the gamelists (START → Game Settings → Refresh Gamelists) or
   restart EmulationStation.

Per-game removal without touching the rest: use the menu's Uninstall, or
`hartmann-apps.sh --uninstall <id>` — it removes the game folder, stamp,
Ports launcher, and gamelist entry together.
