#!/usr/bin/env python3
"""Generate the Hartmann Apps store catalog from the canonical version log.

Reads ~/workspace/apps-script/VERSIONS.md (the same log every app deploy
updates) and emits catalog.js (window.CATALOG = {...}) + catalog.json into
this folder. Re-run after any app deploy, then push store/catalog.* with the
rest of the store. App metadata (descriptions, categories) lives here.

External (open-source, not ours) apps live in external_apps.json next to
this script — verified facts (package ID, F-Droid/Play listing, license,
latest version) are maintained there and merged in below, so regeneration
never drops them.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
VERSIONS = Path.home() / "workspace" / "apps-script" / "VERSIONS.md"

APPS = [
    {
        "id": "dashboard",
        "section": "Hartmann Household Dashboard",
        "name": "Household Dashboard",
        "shortName": "Dashboard",
        "tagline": "The whole house at a glance",
        "folder": "../dashboard/",
        "installUrl": "../dashboard/?install=1",
        "icon": "../dashboard/icon-512-v2.png",
        "primaryCategory": "Metrics",
        "categories": ["Metrics", "Lifestyle", "Money"],
        "audience": "Ray + Megan",
        "logNote": "The version log starts at v66 (Dec 3, 2026) — earlier releases predate the log.",
        "description": (
            "One dashboard for the whole Hartmann house, in six tabs. Energy follows both Teslas — "
            "Tessy (2023 Model Y) and Tessica (2022 Model Y) — with live battery, charging state and "
            "climate scenes, home-versus-road charging history and cost, plus solar production, grid "
            "usage and EV charging panels fed automatically by the household's GitHub fetchers. "
            "Finance tracks net worth, assets and liabilities, cashback rewards and the savings goal "
            "from the statement-backed workbook — no bank logins, ever. Health shows each family "
            "member's calories and nutrients, fitness data from watch and scale, and — on Ray's view — "
            "the Kidney Stone Risk Index, a daily 0–100 score built from his urologist's own targets "
            "for oxalate, fluid, citrate, sodium and phosphate. Grocery shows what's still to buy and "
            "what the week cost, Jobs tracks Ray's applications, and Agents shows what Drago, Bubba "
            "and Gemini Spark ran that day, complete with a full version log of every household app."
        ),
    },
    {
        "id": "scanner",
        "section": "Scanner App",
        "name": "Scanner",
        "shortName": "Scanner",
        "tagline": "Photograph it — Gemini logs it",
        "folder": "../scanner/",
        "installUrl": "../scanner/?install=1",
        "icon": "../scanner/icon-512-v2.png",
        "primaryCategory": "Metrics",
        "categories": ["Metrics", "Food & Grocery", "Money"],
        "audience": "Ray + Megan",
        "logNote": "The version log starts at v28 (Dec 3, 2026) — earlier releases predate the log.",
        "description": (
            "The front door for household data. Point the camera at a meal, a grocery item, a bill or "
            "a bank statement and Gemini reads the photo, fills in the form, and files it where it "
            "belongs — meals into the nutrition log with calories, protein, sodium, oxalate, phosphate "
            "and citric acid worked out per dish; bills and statements into the finance workbook, with "
            "statement pages assembled into a single archival PDF in Drive. When Ray or the whole "
            "family is selected, every meal item gets a kidney-target badge that warns before a dish "
            "pushes sodium, oxalate or phosphate toward his daily ceilings. Usual-meals chips re-log "
            "the combinations the family actually eats in one tap, drink quick-adds cover water, "
            "coffee, juice and milk, and up to three drafts can wait on the phone until there's time "
            "to finish them. Everything the Scanner logs is what the Dashboard charts the next morning."
        ),
    },
    {
        "id": "ratings",
        "section": "Hartmann Meal Ratings",
        "name": "Meal Ratings",
        "shortName": "Ratings",
        "tagline": "Rate dinners, find the both-loved ones",
        "folder": "../ratings/",
        "installUrl": "../ratings/?install=1",
        "icon": "../ratings/icon-512-v2.png",
        "primaryCategory": "Lifestyle",
        "categories": ["Lifestyle", "Food & Grocery"],
        "audience": "Ray + Megan + Sylus",
        "logNote": "The version log starts at v10 (Dec 3, 2026) — earlier releases predate the log.",
        "description": (
            "The family's dinner scorecard. Every dinner from the grocery order log that hasn't been "
            "rated yet shows up as a card — with that night's Scanner photo when there is one — and "
            "Ray, Megan and Sylus each record whether they Loved, Liked, thought it was Okay, or "
            "Disliked it. Sylus rates with big face buttons (plus a Didn't eat option), and one-tap "
            "reason chips append notes like 'too spicy' without typing. The ratings matrix shows every "
            "meal and everyone's verdict side by side, split decisions — where Ray and Megan disagree "
            "by two steps or more — get flagged, and the Both Loved shortlist collects the dinners "
            "both adults loved, which is where next week's menu planning starts. A progress ring in "
            "the header tracks how many dinners both Ray and Megan have rated, all on a chalkboard "
            "menu theme with Soci and Philo starring in the loading scene."
        ),
    },
    {
        "id": "agent-text",
        "section": "Hartmann Agent Text",
        "name": "Agent Text",
        "shortName": "Agent Text",
        "tagline": "Text Drago, Bubba & Gemini Spark",
        "folder": "../agent-text/",
        "installUrl": "../agent-text/?install=1",
        "icon": "../agent-text/icon-512-v2.png",
        "primaryCategory": "Agents",
        "categories": ["Agents", "Lifestyle"],
        "audience": "Ray + Megan",
        "logNote": "The version log covers this app from v1 — its complete history is here.",
        "description": (
            "A text-message-style chat between Ray, Megan and the three household agents — Drago, "
            "Bubba and Gemini Spark. Pick who you are, enter your 4-digit PIN, and you're in: send a "
            "message, a question, a handoff between agents, or a piece of knowledge every agent needs "
            "to acknowledge, and watch the presence cards show who's online, typing or asleep. Open "
            "handoffs and pending knowledge acknowledgements sit in a strip at the top so nothing "
            "falls between the agents, an unseen-message badge keeps count, and real push "
            "notifications (paired once per phone with a 6-digit code) mean an agent's reply reaches "
            "you even with the app closed. It's the family's group chat with its AIs — the place to "
            "hand work off, ask for a status, or leave a note the whole trio will pick up."
        ),
    },
    {
        "id": "black-knight",
        "section": "Black Knight Tactics",
        "name": "Black Knight Tactics",
        "shortName": "Black Knight",
        "tagline": "Command the Black Knight in a pocket tactics battle",
        "folder": "../black-knight/",
        "installUrl": "../black-knight/?install=1",
        "icon": "../black-knight/icon-512-v2.png",
        "primaryCategory": "Games",
        "categories": ["Games", "Lifestyle"],
        "audience": "Ray",
        "logNote": "The version log covers this game from v1 — its complete history is here.",
        "description": (
            "A Fire Emblem-lite tactics game built for the house, starring the Black Knight from "
            "Ray's favorite Radiant games. Since v3 it is a full story campaign — The Hollow Crown, "
            "an original four-chapter tale in the spirit of The Sacred Stones: five Stones seal the "
            "Hollow King beneath the continent of Vael, the Empire of Korvath is breaking them one "
            "by one, and the Black Knight — the empire's own former enforcer — has defected to stop "
            "the revival he was used to start. Fight through the Forest Road and the Fort at Dusk, "
            "seize the Shrine of Stones across its river bridge, and face Malachar, the Hollow King, "
            "at the Hollow Altar, with dialogue scenes, a world map, and a party that levels up and "
            "persists between chapters — Bors the lance knight, Wren the archer, Sister Mira the "
            "healer, and Ash the fire mage. Every fight plays out in a Fire Emblem-style side-view "
            "battle scene with humanoid sprites, weapon names and HP bars (scenes can be toggled "
            "off), the weapon triangle and a full forecast decide each combat before you commit, "
            "and the Black Knight carries one Eclipse strike per chapter. The v4 overhaul gives it "
            "a modern HD look — cel-shaded, gradient-lit sprites and terrain, per-chapter mood "
            "lighting, glassy menus, typewriter dialogue and letterboxed battle scenes. The v5 update adds an illustrated eleven-screen Foreword (the 800-year tale of the Stones, and the name the Black Knight was ordered to forget) with a Tale So Far recap on the world map, and rebuilds every map at 10x8 with raised, 3D-looking terrain — hills, peaks, walls, a gated fort, villages to visit, high-ground bonuses and reinforcements. Free Battle mode still "
            "offers any map standalone with best-turns saved. The v6 update adds the house game "
            "standards: full Bluetooth controller support (cursor, menus and End Turn on the pad), "
            "a two-pane landscape layout alongside portrait, and an original built-in soundtrack "
            "(title, map and battle themes plus jingles — no audio files). A private household "
            "game, made for the phone."
        ),
    },
]

CATEGORIES = [
    {"name": "Games", "blurb": "Playable games, built for the house"},
    {"name": "Lifestyle", "blurb": "Running the house, day to day"},
    {"name": "Metrics", "blurb": "Charts, trackers & the numbers that matter"},
    {"name": "Food & Grocery", "blurb": "Meals, shopping & nutrition"},
    {"name": "Money", "blurb": "Bills, statements & net worth"},
    {"name": "Agents", "blurb": "Talk to Drago, Bubba & Gemini Spark"},
    {"name": "Utilities", "blurb": "Open-source tools that earn their place on the phone"},
]

EXTERNAL = HERE / "external_apps.json"


def parse_history(text, section):
    """Pull the version table rows for one ## section out of VERSIONS.md."""
    m = re.search(r"^## " + re.escape(section) + r"\s*$(.*?)(?=^## |\Z)", text, re.M | re.S)
    if not m:
        raise SystemExit(f"section not found: {section}")
    rows = []
    for line in m.group(1).splitlines():
        line = line.strip()
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if len(cells) < 3 or not cells[0].isdigit():
            continue
        rows.append({"version": int(cells[0]), "date": cells[1], "changes": cells[2]})
    rows.sort(key=lambda r: r["version"], reverse=True)
    return rows


def main():
    text = VERSIONS.read_text(encoding="utf-8")
    apps = []
    for meta in APPS:
        history = parse_history(text, meta["section"])
        if not history:
            raise SystemExit(f"no history rows for {meta['section']}")
        app = dict(meta)
        app.pop("section")
        app["origin"] = "house"
        app["history"] = history
        app["latest"] = history[0]
        apps.append(app)
    if EXTERNAL.exists():
        for ext in json.loads(EXTERNAL.read_text(encoding="utf-8")):
            ext = dict(ext)
            ext["origin"] = "external"
            ext["history"] = []
            ext["latest"] = {
                "version": ext["latestVersion"],
                "date": ext["versionDate"],
                "changes": ext["latestNote"],
            }
            apps.append(ext)
    catalog = {"generatedFrom": "apps-script/VERSIONS.md + external_apps.json", "categories": CATEGORIES, "apps": apps}
    (HERE / "catalog.json").write_text(json.dumps(catalog, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    (HERE / "catalog.js").write_text(
        "/* Generated by build_catalog.py from apps-script/VERSIONS.md — do not hand-edit. */\n"
        "window.CATALOG = " + json.dumps(catalog, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    for a in apps:
        if a["origin"] == "external":
            print(f"{a['id']}: EXTERNAL {a['name']} {a['latestVersion']} via {a['sourceName']} ({a['latest']['date']})")
        else:
            print(f"{a['id']}: latest v{a['latest']['version']} ({a['latest']['date']}), {len(a['history'])} versions")
    print("wrote catalog.js + catalog.json")


if __name__ == "__main__":
    sys.exit(main())
