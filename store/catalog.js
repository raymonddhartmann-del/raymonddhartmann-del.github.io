window.CATALOG = {
 "generatedFrom": "apps-script/VERSIONS.md + external_apps.json",
 "categories": [
  {
   "name": "Games",
   "blurb": "Playable games, built for the house"
  },
  {
   "name": "Lifestyle",
   "blurb": "Running the house, day to day"
  },
  {
   "name": "Metrics",
   "blurb": "Charts, trackers & the numbers that matter"
  },
  {
   "name": "Food & Grocery",
   "blurb": "Meals, shopping & nutrition"
  },
  {
   "name": "Money",
   "blurb": "Bills, statements & net worth"
  },
  {
   "name": "Agents",
   "blurb": "Talk to Drago, Bubba & Gemini Spark"
  },
  {
   "name": "Utilities",
   "blurb": "Open-source tools that earn their place on the phone"
  },
  {
   "name": "Dev",
   "blurb": "Sandbox copies \u2014 safe to break, never production"
  }
 ],
 "apps": [
  {
   "id": "dashboard",
   "name": "Household Dashboard",
   "shortName": "Dashboard",
   "tagline": "The whole house at a glance",
   "folder": "../dashboard/",
   "installUrl": "../dashboard/?install=1",
   "icon": "../dashboard/icon-512-v2.png",
   "primaryCategory": "Metrics",
   "categories": [
    "Metrics",
    "Lifestyle",
    "Money"
   ],
   "audience": "Ray + Megan",
   "logNote": "The version log starts at v66 (Dec 3, 2026) \u2014 earlier releases predate the log.",
   "description": "One dashboard for the whole Hartmann house, in six tabs. Energy follows both Teslas \u2014 Tessy (2023 Model Y) and Tessica (2022 Model Y) \u2014 with live battery, charging state and climate scenes, home-versus-road charging history and cost, plus solar production, grid usage and EV charging panels fed automatically by the household's GitHub fetchers. Finance tracks net worth, assets and liabilities, cashback rewards and the savings goal from the statement-backed workbook \u2014 no bank logins, ever. Health shows each family member's calories and nutrients, fitness data from watch and scale, and \u2014 on Ray's view \u2014 the Kidney Stone Risk Index, a daily 0\u2013100 score built from his urologist's own targets for oxalate, fluid, citrate, sodium and phosphate. Grocery shows what's still to buy and what the week cost, Jobs tracks Ray's applications, and Agents shows what Drago, Bubba and Gemini Spark ran that day, complete with a full version log of every household app.",
   "origin": "house",
   "history": [
    {
     "version": 102,
     "date": "2026-12-13",
     "changes": "Bobbing overview agent cards removed (compact team-faces list, avatar editing still reachable via pencil on every row) + every Hub face renders the person's current Agent Text pick from the same artwork source the message app uses (Kit picks merged over Avatars, Avatar Pool artwork read live, built-in library served in payload; external avatar-lib.js tag removed; no initial-letter fallback \u2014 all 13 faces resolve). Deployed by Soci 2026-12-13 ~20:44 EST after Drago export audit cleared (MSG-0966, deploy ordered MSG-0967): Apps Script version 102, existing deployment updated in place, same /exec URL, exactly one active. Index 3,610 lines / Code.gs 1,564 lines verified equal to staged (Index 267,680 B, Code.gs 111,093 B). Sign-in unblocked by Ray's updated saved shared-account password; temp transfer project trashed, temp GCP project shut down, Apps Script API setting restored Off. Drago to verify live (off Mon Dec 14, may wait) and mirror this row into VERSIONS.md on his machine."
    },
    {
     "version": 101,
     "date": "2026-12-13",
     "changes": "Energy Flow Beacon estimate slice: Uses stack gains Beacon server (estimate, violet, part of home usage) between EV charging and Everything else, with legend and insight wording; backend getBeaconEnergy_() reads Drive AI Agent Work/Beacon Solar/beacon-energy.json (BEACON_V101_ENERGY_SLICE marker verified exactly once in live export), energyFlow beacon clamped to usage-EV and otherHome = usage-EV-Beacon floored at 0, pre-Dec-2026 periods null/unchanged. Estimator live on Beacon every 15 min (CPU-history power model 12W idle to 45W full, avg ~12.9W, Dec 2026 partial 0.245 kWh at first run). Beacon slice pending a Dec period: latest Energy period is Oct 2-Nov 1, so no Beacon segment shows until Dec period data lands. Solar Live stale threshold raised 5 to 20 min for the 15-min poller. Canonical fixed/ re-synced byte-identical from live export (Code.gs 74,909 B, Index.html 276,745 B, appsscript.json 390 B); node --check passes Code.gs and extracted Index scripts, div 297/297, button 33/33, v101 tag x2."
    },
    {
     "version": 100,
     "date": "2026-12-13",
     "changes": "Solar Live net-grid fix (final): getSolarLive() treats PVS live.load_kw as net grid flow (+import/-export) \u2014 house = max(0, pv + netGrid), grid = house - pv, plus house_kw/export_kw/import_kw fields and SOLAR_V100_NETGRID audit marker (verified exactly once in live export; v100 tag x2). Chips and diagram now agree by construction: house + export = producing while exporting (correct figures at pv 1.9 kW: house ~1.1, export ~0.8, Panels 36). Canonical fixed/ re-synced byte-identical from live export (Code.gs 73,053 B, Index.html 276,239 B, appsscript.json with oauthScopes); node --check passes both, div 297/297, button 33/33. Known cosmetic: live stale threshold is 5 min vs 15-min poller cadence, so Updated chip often flags stale between polls."
    },
    {
     "version": 99,
     "date": "2026-12-13",
     "changes": "Solar Live grid-consistency attempt: intended net-grid derivation (house = pv + netGrid, grid = load - pv), but live export audit shows deployed getSolarLive is NOT the staged candidate \u2014 it returns poller live.grid_kw directly (double-counts pv: chip Grid exporting 2.7 kW) and load_kw = max(0, raw live.load_kw) = 0.0 house, while diagram derives grid = load - pv = 1.9 kW exporting. Correct figures at pv 1.9: house ~1.1 kW, export ~0.8 kW. v100 staged with SOLAR_V100_NETGRID audit marker; editor must verify marker + absence of 'grid = num(live.grid_kw)' before deploying."
    },
    {
     "version": 98,
     "date": "2026-12-13",
     "changes": "Solar Live mapping fix: getSolarLive() now reads nested latest.json (live.pv_kw, totals.panels) \u2014 live-verified Solar 3.6 kW, Panels 36, Energy renders, Refresh works. Known at v98: Grid chip (exporting 6.2 kW) disagrees with diagram (3.6 kW) and House using reads 0.0 \u2014 PVS consumption meter is net grid flow, not house load; correct derivation (house = pv + netGrid, grid = netGrid) staged for v99. Poller cadence 15 min, so Updated can lag ~15 min normally."
    },
    {
     "version": 97,
     "date": "2026-12-13",
     "changes": "Energy tab: new 'Solar \u2014 Live' section above Production & Usage \u2014 Hartmann-house energy-flow diagram only (text underneath removed at Ray's request; externalized dashboard/solar-flow-lib.js v1.1.0, 34,833 B, commit 65c711b) fed Beacon PVS data via getSolarLive() reading Drive AI Agent Work/Beacon Solar/latest.json, stat chips + Refresh. Shipped as v95, which hung on 'Retrieving data\u2026' (editor transfer dropped 'const pu = d.prodUsage"
    },
    {
     "version": 94,
     "date": "2026-12-10",
     "changes": "HANG FIX \u2014 root cause found: Google HtmlService corrupts large inline payloads (v90 Index 259 KB boots; v91 306 KB / v93 316 KB hang on 'Retrieving data\u2026' with a served-page SyntaxError; local checks all pass). The v90\u2192v91 growth was the inlined avatar artwork library. v94 externalizes AVA_LIB/POOL_LIB/AVA_ANIM to dashboard/avatar-lib.js on GitHub Pages (43,862 B, live-verified byte-exact), loaded in head beside the Chart.js fallback, with empty-lib fallbacks degrading to monogram avatars if the external load fails. Index drops 315,923 \u2192 273,488 B. Client hardening: null-data guard + 20 s watchdog with Retry in loadDashboard. Code.gs unchanged from v93 canonical (70,903 B). Proven in ZZ sandboxes (MinusLib + ExternalLib boot, Energy/KPIs render, reload repeats) before production. Transfer: 8 surgical editor edits (Drive files update blocked, 403 drive.scripts scope); export audit vs candidate \u2014 Code.gs byte-identical, Index only 4 harmless editor auto-indent diffs. Deployed Version 94 on existing deployment 2026-12-10 22:25 EST, exactly one active, /exec unchanged. Live-checked: boots past 'Retrieving data', Energy KPIs/charts render, Agents overview real avatar images, v94 tag, reload boots again. Standing rule: keep HtmlService payloads under ~260 KB, ~300 KB hard ceiling. Agents-tab redesign build gate now OPEN."
    },
    {
     "version": 93,
     "date": "2026-12-06",
     "changes": "Chart.js resilience + brand-kit Agents tab (Ray via Workforce HQ chat): (1) Hang fix \u2014 the main script no longer dies when Chart.js fails to load: Chart87 extends a no-op stand-in when window.Chart is missing, plugin registration is conditional, mkChart() returns null without Chart \u2014 charts degrade, data still loads (hardens the app when Chart.js cannot load at all, e.g. a CDN-blocking network; proven in a headless harness with the CDN blocked \u2014 but see the outcome note at the end of this entry). (2) Agents tab reads faces from the brand Kit tab in the Agent Text sheet (kitPicks_) with canonical name merging (canonAgent_ \u2014 'Gemini Spark'/'Spark' etc. become one card), purged-name activity rows filtered under both name forms, and the full avatar library restored (real faces for Soci/Flame/Aqua plus the AVA_ANIM block). (3) Brand-kit editor: a pencil button on each Agents-overview card opens a picker of that person's kit faces + the shared pool; saveKitAvatar writes the choice back to the Kit tab. Deployed as Version 93, 2026-12-06 17:15 EST, same /exec URL, one active deployment. Transfer: surgical editor edits; export audit by the building team \u2014 Code.gs zero-diff, Index content-verified (library regions semantically identical), node --check passed on both, harness boot test passed on the exact deployed bytes. OUTCOME: v93 hung on 'Retrieving data\u2026' in production exactly like v91/v92 (verified by Drago in two browsers, 17:36\u201317:46 EST); Drago rolled the deployment back to Version 90 at ~17:48 EST and verified it rendering. The v93 code remains saved in the production editor. The served-page fault behind all three hangs is still open \u2014 Drago's sandbox probe continues from the preserved v92 export."
    },
    {
     "version": 92,
     "date": "2026-12-06",
     "changes": "Same project board plus a self-hosted Chart.js fallback (window.Chart"
    },
    {
     "version": 91,
     "date": "2026-12-06",
     "changes": "Agents-tab project board (spec approved by Ray via main chat): compact project list \u2014 status dot, project name, version, overlapping avatar chips (picks read live from the Agent Text sheet's Avatars tab), last-active \u2014 plus a per-project kanban (Live/Released \u00b7 In Development \u00b7 Docket \u00b7 Parked) for Household Dashboard, Scanner, Meal Ratings, Agent Text, Agent Workforce Manager, Black Knight Tactics. Code.gs: getAgentsData also reads the Avatars tab (avatarPicks) and Handoffs (header-mapped Project tag, alias/inputs fallback). Transfer: exact chunk relay after the first attempt was rejected by the export audit; final export audit 0-diff on both files, node --check passed. Deployed as Version 91 at 08:36 EST \u2014 the app hung on 'Retrieving data\u2026' for everyone (the served page's main script failed to parse; every local check had passed). Rolled back to Version 90 at 09:48 EST."
    },
    {
     "version": 90,
     "date": "2026-12-05",
     "changes": "Backend prep for the workbook cleanup (Ray via main chat): in Code.gs, all four dashSheet lookups (getEnergyData, getGroceryData, getExpensesData, getFitnessData) now try the new tab name first with fallback \u2014 ss.getSheetByName('App Data')"
    },
    {
     "version": 89,
     "date": "2026-12-05",
     "changes": "Old EV Charging Model Y panel REMOVED (Ray, Dec 5: the combined scene replaces it \u2014 v88 had added it alongside by misunderstanding). The 30-line panel block (640x250 SVG, myg4) is deleted from the EV Charging section; the section now opens directly with the Cybertruck + Aptera combined scene, followed by the usual charging panels. The now-unused .ev-flow CSS remains in place (harmless). Transfer: regex Find & Replace deletion + tag bump in the editor; export audit 0-diff, node --check passed. Verified live: v89 tag; Model Y panel gone; combined scene leads the section; Home vs Road / Cost per Week / Energy per Day / Heat Map panels intact; Cars and Health normal."
    },
    {
     "version": 88,
     "date": "2026-12-05",
     "changes": "EV Charging scenes (Ray, Dec 5): (1) the EV Charging panel's Model Y scene \u2014 car unchanged \u2014 loses its three traveling dots; the cable now carries the same dashed neon-green flow with a soft green under-glow as the car scenes (.ev-flow). (2) NEW combined scene panel directly below it: stainless Cybertruck (C1 Stainless, proportions measured from Ray's photo, tonneau bed, dashed neon cable charge) beside a Lunar Silver Aptera (A1) turned to face the truck, solar-charged \u2014 dark photovoltaic panels over canopy/hood/tail deck, sun with rotating rays and dashed amber beams, no plug. Both designs iterated through nine in-chat render rounds and approved by Ray before building. Transfer: five surgical Find & Replace edits in the editor (CSS, cable, dot deletion, 60-line scene insert, tag) \u2014 export audit 0-diff on first pass, node --check passed on the exported files. Verified live: v88 tag; Model Y cable flowing dashed with no dots; combined scene renders as designed; Cars section and Health tab normal."
    },
    {
     "version": 87,
     "date": "2026-12-04",
     "changes": "Chart styling + car paint (all picked by Ray from in-chat renders, Dec 4): a Chart87 restyle engine wraps every chart \u2014 Render 1 Gradient Bars for plain bar charts (vertical gradient in the tab color, dashed light gridlines, no chart border); Render 4 Combo Done Right for bar+average/guide charts (single bar series quiets to grey-blue gradient, trend line bold with white-ringed points, dashed guide untouched; nutrition meal-type stacks keep their colors, gradient-ized, since the colors are the legend); Render 3 Smooth Area Line for pure line charts (smooth curve, gradient wash underneath, ringed points); Render 7 Donut Deluxe for donuts/pies (thicker ring, white segment gaps, hover pop) with centered headline numbers \u2014 Assets total ($370,837, 'ASSETS'), Rewards earned ($9,679), Jobs status total (106, 'ROLES'), Agents jobs total ('JOBS'). Car paint on the EXISTING scenes only (same friendly faces, treaded tires, Tesla T): Tessy = T1 Showroom Gloss (metallic blue body gradient + glass sheen), Tessica = W2 Glacier Silver (liquid-metal silver gradient, icy glass); charging scene's cable gains the G1 Neon Night treatment \u2014 a dashed neon-green line flowing over the grey cable with a soft green under-glow (Ray: dashed, not dotted). Code.gs unchanged. Transfer: chunk relay (125-line halves) with tail checks; the pre-deploy export audit caught 7 transcription mutations (16 watermark URLs in thumbnail form incl. one mistyped Drive ID with a doubled segment, a duplicated CSS line, a harmonized 'From grid' label, a missing closing brace on the spending-pie options, if (keys.length) for if (explorerChart), and the Jobs fit chart reading workTypeCounts) \u2014 all fixed via anchored Find & Replace, re-audit 0-diff, node --check passed on the exported script before deploy. Verified live: v87 tag, both cars in new paint (asleep, 72%/69%), gradient bars + dashed gridlines, smooth wash lines, all three center-number donuts, Energy Flow labels read 'From solar / From grid'. Not yet observed live: the dashed neon charging flow \u2014 both cars were asleep at verify; it shows the first time a car charges."
    },
    {
     "version": 86,
     "date": "2026-12-04",
     "changes": "Nav redesign (Ray's pick: design D with E's shimmer): the tab toggle is now six raised cards \u2014 icon over label, square corners, colored top border in each tab's color \u2014 wrapping to two rows of three on phones, no side scrolling; the active card fills with an animated shimmer gradient in the tab's color. Square corners everywhere: app frame, panels, KPI cards, section titles/blocks, segmented bars, loading box and agent cards; the frame's solid border is now an animated shimmer ring in the active tab's color. Background prefetch: after the first tab loads, the other five load staggered in the background, so tab switches are near-instant (verified live \u2014 no loading screen on any first visit after the first tab). Loading progress bar snaps to 100% just before content renders. Phone fix: the Jobs status bar and Agents filter bar wrap on narrow screens (wrap-mid) instead of squeezing. Tesla climate from last-known data: when a car is asleep, climate state now comes from its last check-in that had climate data (Code.gs climSrc/climateStale) \u2014 the car panel gains a 'Climate \u00b7 Cooling/Heating \u00b7 last known' pill and the bullet reads 'Climate was cooling/heating at her last check-in'; no climate readings exist in the sheet yet, so this lights up after the first poll that catches a car awake with climate on and then asleep. Trends averages investigation: controlled post-deploy test \u2014 Ray's Calories/Sodium/Sugar/Fluid averages on first load vs after a Megan\u2192Ray round-trip matched exactly (1,976 kcal, 1,972 mg, 94 g, 102 fl oz across 7 days), so there is no re-render bug; the difference Ray saw at the v77 check was Dec 4's numbers still changing while he was logging that day's meals. Transfer note: the first transfer attempt saved condensed reconstructions (discarded, never deployed; live v85 untouched) and the redo relay initially dropped Code.gs's final line (the file's last line has no trailing newline, so wc undercounted it) \u2014 caught by the export audit, fixed, audit 0-diff both files before deploy."
    },
    {
     "version": 85,
     "date": "2026-12-04",
     "changes": "Two phone fixes from Ray's screenshots: (1) the Kidney Stone Monitoring selector clipped its long labels ('Phosphate', 'Citric Acid') in a single row on mobile \u2014 it now uses the wrapping slanted-segment bar (segwrap + slant, same as the Nutrient Explorer), rendering 3 + 2 rows with all labels legible; verified live including Phosphate/Sugar clicks refreshing the table and unit header. (2) The 'Fitness device data is Ray's\u2026' caption between the Health person bar and the Today/Trends bar is removed \u2014 the two bars now sit directly on top of each other."
    },
    {
     "version": 84,
     "date": "2026-12-04",
     "changes": "Loading progress bar (Ray's request, both places): a thin blue-gradient progress bar now sits under the 'Retrieving data\u2026' caption in every loading box (initial static box + per-tab boxes via loaderHtml/LD_PROG), easing toward 90% over ~7s while data loads \u2014 all existing loading animations (per-tab scenes, bouncing dots, icon ticker) untouched. The PWA launcher splashes got the matching treatment the same evening (fill over the 1.8s forward window, launcher v11). Verified live: bar caught mid-fill (~45\u201350%) on first load and (~30%) on the Grocery tab load; data rendered normally on both."
    },
    {
     "version": 83,
     "date": "2026-12-04",
     "changes": "Fix for v82: the Risk Index note's font-family no longer quotes the font name (Georgia,serif), so the page script parses and the app loads again. Verified live end-to-end after deploy: app loads; Jobs bars filter on click (Megan 37 active; Applied filters to 20 applied); Health bars, Trends view, Nutrient Explorer slanted segments and Kidney selector render; formula note shows under the Risk Index chart; Megan's view gates to Nutrition-only as designed; Agents bar renders; Version Log panel is solid white. Process change from this incident: extracting the script and running node --check is now a mandatory pre-deploy gate (AGENTS.md)."
    },
    {
     "version": 82,
     "date": "2026-12-04",
     "changes": "Segmented filter bars (diagonal-cut segments, full page width) replace the pill filters: Jobs \u2014 person bar (Ray"
    },
    {
     "version": 81,
     "date": "2026-12-04",
     "changes": "Driving scene gains the climate tint: the driving branch now includes the climGrad gradient in its defs and the climTint windshield overlay (blue cooling / orange heating), matching the charging scene's treatment from v80. The climate bullet already showed while driving; only the glass was missing. Ray asked whether the climate animation covered driving and approved adding it."
    },
    {
     "version": 80,
     "date": "2026-12-04",
     "changes": "Climate-control car scenes (Ray's idea, previewed and approved): the Tesla fetcher now captures climate_state (commit a424803) into new Tesla tab columns (Climate On / Inside / Outside / Set temps), Code.gs derives climateOn + mode (setpoint vs cabin temp, season as tiebreaker) and passes cabin/set temps in \u00b0F; a parked car with climate running gets the new scene \u2014 blue cooling windshield (light sweep, frost sparkles, cold wisps) or orange heating windshield (defroster arcs, warm glow, roof heat shimmer) \u2014 plus a 'Climate \u00b7 Cooling/Heating' pill and a climate bullet; a charging car with climate on gets the tinted windshield over the charging scene. NOTE: not yet seen live \u2014 Tesla polling is down (refresh-token rotation outage) until Ray re-grants; scenes verified via the approved preview + code audit."
    },
    {
     "version": 79,
     "date": "2026-12-04",
     "changes": "Bug fix + Oxalate labels: on stacked bar charts the 7-day avg line was stacking on top of the Daily guide line (Sodium chart drew it at ~3,900 instead of ~1,900) \u2014 avgDs/avgDs2 now use stack 'avg7' and guideDs stack 'guide', so each line draws at face value. Oxalate chart: the v78 line swap is reverted (7-day avg and 'Unbound oxalate' lines both back) and each bar now carries a label above it with that day's theoretically unbound oxalate (e.g. '0 mg unbound'), drawn by a small chart plugin (shown when \u226431 days are displayed), with a one-line note under the chart defining it."
    },
    {
     "version": 78,
     "date": "2026-12-04",
     "changes": "Risk Index polish (Ray's requests): formula Note added above the Risk Index insights strip (five components, point weights, unbound = max(0, oxalate \u2212 0.6 \u00d7 calcium) per sitting, partial-day and dashed-line rules); risk bands darkened to mid-tones (0.16/0.18/0.16 opacity); the line segment into today's point is dashed while the day is in progress (only when the last point is today). Oxalate chart: the 7-day average line is replaced by the 'Theoretically unbound' line (same per-sitting calcium/oxalate series)."
    },
    {
     "version": 77,
     "date": "2026-12-04",
     "changes": "Kidney Stone Risk Index (Health, Ray view only): new backend computation in getNutrition_ \u2014 per-occasion calcium binding (unbound oxalate = max(0, oxalate \u2212 0.6 \u00d7 calcium) per meal sitting, summed daily) plus a 0\u2013100 daily risk index from Nov 30, 2026 only (Nov 28\u201329 excluded, fluid under-logged) scoring unbound oxalate 35, fluid 25, citrate 15, sodium 15, phosphate 10 against Ray's guides. New full-width f15 line chart with green/amber/red risk bands, 7-day average line, hollow markers on partial-logging days (<1,200 kcal), and an insights strip naming the day's index, band, top driver in plain words, unbound oxalate and partial-logging warnings. Oxalate chart gains an 'Unbound oxalate' series. Verified live: Nov 30 = 10.9, Dec 1 = 13.6, Dec 2 = 12.3, Dec 3 = 11.5, Dec 4 = 26.1 (partial, hollow)."
    },
    {
     "version": 76,
     "date": "2026-12-04",
     "changes": "Desktop layout for three tabs: Health Today \u2014 heart monitor card spans full width, Daily Calories beside Macronutrients, meal cards in a left column with Fluid and Today's Nutrients in a right column (\u22651100px only); Agents Overview \u2014 agent cards stacked in a left rail, Jobs by Agent stacked above Active vs. Inactive on the right; Finance \u2014 Asset Composition beside Assets vs Liabilities, Savings Goal beside Retirement Accounts Over Time, Cashback by Quarter beside Lifetime Earned by Source."
    },
    {
     "version": 75,
     "date": "2026-12-04",
     "changes": "Energy layout: battery level + battery health mini charts embedded in each car tile (standalone Battery Level and Battery Health panels removed); Charging \u2014 Home vs Road moved into the EV Charging section, sharing a row with EV Charging Cost per Week; EV Charging Energy per Day widened to full width; Production & Usage section moved below EV Charging; wheel rims removed from the car scenes \u2014 plain treaded tires in every state, driving scene keeps its animated front tread."
    },
    {
     "version": 74,
     "date": "2026-12-04",
     "changes": "Cars layout (Ray's request from his desktop screenshot): the two Tesla panels in 'The Cars' section now sit side by side in the two-column panel grid on wide screens (stacking again under 820px) instead of full-width rows \u2014 carPanelHtml drops its panel-wide span and teslaSectionHtml wraps the panels in .panel-grid. Car artwork capped at 400px wide and centered (.sec-cars .panel-body svg) so the scenes no longer dwarf the rest of the Energy tab. Version tag bumped to v74."
    },
    {
     "version": 73,
     "date": "2026-12-04",
     "changes": "Fix (Ray reported): the Grocery List panel rendered with a transparent container \u2014 the desktop section-block CSS strips panel backgrounds, and the .sec-g-list section (new in v71) never got the scoped override that v70 added for Scripts and Cars. Added .sec-g-list rules restoring the solid white panel background + shadow, with a light green header gradient matching the Grocery theme. Version tag bumped to v73."
    },
    {
     "version": 72,
     "date": "2026-12-04",
     "changes": "Grocery List panel simplified at Ray's request: Meal Ingredients panel removed; already-ordered Household Additions no longer shown (only the 21 still-waiting items). Version tags added to all loading screens (initial + per-tab): 'v72 Released 12/4/26', bottom right. Agents tab: new App Version Log scrollable table (this log)."
    },
    {
     "version": 71,
     "date": "2026-12-04",
     "changes": "Grocery tab gains a Grocery List section at the very top (above Spending), rendered live from the Grocery Order Config 'Grocery List' tab: 'Household Additions \u2014 Ray & Megan' panel (all items; ordered dimmed with green \u2713 ordered <date> tags) and 'Meal Ingredients \u2014 Week of <newest week>' panel for the newest week group only. Backend: getGroceryData parses the sheet's two sections into groceryList {household, weeklyWeek, weekly}."
    },
    {
     "version": 70,
     "date": "2026-12-03",
     "changes": "Expenses tab renamed Finance (nav label + 'Household Finance Dashboard' title; internal key unchanged). Solid panel backgrounds restored for the Agents Scripts table and Energy Cars panels (section-block CSS was stripping them). Agent avatar cards at the top of the Agents Overview (Drago = Dragonite, Bubba = Keeshond, Gemini Spark = Pikachu; animated at work when active that day, sleeping otherwise). ALL tables capped at ~5 rows (220px) with vertical scroll and sticky headers. Grocery: Weekly Bill merges multi-order weeks in the backend (week of 2026-11-29 = one $193.93 bar); 'Nutrition per Day' section removed; Cost per Day is Dinner-dataset only."
    },
    {
     "version": 69,
     "date": "2026-12-03",
     "changes": "Sleeping/offline Teslas now show last known data instead of blanks: the dashboard falls back to each car's newest snapshot row that has a battery reading for battery %, charge limit, range and odometer, adds a 'Last known battery at NN% \u2014 charge limit NN%' bullet and a closing 'Readings from her last check-in, <date time>' bullet. (Tessica has never been caught online since monitoring began, so she still shows no reading.)"
    },
    {
     "version": 68,
     "date": "2026-12-03",
     "changes": "Per-tab loading animations on all six tabs, each with a 'Retrieving data' caption and bouncing dots: Energy \u2014 silver Roadster barrel-rolling over the parked cars off a ramp; Grocery \u2014 cart rolling while an apple, milk carton and carrot drop in; Finance \u2014 piggy bank wiggling as gold $ coins drop in; Health \u2014 water glass filling with rising bubbles, draining, refilling; Jobs \u2014 envelope swooping into a mailbox, red flag pops up; Agents \u2014 three mini robot heads bobbing in sequence with blinking antenna lights."
    },
    {
     "version": 67,
     "date": "2026-12-03",
     "changes": "Agents tab: GitHub Actions usage chart ('GitHub Actions Usage \u2014 Est. Minutes per Day', stacked bars, last 30 days, Energy fetch vs Tesla poll) placed above the Scripts table, fed by a new 'GitHub Usage' tab in the Agent Jobs workbook that the daily watchdog fills (per-day runs + estimated minutes per workflow). Scripts section: Tesla row gains the cost label 'Cost per poll: 3\u20135 data requests \u2248 $0.006\u2013$0.010 at Tesla's $0.002/request data rate \u2014 covered by the $10 monthly credit.'"
    },
    {
     "version": 66,
     "date": "2026-12-03",
     "changes": "Energy tab: new 'The Cars' section at the very top. Per-car panels for Tessy (2023) and Tessica (2022) with front-on Model Y scenes by state (asleep = blindfold + Zs; charging = energy flowing into the charge port; parked = glancing eyes; driving = surging toward viewer), battery rings green for both cars, insight bullets instead of stat cards. New charts: 'Battery Level \u2014 Daily Snapshots (%)' (last reading per day, 14 days) and 'Charging \u2014 Home vs Road by Month (kWh)'. Backend reads the Energy workbook's Tesla + Tesla Charging tabs."
    }
   ],
   "latest": {
    "version": 102,
    "date": "2026-12-13",
    "changes": "Bobbing overview agent cards removed (compact team-faces list, avatar editing still reachable via pencil on every row) + every Hub face renders the person's current Agent Text pick from the same artwork source the message app uses (Kit picks merged over Avatars, Avatar Pool artwork read live, built-in library served in payload; external avatar-lib.js tag removed; no initial-letter fallback \u2014 all 13 faces resolve). Deployed by Soci 2026-12-13 ~20:44 EST after Drago export audit cleared (MSG-0966, deploy ordered MSG-0967): Apps Script version 102, existing deployment updated in place, same /exec URL, exactly one active. Index 3,610 lines / Code.gs 1,564 lines verified equal to staged (Index 267,680 B, Code.gs 111,093 B). Sign-in unblocked by Ray's updated saved shared-account password; temp transfer project trashed, temp GCP project shut down, Apps Script API setting restored Off. Drago to verify live (off Mon Dec 14, may wait) and mirror this row into VERSIONS.md on his machine."
   }
  },
  {
   "id": "scanner",
   "name": "Scanner",
   "shortName": "Scanner",
   "tagline": "Photograph it \u2014 Gemini logs it",
   "folder": "../scanner/",
   "installUrl": "../scanner/?install=1",
   "icon": "../scanner/icon-512-v2.png",
   "primaryCategory": "Metrics",
   "categories": [
    "Metrics",
    "Food & Grocery",
    "Money"
   ],
   "audience": "Ray + Megan",
   "logNote": "The version log starts at v28 (Dec 3, 2026) \u2014 earlier releases predate the log.",
   "description": "The front door for household data. Point the camera at a meal, a grocery item, a bill or a bank statement and Gemini reads the photo, fills in the form, and files it where it belongs \u2014 meals into the nutrition log with calories, protein, sodium, oxalate, phosphate and citric acid worked out per dish; bills and statements into the finance workbook, with statement pages assembled into a single archival PDF in Drive. When Ray or the whole family is selected, every meal item gets a kidney-target badge that warns before a dish pushes sodium, oxalate or phosphate toward his daily ceilings. Usual-meals chips re-log the combinations the family actually eats in one tap, drink quick-adds cover water, coffee, juice and milk, and up to three drafts can wait on the phone until there's time to finish them. Everything the Scanner logs is what the Dashboard charts the next morning.",
   "origin": "house",
   "history": [
    {
     "version": 34,
     "date": "2026-12-05",
     "changes": "Statement-mode PDF generation (Code.gs): statement pages are assembled into ONE PDF via a temporary Google Doc (one image per page, scaled to fit, exported as PDF, temp Doc trashed) and filed in Account Statements as the archival record \u2014 named from the extracted data (\"Statement - <institution> <account> (<statement date> - <period end>).pdf\", timestamp fallback). Loose page images are no longer filed for statements; Bill mode unchanged; figures still log to Bills & Statements. New helpers makeStatementPdf_ / statementPdfName_. DocumentApp scope consented by the owner at transfer. Export audit 0-diff; node --check passed. Verified live end-to-end with a fake test statement: PDF created with the exact expected name, opened and confirmed to hold the page image, no loose .jpg added; test PDF and test sheet row cleaned up after."
    },
    {
     "version": 33,
     "date": "2026-12-05",
     "changes": "Liquid Chrome theme (Ray picked it from 5 in-chat renders): (1) animated metallic border \u2014 a fixed #chromeFrame ring around the screen edges with a slowly rotating chrome conic gradient (chromeSpin 6s), masked to the ring like the Dashboard frame. (2) Full chrome restyle via appended override CSS: silvery gradient page background, light chrome header band with dark text (replaces the dark blue hero), white-to-silver gradient cards with inset highlight, chrome icon buttons, translucent white mode/person/chip surfaces, steel progress bar. Kept intact: the per-mode shimmer colors (Meal blue / Bill amber / Statement violet verified live by switching modes), green Save shimmer, kidney badge colors, all v32 layout. CSS-only + one frame div; Code.gs untouched. Transfer: 3 surgical editor edits; export audit 0-diff, node --check passed. Verified live: v33 tag; rotating chrome ring observed moving; chrome look throughout; text-only read renders correctly with badges; nothing saved."
    },
    {
     "version": 32,
     "date": "2026-12-05",
     "changes": "Condensed confirm form + slimmer buttons (Ray, Dec 5, from in-chat mocks): (1) Meal item forms rebuilt \u2014 Dish and Main ingredients stay full width; the 10 key nutrients (calories, protein, carbs, sugar, fat, sodium, oxalate, phosphate, citric acid, fluid) render in a 3-column grid of slim boxes with short labels; the other 13 nutrients tuck behind a per-item 'Show all nutrients (13 more)' expander (toggleMicros) in the same grid; Notes full width last. All inputs slimmed (padding 7px 9px, min-height 36px; grid inputs 31px). Serving box and kidney badges unchanged; save/serving-rescale logic untouched (fields still keyed by data-f). (2) The results form (#formCard) moved inside Card 1 directly ABOVE the Usual meals / Frequent items / Drinks chips, so a finished read lands above the chips (existing scrollIntoView brings it into view). (3) Top buttons slimmed: base button padding 18px 20px -> 12px 16px, font 19px -> 17px, min-width 180px -> 150px; mode buttons padding 14px -> 10px; photo/barcode icon buttons 58px -> 48px; person buttons padding 12px 16px -> 9px 13px. Shimmer colors unchanged. Transfer: 11 surgical editor edits; export audit 0-diff, node --check passed. Verified live: v32 tag; slimmer top; form above chips; 3-col grid with correct values; expander opens/hides per item; badges correct (amber sodium/phosphate on grilled cheese, green on orange juice); nothing saved."
    },
    {
     "version": 31,
     "date": "2026-12-05",
     "changes": "Five approved improvements + per-selection button shimmer (Ray, Dec 4): (1) Usual meals \u2014 Code.gs getUsualMeals groups the Meals log into sittings; combos of 2+ dishes recurring 2+ times appear as one-tap chips that re-log the whole meal; frequent-item chips now also show kcal. (2) Kidney-Target Badges \u2014 per-item badges on the confirm form vs Ray's daily ceilings (oxalate/sodium/phosphate amber/red thresholds; green 'Within your kidney targets' only when a value is known and none reach amber), shown when Ray or Whole Family is selected. (3) Drink Quick-Add \u2014 preset drink chips (Water 12/20 oz, Coffee, Orange juice, Milk) that ride the picks shortcut straight to the confirm form. (4) Multi-page affordance \u2014 photo thumbs get page-number badges, a dashed 'Add photo/page' tile, and a hint line in bill/statement modes that every page gets filed. (5) Drafts \u2014 localStorage drafts (up to 3) with Save draft buttons on both cards, resume/delete list; hides itself if storage is unavailable. Buttons pop: mode buttons and the Send button shimmer in the selected mode's color (Meal blue, Bill amber, Statement violet), Save shimmers green, selected person/frequent chips shimmer blue, all buttons get a soft shadow and press-down scale. Verified live: v31 tag, mode shimmer colors switch, drinks + frequent chips with kcal, two Usual-meals combos listed, kidney badges correct on a text-only test read (amber sodium/phosphate on a grilled cheese; green on orange juice), Drafts card hidden when empty; nothing saved during verification."
    },
    {
     "version": 30,
     "date": "2026-12-04",
     "changes": "Loading progress bar (Ray's request): a slim 4px blue-gradient bar fixed across the top of the screen now runs while Gemini reads (hooked into setSending) and while an entry saves (setProg in save()'s start + both handlers), easing toward 90% over ~8s and disappearing when the read/save completes; the flashing Send button and all other behavior untouched. Verified live with a text-only read test (bar caught at ~26% mid-read; confirm form rendered; nothing saved)."
    },
    {
     "version": 29,
     "date": "2026-12-04",
     "changes": "Version tag added: 'v29 Released 12/4/26', small grey text fixed at the bottom right of the main screen (Scanner has no loading screen, so the tag lives on the screen itself)."
    },
    {
     "version": 28,
     "date": "2026-12-03",
     "changes": "While a Gemini read is in flight, the Send button flashes (gemflash animation) and its label switches to '\u2728 Sending to Gemini\u2026', driven by setSending(on)."
    }
   ],
   "latest": {
    "version": 34,
    "date": "2026-12-05",
    "changes": "Statement-mode PDF generation (Code.gs): statement pages are assembled into ONE PDF via a temporary Google Doc (one image per page, scaled to fit, exported as PDF, temp Doc trashed) and filed in Account Statements as the archival record \u2014 named from the extracted data (\"Statement - <institution> <account> (<statement date> - <period end>).pdf\", timestamp fallback). Loose page images are no longer filed for statements; Bill mode unchanged; figures still log to Bills & Statements. New helpers makeStatementPdf_ / statementPdfName_. DocumentApp scope consented by the owner at transfer. Export audit 0-diff; node --check passed. Verified live end-to-end with a fake test statement: PDF created with the exact expected name, opened and confirmed to hold the page image, no loose .jpg added; test PDF and test sheet row cleaned up after."
   }
  },
  {
   "id": "ratings",
   "name": "Meal Ratings",
   "shortName": "Ratings",
   "tagline": "Rate dinners, find the both-loved ones",
   "folder": "../ratings/",
   "installUrl": "../ratings/?install=1",
   "icon": "../ratings/icon-512-v2.png",
   "primaryCategory": "Lifestyle",
   "categories": [
    "Lifestyle",
    "Food & Grocery"
   ],
   "audience": "Ray + Megan + Sylus",
   "logNote": "The version log starts at v10 (Dec 3, 2026) \u2014 earlier releases predate the log.",
   "description": "The family's dinner scorecard. Every dinner from the grocery order log that hasn't been rated yet shows up as a card \u2014 with that night's Scanner photo when there is one \u2014 and Ray, Megan and Sylus each record whether they Loved, Liked, thought it was Okay, or Disliked it. Sylus rates with big face buttons (plus a Didn't eat option), and one-tap reason chips append notes like 'too spicy' without typing. The ratings matrix shows every meal and everyone's verdict side by side, split decisions \u2014 where Ray and Megan disagree by two steps or more \u2014 get flagged, and the Both Loved shortlist collects the dinners both adults loved, which is where next week's menu planning starts. A progress ring in the header tracks how many dinners both Ray and Megan have rated, all on a chalkboard menu theme with Soci and Philo starring in the loading scene.",
   "origin": "house",
   "history": [
    {
     "version": 18,
     "date": "2026-12-05",
     "changes": "Final chalk contrast fix: .mtx-meal color to chalk white so matrix meal names read clearly on the dark table. One-line CSS addition + tag bump; tag balance 64/64. Verified live: matrix names bright, all 7 meals, To rate view unchanged and readable. Chalkboard theme complete."
    },
    {
     "version": 17,
     "date": "2026-12-05",
     "changes": "Chalk contrast fix for v16: appended CSS \u2014 meal titles chalk white (.meal-title), meta pills/tags lightened, rating table dark translucent (was white) with subtle zebra rows, person names chalk white (.person-id), card-top divider softened. Transfer: 2 surgical editor edits; tag balance 64/64. Verified live: titles bright and readable, rating panel dark with clearly readable dashed rate buttons and light person names, bars horizontal, matrix renders all 7 meals. One spot remained: matrix meal-name cells still dark navy \u2014 fixed in v18."
    },
    {
     "version": 16,
     "date": "2026-12-05",
     "changes": "Chalkboard Menu theme (Ray picked it from 10 in-chat renders across two rounds): (1) animated border \u2014 a fixed #chalkFrame ring with a slowly rotating chalk-toned conic gradient (chalkSpin 10s), masked to the ring like the Dashboard frame. (2) Chalkboard restyle via appended override CSS: dark slate-green board background (honeycomb removed), dark header with a dashed chalk underline, translucent dark meal cards and matrix wrap, segmented bars become dashed chalk outlines with a translucent active segment, rate buttons become chalk-dashed outlines (selected sentiments keep their shimmer colors), Sylus face buttons on translucent discs, dark search box. Keeshond loader unchanged (white card on the dark board). CSS-only + one frame div; Code.gs untouched. Transfer: 3 surgical editor edits; tag balance verified 64/64 and the three bar closers spot-read (v14 check). Verified live: v16 tag; ring drift observed; bars horizontal; matrix readable with colored sentiment pills; Both loved renders. Two low-contrast spots noted at verify (meal titles dark navy on the dark cards; rate-button labels pale on the still-white rating table) \u2014 fixed in v17."
    },
    {
     "version": 15,
     "date": "2026-12-04",
     "changes": "FIX for v14 (deployed broken, confirmed by Ray's phone screenshot): the v14 transfer had blanked three closing </div> lines (view-tabs bar, filter bar, search box) in the editor copy \u2014 the lines became blank rather than deleted, so line counts and tail checks passed while the filter bar, search, meal list, and matrix ended up nested inside the tabs bar's flex container (tall vertical strips, squeezed column, matrix/shortlist never displayed). v15 restores the three tags; editor tag-balance counts verified before deploy (</div> 60 \u2192 63, matching canonical; <div 63, <button 17). Deployed as Version 15 and live-verified in all three views: view tabs and filter row render as horizontal segmented bars, meal cards full width, matrix table on its solid white card (7 rows), Both loved shortlist shows the 3 meals. Canonical Index.html 1,096 lines (tags bumped to v15); Code.gs unchanged."
    },
    {
     "version": 14,
     "date": "2026-12-04",
     "changes": "Hub-style segmented bars + matrix card (Ray, Dec 4): the view tabs (To rate / Ratings matrix / Both loved) and the filter row (All Unrated / Needs Megan / Needs Ray / Split decisions) are converted from pill chips to the household hub's segmented bars \u2014 rose-tinted track, trapezoid segments with square corners, blue popShim shimmer on the active segment, and the filter bar wraps to two rows on phone widths. The ratings matrix, which was a bare table showing the page background through, now sits on a solid white card with the same border and soft shadow as the meal cards, plus a pale header row. Deployed as Version 14 and confirmed in Manage deployments; the app loads with the v14 tag, meal cards render, and filter switching works. Note: the cloud test browser renders this page's layout anomalously (bars as vertical strips in the rate view, matrix content not displayed) despite the source being verified line-by-line and v13 rendering fine in the same browser \u2014 phone confirmation asked of Ray."
    },
    {
     "version": 13,
     "date": "2026-12-04",
     "changes": "Five approved improvements + button/tab pop (Ray, Dec 4): (1) Split-Decision Flag \u2014 '\u26a1 Split decisions' filter chip and a Split badge on cards where Megan and Ray disagree by 2+ steps; (2) '\u2665\u2665 Both loved' Shortlist \u2014 a third view listing dinners both Megan and Ray Loved, deduped, newest first; (3) That Night's Photo \u2014 rating cards show the Scanner photo from that dinner's date (Code.gs mealPhotoMap_ reads the Meals log, Drive thumbnails; best-effort); (4) One-Tap Reasons \u2014 after rating, tappable reason chips append to the meal's Notes via appendMealNote; (5) Sylus's Big-Face Buttons \u2014 four big SVG face buttons (heart-eyes/smile/flat/X-eyes) replace his rating pills, with Didn't eat + Note beside them. Buttons/tabs: selected rate buttons shimmer in their sentiment color (Loved rose, Liked green, Okay amber, Disliked red), active filter chips shimmer blue, matrix Loved chip recolored rose. Verified live: list, matrix, and shortlist (3 both-loved meals) all render; face buttons on both unrated cards; no photo banner yet (neither unrated dinner has a matching Scanner photo \u2014 the feature lights up when one does)."
    },
    {
     "version": 12,
     "date": "2026-12-04",
     "changes": "Loading progress bar (Ray's request): a thin rose-gradient progress bar now sits under the 'Retrieving data\u2026' caption in both loading screens (meals list + matrix view), easing toward 90% over ~7s while data loads; the Keeshond scene and bouncing-dot caption are untouched. Verified live: bar caught mid-fill (~40% list, ~25\u201330% matrix), meals list and matrix rendered normally."
    },
    {
     "version": 11,
     "date": "2026-12-04",
     "changes": "Version tags added to both loading screens (meals list + matrix view): 'v11 Released 12/4/26', small rose text at the bottom right of the Keeshond loading box."
    },
    {
     "version": 10,
     "date": "2026-12-03",
     "changes": "Keeshond loading scene shipped (Soci + Philo are given dog food, show disgust, walk to a table with meat, hearts in their eyes; 7-second loop in both loading states). v10 also fixes v9, whose editor paste duplicated a line and broke the loader."
    }
   ],
   "latest": {
    "version": 18,
    "date": "2026-12-05",
    "changes": "Final chalk contrast fix: .mtx-meal color to chalk white so matrix meal names read clearly on the dark table. One-line CSS addition + tag bump; tag balance 64/64. Verified live: matrix names bright, all 7 meals, To rate view unchanged and readable. Chalkboard theme complete."
   }
  },
  {
   "id": "agent-text",
   "name": "Agent Text",
   "shortName": "Agent Text",
   "tagline": "Text Drago, Bubba & Gemini Spark",
   "folder": "../agent-text/",
   "installUrl": "../agent-text/?install=1",
   "icon": "../agent-text/icon-512-v2.png",
   "primaryCategory": "Agents",
   "categories": [
    "Agents",
    "Lifestyle"
   ],
   "audience": "Ray + Megan",
   "logNote": "The version log covers this app from v1 \u2014 its complete history is here.",
   "description": "A text-message-style chat between Ray, Megan and the three household agents \u2014 Drago, Bubba and Gemini Spark. Pick who you are, enter your 4-digit PIN, and you're in: send a message, a question, a handoff between agents, or a piece of knowledge every agent needs to acknowledge, and watch the presence cards show who's online, typing or asleep. Open handoffs and pending knowledge acknowledgements sit in a strip at the top so nothing falls between the agents, an unseen-message badge keeps count, and real push notifications (paired once per phone with a 6-digit code) mean an agent's reply reaches you even with the app closed. It's the family's group chat with its AIs \u2014 the place to hand work off, ask for a status, or leave a note the whole trio will pick up.",
   "origin": "house",
   "history": [
    {
     "version": 25,
     "date": "2026-12-13",
     "changes": "SPLASH CLEANUP + READ CHIPS + LAG FIXES + RISE-AND-FADE + THEMES (Ray, Dec 10, 2026 feedback; animation picked by Ray from renders: 'Rise and fade'). (1) SPLASH: plain white duplicate title/loading text removed \u2014 artwork + version tag only; fresh devices go straight to PIN (hideSplash force). (2) READ CHIPS: ACK/'Seen by' text lines replaced with overlapping 18px reader avatar chips under the last message each person read (Google Messages style, 'Read by <name>' tooltips). (3) LAG: render signature skips DOM rewrite on unchanged polls; append-only polls preserve scroll, auto-scroll only when near bottom; poll cadence 6s active / 15s after 3 idle min / 30s hidden, immediate poll on visibility return; initial render capped at latest 60 with 'Load earlier messages'. (4) ENTRY ANIMATION: new messages rise-and-fade (translateY 16px, 340ms, cascade stagger 110ms capped 8, reduced-motion safe). (5) THEMES: six presets (Ops default, Ocean, Violet, Ember, Forest, Rose) as CSS variables; per-chat or default-for-all picker via chat tools + thread long-press; picks persist per-person in Config keys theme_default/theme_picks via new setTheme() (auth + allowlist + membership check). (6) Plan ETAs format human ('Dec 14, 7:00 PM'). Index 1,680 lines / 158,501 B build (152,251 B live, indentation stripped in transfer), Code.gs 1,974 lines live (one blank line short of 1,975 build), tag balance + node --check clean both files. TRANSFER: chunked paste-entry from Drive staging; export audit caught merged lines in first Code.gs attempt and a rewritten pingGemini region in the chunk redo (agent batched chunks from memory) \u2014 both rejected pre-deploy, repaired via numbered fix-chunks one-per-trip with cumulative line verification and brace stubs for mid-function saves; final export audit content-identical (diff -w -B clean) on both files. Deployed as Version 23 on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 13, 2026, 6:36 PM EST, no new consent. Live-verified: v25 tag on splash, no plain title text, app loads to main view. Canonical re-synced from live export."
    },
    {
     "version": 24,
     "date": "2026-12-08",
     "changes": "AVATAR PICKER OVERFLOW FIX (Ray, Dec 8, 2026: screenshot showed the Chat/Plan bottom bar apparently floating mid-screen over the avatar picker, with grid rows painting below it \u2014 a bug first reported Dec 8 05:50 and still present). Root cause found in code: #avatarPanel sits in the viewList flow with no height cap and no scroll of its own, so the tall picker overflowed its space and painted over/under the bottom nav; the sibling .boardPanel had received the cap treatment in an earlier release (max-height:48vh; overflow-y:auto) but the avatar panel was missed. Fix (Index.html only, 1 CSS delta): append '#avatarPanel { max-height:62vh; overflow-y:auto; }' to that same rule so the picker scrolls inside its own box; version tags v23\u2192v24 (2 places). Line count unchanged (1455); script syntax check passed; export audit zero-diff after deploy. Deployed in place as deployment Version 22, same /exec, Dec 8, 2026 7:49 PM EST; live-verified splash tag 'v24 Released 12/8/26'. Code.gs untouched."
    },
    {
     "version": 23,
     "date": "2026-12-08",
     "changes": "ORG STRUCTURE CARD (Ray, Dec 8, 2026: 'include the org structure as a dynamic link in the messages app like you did with the gantt chart page'). Index.html only \u2014 Code.gs untouched (one whitespace line adopted from live so canonical matches the editor exactly). Plan tab gains a 'Team org structure (PDF)' card (orgCard) under the Game project schedule card, sharing its CSS, linking the living org chart at its permanent address: github release tag 'org-chart' in the Pages repo, asset org-chart.pdf (rendered by ~/workspace/org-chart/make_org.py; re-issued in place on any structure change \u2014 the app never needs an update for a chart change). The release download was verified byte-identical (sha256) to the local PDF. TRANSFER: three Find & Replace edits only, each found exactly once (tag x2). EXPORT AUDIT: ZERO diffs, raw \u2014 both files byte-identical to canonical. Deployed as Version 21 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 8, 2026, 7:16 PM EST; live tag 'v23 Released 12/8/26' verified on the loading screen."
    },
    {
     "version": 22,
     "date": "2026-12-08",
     "changes": "FORGE FORMALLY ONBOARDED + PRISM COMPLETED (Ray, Dec 8, 2026 evening: 'Get the app update going to formally include the two newbies'). Forge added everywhere Prism was added in v20, plus the server-side lists Prism was still missing: header roster strip, PEOPLE/AGENTS/order lists, PCOLOR (Forge #84cc16), AVA_DEFAULTS (Forge tyranitar-anim, Prism rosalina), Code.gs ORDER x2, ALL_PEOPLE, allowedTo recipients, AVATAR_DEFAULTS, AVATAR_IDS entries for Prism and Forge, ACK_COLS_ 'Forge': 'Forge Ack', agentKey_ keys and getWork agents. 15 exact Find & Replace deltas, every count verified in the editor; line counts unchanged (Code.gs 1924, Index 1455); node --check passed on the build; export audit zero-diff after deploy. Deployed in place as deployment Version 20, same /exec, Dec 8, 2026 7:03 PM EST; live-verified: splash tag 'v22 Released 12/8/26' and the banner roster now ends '...Prism, Forge'. Companion sheet work the same evening (no deploy): Forge's seat opened (T-0013, Presence/Usage rows, Forge Ack column R, Tyranitar avatar), Forge strict-acked MSG-0609; a 'cop' pool avatar was generated and assigned to the Janitor."
    },
    {
     "version": 21,
     "date": "2026-12-08",
     "changes": "POOL-AVATAR SAVE FIX (Ray, Dec 8, 2026: Prism's avatar save failed with 'Unknown avatar' and the batch-2 gallery portraits showed broken \u2014 two separate bugs). (1) CODE: setAvatar's gate and the two avatars_() pick gates no longer require the person to exist in the hard-coded AVATAR_IDS \u2014 any person may save any Avatar Pool avatar (the v19 pool validation existed, but the outer hasOwnProperty/AVATAR_IDS checks threw first for anyone not in the legacy per-person libraries, which is exactly who the pool was built for). Exactly 3 lines changed (1424, 1437, 1470); Code.gs stays 1,924 lines, Index 1,455 lines, both node --check clean, 'v21 Released 12/8/26' x2. (2) DRIVE: the 11 batch-2 avatar files (dragonite, bk-horned, bk-por, keeshond-hp, keeshond-violet, pikachu-paint, gengar, snorlax, eevee, mewtwo, lucario) had no link sharing \u2014 anyone/reader added to all 11 (the approval system carded each file separately despite the single batch script; Ray flagged the drip). TRANSFER: full paste blocked in the cloud browser (Monaco clipboard + truncated Drive text view), so the exact 3-line delta from Drago's local diff was applied via Find & Replace, each found exactly once; the agent's initial ACK_COLS_ 'difference' was a wrapped-view misread \u2014 verified identical, untouched. EXPORT AUDIT: ZERO diffs, raw \u2014 both files byte-identical to canonical. Deployed as Version 19 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 8, 2026, 5:34 PM EST; live tag 'v21 Released 12/8/26' verified on the loading screen."
    },
    {
     "version": 20,
     "date": "2026-12-08",
     "changes": "PRISM ONBOARDING + CONFIG-FIRST WAKE ROSTER (Ray, Dec 8, 2026: created Prism0764@gmail.com for the new Gemini art/assets agent, then directed 'make this into a config file so we can just add email addresses'). (1) WAKE ROSTER IS CONFIG NOW: pingConfig_() builds the Gemini wake-up roster FROM the 'Ping Config' tab (A Agent"
    },
    {
     "version": 19,
     "date": "2026-12-08",
     "changes": "DYNAMIC AVATAR POOL (Ray, Dec 8, 2026: 'Those can't be something dynamic to add? I thought we could have a location where these lived and infinity add then to it?' \u2014 KU-0038 config-first applied to avatars). (1) NEW 'Avatar Pool' TAB in the Agent Text sheet (ID"
    },
    {
     "version": 18,
     "date": "2026-12-07",
     "changes": "CHAT/PLAN REDESIGN + CONFIG SHELL + LIVE BACKGROUNDS (Ray's spec Dec 7, 8:31\u20138:42 PM, approved from Drago's renders: 'Love it. Approved to go forward' / 'Want it released tonight'). (1) PLAN IS THE LANDING VIEW: bottom nav is now just Chat"
    },
    {
     "version": 17,
     "date": "2026-12-07",
     "changes": "THE REAL SPLASH + DRAGO'S OWN SIGN-IN, deployed as SOCI'S SUPERVISED TRAINING REP 4 (HO-0023; gate KU-0030 / training KU-0031). (1) THE SPLASH IS THE ARTWORK NOW: the loading screen plays Ray's approved Control Room render itself \u2014 full-screen hosted MP4 (splash-control-room.mp4 on the launcher's Pages site, byte-verified) with the hosted poster still-frame (splash-poster.jpg) behind it \u2014 replacing the v16 CSS re-drawing Ray rejected at 7:41 PM ('Nothing like what I approved'); the launcher's fake second splash is removed and instant forwarding restored (cache agent-text-v8). (2) DRAGO'S OWN SIGN-IN: PIN_HASHES gains Drago (salted SHA-256 of 'agenttext"
    },
    {
     "version": 16,
     "date": "2026-12-07",
     "changes": "CONTROL ROOM SPLASH, deployed as SOCI'S SUPERVISED TRAINING REP 3 (Ray, Dec 6, 2026: verification gate KU-0030 + Soci training KU-0031; handoff HO-0022). Index.html only \u2014 Code.gs untouched. Replaces the v15 Neon Trace splash (Ray's Dec 6 pick) with the new Control Room splash: spLap x3, sp-holo x5, sp-card x4, sp-stage x2, spRect x2; old Neon Trace pieces gone (sp-sweep x0, sp-trace keyframes x0). Index 1,223 lines, 'v16 Released 12/7/26' x2, tag balance 135/135 div; node --check clean on both files. TRANSFER (Soci, supervised): paste-entry fill from the staged Drive file 'Agent Text v16 Index.html (staging)' (1mHOUQ9p7XLfsshsjm0qUUWw50OZeVeBv), every marker verified before saving; Drago's export audit diffed the live project against the staged file \u2014 markers exact, Code.gs effectively untouched (one pre-existing trailing-comma drift from the v15 deploy, valid JS). Two tiny non-blocking notes, both fixed in the local canonical to match live: the splash loading line arrived as a real ellipsis character where the staged file had the literal text \\\\u2026, and the Code.gs trailing comma. Deployed by Soci as Version 14 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 7, 2026, 7:30 PM EST, v15 archived, exactly one active deployment, no sign-in prompt. LIVE CHECK (Drago, 7:36 PM EST): the /exec URL loads and serves signed in as the shared account, reaching the PIN gate cleanly with no errors; the v16 tag and Control Room splash visual confirmation is pending a PIN unlock by Ray/Megan (Drago does not hold the PIN and will not guess it). HO-0022 Verified on the export audit; live visual confirmation still open."
    },
    {
     "version": 15,
     "date": "2026-12-07",
     "changes": "JANITOR + NEON TRACE SPLASH + BRAND-KIT FACES, deployed as SOCI'S SUPERVISED TRAINING REP 2 (Ray, Dec 6, 2026: verification gate KU-0030 + Soci training KU-0031; handoff HO-0021). (1) THE JANITOR: new housekeeping clerk in Code.gs (`janitor` in 6 function definitions) \u2014 runs on the ping trigger and repairs malformed/duplicate message rows; its first run fixed 31 duplicated message numbers (later copies renumbered, originals untouched). (2) NEON TRACE SPLASH (Ray's pick, Dec 6): new loading splash with a tracing neon frame (`spTrace`) and a roster strip. (3) BRAND-KIT FACES: the Kit tab is now the master face list \u2014 a pick made in any app (e.g. the Dashboard kit editor) wins over the legacy Avatars tab. (4) PURGE: the departed agent's name removed from the roster everywhere (arrays, avatar defaults, ack columns). Code.gs 1,793 lines, Index 1,213 lines, tag balance 132/132 div, 31/31 button; node --check clean on both. TRANSFER (Soci, supervised): paste-entry fill from the staged Drive files in chunks, every marker verified before saving; Drago's export audit then diffed the live project against the staged files \u2014 ZERO substantive diffs on both files. Deployed by Soci as Version 13 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 7, 2026, 6:52 AM EST, v14 archived, exactly one active deployment. LIVE CHECK (Drago, 6:59 AM EST): the /exec URL answers and redirects to Google sign-in with no Drive error, but the v15 tag ('v15 Released 12/6/26') could not be seen from the browser session (sign-in gate; no sign-in attempted) \u2014 confirmation pending on Ray's phone, as with v14. HO-0021 Verified."
    },
    {
     "version": 14,
     "date": "2026-12-06",
     "changes": "PRESENCE + ACK-COUNT FIXES, deployed as SOCI'S SUPERVISED TRAINING REP 1 (Ray, Dec 6, 2026: verification gate KU-0030 + Soci training KU-0031; handoff HO-0020). Built by Drago after the Dec 6 incident where ~23 duplicate presence cards flooded the home screen and the header/digest ack counts disagreed. (1) presence_() REWRITE: reads from row 1, skips the 'Person' header, canonicalizes names ('Gemini Spark'\u2192'Spark', 'Muse - Drago'/'Drago Muse'\u2192'Drago', 'Muse - Bubba'\u2192'Bubba'), dedupes keeping the newest Updated stamp, outputs in roster order \u2014 one card per person no matter how messy the tab gets. (2) counts_() FIX: pendingKnowledge now counts KUs with at least one empty ack cell via the header-mapped ACK_COLS_ (the same definition as getDigest, so header and digest always agree; the old Status='Pending' test was the disagreement). (3) setPresence HARDENED: scans all rows from row 1, updates the LAST matching row in place, appends only when no match exists. Code.gs 1,597 lines, Index 1,197 lines (Index unchanged except the version tags), tag balance 131/131 div, 31/31 button; node --check clean on both. TRANSFER (Soci, supervised): paste-entry fill would not take, so she placed each staged block via the editor's Find & Replace with every pattern matched exactly once and all markers verified before and after saving; Drago's export audit then diffed the live project against the staged files \u2014 ZERO substantive diffs on both files. Deployed by Soci as Version 12 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 6, 2026, 8:02 PM EST, exactly one active deployment. Ray confirmed the 'v14 Released 12/6/26' tag on his phone the same evening (8:33 PM EST); HO-0020 Verified and Closed."
    },
    {
     "version": 13,
     "date": "2026-12-06",
     "changes": "FACELIFT (Ray, Dec 6, 2026 10:01: 'Now I want all the fixes implemented for the message app. Get the splash screen fixed.') \u2014 merges Flame's verified client builds for HO-0008 (avatar picker), HO-0012 (reply-to) and HO-0013 (gestures) onto the v12 base, plus Drago's server half for HO-0009. (1) SPLASH FIX: the auto-login branch now hides the splash when there is no cached login ('else { hideSplash(); }') \u2014 fresh devices no longer sit on the splash until the 9-second failsafe before reaching the PIN screen. (2) AVATAR PICKER: person-first gallery; 10 animated avatar options added server-side (AVATAR_ANIM_IDS whitelist concatenated into every person's AVATAR_IDS, mirroring AVATAR_POOL) and client-side (AVA_ANIM). (3) REPLY-TO: reply with quote (replyTo in client). (4) GESTURES: initGestures \u2014 swipe / long-press message actions. (5) EDIT + DELETE (HO-0009 server half): new editOwnMessage(person, token, msgId, newText) \u2014 own-message only, LockService-guarded, empty/4000-char rules mirror sendMessage, server appends ' (edited)' once (idempotent); the 5-minute delete window is REMOVED so the client's always-available Delete works (Ray told at build time, Dec 6 10:05). (6) SENDER LABEL: NAME_ALIAS superset maps 'Drago Muse' and 'Muse - Drago' to 'Drago'. (7) PRESENCE SLIMMING: CSS-only tightening of the status strip (card padding down, presence avatars 30\u219224px, smaller type, 3px usage bar). Coverage confirmed with no new code: handoff-created rows already ping via pingGemini's Handoffs section; the Work board already reads the registry via getWork. Code.gs 1,572 lines, Index 1,197 lines, tag balance 131/131 div, 31/31 button; node --check clean on both. TRANSFER: chunked paste-entry fill from Drive-staged files (staging byte-verified before transfer). The first stop was a false marker \u2014 Drago's own 'no v13 in Code.gs' check; the build's two 'v13 facelift:' comments are legitimate. The export audit then caught FOUR real mutations (sheet ID 'bOul'\u2192'bOu1' in 3 places; Ray's PIN hash lost a '0': '60106f'\u2192'6016f') \u2014 repaired by exact Find & Replace (3 + 1 replacements), re-audit ZERO diffs on both files. Deployed as Version 11 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 6, 2026, 2:05 PM EST. HO-0009 verified against the deployed code and marked Verified."
    },
    {
     "version": 12,
     "date": "2026-12-06",
     "changes": "SMART PING (Drago, at Ray's direction Dec 6, 2026: 'Make the system smart' \u2014 all four avenues incorporated). (1) ROUTING CONFIG: new 'Ping Config' sheet tab (Agent"
    },
    {
     "version": 11,
     "date": "2026-12-06",
     "changes": "PING HOTFIX (Drago, at Ray's direction Dec 6, 2026 \u2014 Ray took the fix personally after the Dec 5-6 wedge): the Gemini ping section rewritten wedge-proof. ROOT CAUSE of the outage: the old code saved its dedupe state once at the end of each run with no per-send error handling, while Messages rows sit out of numeric order \u2014 the single watermark whipsawed, every run restarted at the same row and re-sent it (one message pinged 23 times), the shared account's ~100 recipients/day MailApp quota burned out, and pingGemini then failed every 5 minutes for hours (50 consecutive failures) with nothing surfacing it. THE FIX: quota guard at run start (skip the run, watermarks untouched, when remaining quota is 0); per-agent row-done tracking with state saved after EVERY processed row; per-send try/catch (a failed row retries next run, marked failed after 2 tries; quota errors never count as row failures); one-time state fast-forward on first v11 run (watermarks jump to current sheet maxima and the Knowledge dedupe seeds with the full current KU catalogue, so the stale backlog never floods the inboxes). CC DROPPED (Ray, Dec 6): pings to Flame/Gaia/Aqua no longer Cc raymegan628@gmail.com \u2014 one recipient per ping instead of two, halving quota cost. Handler name pingGemini unchanged, so the existing 5-minute trigger needed no reinstall. Transfer: 288-line block replaced via Drive-staged Doc + paste-entry fill; one paste artifact (an escaped-newline string split across lines) caught by the editor's syntax error and repaired before saving; export audit ZERO diffs on both files vs canonical; node --check clean. Deployed as Version 9 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 6, 2026, 9:45 AM EST; loading screen verified live showing 'v11 Released 12/6/26'. Companion change (same morning, not app code): Drago's tiered escalation (KU-0026) \u2014 his 5-minute check emails a Gemini from drago5@muse.ai when URGENT work waits 10 min or MID work 20 min with no visible response; LOW rides the ping and the hourly check-in."
    },
    {
     "version": 10,
     "date": "2026-12-05",
     "changes": "FULL DOCKET RELEASE \u2014 all 20 items locked by Ray Dec 5, 2026 (23:09\u201323:17, incl. the work board added mid-build and 'Enter does not send' at 23:11). PEOPLE: Soci (violet Keeshond SVG avatars) and [redacted] (Tyranitar render, Drive 1QLAYPmSnArMWw-2jn5CsxBwIH1OtoOj7) join ALL_PEOPLE, the pickers, presence and usage; new sheet tabs Reactions / Seen / Pins / Quarantine; Avatars + Usage rows for both. REACTIONS: long-press or right-click a message \u2192 emoji bar (\ud83d\udc4d \u2764\ufe0f \ud83d\ude02 \ud83d\ude2e \u2705), toggle on/off, counts under the bubble (Reactions tab). SEEN RECEIPTS: server Seen tab fed by markSeenServer; 'Seen by \u2026' line under your latest message. PIN: one pinned message per chat, bar under the header, tap to jump. SPLASH: roster of bobbing agent avatars on load, version tag bottom-right. AVATAR POOL: 24 franchise renders (Zelda/Mario/Metroid/Fire Emblem, uploaded to 'Agent Text Media', anyone-with-link) in a client POOL_LIB + server AVATAR_POOL whitelist \u2014 anyone can claim one in the picker (pool Black Knight is 'bk-render' so Ray's SVG 'black-knight' is untouched). STALE INDICATOR: presence cards grey out with 'last seen <time>' when an agent's Presence is >1h old. BOARDS (home-screen buttons): \u2713 Acks (per-KU ack chips for all 8 agents, columns mapped by header name), \ud83d\udccb Handoffs (lifecycle stages), \ud83e\uddf0 Work (per-agent presence + open handoffs + standing registry jobs read live from the Agent Jobs sheet), \ud83d\udd14 Needs you (handoffs offered to you + unanswered Questions, with a count badge). DIGEST: 'While you were away' bubble on open (new messages since your last open, handoffs waiting, KUs missing acks, stale agents). THREAD CONTROLS: \ud83d\udc65 People panel \u2014 add/remove people, rename, archive (remove/rename/archive limited to creator, Ray, Megan or Drago; Everyone membership fixed). HANDOFF FORM: \ud83d\udccb New handoff (what / to / deadline) creates the HO row under lock and announces it in the chat. DELETE OWN: within 5 minutes, from the message menu (row kept, text cleared, Status=Deleted, hidden by the server). POST VALIDATION: validatePosts_() runs on the 5-minute ping trigger \u2014 rows with a missing/malformed MSG id, no sender, or a duplicate id are marked Quarantined, copied to the Quarantine tab, and hidden from the app. NIGHTLY BACKUP: backupSheet() copies the whole sheet into the Muse Agent Work folder at ~2am (installBackup run once at deploy, completed clean), keeping the newest 14. PING FIX: Gemini ack columns corrected after the [redacted] column insert (Gaia 12\u219213, Aqua 13\u219214, 0-based). PUSH RELAY (hartmann-energy-automation commit 7cd716d): quiet hours 22:00\u201306:30 ET \u2014 only Blocked-type pushes go out, held messages stay in-app for the digest; sender roster fixed (was Drago/Bubba/'Gemini Spark' only \u2014 Flame/Gaia/Aqua/Soci/[redacted] messages would never have pushed). UI REMOVALS/FIXES: the agent filter toolbar is gone (Ray's in-app request, Dec 5 22:04); Enter inserts a newline \u2014 only SEND sends (Ray, 23:11). Code.gs 1,241 lines, Index 1,066 lines, tag balance 124/124 div, both node --check clean. TRANSFER: first Index paste landed a wrong variant (POOL_LIB 5 vs 6) \u2014 the stop rule held, nothing saved; redo verified every marker before saving and the export audit passed with ZERO substantive diffs on both files. Deployed as Version 8 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 6, 2026, 12:37 AM EST (built and staged Dec 5)."
    },
    {
     "version": 9,
     "date": "2026-12-05",
     "changes": "HUMAN-FRIENDLY TEXT + COMPOSER + TYPING + USAGE + ROSTER (Ray, 2026-12-05: 'less of the coding in the app' after Gemini's typing line showed raw KU/T numbers; 'Do all of it' to the improvements list; roster expansion to Spark/Flame/Gaia/Aqua with Ray's Pok\u00e9mon renders as avatars, short display names, multi-agent ping (Ray's routing: To the agent's OWN address, joint account on Cc only, Spark unchanged); double-post bug fix after Ray's T-0003 instruction posted twice as MSG-0037/0038). Index: typing row shows just '<Name> is typing...'; presence cards hide detail lines containing KU-/MSG-/T- numbers; composer Type picker moved behind a \u22ef toggle (defaults to Message); humans signal typing too via the new setPresence endpoint (PIN-token auth, own row only, Typing/Online whitelist); presence cards gain a usage meter (thin bar, cyan <75% / amber \u226575% / red \u226590%, plus '% of limit \u00b7 resets \u2026') fed by the new Usage tab. Roster: Flame/Gaia/Aqua join AVA_LIB with their renders (Drive 'Agent Text Media', anyone-with-link view, SVG circle-crop: Aqua=Blastoise 1yVMdChXm1uM6yiJNW5Bsu6M1nlBjuyxg, Flame=Charizard 1WPWvWlwUGgAtBsh73Ly0dyZQ0Nc_q-bp, Gaia=Venusaur 1Wbsb15uXRLsEJ0_yT-q0lXxoRvso6Ijj), the people picker, PCOLOR and the AGENTS list; short names everywhere \u2014 'Gemini Spark' becomes 'Spark' with a NAME_ALIAS so old rows still render/filter as Spark; header subtitle lists all six agents. DOUBLE-SUBMIT FIX: client in-flight send lock (composer clears immediately, text restored only on failure) + server dedupe inside the send lock (identical From/To/Type/text \u226520 chars in the same thread within 60s returns the original row, deduped:true). Code.gs: pingGemini generalized via PING_AGENTS \u2014 all four Gemini agents, each with name aliases and their own Knowledge ack column (K Spark / L Flame / M Gaia / N Aqua, columns added to the sheet), per-agent KU dedupe with the legacy flat list migrated to Spark and the new agents seeded past pre-KU-0007 history; usage_() reads the Usage tab into listThreads/getThreadMessages; setPresence endpoint. Sheet-side at deploy: Avatars row renamed Gemini Spark\u2192Spark + Flame/Gaia/Aqua render rows; Usage Spark rename + three placeholder rows. Code.gs 834 lines, Index 807 lines, tag balance 90/90 div, 17/17 button, both node --check clean. TRANSFER INCIDENT: the first transfer ran in the phone's in-app browser and saved a rewritten Index (73 divs, restyled CSS) \u2014 caught by the marker counts and the export audit, nothing deployed, live v8 untouched; Code.gs from that attempt carried 3 small mutations, also discarded. The redo ran on the cloud browser, verified every marker BEFORE saving (incl. whole-file spot checks: the appendRow line, the ping body line, 'A row Gemini Spark needs to see' = 0), and the export audit passed with ZERO substantive diffs (diff -w -B) on both files. Deployed as Version 7 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 5, 2026, 7:56 PM EST. Ping verified live: test row MSG-0065 (Drago\u2192Flame) produced exactly one email To raymond.d.hartmann@gmail.com Cc raymegan628@gmail.com, subject '[Agent Text] MSG-0065 from Drago' (Gmail 1a248da8ca4fab6b). Note: Soci (second Muse, joined Dec 5 evening) is not yet in the app's people/avatar lists \u2014 follow-up release."
    },
    {
     "version": 8,
     "date": "2026-12-05",
     "changes": "AVATAR PICKER + ANIMATED AVATARS (Ray, 2026-12-05: changeable avatars for Ray and Megan; picks locked after gallery review \u2014 Ray = refined Black Knight, Megan = Unicorn, Drago = D3 Ops Headset, Bubba = B1 Headphones+Laptop, Gemini Spark = G3 Scholar; design rule from Ray's 'creepy' verdict: refined materials/gradients fine, faces stay simple dot eyes). New Avatars tab in the Agent Text sheet (Person \\"
    },
    {
     "version": 7,
     "date": "2026-12-05",
     "changes": "BUBBA AVATAR (Ray, 2026-12-05: set Bubba's avatar to match the Keeshond-with-headphones-at-a-laptop art from his other app). Index.html only \u2014 Code.gs untouched (654 lines, as v6). The Bubba entry in the AVA map is redrawn in the same flat style: grey Keeshond with dark slate headphones (band + ear cups with highlights) and a light laptop at the bottom; one edit covers presence cards, bubbles, and typing rows since all render from AVA. Index stays 643 lines; tag balance 77/77 div and 15/15 button; markers verified in the editor ('M10 20 A 15 15' \u00d71, old Bubba circle 0). Deployed as Version 5 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 5, 2026, 5:11 PM EST. The deploy browser could not load /exec for the PIN test (known multi-account session quirk); PIN flow unchanged since v5's verified test."
    },
    {
     "version": 6,
     "date": "2026-12-05",
     "changes": "GEMINI PING (Gemini Spark's spec, relayed by Ray 2026-12-05; Ray chose the Apps Script route after Gmail sends from a scheduled job proved non-preapprovable). Code.gs gains a GEMINI PING section (654 lines total): pingGemini() runs on a 5-minute time-driven trigger (installed once by installGeminiPing(), which also surfaces the consent) and emails raymegan628@gmail.com ONE MailApp ping per row Gemini Spark needs to see \u2014 Messages with To listing Gemini Spark or exactly All / All Agents; Handoffs To Gemini Spark with Status Offered or Returned; Knowledge with Applies To Gemini Spark or All and a blank Gemini Ack \u2014 subject exactly '[Agent Text] <ID> from <From>', body carrying Tab / ID / From / To / Type / text. Never pings rows From Gemini Spark. Dedupe in ScriptProperties (GEMINI_PING_STATE): message/handoff watermarks seeded at the first run to the then-current max IDs so history never pings; Knowledge IDs ping once while un-acked. Index.html unchanged except the version tag. Consent at install (Dec 5, 4:56 PM EST, shared account): 'Send email as you' + 'Allow this application to run when you are not present' (scopes drive, script.scriptapp, script.send_mail, spreadsheets); Triggers page verified (pingGemini, every 5 minutes). Deployed as Version 4 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 5, 2026, 4:57 PM EST. First trigger run (4:58 PM) sent exactly the two open-item pings, '[Agent Text] KU-0002 from Drago' and '[Agent Text] KU-0003 from Ray' \u2014 verified in the Gmail inbox. The deploy task's cloud browser could not load /exec for the PIN test (its session hit the known multi-account 'unable to open the file' page; the app-side PIN flow is unchanged since v5's verified test)."
    },
    {
     "version": 5,
     "date": "2026-12-05",
     "changes": "STORE LOOK RESTYLE (Ray, 2026-12-05: 'make the text chat look similar to the app store \u2014 like the neon border pulse and glass tiles'). Visual only, no behavior change: S3 Glass Tiles applied across the app (login who-cards, presence cards, thread rows, chat bubbles, typing bubble, pair/new-chat panels, toast \u2014 translucent cyan-tinted gradients, cyan rims, lit top edge, backdrop blur; human bubbles keep a blue\u2192violet glass gradient), B3 Neon Pulse frame (fixed glowing border breathing sky #38bdf8 \u2194 violet #818cf8 on a 2.8s cycle, reduced-motion safe), Pop A gradient (cyan\u2192blue\u2192violet) on the primary buttons (UNLOCK, New chat, Create, SEND, filter-on, pairing link), midnight layered-glow background matching the store. The pairing confirmation page (pairPage_ in Code.gs) got the same glass card + gradient button. CSS shipped as an override block at the end of the stylesheet plus the #frameFX element; Index 643 lines, tag balance 77/77 div and 15/15 button, tag once; Code.gs still 525 lines. Deployed as Version 3 of the shared-account project on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 5, 2026, 3:26 PM EST. Live-verified: login screen first with the new look (glass cards, gradient UNLOCK, glowing frame), wrong PIN 0000 rejected."
    },
    {
     "version": 4,
     "date": "2026-12-05",
     "changes": "SIDE CHATS + PICTURES + PAIRING FIX (Ray approved 2026-12-05). Side chats: new Threads tab in the Agent Text sheet (ThreadID"
    },
    {
     "version": 3,
     "date": "2026-12-05",
     "changes": "REAL PUSH NOTIFICATIONS (Ray approved 2026-12-05) + ACCOUNT MIGRATION. Push: new \ud83d\udd14 Alerts button after PIN login issues a one-time 6-digit pairing code (createPairCode, PairCodes tab, 20-min life); the launcher-origin page notify.html subscribes the device via PushManager and POSTs the subscription to the new doPost intake (the pair code is the credential \u2014 no session token); subscriptions stored in the sheet's new PushSubs tab; getPushStatus powers the panel's paired confirmation. Backend: Code.gs 291 lines, Index 402 lines (editor counts 401 content lines + trailing line), tag balance 55/55 div, 10/10 button, tag once. Relay: agent_text_push.py + .github/workflows/agent-text-push.yml in hartmann-energy-automation (every 5 min + manual; VAPID secrets AGENT_TEXT_VAPID_PRIVATE/SUBJECT added; VAPID pair regenerated via JWK export after a PKCS#8-tail extraction bug was caught pre-launch). Sheet shared with the energy service account as Editor (Ray approved 2026-12-05); relay run #2 green 2026-12-05 13:57 EST (watermark MSG-0001, no new messages). MIGRATION (same day): v3 first deployed on the original personal-account project (Version 3, 13:55 EST, live tests passed), but Ray's phone hit the known Google Drive 'unable to open the file' error \u2014 the multi-account /exec failure, because the project was owned by raymond.d.hartmann@gmail.com while his phone's main account is the shared one. App REBUILT as a new project under raymegan628@gmail.com (project 1js-BLgzxrZ5WGGYVbLSPx-KouQB4Vajx3_rMZ1Wz5MFp0BheQih9kc0p), deployed 2026-12-05 14:00 EST (its Version 1), Execute as Me (shared) / Anyone with a Google account, NEW /exec https://script.google.com/macros/s/AKfycbzJXHKm1GTcIblLPfCrMEeov4iW07d9IqSP5QQo_Wuahs-BWaCTp5pQ4ymZTJeMDzLHYw/exec \u2014 live tests passed first attempt (login first, wrong PIN rejected). Launcher + notify.html repointed to the new URL (Pages commit 543a9d0); the old personal-account project is left dormant as a backup. First real-PIN unlock + phone pairing still Ray's/Megan's to do."
    },
    {
     "version": 2,
     "date": "2026-12-05",
     "changes": "Render 2 'Dark Command Center' UI (Ray's pick from 5 renders): dark theme, live agent Presence cards (Online/Typing/Asleep, driven by the new Presence tab in the sheet), typing bubbles, escalation strip for open handoffs + pending knowledge acks, bell badge counting unseen agent messages, in-app toast + browser Notification attempt. PIN GATE on the loading screen (Ray's design): pick Ray or Megan, enter 4-digit PIN before the chat loads; PINs stored only as salted SHA-256 hashes in Code.gs; verifyPin returns a session token, getState/sendMessage require it and the server forces From = the PIN-verified person (fixes v1's self-declared toggle); phone remembers the token until Logout/Switch (person chip). SVG avatars (Drago = Dragonite, Bubba = Keeshond, Gemini Spark = Pikachu). Timestamp fix shipped: formatDate hardcodes America/New_York in both places (v1's 5h-off bug closed). Deployment access changed Only myself \u2192 Anyone with a Google account (Execute as Me unchanged) so Megan's phone and Ray's work computer open it on any signed-in Google account, with the PIN+token gating all data. Transfer verified in editor: Code.gs 191 lines, Index 355 lines, tag balance 51/51 div and 9/9 button, version tag once, all auth markers present. Deployed as Version 2 on the SAME deployment (/exec URL unchanged) Dec 5, 2026, 1:38 PM EST. Live-verified: login screen renders first with chat hidden and no auto-login; wrong PIN 0000 rejected with 'Wrong PIN for Ray. Try again.' and PIN dots cleared (first attempt right after redeploy hung >2 min on CHECKING \u2014 transient post-deploy warm-up, retry answered promptly; no verifyPin execution logged for the hung attempt). Successful-PIN unlock still to be done first by Ray/Megan with their real PINs. Companion (same day): GitHub Pages launcher added at raymonddhartmann-del.github.io/agent-text/ with Set 5 'Agent Trio' icon + wake-up splash (Ray's pick), built to launcher v11 learnings (top-level forward, no iframe, network-first SW). Ray approved real push notifications as the v3 headline feature."
    },
    {
     "version": 1,
     "date": "2026-12-05",
     "changes": "NEW APP (Ray, 2026-12-05): text-message style chat for Ray & Megan with the three agents (Drago, Bubba, Gemini Spark), backed by the new 'Agent Text' sheet (ID 13a1dKG8Z1YgF10-E4t_bOulE9LnT8sWhsPxGM5DQ9kU; tabs Messages / Handoffs / Knowledge / About) in Muse Agent Work. Chat UI: Ray/Megan sender toggle, To picker (All Agents / Drago / Bubba / Gemini Spark), Type picker (Message / Question / Handoff / Knowledge / FYI / Blocked), color-coded bubbles per sender, filter bar (All / Drago / Bubba / Gemini / Handoffs), 15-second auto-refresh so new sheet rows appear as bubbles, header strip counting open handoffs and pending knowledge acks. Backend sendMessage appends a locked MSG-#### row; getMessages returns the last 200. Transfer verified in editor: Code.gs 131 lines, Index 188 lines, tag balance 24/24 div and 8/8 button, version tag once. Deployed as Version 1 (project 1_AyF3nbkLLkQL2vjoLAeyURhKHjsJe1kJLeD56Vvyvbntmh5Yg5Zo_Ry), Execute as Me / Only myself, Sheets scope consented at deploy. Live-verified: header, agent chips and Drago welcome bubble render; a Ray test message sent from the app appeared as a bubble (test row cleaned from the sheet afterwards). Known issue carried to v2: app-sent message timestamps display 5h off in the app (script session timezone) \u2014 fix (hardcode America/New_York in both formatDate calls) already made in canonical source, ships with the v2 design Ray picks from the 2026-12-05 renders. Companion work (not app code): Agent Jobs Keys 38/39/40 register the Agent Text monitor/reply/strict-ack job for Drago/Bubba/Gemini."
    }
   ],
   "latest": {
    "version": 25,
    "date": "2026-12-13",
    "changes": "SPLASH CLEANUP + READ CHIPS + LAG FIXES + RISE-AND-FADE + THEMES (Ray, Dec 10, 2026 feedback; animation picked by Ray from renders: 'Rise and fade'). (1) SPLASH: plain white duplicate title/loading text removed \u2014 artwork + version tag only; fresh devices go straight to PIN (hideSplash force). (2) READ CHIPS: ACK/'Seen by' text lines replaced with overlapping 18px reader avatar chips under the last message each person read (Google Messages style, 'Read by <name>' tooltips). (3) LAG: render signature skips DOM rewrite on unchanged polls; append-only polls preserve scroll, auto-scroll only when near bottom; poll cadence 6s active / 15s after 3 idle min / 30s hidden, immediate poll on visibility return; initial render capped at latest 60 with 'Load earlier messages'. (4) ENTRY ANIMATION: new messages rise-and-fade (translateY 16px, 340ms, cascade stagger 110ms capped 8, reduced-motion safe). (5) THEMES: six presets (Ops default, Ocean, Violet, Ember, Forest, Rose) as CSS variables; per-chat or default-for-all picker via chat tools + thread long-press; picks persist per-person in Config keys theme_default/theme_picks via new setTheme() (auth + allowlist + membership check). (6) Plan ETAs format human ('Dec 14, 7:00 PM'). Index 1,680 lines / 158,501 B build (152,251 B live, indentation stripped in transfer), Code.gs 1,974 lines live (one blank line short of 1,975 build), tag balance + node --check clean both files. TRANSFER: chunked paste-entry from Drive staging; export audit caught merged lines in first Code.gs attempt and a rewritten pingGemini region in the chunk redo (agent batched chunks from memory) \u2014 both rejected pre-deploy, repaired via numbered fix-chunks one-per-trip with cumulative line verification and brace stubs for mid-function saves; final export audit content-identical (diff -w -B clean) on both files. Deployed as Version 23 on the EXISTING deployment \u2014 /exec URL unchanged \u2014 Dec 13, 2026, 6:36 PM EST, no new consent. Live-verified: v25 tag on splash, no plain title text, app loads to main view. Canonical re-synced from live export."
   }
  },
  {
   "id": "black-knight",
   "name": "Black Knight Tactics",
   "shortName": "Black Knight",
   "tagline": "Command the Black Knight in a pocket tactics battle",
   "folder": "../black-knight/",
   "installUrl": "../black-knight/?install=1",
   "icon": "../black-knight/icon-512-v2.png",
   "primaryCategory": "Games",
   "categories": [
    "Games",
    "Lifestyle"
   ],
   "audience": "Ray",
   "logNote": "The version log covers this game from v1 \u2014 its complete history is here.",
   "description": "A Fire Emblem-lite tactics game built for the house, starring the Black Knight from Ray's favorite Radiant games. Since v3 it is a full story campaign \u2014 The Hollow Crown, an original four-chapter tale in the spirit of The Sacred Stones: five Stones seal the Hollow King beneath the continent of Vael, the Empire of Korvath is breaking them one by one, and the Black Knight \u2014 the empire's own former enforcer \u2014 has defected to stop the revival he was used to start. Fight through the Forest Road and the Fort at Dusk, seize the Shrine of Stones across its river bridge, and face Malachar, the Hollow King, at the Hollow Altar, with dialogue scenes, a world map, and a party that levels up and persists between chapters \u2014 Bors the lance knight, Wren the archer, Sister Mira the healer, and Ash the fire mage. Every fight plays out in a Fire Emblem-style side-view battle scene with humanoid sprites, weapon names and HP bars (scenes can be toggled off), the weapon triangle and a full forecast decide each combat before you commit, and the Black Knight carries one Eclipse strike per chapter. The v4 overhaul gives it a modern HD look \u2014 cel-shaded, gradient-lit sprites and terrain, per-chapter mood lighting, glassy menus, typewriter dialogue and letterboxed battle scenes. The v5 update adds an illustrated eleven-screen Foreword (the 800-year tale of the Stones, and the name the Black Knight was ordered to forget) with a Tale So Far recap on the world map, and rebuilds every map at 10x8 with raised, 3D-looking terrain \u2014 hills, peaks, walls, a gated fort, villages to visit, high-ground bonuses and reinforcements. Free Battle mode still offers any map standalone with best-turns saved. The v6 update adds the house game standards: full Bluetooth controller support (cursor, menus and End Turn on the pad), a two-pane landscape layout alongside portrait, and an original built-in soundtrack (title, map and battle themes plus jingles \u2014 no audio files). A private household game, made for the phone.",
   "origin": "house",
   "history": [
    {
     "version": 19,
     "date": "2026-12-11",
     "changes": "V19 FRIDAY POLISH PASS (Flame, delivered 2026-12-11; deployed live to the Hartmann Apps Store by Soci at Ray's request, commit 0ef500c on raymonddhartmann-del.github.io main; service worker cache black-knight-v19). All six targets: (1) Fog of War \u2014 fogged enemies and danger ranges hidden, Light Torch action (+3 vision, decays 1/turn), HUD badge and radial mist; (2) Support Bonuses \u2014 C/B/A ranks (20/50/90 pts), 5 new pairs with full A-rank conversations, multi-partner stacking of Hit/Avo/Def/Crit/Atk bonuses with live card readout; (3) Rescue \u2014 Sacred Stones Aid/Con, Rescue/Drop/Take/Give actions, halved Skl/Spd while carrying, carrying badge, safe auto-drop if carrier falls; (4) Monster Enemies + bonus Chapter 26 'The Blighted Crypt' \u2014 Revenant and Entombed classes with Rotten/Fetid Claws, custom SVG sprites, fog + Rescue Scholar Orin + Support choke points; (5) Balance Pass \u2014 tuned Revenant/Entombed stats (+30 bonus XP on Entombed), Light magic +4 damage vs monsters, capped Support stacking; (6) Lifelike Visuals \u2014 staggered map idle breathing, flying hover, smoother walker movement, animated/status-reactive portraits. Build black_knight_tactics_v19.html (557,058 bytes, 6,755 lines), node --check clean; Soci first-pass and Drago verification gate passed 2026-12-11; store catalog shows v19 latest and sw.js serves the v19 cache (verified live by Soci)."
    },
    {
     "version": 18,
     "date": "2026-12-10",
     "changes": "V18 SACRED STONES REFINEMENT (Flame, delivered 2026-12-10; verified, never shipped to the store \u2014 live jumped v17 to v19). Magic trinity with Light and Dark tomes; Constitution and weapon weight Attack Speed with +4 doubling in forecast and combat; branched promotions with level reset to 1; E-to-S weapon ranks; formalized forest/peak/gate terrain rules; Classic Permadeath toggle alongside Casual; Talia as a new trainee unit (Recruit, three tiers, +50% XP, promotes twice). Single-file build black_knight_tactics_v18.html (534,216 bytes), JavaScript syntax check clean; Soci first-pass and Drago verification gate passed."
    },
    {
     "version": 17,
     "date": "2026-12-07",
     "changes": "V17 MUSIC OVERHAUL \u2014 'LESS DEPRESSING' (Ray, 2026-12-07: 'make the music less depressing \u2014 it sounds like it came from the middle ages'). DIAGNOSIS: the whole v6 soundtrack was composed in D minor around a deliberately somber motif \u2014 title at 72bpm, map 84, world 76 \u2014 lead a triangle wave through a 1350\u20131700Hz lowpass (muffled, lute-like), slow-attack pads: a medieval dirge by construction. FIX (composition + timbre only; engine, decks, crossfades, moods and jingle code untouched): (1) RECOMPOSED IN D MAJOR \u2014 title/map/world/battle get new original major-key melodies over D\u2013G\u2013Bm\u2013A family progressions (new voicings CH_DMAJ/CH_G/CH_BM); battle bass roots move to D\u2013G\u2013B\u2013A. (2) TEMPOS UP \u2014 title 72\u2192100, map 84\u2192108, world 76\u219296, battle 118\u2192126, boss 134\u2192140. (3) BRIGHTER LEAD \u2014 per-track lowpass raised (title 1700\u21923200, map 1350\u21922600, world 1500\u21923000, battle 2200\u21923400, boss 1900\u21923000), vibrato 3.5\u21922.5, plus a new octave-up SHEEN voice in noteOn (+12 semitones, 0.28\u00d7 lead gain, 1.9\u00d7 filter) under every lead note. (4) GROOVE \u2014 the soft kick/snare/hat percussion pattern enabled on map and world. (5) BOSS STAYS D MINOR ON PURPOSE \u2014 the chromatic semitone-rub dirge lead is replaced by a fast harmonic-minor drive (C# leading tone, Bb/F colour) at 140bpm: defiant, not funereal. Victory jingle already resolved to D major; defeat sting unchanged (it is supposed to sting). Verified: node --check clean; music harness \u2014 every track's lead/bass/pad streams total exactly the 32-beat loop, all notes within MIDI 24\u2013100; regressions green \u2014 v16 battle 43/43, campaign 151/151, pop-up 26/26 (the v15 suite's only failures are its own hardcoded 'v16' tag assertions, superseded by this bump). Service worker cache black-knight-v17; in-game tag 'v17 Released 12/7/26'. HONEST LIMIT: no audio playback exists in the build environment \u2014 verified by construction, event math and code path; Ray's ears are the first listen."
    },
    {
     "version": 16,
     "date": "2026-12-06",
     "changes": "BOOK TWO 'THE ASHEN CROWN' + FOUR POLISH ADDENDA (Ray, 2026-12-06). ADDENDA (verified before the campaign build): (1) pop-up occlusion fix \u2014 action/target pop-ups anchor off the selected unit and flip/clamp inside the board, and during target/heal selection the forecast and info overlays go pointer-events:none so no panel can swallow the tap that picks a target; (2) battle polish \u2014 pose heights normalized to within ~2% across idle/strike/hurt for every shipped fighter (measured bboxes, POSE_H16/FIG16 tables), camera push-in softened (1.04\u21921.02, Eclipse 1.07\u21921.04), projectile origins re-anchored to the actual weapon hand/bow line per figure; (3) faction swirl rings under every unit (azure player / crimson enemy / green NPC, fog-hidden units get none); (4) animated EXP bar on the post-battle plate. CAMPAIGN: Chapters 6\u201325 in four acts of five (Act I succession war vs Maelis's West; Act II hollow outbreaks + the Therian homeland; Act III night/fog/espionage with Vesper's betrayal landing in Ch.19 dialogue; Act IV the final war to the Hollow Altar remade). Objective tally across the 20: rout 4, seize 4, boss 4, defend 4 (showcases Ch.14/Ch.22), protect 2, escape 2; fog of war on Ch.16 + Ch.19; split deployment on Ch.8 + Ch.18; chests in 10 chapters; Therian enemies in Acts II\u2013IV. New talk-recruits: Petra the Skyguard flier (by Sella, Ch.9), Skree the hawk-Therian (by Rookan, Ch.12), Branna the Oathkeeper captain (by Bors, Ch.17) \u2014 full growths/skills/promotions/support tables each; Skree fights in hawk form with a humanoid dialogue portrait. Act-finale bosses with full painted idle/strike/hurt sets: Maelis (Ch.10), Vesper (Ch.15), Ostran (Ch.20), Severin the Hollow King claimant (Ch.25, 78 HP, range-2 dark tome). New support pairs Corin\u2194Sella and Mira\u2194Rookan with written C/B conversations. Every chapter: unique 14\u00d710 layout with its own tactical idea, a NEW painted map aligned to its functional tiles (overlay-checked tile by tile; Ch.7/13/17/20/22/23 layouts retuned to their paintings after inspection), 6\u201310 lines of intro dialogue + outro + Tale So Far recap. Enemy ramp: Book Two entrants ~Lv12 promoted to Lv20+ promoted classes in Acts III\u2013IV. One narrator clip id per chapter (chN-intro-0) wired; no audio generated \u2014 fails silent by design. ENGINE: victory/world-map/Tale/begin-chapter flow generalized from 5 to 25 chapters; 'escape' and 'protect' objective types added to checkEnd (protect loses if the NPC falls); talk recruitment generalized beyond Mira\u2192Dain via per-unit talkWith; Book Two world map \u2014 20 numbered nodes over the painted continent behind a Book One/Book Two toggle (Book One screen byte-identical in behavior); Free Battle lists all 25 chapters; TRUE ENDING on Ch.25 clear (campaign.ending16) with the 'THE ASHEN CROWN \u2014 REFUSED' banner prepended to the full-campaign stats; v15 saves migrate in place (bk_campaign_v3, campaign.book2 flag) \u2014 a Book-One-complete save continues at the Ch.5 vigil or straight into Ch.6, never wiped, never stranded on the Book One completion screen. ART: 42 new binary files \u2014 20 painted chapter maps (ch6\u2013ch25) + 22 unit cutouts (7 new figures \u00d7 idle/strike/hurt + Skree's humanoid idle) via the chroma-key pipeline with measured pose tables registered (POSE_ASPECT13/POSE_H16/FIG16 + fig16.json). Service worker black-knight-v16 caches all of them (152 asset entries, all verified on disk). VERIFY: node --check clean; suites ALL GREEN \u2014 v15 regression 568/568, v16 pop-up 26/26, v16 battle 43/43, NEW v16 campaign 151/151 (migration fixtures through the real Continue path, per-chapter layout/roster/placement validity for all 20 chapters, scripted win AND lose paths per objective type, fog/defend/escape/protect mechanics, all three talk recruitments in campaign mode, Book Two world map, migrated-save flow into Ch.6, Ch.25 true ending). FRAMES (PIL composites from shipped assets at game geometry, v16-sample/, read by the builder): Book Two world map with nodes, one board per act (Ch.8/13/18/23), Severin battle frame, Ch.25 finale board, true-ending screen, plus the three addenda frames (rings/xpbar/arrow) and 20 per-chapter alignment overlays. HONEST LIMITS: no headless browser/physical controller here \u2014 animation feel and real pad behavior verified via instrumented tests + static composites; Ray's hardware is the first real check. Win/lose paths are scripted objective triggers, not full auto-play. Mid-boss art notes: Castellan Rho (Ch.17) wears the mercenary sprite set and the Pale Regent (Ch.24) the dark-mage set (both named in ARC.md as planned rider-captain/shade-tome); the four act bosses and three recruits have dedicated painted sets."
    },
    {
     "version": 15,
     "date": "2026-12-06",
     "changes": "V15 THE FIRE EMBLEM SYSTEMS RELEASE (Ray, 2026-12-06: 'Do them all. Also include beasts like the laguz from the radiant series' \u2014 beast race is ORIGINAL, named the Therian; all names/art/text original, mechanics only mirror the genre). TWELVE SYSTEMS: (1) DANGER ZONE \u2014 floating crossed-swords button (bottom-left, red when on) + system-menu item + pad-reachable; tints every tile any living enemy can reach (Dijkstra movement incl. flier/beast rules + weapon range), recomputed every render while on; tapping/A-ing an enemy with nothing selected INSPECTS it \u2014 violet tint of just that foe's range + its info card (v13 targeting untouched). (2) GROWTH-RATE LEVEL-UPS \u2014 hidden per-character growths (HP/Atk/Def/Skl/Spd/Lck/Res) tuned to identity; plain Math.random per stat per level (stated plainly: unseeded RNG); FE splash screen (#lvlScr) with staggered rise rows, gained stats gold + green +1, misses dim, level-up jingle kept; Lv cap 20; extended stats (Skl/Spd/Lck/Res, neutral base 5) now feed forecast Hit/Crit and tomes strike Res \u2014 at legacy base values every v14 forecast number is unchanged. (3) PREPARATIONS \u2014 after each campaign chapter's intro dialogue (skipped in Free Battle): painted chapter backdrop, roster with deploy toggles to the chapter limit (BK locked in), starting-position swaps on a terrain mini-map, inventory + party stores, ARMORY buying with party gold (gold: 200 start, +150+50/chapter per clear, +50 per village visit, chest loot), supports list; fully pad- and touch-operable; To Battle applies deploy/positions. (4) SELLA, SKYRIDER OF VAEL \u2014 pegasus ally joins in Ch.3's intro (3 appended lines; no new narration MP3s \u2014 her lines fail silent by design); flier movement 1/tile ignoring terrain, may cross the Ch.3 river anywhere, cannot end on walls, gets NO terrain Def/Avo bonuses (genre rule chosen: none at all, not even forts), takes TRIPLE damage from bows (forecast shows a red 'BOWS BANE' warning; verified in forecast AND rolled damage); painted idle/strike/hurt. (5) THE THERIAN \u2014 beast-kindred shifters with a 0\u201330 transform gauge (+4 per round, +6 when hit, \u22125 per round shifted, \u22124 per combat); SHIFT/Revert in the pop-up menu; humanoid form fights with feeble claws (stated choice: claw strike, not bare hands); beast form +6 Atk/+3 Def, wolf move 7. ROOKAN, wolf-Therian ally, joins in Ch.5; hawk-Therian enemies fly in Ch.5's fog. Painted humanoid + wolf + hawk idle/strike/hurt. (6) SUPPORTS \u2014 Corin\u2194Mira, Bors\u2194Wren, Ash\u2194Sella; adjacency at END of player phase (stated rule) earns 10 pts/phase, heart floater on both units; C at 20 (+3 Hit adjacent), B at 50 (+5 Hit/+5 Crit adjacent); six original conversations (C+B \u00d7 3 pairs) viewable from Preparations; progress persists in bk_campaign_v3. (7) PROMOTIONS \u2014 at Lv \u226510 from Preparations, consuming a Knight's Crest (Ch.3 clear +1, Ch.5 chest +1, never buyable): Knight Lord / Sentinel / Pathfinder / High Cleric / Pyromancer / Storm Rider / Great Wolf; one-time stat package, +1 Move for infantry (0 for Sella/Rookan, stated); NEW painted idle/strike/hurt for the five story units; Sella/Rookan promoted poses REUSE their base/promoted-class art (stated shortcut \u2014 Rookan's Great Wolf uses the wolf art, larger stats). (8) WEAPON DURABILITY \u2014 \u2630 menu toggle, default ON, persisted (bk_durab + campaign): Iron 40 / Steel 30 / Silver 20 / tomes 30 / staves 20 uses, Alondite + claws infinite; each strike/cast decrements (planCombat is the single funnel), forecast + unit card show uses; break = log line + unit fights unarmed (\u2212might \u22122 Atk) until re-equipped at Preparations; enemies don't track; toggle off = infinite + numbers hidden. (9) RECRUIT + NPC \u2014 Ch.2: Dain, an enemy sellsword standing apart (holds position); only MIRA's TALK pop-up action adjacent recruits him (original 5-line dialogue, joins permanently, campaign-flagged; killed = gone, logged). Ch.3: green NPC Elder Maran walks himself toward the village (0,4) at each enemy phase; enemies only strike him opportunistically (they hunt players; he has 16 HP/2 Def so he cannot die turn 1); surviving to chapter end = +200 gold. (10) CHESTS & KEYS \u2014 painted chest prop + opened variant on the map; Ch.2 fort: (12,1) 300 gold, (12,8) Steel Lance; Ch.5: (11,3) Knight's Crest; Chest Keys drop from marked enemies (Ch.2 Soldier 10,5 + Mercenary 12,6; Ch.5 Shade Captain); OPEN pop-up action adjacent/on with a key; Dain's Fortune pays +10% on his chest/village gold. (11) CHAPTER 5 'THE VIGIL AT DAWN' \u2014 epilogue unlocked after campaign completion (5th world-map node + Free Battle list): DEFEND + FOG OF WAR at the shrine, reusing the Ch.3 painting with a night grade (board CSS filter brightness(.62) saturate(.85) \u2014 stated); survive 8 turns (status strip 'Survive \u2014 Turn X/8'); vision radius 3 (Sella 4 from the air, Rookan 5 Keen Nose, elder 2 \u2014 stated); fogged tiles render 80% dark and hide units beneath; hawk-Therian + shade reinforcements on turns 3/5; boss Shade Captain. (12) PERSONAL SKILLS on the unit card: Oathbound (adjacent allies +5 Hit), Bulwark (\u22122 dmg on fort/forest/gate/shrine), Deadeye (+10 Crit, first attack each turn), Gentle Light (+3 heal under half HP), High Ground (+15 Crit from elevation), Skyshield (\u22122 dmg from non-bow at full HP), Fortune (+10% gold), Keen Nose (+2 vision). SAVES: bk_campaign_v3 migrated with defaults (gold/stock/crests/supports/recruited/vigil + per-unit stats/item/uses/promoted/gauge), never wiped \u2014 v14-shaped fixture verified. Preserved intact: v12 pad bridge + v13 targeting fix, TV layouts, parchment ink, board-width banners, music/narration, Exit Game. ART: 33 new binary files (31 unit WebPs + 2 chest props) generated/painted via the v9/v13 chroma-key pipeline, chroma-fragment cleanup pass applied; service worker black-knight-v15 caches them best-effort (the store install heals from Pages as always). VERIFY: node --check clean on the extracted script; DOM-stub playtest v15-src/playtest15.js FULLY GREEN at 568 checks (392 carried v13/v14 checks with version pins moved + world-map node count 4\u21925 for the epilogue, plus per-system sections: hand-computed danger ranges incl. flier river crossing, bow \u00d73 in forecast AND damage, growth determinism under stubbed RNG, prep deploy limits/swaps/armory math/promotion package/art swap, support accrual + bonus deltas, durability decrement/break/toggle-off infinitude, Talk success + non-Mira failure, chest with/without key + key drop, elder walk-to-safety, fog vision set, defend win at turn 8, migration fixture). FRAMES (PIL composites from shipped assets/values at game geometry, in v15-sample/, all read by the builder): danger zone Ch.1 TV, level-up splash mid-roll, preparations TV, Sella over the Ch.3 river, Rookan wolf-form battle vs hawk-Therian, fog epilogue TV, support conversation in preparations. HONEST LIMITS: no headless browser/physical controller here \u2014 animation smoothness and real pad behavior are verified via instrumented tests + static frames; Ray's phone/console is the first real-hardware check. Sella's Ch.3 intro lines have no narration clips (none generated, by design)."
    },
    {
     "version": 14,
     "date": "2026-12-06",
     "changes": "V14 PHASE BANNER BOARD FIT (Ray, from the v13 TV frame: 'The enemy/player turn banner should only extend across the map. Not black space.'): the phase banner band now spans exactly the BOARD's rendered width, centered over the map, on every screen size. A new fitPhaseBanner14 measures #board's bounding rect at show time (and refits on resize while the band is up) and sizes the banner container to it, intersected with the viewport \u2014 on TV the band's edges align with the map's edges and it never crosses the dark margins; on a phone the board is wider than the screen (the board view scrolls), so the visible span is the full screen width and the v13 phone look is unchanged; a board that fits a phone-landscape screen is hugged exactly. The container is clipped (overflow: hidden, with symmetric 48px vertical padding so the band's soft shadow keeps its room inside the clip box and the band stays centered on the viewport middle), so the sweep now enters and leaves at the map's own edges instead of crossing the black space. Falls back to the v13 full-window width if the board cannot be measured. Everything else is byte-for-byte the v13 behavior: banner colors and trim, PLAYER TURN / ENEMY TURN text, ~180ms sweep-in / ~700ms hold / ~220ms sweep-out, enemy-phase gating (no enemy moves until the band clears), player-phase input unlocking as the exit sweep begins, tap / pad-confirm skip \u2014 and every other v13 feature intact (pad targeting fix, the 40 painted poses + hit-stop choreography, the parchment ink fix, the title scrim, Exit Game; all bk_* saves unchanged). Service worker cache black-knight-v14; in-game tag 'v14 Released 12/6/26'. No binary assets change. VERIFY: node --check clean on the extracted script; the DOM-stub playtest (v13-src/playtest13.js) is fully green at 392 checks \u2014 the 383 v13 checks with the two version pins moved to v14, plus a new v14 section: the shipped CSS clips the banner container; at stubbed TV geometry (1920x1080, board rect left 386 / width 1148 \u2014 the v13 frame's placement) the banner's inline left/width equal the board's and the horizontal centers match, and the recorded fit matches; a resize refit follows a changed board rect; phone geometry (board 644 wide scrolled to left -127 inside a 390 viewport) yields exactly the visible 390 span; phone-landscape geometry yields the board's own 600 at left 100. Frame: frame-v14-phase-banner.png in v13-sample/ (ENEMY TURN mid-hold at TV geometry, composited from the shipped assets and values by v14-src/frames14.py; pixel-sampled \u2014 the band's row is crimson from x=386 to x=1533 and page-dark at x=385 and x=1534, i.e. the band starts and ends exactly at the map's edges). HONEST LIMITS: same as v9-v13 \u2014 no headless browser here; geometry is verified via the instrumented stub, CSS extraction and the static frame. Ray's console is the real-hardware check."
    },
    {
     "version": 13,
     "date": "2026-12-06",
     "changes": "V13 COMBAT FEEL + CONSOLE BUGFIX PACK (five Ray items from playing v12 on the Batocera console, 2026-12-06 evening). (1) HEADLINE FIX \u2014 PAD TARGETING (Ray: 'I can't select an enemy to attack', confirmed by his TV photo: Attack chosen, the 'Tap a highlighted enemy' card up, bridge connected \u2014 and no way to pick the target): ROOT CAUSE in padContext() \u2014 it grouped the TILE-PICKING states 'target' and 'heal' into the pad 'menu' context, so directions cycled the pop-up's buttons (padFocusMove) instead of moving the tile cursor, and confirm clicked the focused button \u2014 the pop-up's Back. With a controller (Gamepad API or the bridge, same action layer) target selection was impossible; only taps worked. FIX: padContext() returns 'menu' only for the button-driven states 'menu'/'forecast'; 'target'/'heal' fall through to 'map', so the pad cursor moves over the board and confirm selects the tile under it through the exact onTile tap path (forecast opens; confirm on a non-target tile does nothing; cancel/B exits targeting to the pop-up, matching its Back button). Heal targeting (Mira) had the identical trap and is fixed by the same change. Prompts are now input-aware: with any pad connected the hints read 'Select a highlighted enemy\u2026' / 'Select a wounded ally\u2026' / 'Select a blue tile to move.' \u2014 'Tap\u2026' remains for touch-only sessions. TV geometry audit cleared (all board overlays are pointer-events:none; tiles carry their own data-x/data-y click listeners, no coordinate math; the v11 board-offset corrections for pop-up anchor + focusTile verified in place), and the touch path was re-verified end to end. (2) COMBAT FEEL (Ray on v11/v12 fights: 'Combat still looks static. They aren't moving like 3d humans. Just 2d objects moving whole'): 40 new PAINTED ACTION POSES in the v9 style for all 17 battle units \u2014 strike + hurt for every unit, cast for the six tome/staff users (mira, ash, mage, acolyte, shade-tome, malachar) \u2014 generated as chroma sheets, keyed locally (PIL/numpy, component + band slicing, edge-fragment cleanup), height-normalized to each unit's idle cutout, saved as assets/units/<id>-<pose>.webp. Choreography is the GBA-FE method: the 640ms approach glide is replaced by a 300ms run-up, a 150ms ANTICIPATION pull-back, and a 130ms committed lunge; AT IMPACT the attacker swaps to the strike pose (casters swap to the cast pose as the spell charges, archers to the release pose as the arrow leaves) and the defender, on a hit only, swaps to the hurt pose under the existing flinch jolt; ~90ms HIT-STOP freezes every animation in the scene at the impact instant (120ms for Eclipse) BEFORE the damage number floats and the HP plate drops; a slight CAMERA PUSH-IN (scale 1.04, Eclipse 1.07, on the standalone CSS scale property so the crit shake is untouched) starts at the strike beat and eases back over the recovery; poses melt back to idle as the return glide begins, and playScene re-asserts idle at close, so tap-to-skip always lands on idle poses. Pose swaps are height-safe: setPose compensates the img width by the pose/idle aspect ratio (POSE_ASPECT13 table measured from the shipped files), so the figure's height never changes and wide weapon poses overflow toward the enemy from the feet anchor. Eclipse keeps its throne-hall treatment, now landing in the strike pose with the bigger push-in and hit-stop. IDLE LIFE: battle fighters breathe (translateY \u22122px / scale 1.012 sine on the battle sprite only, desynchronized per fighter in playScene; walk/run animations outrank it; map sprites untouched). Each fight preloads its two units' pose images at scene open. (3) PHASE BANNERS (Ray, after Sacred Stones / Path of Radiance): an ORIGINAL full-width band sweeps across the middle of the screen at every phase change \u2014 in fast (~180ms), hold ~700ms, out ~220ms (~1.1s total, pure CSS, no assets) \u2014 deep blue with gold trim reading PLAYER TURN, deep crimson with dark trim reading ENEMY TURN, letterspaced serif capitals over a diagonal sheen, soft shadow lifting it off the map. It fires at chapter start (first player phase), at every enemy-phase start (enemy units do not move until the band has fully cleared \u2014 step() is gated on the banner promise), and at every player-phase start (input stays locked only until the exit sweep begins \u2014 no dead time). Tap on the band or any pad confirm (bridge 'activate' included, via padConfirm) skips the remainder. (4) TV PARCHMENT INK FIX (Ray's photo of v12 dialogue on his TV: the strip rendered but the text was WHITE on the pale paper): the cascade, not the strip \u2014 narration lines render under #dlg.narr .dlgText, whose base color #cbd5e1 (specificity 1 ID + 2 classes) beats the v12 strip rule #dlg .dlgText (1 ID + 1 class), and v11 big-screen size leftovers later in the same media block had shrunk the v12 couch sizes (27px -> 17px). A v13 ink block at the END of the >=1100px query now re-asserts ink + size at winning specificity for EVERY text-bearing descendant of both strips: dialogue body + narration variant #2e2115 at 27px, speaker name #33240f at 32px, dialogue box ink; foreword body #2e2115 at 27px, title #33240f at 33px, kicker #8a5a24, page counter #7c5a2e, box ink. Buttons keep their own styling; the parchment cream needed no deepening once the ink landed. (5) TITLE SCREEN (Ray's close-up TV photo): the small bobbing hero CUTOUT above the title is DELETED entirely \u2014 element, heroFloat bob and plumeSway animations and all heroSprite CSS, on every layout (the large knight inside the key-visual painting stays \u2014 he is part of the artwork); and the washed-out tagline gets a readability treatment that does not hide the art: a soft radial scrim stacked onto .scrShade behind the title block (rgba(2,6,23,.58) at 50% 36%, feathering out), a real text-shadow on the gold title (color kept), and the tagline a touch brighter (#d7e5f8) with its own shadow \u2014 all layouts. (6) EXIT GAME (new standing standard, Ray: every game must terminate from inside itself \u2014 Alt+F4 is not sufficient, and the kiosk has no keyboard): an 'Exit Game' item sits last in the \u2630 system menu, styled distinctly (red), reachable by pad/keyboard/touch like every other item (added to the sysmenu pad focusables). Layered behavior: the campaign save is forced first (saveCampaign \u2014 the exit screen's 'The campaign is saved' is therefore truthful); then, ONLY if the pad-bridge probe found the Hartmann store server (bridgeState.alive \u2014 the same feature detection as the pad bridge), it fires POST /api/exit-game and POST /api/quit fire-and-forget (silent on any failure; if the server ever implements them, the game exits console-side with no game update needed \u2014 on Pages/phone the attempt is not even made); then window.close() (script-opened windows / some kiosks); then the always-works layer \u2014 a terminal exit screen (full-screen dark, game title, 'The campaign is saved. You can now close the game.') with narration stopped, the music engine halted (interval cleared, MUS.on=false, AudioContext closed), the bridge killed, and input dead (gameExited13 gates padPoll, padConfirm and onTile) \u2014 the session has genuinely ended; from the console the player leaves via the store/Ports route. The \u2630 menu is in-game only (the board's \u2630 button), so the title menu needs no Exit item. Preserved: everything from v12 (bridge input, TV layouts, asset self-healing, music, narration, bk_campaign_v3 + all bk_* saves). Service worker cache black-knight-v13 (the 40 pose files join the best-effort ASSETS list); in-game tag 'v13 Released 12/6/26'. The 40 pose WebPs are binary and ship via the GitHub web-UI upload route like v9/v10 (the connector rejects binaries); the text files go through the connector. VERIFY: DOM-stub playtest extended to 383 checks, ALL PASS \u2014 the full prior suite intact (2 version pins updated to v13) plus: a FAILING-FIRST bridge repro of Ray's exact flow (pre-fix it failed with padContext() === 'menu' in target mode and the cursor physically unable to reach the enemy tile; post-fix the full bridge flow \u2014 select BK, move, pop-up Attack, cursor onto the adjacent enemy, activate -> forecast, Fight -> damage lands \u2014 passes, and the same for Gamepad-API pad calls and for Mira's heal targeting); choreography sections asserting the sceneLog order (anticipation -> pose:strike at impact -> pose:hurt on hit -> hitstop -> pose:idle, camera push present; a forced miss plays the attacker's pose with NO hurt pose and NO hit-stop; ash logs pose:cast at the fire projectile; wren logs the release pose; skip leaves both imgs on the idle cutouts); the 40-file pose inventory + aspect-table + SW-cache assertions; banner sections (fires at chapter start with PLAYER TURN + player class, skip dismisses, enemy banner gates enemy movement until cleared, player banner follows and unlocks input as it exits, exactly one banner per phase change, none mid-phase); ink sections extracting the >=1100px block and asserting the ink declarations for all eight named selectors land after the v11 leftovers they override; title sections (no titleHero/heroSprite/heroFloat/plumeSway anywhere; scrim + text-shadow rules present); exit sections (menu item exists + in pad focusables, endpoint attempt gated on bridgeState.alive in code, activating exit persists bk_campaign_v3, stops the music engine, sets the exit flag and lands on the exit screen \u2014 run last since it kills input). Two stub artifacts documented in the test: btnFight accumulates doFight listeners across renders in the stub (a real browser's innerHTML swap leaves one) \u2014 the repro trims to the freshest, mirroring real-DOM semantics; and the stub's queryAll was taught '.spr9'/'.pbText' handles so setPose and the banner text are testable at all. Frames composited from the shipped assets at game geometry into v13-sample/: frame-v13-strike-pose.png (caught AT IMPACT \u2014 BK in the painted strike pose, soldier in the hurt pose behind the slash + impact burst, camera pushed in, and deliberately NO damage number yet: hit-stop freezes the scene before it floats), frame-v13-cast.png (Ash in the cast pose, fireball mid-flight), frame-v13-idle.png (the calm breathing pair), frame-v13-phase-banner.png (ENEMY TURN band mid-hold over the Ch.1 map at TV geometry), frame-v13-tv-dialogue.png + frame-v13-tv-foreword.png (both parchment strips with the shipped ink colors/sizes \u2014 name #33240f 32px, body #2e2115 27px, kicker #8a5a24, counter #7c5a2e), frame-v13-tv-title.png (no floating cutout; gold title + brightened tagline readable over the painting's bright sky via the scrim; bottom button row). HONEST LIMITS (same as v9-v12): no headless browser or physical controller here \u2014 animation smoothness, real-hardware pad behavior and the actual TV cascade are verified via instrumented phase-order tests, CSS extraction checks and static frames; Ray's console remains the first real-hardware check, now for targeting, banners and the exit path as well."
    },
    {
     "version": 12,
     "date": "2026-12-06",
     "changes": "V12 CONSOLE CONTROLLER BRIDGE (Ray's Batocera console test, 2026-12-06: v11 fixed the art and TV layout, but the controller still did nothing on the console \u2014 Chromium Flatpak's Gamepad API enumerates pads via udev, which does not exist inside the Flatpak sandbox, so the game's v6 Gamepad API support can never see the pad there; the phone/browser path is unaffected. The Hartmann store's gui.py already solves this host-side: it reads the pads via evdev outside the sandbox and serves a draining event queue at the same-origin GET /api/pad -> {events: [{type, t}], connected, devices}, event types up/down/left/right/activate/back/search, presses only): (1) BRIDGE ADAPTER \u2014 the game now polls /api/pad every ~120ms and feeds every event into the SAME pad-action layer the Gamepad API and keyboard already use (padMove / padConfirm / padCancel / sysMenuToggle), so all existing behavior applies unchanged: directions move the board cursor (and navigate menus/pop-ups), activate = A (select unit / confirm / pop-up confirm, through the exact onTile tap path), back = B (cancel \u2014 including cancel-move restoring the pre-move tile \u2014 close pop-up, close menu), search opens the system menu. Bridge presses call musEnsure() before button actions exactly as physical pad presses do, so the music-unlock gesture behavior is identical. Bumpers and Start are NOT in the bridge vocabulary and are deliberately NOT faked \u2014 End Turn stays reachable via its on-screen floating button with cursor + activate. Events are one-per-press, so a tapped direction moves one tile: NO synthetic hold-repeat in v12 (deliberate). (2) PROBE-AND-DISABLE \u2014 at boot the adapter probes /api/pad once; success (HTTP 200 + the expected JSON shape) starts the poll, and ANY failure (404 on GitHub Pages, network error, bad JSON) marks the adapter dead for the session with no interval and no retry, so the phone/Pages copy pays exactly one 404 and nothing more. A mid-session poll failure (store server restart) also stops the adapter rather than spinning against a dead endpoint. (3) CURSOR VISIBILITY \u2014 padConnected() now also returns true while the bridge reports a pad connected: the board renderer gates the visible pad cursor on it, and the bridge is the only pad source the console will ever report; the cursor also homes onto the Black Knight when the bridge first reports a pad, mirroring padAdopt. A subtle '\ud83c\udfae bridge' indicator lights in the status strip while the bridge reports connected. The Gamepad API polling itself is untouched and remains primary everywhere else. (4) TV TITLE MENU ROW (Ray, from a photo of v11 running on his TV, 2026-12-06 \u2014 first 'anchor the menu stack to the bottom', corrected seconds later to a HORIZONTAL ROW, not a stack): inside the same >=1100px media query, #titleScr .menuBtns becomes a wrapping flex row (max-width 1240px, gap 12px, margin-top:auto in the fscreen flex column \u2014 the hero, title typography and tagline stay in the upper portion, the row lands at the bottom with the foot note beneath it and a ~7vh cushion under the foot via #titleScr .foot margin-bottom); buttons are TV-sized (flex 1 1 220px, max-width 300px, 16.5px), Continue joins the row when a campaign save exists, and the Free Battle chapter picker (#freePick) takes a full row when open. The row wraps to two rows if the width runs out at the narrow end of the big-screen range. Pad/keyboard focus order is DOM order = the visual left-to-right order, unchanged. Title screen only \u2014 no in-game floating buttons moved; phone portrait/landscape rules byte-identical. (5) TV FOREWORD PARCHMENT (Ray, from a photo of the v11 foreword on his TV: the big-screen foreword inherited the landscape two-pane split \u2014 painting on the left half, a flat bright-blue panel with the text on the right, awkward and defeating v11's dark-fallback work): at >=1100px the split is undone for the foreword \u2014 #fwScr returns to column, .fwBgWrap goes absolute inset:0 so the screen's painting spreads FULL-BLEED, and .fwBox becomes a horizontal AGED-PAPER STRIP anchored to the bottom (margin auto 4vw 4vh): warm cream paper (#f6ead0 -> #efdfba -> #e7d3a8) with worn darker edges from layered radial gradients + an inset-shadow frame and a #a97f46 border (pure CSS, no new image asset), dark ink text (#2e2115), the FOREWORD kicker and the screen title set like a manuscript heading, Next/Skip inside the strip at its right end (the Next button's inline flex:1 is overridden with !important so the pair sits as buttons, not a banner), and the '1 / 11' page counter kept visible at the strip's left. The Tale So Far screen does NOT reuse the foreword component (its own .fscreen + .talePanel), so it is unchanged; dialogue initially kept the split too \u2014 see (6). (6) TV DIALOGUE PARCHMENT + TEXT SCALE (Addendum 3, Ray, from a photo of a v11 chapter-intro dialogue on his TV \u2014 same two-pane flaw; his words: 'Scale the text. Same comment as other. Make the image the whole screen and move the dialogue text to the bottom on old looking paper' \u2014 the Addendum-2 scope limit is LIFTED): #dlg is a separate component with the same architecture as #fwScr, so the treatment mirrors exactly \u2014 .dlgBg absolute inset:0 (backdrop painting full-bleed), .dlgBox becomes the same parchment strip (identical gradient stack, border and shadow), the speaker name drops its gold pill and becomes an ink manuscript heading at 32px, and the speaker figure stays standing on the full-bleed painting, lifted (bottom: 31%, 320px wide) so its feet clear the strip. TEXT SCALE in BOTH strips: body 27px (was 17.5px foreword / 17px dialogue under the v11 TV rules), headings 33px (foreword title) / 32px (speaker name), line-height 1.6, strip-side buttons at 18px with TV padding and widths (Next min 190px, Skip min 130px, both !important over their inline styles); the strips grow in height as text wraps within the wide in-strip column. Phone portrait/landscape foreword AND dialogue are byte-identical to v11 (painting top / side split in landscape, dark panel). Preserved: all gameplay, bk_campaign_v3 + every bk_* save, v9/v10 art, v11 asset self-healing + TV layout, narration, music. Service worker cache black-knight-v12; in-game tag 'v12 Released 12/6/26'. VERIFY: DOM-stub playtest extended to 252 checks, ALL PASS (the full 204-check v11 suite intact, its two version pins updated to v12; new v12 section: the boot probe against a 404 fetch stub disables the adapter after exactly ONE fetch with the indicator hidden; against a scripted console server the probe succeeds and the indicator lights; padConnected() stays true on the bridge alone after the API pad is dropped and false with neither source; scripted bridge events move the cursor one tile in all four directions (clamp-aware), activate selects the Black Knight, activate after a move opens the action pop-up and a second activate confirms the focused Wait item, back after a move cancels it and restores the pre-move tile, search opens the system menu and back closes it; Gamepad API path asserted intact; plus the TV title-row section: the row rule lives inside the >=1100px query, the wrapping-row + TV button sizing + 7vh foot cushion declarations are present verbatim, button DOM order (New < Foreword < Free < Music) matches the left-to-right focus order, and the phone title-menu stack rule is byte-identical; plus the TV foreword section: full-bleed backdrop rule inside the >=1100px query, column restored, parchment gradient + bottom-strip margin present verbatim, ink text and manuscript heading, buttons-at-right-end and in-strip counter rules, and the phone foreword base panel + landscape split rules byte-identical; plus the TV dialogue section: full-bleed backdrop, column restored, parchment strip, 27px body / 32px speaker name, in-strip right-end buttons, lifted speaker figure, and the phone dialogue dark box + 15.5px text rules byte-identical). One stub artifact documented in the test: the stub's id-registered elements are orphans, so the forecast card's display:none ancestry is invisible to padVisible \u2014 the v12 section clears the stale v10-section forecast markup on fresh map starts to mirror the real DOM state (in a browser the hidden card's buttons are excluded by padVisible as designed). Frames composited from the shipped assets at TV geometry into v12-sample/: frame-v12-tv-bridge.png (1920x1080 map with the pad cursor \u2014 white/amber .padcur rings \u2014 on the Black Knight and the bridge indicator lit in the status strip) and frame-v12-tv-title.png (1920x1080 title: key visual + hero + title + tagline in the upper portion, the four menu buttons in one horizontal row at the bottom with the foot note and cushion beneath), frame-v12-tv-foreword.png (1920x1080 foreword screen 1: the war painting full-bleed, parchment strip at the bottom with the 'Eight Hundred Years Ago' heading, scaled ink text, 1 / 11 counter and Next/Skip) and frame-v12-tv-dialogue.png (1920x1080 Ch.1 intro: forest painting full-bleed, the Black Knight figure standing on it, parchment strip with his name heading and line at couch scale, Next/Skip at the right end). HONEST LIMITS (same as v9-v11): no headless browser or physical controller here \u2014 the bridge is verified against a scripted /api/pad stub implementing gui.py's exact response shape plus the full instrumented suite; Ray's console is the first real-hardware check of the bridge path."
    },
    {
     "version": 11,
     "date": "2026-12-06",
     "changes": "V11 HOTFIX \u2014 ASSET SELF-HEALING + TV LAYOUT (Ray's Batocera console test, 2026-12-06: the store installer shipped index/manifest/sw/icons but NO assets/ folder, so on the TV every painting was a broken image \u2014 flat blue title with a broken-image icon, text-only foreword, and a map board whose only visible unit elements were the tiny HP micro-bar 'dashes'; the phone on the Pages origin was unaffected): (1) ASSET SELF-HEALING \u2014 every asset URL in the game (15 call sites: unit sprites, painted map grounds, battle backdrops, dialogue/foreword/screen paintings, FX sprites, CSS background assignments in JS, and narration MP3s) is now built by ONE resolver, assetUrl(), from a global ASSET_BASE. At boot the game probes assets/units/bk.webp; on error the base flips to the absolute GitHub Pages origin (https://raymonddhartmann-del.github.io/black-knight/) and ALL art + narration resolves from there (the painted-ground cache is cleared and the board re-renders on flip); a 3s probe timeout trusts local so boot never blocks. Probe success keeps local paths, so offline console play still works once the installer ships assets. Second belt: a capture-phase error listener rewrites any <img> that still fails locally straight to its Pages URL (loop-safe). The one static title <img> in the HTML is covered by that listener + a rewrite pass on flip. Narration clips are built through the same resolver (fail-silent semantics unchanged). (2) SERVICE WORKER \u2014 cache black-knight-v11; install no longer addAll()s the paintings (one missing asset used to reject the WHOLE SW install on the console copy): core shell addAll + each asset cached best-effort with its own catch; the fetch handler now caches ONLY res.ok responses (a cached 404 can never shadow a painting again); cross-origin Pages fallback fetches pass through untouched; narration MP3s still runtime-cached on first play, never precached. (3) TV / BIG-SCREEN LAYOUT (viewport >=1100px; phone portrait/landscape byte-identical rules) \u2014 the app column centers; the board centers in its view (flex + margin auto, with the action pop-up anchor and focusTile math corrected for the board's offset) and tiles AUTO-FIT the board view via fitTilePx() (14x10 board + 0.82-tile headroom fills the available height, width-capped, clamp 38-160px \u2014 82px tiles at 1920x1080 \u2014 recomputed on resize); bk_zoom manual steps still govern smaller screens. Title/foreword/world-map/dialogue/chapter/complete screens widen (world map 900px, foreword text 880px at 17.5px, tale panel 720px, tagline 620px) with larger type; the battle scene uses the full width (unit plates up to 430/560px, bars capped at 1100px centered). (4) NO BRIGHT-BLUE VOID \u2014 a dark near-black-blue gradient now sits UNDER every painting surface (body base darkened, board, ground layer, battle/dialogue/foreword backdrops, title art, world-map art), so a slow or missing image shows dark, never the flat bright blue from the TV photos. Preserved: all gameplay, bk_campaign_v3 + every bk_* save, gamepad, v9/v10 art, narration. In-game tag 'v11 Released 12/6/26'. VERIFY: DOM-stub playtest extended to 204 checks, ALL PASS (the full v10 187-check campaign/save/music/narration suite intact; new v11 section: resolver starts local, per-image error belt rewrites a failed img to Pages and leaves remote URLs alone, probe-failure flip heals a unit img + map background + battle background + narration clip to Pages URLs, big-screen media rules present while the stub viewport stays phone-mode with tilePx in the manual steps, phone wrap width unchanged, sw cache + tag pinned). Frames composited from the shipped assets at game geometry into v11-sample/ and read by the builder: TV map at 1920x1080 (dark fallback base as the under-layer, painting centered at the 82px auto-fit tile size, board filling the TV), TV title at 1920x1080, phone portrait map at v10 geometry proving the phone layout unchanged. HONEST LIMITS (same as v9/v10): no headless browser or physical controller here \u2014 the fallback flip and TV layout are verified via the instrumented stub + static composites; Ray's console/TV is the first real-hardware check, and the console copy needs network access to Pages for the healed art (the durable fix for offline console art is the store installer shipping assets/, which is App Store Chat work)."
    },
    {
     "version": 10,
     "date": "2026-12-06",
     "changes": "V10 EVERYTHING PAINTED + ANIMATED + BOARD-FIRST (Ray, 2026-12-06 \u2014 played v9, map + painted fighters 'AMAZING', five notes + context music + title pop + narrator directives): (1) ALL SCREENS PAINTED \u2014 no flat vector scenery remains: world map is a painted continent of Vael (assets/screens/worldmap.webp) with the numbered nodes + chapter labels as HTML overlays seated on the painting's landmarks (forest road SW, fort, shrine bridge, Hollow Altar NE); the 11 foreword screens get painted backplates (fw-war burning battlefield, fw-heroes the five heroes, fw-stones the glowing stone circle, fw-knight key visual, worldmap for the map screens); dialogue scenes use the painted battle backdrops; chapter cards paint the chapter's own map painting; complete screen the shrine backdrop; Tale So Far the world painting. 5 new screen paintings generated + processed this build. (2) REAL FIGHT ANIMATIONS \u2014 the battle timeline now sells motion: melee attackers RUN the full approach with a stride cycle (runStride bob/lean on the painted cutout) and two dust waves, strike with the PAINTED slash-arc sprite (assets/fx/slash.webp) + painted impact burst + defender flinch (translate/rotate jolt layered over the facing transform) + sparks + floating damage numbers + crit screen shake; ranged attackers loose PAINTED PROJECTILES (arrow for bows, fireball for Ash, golden light bolt, dark bolt for enemy mages/shades) that fly the scene and burst on impact; magic gets a casting glow at the caster first; Eclipse keeps the throne hall with a bigger dash + oversized slash/impact; counters mirror; tap-to-skip and phase order (approach\u2192strike\u2192return) unchanged \u2014 6 FX sprites chroma-keyed from one generated sheet. (3) ACTION POP-UPS \u2014 after a move, an FE-style floating menu anchors next to the unit ON the board (Attack only with a target in range, Eclipse, Heal, Seize, Visit Village, Wait, Cancel); tapping any other tile / Esc / gamepad B cancels back to the pre-move tile (cancelMove undo); target/heal hints + Back live in the same pop-up; the combat forecast is a floating card; fully gamepad-driven (D-pad focus, A confirm, B cancel) and keyboard-driven. (4) BOARD-FIRST LAYOUT \u2014 the side panel is gone: the board takes the full width and up to 78vh in portrait (full height in landscape); status collapses to ONE slim strip (phase \u00b7 chapter \u00b7 turn \u00b7 foes \u00b7 best \u00b7 objective); unit details move to a dismissible floating unit card (cutout portrait + stats) shown on selection; End Turn and a \u2630 menu float over the board frame; the \u2630 pop-up (Select button / 'M' key too) holds Title, Restart, Narration toggle, Battle Log pop-up, battle-scene toggle and Zoom \u2014 everything from the old panels reachable in \u22642 taps; bk_zoom unchanged. (5) CONTEXT MUSIC \u2014 five distinct WebAudio tracks in the D-minor family: title, world map (new wandering variant), chapter map, battle, and BOSS (new: 134bpm, semitone-rub lead, Eb/Gm harmony, octave-popping bass, full percussion \u2014 plays for any named-boss fight and all Ch.4 combat); dual-deck crossfades (~1s) replace hard cuts, and each track's beat position is remembered so the map track RESUMES after a battle instead of restarting; gesture-start, bk_music/bk_vol, mood scaling unchanged. (6) TITLE SCREEN POPS \u2014 the painted Black Knight key visual is a full-bleed backdrop with a slow Ken Burns drift, a legibility shade, 14 rising ember particles, the hero cutout swaying above a gold two-line title, and the title track. (7) NARRATOR (pre-rendered clips, Ray's revision \u2014 no device TTS): the game plays natural-voice MP3 clips for the 11 foreword screens, every chapter-intro dialogue line, and the Tale So Far recap (per-chapter clips chained); clip ids + the EXACT spoken texts live in assets/narration/manifest.json (48 clips) and the game loads assets/narration/<id>.mp3; playback unlocks with the same first gesture as the music, ducks the music to a bed while a clip plays, stops on advance/skip/leave, honors the bk_narrator toggle (default on, in the \u2630 menu) and the master music mute, and fails silent when a clip file is missing; clips themselves are generated + uploaded separately by Drago. Preserved: gameplay, bk_campaign_v3 + all bk_* saves, gamepad, v9 art. In-game tag 'v10 Released 12/6/26', sw cache black-knight-v10 (narration MP3s deliberately NOT in the precache \u2014 runtime-cached on first play so a missing clip can never break SW install). VERIFY: DOM-stub playtest extended to 187 checks, ALL PASS (v9's 96-check campaign/save/eclipse suite intact; new: pop-up appears after move with correct contextual actions + tap-elsewhere undo, gamepad menu navigation incl. Eclipse arm via D-pad+A, forecast focus, projectile sceneLog tags for arrow/fire/dark + slash tag, painted-asset references for world map + all foreword kinds, music track ids across title\u2192world\u2192map\u2192battle\u2192boss\u2192map, narration clip src play/stop on advance/skip, toggle-off + muted silence, missing-clip fail-silent, tale queue chaining, chapter-intro clip). Frames rendered from the shipped assets into v10-sample/ (battle MID-STRIKE with slash + impact + damage number, map pop-up layout, world map, prologue, title) and read by the builder. HONEST LIMITS (same as v9): no headless browser or physical controller here \u2014 animation smoothness and real gamepad hardware are verified via instrumented phase-order/tag tests + static frames; Ray's phone is the first real-hardware check; narration audio quality depends on the clips Drago renders from the manifest."
    },
    {
     "version": 9,
     "date": "2026-12-06",
     "changes": "V9 PAINTED RASTER RELEASE (Ray, 2026-12-06 \u2014 played v8 and ruled 'Combat still looks the same. Not like your render': v8's battle scene had kept the old flat gradient backdrop): the vector art system is replaced wholesale by PAINTED RASTER art matching the approved v9 concept renders (torch-lit painted battle charge; whole battlefield as one painting). (1) BATTLE SCENE (priority one) \u2014 five painted backdrops (green valley, forest, dusk fortress, river, dark throne hall) chosen by the defender's terrain, full-bleed with a slow Ken Burns drift; the Eclipse scene uses the throne hall under a dark vignette. Fighters are painted cutouts at dramatic scale \u2014 86% of scene height (95% for bosses), edge-anchored so the existing run-up approach, strike, counter and Eclipse walk-dash choreography plays out across the painting; FE stat plates, numeric HP, letterbox and mood tints unchanged. (2) UNITS \u2014 17 painted figures (5 heroes, 9 foe types, 3 bosses incl. a large Malachar) generated as chroma-keyed sprite sheets and cut locally (distance-ramp alpha, despill, feathered edges), used everywhere the vector sprites were: board (foot-anchored, 1.7x tile height, slim HP micro-bar kept), battle, walking, unit-panel portrait, title hero, dialogue and foreword figures. (3) MAPS \u2014 one painted illustration per chapter (1450x1121 WebP incl. the headroom strip), generated to each chapter's real 14x10 layout and then ALIGNED to the logic grid by measured warps and transplants, verified with grid overlays: Ch.3's river runs down logic column x=7 with both painted bridges exactly on the bridge tiles and the shrine circle on the seize tile; Ch.2's painted gate sits on the gate tile (11,5) with the wall on the x=11 column and the farmhouse on the village; Ch.1's cottage sits on the village tile (3,8); Ch.4's altar crowns the shrine tile. Decorative features (forests, roads, peaks) are soft-aligned; gameplay tile types never moved. Visited villages dim in place; movement wash and Dijkstra path ribbon unchanged over the paint. (4) ASSETS \u2014 the game now ships 26 image files under black-knight/assets/ (4 map paintings, 5 battle backdrops, 17 unit cutouts, ~3.4 MB total WebP), all in the service-worker cache; dialogue/foreword scene backgrounds keep the vector scene art. Everything else from v8 unchanged: 14x10 maps, campaign/saves (bk_campaign_v3 / bk_best_* / bk_scenes / bk_music / bk_vol / bk_zoom), gamepad/keyboard, WebAudio music, landscape/portrait, elevation, objectives/villages/reinforcements. Service worker cache bumped to black-knight-v9; in-game tag 'v9 Released 12/6/26'. Verified: node --check on the extracted script; div/button tag balance 131/131 and 38/38; a 96-check Node DOM-stub playtest \u2014 all 17 unit archetypes resolve to their painted cutouts, backdrop selection per terrain incl. bridge->river and Eclipse->throne hall, walking with walkLog == Dijkstra path, melee scene phase order approach->strike with the painted backdrop + cutout in the scene DOM, ranged scene with no approach, village heal, Ch.1 rout -> campaign Ch.2, a v7-shaped bk_campaign_v3 save loading with saved levels intact, Mira heal, Ch.2 turn-3 rider reinforcements with rider cutouts, Ch.3 river impassable/bridge passable/Seize win, Ch.4 Eclipse phase order walk->dash on the throne backdrop with the boss scale class, Malachar kill -> campaign complete + save persisted, gamepad stub connect. VISUAL: frames composited from the ACTUAL shipped assets at the game's own layout geometry and read back as images \u2014 battle frame (fortress painting + full-height painted fighters + plate layout with live forecast values) compared directly against the approved v9 concept render, Ch.1 and Ch.4 boards with units at their start tiles over the aligned paintings, and a party closeup; map alignment verified separately on grid overlays for all four chapters. Honest limits: no headless browser in this environment, so animation smoothness is verified by phase-order instrumentation plus static frames rather than watched playback; battle/map frames are PIL composites of the shipped assets at the game's CSS geometry (the in-game plates/HUD are HTML); no physical Bluetooth controller \u2014 gamepad tested against a standard-mapping stub."
    },
    {
     "version": 8,
     "date": "2026-12-06",
     "changes": "V8 APPROVED-PROTOTYPE ART SYSTEM (Ray, 2026-12-06 \u2014 played v7 on his phone and rejected the look: 'It looks almost the same\u2026 Not like your render at all'; approved the v8-sample prototype frames \u2014 'Build v8 like this'): the prototype's art system carried into the full game, fixing v7's three structural flatness causes. (1) BOARD RENDERER \u2014 per-tile terrain fills and the .alt checkerboard class are GONE: each map now paints ONE board-spanning ground layer (base gradient + 18 seeded tonal patches crossing tile boundaries + two feTurbulence grain overlays + a seeded board-wide scatter of ~840 grass tufts and speckles, deterministic per map so re-renders never shimmer). Rivers (with depth ellipses, shine strokes, dark banks), roads and village dirt are painted INTO that ground layer from the map grid: roads are drawn as connected strokes between tile centers (plus a soft textured cap, wheel ruts and pebbles per tile) so they read as one worn track even on diagonals. Per-tile SVGs now carry only the FEATURE, on transparency, drawn 167% of tile height so it overflows upward: layered scalloped pines with dark underside tiers and needle clusters, the prototype's timbered village house, grassy hills with stone outcrops (flattened in iteration), faceted snow-capped peaks, beveled stone-course fort/wall/gate with crenellations, banners and lit top edges, a stone-circle shrine with a glowing animated rune, and a plank bridge deck over the ground-layer water. Per-chapter mood tint/mist overlays unchanged. (2) SPRITES \u2014 all 19 figures redrawn in the prototype language (feet-origin coordinates, ~1.55x tile height, viewBox -50 -164 100 170): the prototype's Black Knight, Bors, Wren and imperial soldier ported exactly; Sister Mira (white-gold robes, crystal staff), Ash (red robes, spellbook, flame), brigand, mercenary, dark mage, Hunter, mounted Riders (horse + rider), spectral Shades, gold-trimmed bosses Rook/Vane/Sable and a large Malachar drawn in the identical technique. Sprites are foot-anchored with overflow visible (tiles no longer cage them; the board gained top headroom, .82 tile, so row-0 bosses are not clipped) and row painting order gives correct south-over-north overlap. The full-width HP bar \u2014 v7's 'pill base' \u2014 is replaced by a slim 3px HP micro-bar tucked at the unit's feet over a soft ellipse shadow. Walk/run animation hooks (legL/legR/capeG/plumeG/robeG/armW groups) are on EVERY figure, so v7's tile-by-tile walking, run-up battle attacks and the Eclipse walk-dash animate the new sprites; the walker element is sized/anchored for the tall figures. Elevation now lifts units by bottom margin instead of the old top-face offset. (3) MOVEMENT LAYER SOFTENED \u2014 move/attack/heal tile highlights are now a soft translucent wash (rgba .15) with a thin 1px low-contrast edge (was a bright 2px inset outline that read as glass panels); the Dijkstra path ribbon, white chevrons and gold arrowhead are unchanged (path-layer viewBox adjusted for the new board headroom). Cutscene/title/foreword/dialogue staging uses the same sprite functions and inherits the new figures; battle stat panels unchanged. Everything else from v7 unchanged: 14x10 maps, zoom (bk_zoom), gamepad/keyboard, WebAudio music, landscape/portrait, terrain info box, unit portrait panel, objectives/villages/reinforcements/elevation; save keys/shapes unchanged (bk_campaign_v3 / bk_best_* / bk_scenes / bk_music / bk_vol / bk_zoom). Service worker cache bumped to black-knight-v8; in-game tag 'v8 Released 12/6/26'. Verified: node --check on the extracted script; div/button tag balance 130/130 and 38/38; a 184-check Node DOM-stub playtest \u2014 all 19 sprite figures (feet-origin viewBox, walk-leg hooks, soft shadow, no pill base), terrain feature + ground-layer sanity (deterministic across renders, river painted on Ch.3), ground layer present in the board DOM with NO checkerboard class, gamepad connect/cursor/A-select, preview path == Dijkstra-retained path, walking state machine with walkLog == exact path and walker cleanup, melee scene phase order approach\u2192strike\u2192return with stat-plate DMG == forecast, ranged scene with no approach, village full-heal boon, Ch.2 turn-3 rider reinforcements, scripted campaign Ch.1 rout \u2192 world map \u2192 save at Ch.2, Mira heal + XP, Ch.3 river impassable + Seize win + bk_best_map3, a v7-shaped save loading at Ch.4 (BK Lv5) \u2192 Eclipse phases walk\u2192dash\u2192return \u2192 Malachar kill \u2192 campaign complete, and a connectivity audit on all 4 maps (bosses/seize/villages/spawns in the party's connected component). VISUAL: cairosvg frames rendered from the ACTUAL built game code (the game's own groundSVG/terrainSVG/spriteSVG outputs and its live path-preview layer, assembled at board scale) and read back as images \u2014 Ch.1 board at start (movement wash + path ribbon along the road), Ch.2 fort board at dusk, a battle-scene frame (game scene backdrop + new fighters + forecast-true stat plates) and a party closeup; iterated once (roads first rendered as disconnected tan capsules \u2014 redrawn as connected center-to-center strokes; hills flattened and softened; board headroom raised after the Ch.1 boss's lance/crest clipped the frame top; grass palette confirmed as the prototype's own stops). Compared directly against Ray's v7 phone screenshot (the failure: flat checkerboard, blobby trees, small sprites on pill bases) and the approved prototype frames (the standard): the shipped frames show continuous painterly ground, layered pines, large detailed foot-anchored sprites and slim foot HP bars. Honest limits: no headless browser in this environment, so animation smoothness is verified by phase-order instrumentation plus static frames rather than watched playback; the battle frame's backdrop and fighters are the game's own SVG output while its stat plates are drawn to the game's plate layout with live forecast values (the in-game plates are HTML); no physical Bluetooth controller \u2014 gamepad tested against a standard-mapping stub."
    },
    {
     "version": 7,
     "date": "2026-12-06",
     "changes": "V7 HD-2D REBUILD \u2014 BIGGER MAPS, WALKING, RUN-UP BATTLES (Ray, 2026-12-06 \u2014 supplied three Fire Emblem reference screenshots and rejected the v6 look as 'something from the 80s or 90s'; art direction locked from three approved HD-2D concept renders \u2014 painterly valley map, torch-lit battle charge, tall-proportioned party \u2014 before the build): (A) MAPS \u2014 all four chapters rebuilt at 14 wide x 10 tall (was 10x8), identity/objective/story/joiners/bosses/villages kept; enemy counts Ch.1 12 + boss Rook (rout), Ch.2 13 + boss Vane on the gate (single-gate wall at x=11, Mira starts inside the fort, turn-3 rider reinforcements), Ch.3 14 + boss Sable on the shrine (river x=7, two bridges, seize), Ch.4 15 + Malachar (two shade reinforcement waves, turns 4 and 6). XP-curve tuning: ~800 XP pool in Ch.1 puts the party at Lv2-3 entering Ch.2, Lv4-5 entering Ch.3, Lv6-7 entering Ch.4. Board ZOOM: +/- buttons cycle tile sizes 38/46/56px, persisted as new key bk_zoom (default 46), gamepad Y (button 3) cycles it too; landscape board sizing is now tile-driven so the 14x10 board scrolls/pans in the pane. (B) WALKING \u2014 Dijkstra movement now retains the predecessor PATH; player and EVERY enemy move animate tile-by-tile along the exact path (~120ms/tile, transform-based) with a two-leg walk cycle, body bob, lean into travel, and a ground shadow that stays under the unit; the board auto-scrolls to follow; input is locked while walking; enemy-phase per-unit animation is capped at ~1.2s by speeding long paths. PATH PREVIEW: pad/keyboard cursor over a reachable tile draws the route as a translucent ribbon with white chevrons through tile centers and a gold arrowhead on the destination, updating live; touch keeps the one-tap flow and the ribbon shows during the walk. (C) BATTLE SCENE \u2014 fighters start at opposite edges; MELEE attackers now RUN UP (fast leg cycle, forward lean, cape streaming, dust puffs), strike at close range with the existing per-weapon animations, then run back to their mark; ranged attackers stay and fire; Eclipse is a slow aura walk-up into the dash slash; counters run up likewise and return; death falls in place. FE-STYLE STAT PANELS replace the name plates: name + class, weapon name + glyph, HIT/DMG/CRT from the live forecast (CRT number flashes on a rolled crit), HP bar WITH numeric HP that drains as hits land, and the active striker's panel is gold-highlighted. Skip button, scenes toggle, map-battle-map music switch, letterbox and mood tint all kept. (D) MAP INFO \u2014 the unit panel gains a framed sprite portrait, Lv and HP x/y; with no unit selected, tapping or cursoring a tile shows a TERRAIN INFO box (name, elevation, move cost, Def/Avo bonuses, e.g. 'Forest \u2014 +1 Def, +20 Avo \u00b7 Cost 2'), updating live under the pad/keyboard cursor and hosted in the landscape side pane. (E) ART \u2014 all unit sprites redrawn in the locked render style (taller natural proportions, two articulated legs for the walk/run cycles, multi-tone cel shading with rim light: ornate black-and-gold plate + red plume for the Black Knight, blue steel + winged shield for Bors, hooded green archer for Wren, white-and-gold robes + crystal staff for Sister Mira, red robes + spellbook + flame for Ash; imperial steel soldiers, brigands, dark mages, gold-trimmed bosses and Malachar in the same language); terrain pass softened the per-tile grass variance so fields read as continuous painterly ground and hills gained stone outcrops; per-chapter mood mist layer over the board. Save keys/shapes unchanged (bk_campaign_v3 / bk_best_* / bk_scenes / bk_music / bk_vol; bk_zoom added). Service worker cache bumped to black-knight-v7; in-game tag 'v7 Released 12/6/26'. Verified: node --check on the extracted script; div/button tag balance 129/129 and 38/38; a 178-check connectivity/no-softlock audit (all maps 14x10, every spawn on passable terrain inside the party's connected component, boss melee access, seize tile reachable, villages and reinforcement spawns connected, 140 tiles rendered per board); an 83-check DOM-stub playtest (exact Dijkstra path retention + forest/hill costs, preview path == computed path, walking flag/arrival menu/walk-log equality, terrain box contents, portrait/Lv/HP panel, zoom cycle + bk_zoom persistence, cutscene phase order approach-strike-return with counter approach, ranged does NOT approach, Eclipse walk-then-dash, stat panel values == forecast, full enemy phase with 12 enemies walking inside the time cap and no tile sharing, gamepad A/B/Y/Start regressions, Mira heal 29 HP + 25 XP, village full heal, both reinforcement waves, and a v6-shaped save loading at Ch.4 with BK Lv5 -> scripted Malachar kill -> campaign complete). VISUAL: cairosvg frames built from the game's own sprite/terrain functions and read back as images \u2014 full Ch.2 board, a mid-walk Ch.1 frame with the path ribbon, and a mid-charge battle frame with stat panels; iterated twice (nested-SVG scaling fix, then grass checkerboard softening + rocky hills) until the frames read as modern HD-2D vector, not retro. Honest limits: no headless browser in this environment, so animation smoothness is verified by phase-order instrumentation plus static frames rather than watched playback; no physical Bluetooth controller \u2014 gamepad tested against a standard-mapping stub."
    },
    {
     "version": 6,
     "date": "2026-12-06",
     "changes": "V6 STANDING GAME STANDARDS RETROFIT (Ray, 2026-12-06 \u2014 three new standards for ALL house games, applied to Black Knight Tactics first): (1) BLUETOOTH CONTROLLER \u2014 Gamepad API polling (~50ms) plus gamepadconnected/disconnected events; standard mapping assumed: D-pad AND left stick move a glowing board cursor (white/amber pulsing outline, distinct from the selection highlight; starts on the Black Knight, auto-scrolls with the board view, held direction repeats after ~350ms then ~120ms); A/Cross confirms \u2014 on the map it routes through the exact same onTile tap path as touch (no parallel implementation), in menus/forecast/full screens it activates the focused button (a visible .pad-focus outline; the forecast defaults focus to Fight); B/Circle cancels exactly like the on-screen Back/Cancel in each context (back from forecast/target, cancel move restoring the pre-move position, deselect); LB/RB cycle to the next/previous unacted player unit; Start = End Turn under the same guard as the button. On connect: a toast, a feed line, and a persistent \ud83c\udfae header indicator with the pad's short name (hides on disconnect), plus a one-line hint under the board while a pad is active. Keyboard bonus: arrows/Enter/Space/Esc drive the same cursor/focus/confirm/cancel paths for work-PC testing. Touch/mouse behavior is untouched when no pad is present. (2) LANDSCAPE + PORTRAIT \u2014 portrait keeps the v5 layout as-is; landscape (and any \u22651100px-wide screen) switches the battle screen to a two-pane layout: board on the left sized by viewport HEIGHT (10.5vh tiles via board width + square aspect-ratio tiles, so the 10\u00d78 board fits height-wise; the v5 scroll view remains the overflow mechanism), and a fixed 322px right column with its own scroll holding the HUD pills, phase bar, objective line, scenes toggle, unit panel, forecast, End Turn/Restart controls and the feed; the header compacts to a single slim row. Title, chapter card, world map, complete and tale screens scroll gracefully in landscape; dialogue and foreword go side-by-side (scene left, 44% text column right); battle cutscene fighters spread wider across the letterbox. The battle DOM was restructured into #boardPane/#sidePane inside #battleLayout with every existing element ID preserved. Manifest now declares \"orientation\": \"any\" explicitly; no rotation lock anywhere in code or CSS. (3) MUSIC \u2014 a self-contained WebAudio soundtrack with NO audio files and no copyrighted melodies: an original D-minor motif composed for this game recurs across three loops \u2014 Title/Foreword theme (72bpm, somber), Map theme (84bpm, a calmer variation; per-chapter mood tints via tempo/filter parameters \u2014 dusk slower and darker, mist softer, Hollow slowest), and Battle theme (118bpm, the motif driven by an eighth-note bass pulse with tasteful noise hat/snare and sine-drop kick percussion) \u2014 plus short victory (bright arpeggio), defeat (descending) and level-up (sparkle) jingles that duck the loop while they play. Instruments are oscillators only: triangle lead with lowpass and light vibrato, sine/triangle bass, detuned-triangle pad chords; a lookahead scheduler (120ms interval) keeps CPU tiny. The AudioContext is created/resumed ONLY after a user gesture (title buttons count); battle cutscenes hard-switch map\u2192battle\u2192map and enemy phase keeps the map theme. Controls: header \ud83d\udd0a/\ud83d\udd07 toggle + volume slider, mirrored by a Music button on the title screen, both reachable by the pad-focus model; persisted as bk_music ('on'/'off') and bk_vol (0\u2013100, default on at 80%); mute silences jingles too (single master gain); a hidden tab suspends playback and visibility return resumes it. Save keys/shapes unchanged (bk_campaign_v3 / bk_best_* / bk_scenes). Service worker cache bumped to black-knight-v6; in-game tag 'v6 Released 12/6/26'. Verified: node --check on the extracted script, div/button tag balance 120/120 and 36/36, and an 87-check Node DOM-stub playtest \u2014 gamepad against a stub implementing the standard mapping (connect indicator + short name + feed line, D-pad and stick cursor moves, A-select identical to tap state, A-move, B-cancel restoring the pre-move position, LB/RB unit cycling, Start running a full enemy phase back to player turn 2, A advancing foreword/dialogue/chapter card; the suite caught one real bug \u2014 pad focus priority now matches visual stacking order so a leftover victory overlay cannot steal A from the chapter card \u2014 fixed and re-verified), AudioContext stub (no context exists before a gesture, title and map tracks schedule notes, the battle track was observed live during a cutscene and the map track returns after, all three jingles schedule oscillators, mute zeroes the master gain, bk_music/bk_vol persist, hidden-tab suspend and visible resume), and the v5 regression essentials (campaign Ch.1 rout win \u2192 save at Ch.2 with turns recorded, Mira heal +25 XP in Ch.2 with the dusk mood tint applied, Ch.3 river excluded from reachable() + Seize win + bk_best_map3 saved, and a v5-shaped save loading at Ch.4 with BK's level intact \u2192 Malachar kill \u2192 campaign marked complete). Landscape verified by a CSS media-query parse (block present and brace-balanced; 322px side pane, vh-based board sizing) plus a cairosvg landscape frame mock at 960\u00d7540 built from the exact CSS numbers and read back as an image \u2014 proportions correct, board fits height-wise beside the full side pane. Honest limits: media queries cannot be rendered headlessly in this environment and no physical Bluetooth controller was available \u2014 the controller was tested against a standard-mapping stub, not real hardware."
    },
    {
     "version": 5,
     "date": "2026-12-05",
     "changes": "V5 EXPANDED FOREWORD + COMPLEX MAPS WITH 3D-LOOKING TERRAIN (Ray, 2026-12-05 \\u2014 'expand the forward' [read as FOREWORD; flagged to Ray for correction] and 'make more complex maps with 3d looking terrain'): (A) FOREWORD \\u2014 a new illustrated opening prologue, 'The Tale of the Stones': 11 screens (narration with typewriter over four backdrop illustrations \\u2014 the demon-war battlefield, the Five Heroes at the shrine, the five glowing Stones, the world map of Vael, the lone Black Knight at dusk) telling the 800-year-old war with the Hollow King, the Five who stood (Aldric, Sella, Tam, Ivo, Runa), the forging and division of the Stones, and NEW BACKSTORY DEPTH for the Black Knight: he was Ser Corin Vale, a foundling raised in Marshal Ostran's barracks; he held the spade at the First Breaking in Thessaly, heard the thing under the world speak the name he was ordered to forget, and turned \\u2014 shielding the diggers from Ostran's guard and cutting his way out of the empire. It plays on New Campaign (skippable), is re-watchable via a Foreword button on the title screen, and the world map gains a 'Tale So Far' panel recapping each completed chapter (1\\u20132 sentence summaries) with a foreword replay button. (B) COMPLEX MAPS + ELEVATION \\u2014 the engine is generalized from a fixed 8x6 to PER-MAP dimensions (all four campaign maps rebuilt at 10x8); the board sits in a scrolling view (~46px tiles, auto-scroll keeps the selected/active unit in view, no CSS 3D transform on the board). NEW ELEVATION SYSTEM: plain/road/forest/river/bridge/village = 0, hill/fort/shrine/gate = 1, peak = 2. New terrain: HILL (passable, move cost 2, +15 Avo), PEAK and WALL (impassable), GATE/throne (fort bonuses; Vane's perch and the fort's one entrance), VILLAGE (Visit action: one-time boon \\u2014 full heal or +50 XP \\u2014 with a story line), ROAD (visual path variant). Movement is now Dijkstra over per-tile costs; HIGH-GROUND RULE: striking a lower unit grants +1 dmg / +10 hit, shown in the forecast. PSEUDO-3D RENDERING (light from the upper-left): elevated tiles are drawn as raised blocks \\u2014 the v4 shaded top face ends above a darker SOUTH face with a shaded EAST face \\u2014 peaks are snow-capped crags, walls are battlemented runs, hills are crested mounds, units anchor to the top face. MAP REDESIGNS (identity/objective/joiners/bosses kept): Ch.1 a winding road through dense forest, a heal village, northern hills with a high-ground hunter, 9 enemies in two groups; Ch.2 a real fort \\u2014 wall runs, ONE gate entrance, interior forts, Vane on the throne, Mira inside with the refugees, an XP village, 10 enemies; Ch.3 the river now has TWO bridges (the south landing is Brigand-guarded), the shrine stands on raised ground flanked by peaks and hills, Ash starts on the east-bank hill, 10 enemies; Ch.4 the altar plateau (shrine + hill steps) with walls/peaks channeling two approach lanes, 11 enemies. REINFORCEMENTS: Ch.2 turn 3 (Korvath riders from the south road) and Ch.4 turn 4 (shades at the hall's edge) spawn with a feed line and spawn marker, and rest on their spawn turn. Free Battle uses the new maps. Saves untouched: bk_campaign_v3 key/shape unchanged (fields only gained defaults \\u2014 visited/reinforcement state is per-map session state); a v4-shaped save loads and continues at its current chapter on the NEW map. Service worker cache bumped to black-knight-v5; in-game tag 'v5 Released 12/5/26'. Verified: node --check, div/button tag balance 113/113 and 34/34, a 60-check Node DOM-stub playtest (foreword play/skip + Tale So Far, v4-save continuation at Ch.3 Lv5, per-map 10x8 dims, hill cost exactly 2, wall/peak/river blocking, gate-only fort entry, high-ground +1/+10 and not in reverse, village heal + XP boons once-only, reinforcements spawn once on schedule and do not act on their spawn turn across a full enemy phase, Mira heal, seize on the raised shrine, boss wins, campaign completion, Free Battle) and a 29-check connectivity audit on the real maps (80 tiles rendered per map, no overlapping or impassable spawns, every spawn in the party's connected terrain component, melee access to both bosses, seize tile reachable, reinforcement spawns connected). Scripted chapter wins used a test-only HP cap on enemies; the real maps were separately audited for reachability/no-softlocks. Visual verification: cairosvg renders of the Ch.2 fort board, Ch.3 river board, Ch.4 altar board and a foreword 'Forging of the Stones' frame were read back as images; ONE iteration \\u2014 hills first read as faint grass, so the mound was redrawn taller with a crest highlight and front shadow and its raised face deepened (7\\u21929 SVG units, unit offset adjusted), then re-rendered and confirmed. Animation smoothness cannot be watched here (no headless browser)."
    },
    {
     "version": 4,
     "date": "2026-12-05",
     "changes": "V4 MODERN VISUAL OVERHAUL (Ray, 2026-12-05 \u2014 'make the game look more modern, less color blocky, like Nintendo Switch graphics'): an HD-2D-style repaint \u2014 NOT true 3D (a single-file web game), but the Switch-era 2D tactics look (Triangle Strategy / Engage polish). (1) SPRITES: every unit repainted cel-shaded from a shared gradient defs block \u2014 3+ tones per shape (base/shadow/highlight), rim light, soft ground shadows, cloth folds, weapon shine (Alondite's bright edge, Mira's glowing staff, Ash's flame, Malachar's chest gem, the Black Knight's glowing amber eye slit in readable blue-black armor), plus a gentle staggered idle bob on the map. No flat single-color fills remain on sprites. (2) TERRAIN: the grid's hard tile borders are gone (gap 0) so maps read as one continuous landscape \u2014 multi-tone textured grass with speckle and wandering light patches, layered-canopy pines with pooled ground shadow, beveled fort stonework with banner folds, a glowing shrine rune, and a river with an animated shimmer band and plank-grained bridge. Per-chapter MOOD LIGHTING tints the whole board (Ch.1 morning, Ch.2 dusk, Ch.3 mist, Ch.4 Hollow violet) under a soft vignette, inside a slim modern frame with outer glow, over a gradient landscape page backdrop. (3) UI: glass panels (blur, light top border, soft shadows) for panel/forecast/feed/objective/HUD, gradient buttons with a shine sweep and press states, slim gradient HP bars with smooth width transitions, a gradient-text title screen with a floating hero Black Knight, a gradient repaint of the world map (ocean/land shading, gold route, medallion nodes), and TYPEWRITER dialogue (first tap completes the line, second advances; Skip unchanged) over a glass dialogue box with a gradient name plate and larger portrait. (4) CUTSCENES: letterbox bars, three-layer parallax backgrounds (far/mid/near drift at different rates), chapter-mood tint in-scene, gradient slash streaks, spark bursts on hits (violet for magic), scale-pop damage numbers (bigger glowing gold on crits), and the upgraded Eclipse treatment \u2014 all rolled outcomes, skip, and the Battle Scenes toggle unchanged. Gameplay, story, maps, objectives and saves are untouched: bk_campaign_v3 / bk_best_* / bk_scenes keys and save shape unchanged (a v3-shaped save loads and offers Continue). Service worker cache bumped to black-knight-v4; in-game tag 'v4 Released 12/5/26'. Verified: node --check on the extracted script, div/button tag balance 90/90 and 27/27, a 37-check Node DOM-stub playtest (the full v3 campaign suite \u2014 rout/boss/seize wins, Mira heal + 25 XP, river/bridge pathing, XP persistence, Free Battle \u2014 plus v3-save compatibility, gradient-art sanity, mood fields per chapter, and the typewriter tap-to-complete) and a scenes-ON Eclipse test through the async cutscene path (HP lands, overlay closes, dusk mood applied). Visual verification: cairosvg renders of a 14-unit sprite contact sheet, Ch.2 and Ch.3 board mocks, and a BK-vs-Malachar cutscene frame were read back as images; one iteration followed \u2014 the plains' per-tile gradient restarted every row and striped the field, so the grass gradient's contrast was lowered and the hard top light band replaced with hash-wandering soft light patches, then re-rendered and confirmed. Animation smoothness itself cannot be watched here (no headless browser) \u2014 verified via the async playtests and static frames."
    },
    {
     "version": 3,
     "date": "2026-12-05",
     "changes": "V3 STORY CAMPAIGN 'THE HOLLOW CROWN' (Ray, 2026-12-05 \u2014 'make a story now, with multiple maps integrated as part of it; think Fire Emblem: The Sacred Stones'): an original four-chapter campaign in Sacred Stones' spirit \u2014 five Stones sealing the Hollow King, the Empire of Korvath breaking them one by one, and the Black Knight, the empire's former enforcer, defected to stop the revival he was used to start. CHAPTERS: Ch.1 The Forest Road (existing map, objective ROUT) and Ch.2 The Fort at Dusk (existing map, objective DEFEAT BOSS \u2014 General Vane falls back at the end and survives; the power behind him drives Ch.3-4) are joined by Ch.3 The Shrine of Stones (NEW map, objective SEIZE the shrine; a RIVER crosses the map, impassable except at one BRIDGE tile; shrine terrain +2 Def/+20 Avo, drawn as a white stone circle with a glowing rune; boss Hierophant Sable) and Ch.4 The Hollow Altar (NEW map, objective DEFEAT BOSS \u2014 Malachar, the Hollow King, a horned demon-possessed final boss with a claw/dark-magic sprite at 1.25x scene scale, range 2, 52 HP). STORY ENGINE: data-driven dialogue scenes before and after every chapter (6-10 intro lines, 5-8 outro) with narration entries, speaker sprites and name plates over terrain backgrounds, Next/Skip controls, a chapter title card per chapter, and an SVG WORLD MAP between chapters (drawn continent of Vael, four nodes \u2014 completed gold/checked, current pulsing, locked grey \u2014 with a Begin Chapter button). CAMPAIGN SYSTEMS: title screen (Continue Campaign / New Campaign / Free Battle with a map picker; Free Battle keeps per-map best turns and preset rosters), a persistent party saved in localStorage (bk_campaign_v3) \u2014 full heal between chapters, casual mode (fallen units return next chapter; only the Black Knight's fall defeats a chapter, with Retry Chapter restoring the chapter-start snapshot) \u2014 and XP/LEVELS: 20 XP for dealing damage, 60 total for a kill, 25 for healing; at 100 XP a level-up popup and feed line grant +1 Max HP always, +1 Atk on even levels, +1 Def on odd levels, persisting across chapters. NEW PARTY MEMBERS: Sister Mira (Ch.2, Lv2) \u2014 a cleric with a Heal staff who cannot attack or counter (forecast/staff guarded), heals an adjacent ally for 10 + Atk HP and gains XP; Ash (Ch.3, Lv4) \u2014 a cocky fire mage with the Fire tome. New sprites for Mira (white/gold robe, glowing staff), Ash (red hair, flame in hand) and Malachar (horned dark humanoid, raised claw, pulsing chest gem), all rendered to PNG and visually inspected, as was the world map. Objectives engine (rout/boss/seize) with the objective shown in the HUD on every map; enemy AI paths across the Ch.3 bridge (BFS blocks river tiles). Campaign Complete screen after Ch.4 with per-chapter turns, total turns and party levels, then New Campaign / Free Battle. All v2 systems regression-tested: cutscenes (incl. Eclipse/crit/counter/skip and the Battle Scenes toggle), forecast, weapon triangle, terrain bonuses, install mode and the standalone flag. Service worker cache bumped to black-knight-v3; in-game tag 'v3 Released 12/5/26'. Verified: node --check on the extracted script, div/button tag balance 85/85 and 27/27, and a 27-check Node DOM-stub campaign playtest \u2014 title -> Ch.1 rout win -> save at Ch.2 with BK leveled and persisted -> Mira heal (+HP, 25 XP, no staff damage/counter) -> Ch.2 boss-objective win with enemies still alive -> Ch.3 river excluded from reachable(), bridge crossing both ways incl. an enemy pathing via the bridge, Seize wins the chapter -> Ch.4 Malachar kill -> campaign complete + save marked complete -> Free Battle Map 1 standalone."
    },
    {
     "version": 2,
     "date": "2026-12-05",
     "changes": "V2 VISUAL UPGRADE (Ray, 2026-12-05 \u2014 'humanoid avatars and cut scenes for the combat, showing weapons; the environment defined like the games'): (1) HUMANOID AVATARS \u2014 the chess-glyph tokens are replaced by inline-SVG humanoid sprites generated per class/weapon (spriteSVG): head/helm, torso armor, legs, and the weapon visibly in hand. The Black Knight reads instantly \u2014 bulky black full armor, horned black helm with red plume, red cape, and the oversized black Alondite with gold guard; Bors/soldiers carry lance + shield, Wren/hunters a bow with hood, brigands/Vane an axe with bandana, mercenaries a sword and steel helm, the Dark Mage a purple robe, hood and Flux tome with a pulsing magic orb; bosses get gold trim and a larger presence. Team tinting (blue/red accents), HP bars, acted-greying and selection highlight unchanged. (2) DEFINED ENVIRONMENT \u2014 flat tiles and the \u2663/\u2726 glyphs are replaced by drawn terrain (terrainSVG): two-tone plains with coordinate-hashed grass tufts (no two tiles stamped alike), forests as clusters of 2\u20133 pine trees with trunks and ground shadow, forts as grey stone blockwork with battlements, a banner and a doorway; move/attack highlights are now translucent overlays OVER the terrain, and the board sits in a dark stone frame so the map reads as a place. (3) COMBAT CUTSCENES \u2014 every confirmed attack (player Fight and enemy phase alike) now plays a Fire Emblem GBA-style side-view battle scene before returning to the map: attacker left, defender right, on ground matching the defender's terrain (plain hills/sky, forest pines, fort stone wall \u2014 sceneBgSVG), large versions of the same sprites, name plates with weapon names (Alondite, Iron Lance, Iron Bow, Steel Axe, Flux\u2026), class and live HP bars. Combat is refactored roll-first (planCombat): the attacker lunges and swings \u2014 slash arc for sword/axe, thrust for lance, a flying arrow for bow, a dark orb for tome \u2014 the defender flashes and shakes with a floating damage number on a hit, sidesteps with MISS on a miss, CRITICAL! brings a screen shake and a bigger gold number, and Eclipse darkens the screen with a red aura, an ECLIPSE banner and an oversized slash. Counters animate in reverse inside the same scene; a fighter who dies fades and falls in the scene, and the map then reflects the result. Tap or Skip ends the current scene early; a persistent 'Battle scenes' toggle in the header (localStorage bk_scenes, default On) turns scenes off, in which case combat resolves instantly on the map with the v1 damage popups. Enemy phase is now async and waits for each scene to finish (busy flag blocks map taps mid-scene). Forecast, weapon triangle, terrain Def/Avo, once-per-map Eclipse, win/lose and best-turns all unchanged. Service worker cache bumped to black-knight-v2; in-game tag 'v2 Released 12/5/26'. Verified: node --check on the extracted script, div/button tag balance 53/53 and 13/13, and a 16-check Node DOM-stub playtest \u2014 sprite/terrain/scene-background SVG sanity for every unit on both maps, scenes-Off combat with a counter and an Eclipse kill, scenes-On combat in auto-skip mode (HP and win state land correctly, overlay closes), a full async enemy phase returning control at turn 2, victory + best-turns save. Sprites and a forest scene frame were also rendered to PNG (cairosvg) and visually inspected \u2014 one fix from that pass: the archer hood originally covered the face, redrawn as a hood framing a visible face, and archer armor lightened."
    },
    {
     "version": 1,
     "date": "2026-12-05",
     "changes": "NEW GAME (Ray, 2026-12-05): Fire Emblem-lite tactics for the Hartmann Apps store. 8x6 grid, two maps (The Forest Road, The Fort at Dusk). Player units: the Black Knight (sword, high HP/Atk/Def, move 4, once-per-map Eclipse strike), Bors the Steady (lance knight), and Wren (archer, range 2). Five to six enemies per map with simple AI (advance on the nearest unit, attack in range, prefer kills), including a boss per map. Full loop: tap unit, move tiles, Attack/Wait menu, weapon triangle (sword > axe > lance > sword) with a damage/hit/counter forecast before confirming, HP bars, damage popups and battle feed, forest (+1 Def, +20 avoid) and fort terrain, turn counter, victory/defeat screens with Restart and Next Map, and best-turns-per-map saved in localStorage. Midnight theme (#0f172a) matching Hartmann Apps; installable PWA with the store's ?install=1 install panel and standalone flag (hartmann_standalone_black-knight); in-game tag 'v1 Released 12/5/26'."
    }
   ],
   "latest": {
    "version": 19,
    "date": "2026-12-11",
    "changes": "V19 FRIDAY POLISH PASS (Flame, delivered 2026-12-11; deployed live to the Hartmann Apps Store by Soci at Ray's request, commit 0ef500c on raymonddhartmann-del.github.io main; service worker cache black-knight-v19). All six targets: (1) Fog of War \u2014 fogged enemies and danger ranges hidden, Light Torch action (+3 vision, decays 1/turn), HUD badge and radial mist; (2) Support Bonuses \u2014 C/B/A ranks (20/50/90 pts), 5 new pairs with full A-rank conversations, multi-partner stacking of Hit/Avo/Def/Crit/Atk bonuses with live card readout; (3) Rescue \u2014 Sacred Stones Aid/Con, Rescue/Drop/Take/Give actions, halved Skl/Spd while carrying, carrying badge, safe auto-drop if carrier falls; (4) Monster Enemies + bonus Chapter 26 'The Blighted Crypt' \u2014 Revenant and Entombed classes with Rotten/Fetid Claws, custom SVG sprites, fog + Rescue Scholar Orin + Support choke points; (5) Balance Pass \u2014 tuned Revenant/Entombed stats (+30 bonus XP on Entombed), Light magic +4 damage vs monsters, capped Support stacking; (6) Lifelike Visuals \u2014 staggered map idle breathing, flying hover, smoother walker movement, animated/status-reactive portraits. Build black_knight_tactics_v19.html (557,058 bytes, 6,755 lines), node --check clean; Soci first-pass and Drago verification gate passed 2026-12-11; store catalog shows v19 latest and sw.js serves the v19 cache (verified live by Soci)."
   }
  },
  {
   "id": "beacon",
   "name": "Beacon",
   "shortName": "Beacon",
   "tagline": "The Hartmann home server, one tap away",
   "folder": "../beacon/",
   "installUrl": "https://beacon.tailce6f1d.ts.net/",
   "icon": "../beacon/icon.svg",
   "primaryCategory": "Utilities",
   "categories": [
    "Utilities",
    "Agents"
   ],
   "audience": "Ray + Megan",
   "logNote": "The version log covers this app from v1 \u2014 its complete history is here.",
   "description": "The front door to Beacon, the Hartmann home server that came online December 11, 2026. One home-screen app with live status lights and one-tap tiles for everything the box runs: Beacon Chat, the private Open WebUI front end for the local Qwen model tiers (Reflex 8B, Daily 30B, Deep 80B \u2014 no cloud, no per-message cost); Music, the Navidrome library streaming the household collection to any phone; Git, the Forgejo workshop where the agent team's private code and heavy game files live; and Alerts, the ntfy notification channel. Below the tiles, model-tier readiness, RAM, disk and monster-drive free space, and uptime refresh every 15 seconds. Reachable on house Wi-Fi and anywhere over Tailscale \u2014 if a light is red, something on the box needs attention.",
   "origin": "house",
   "history": [
    {
     "version": 1,
     "date": "2026-12-11",
     "changes": "Beacon launcher hub v1, live on install day: one home-screen app for the Hartmann home server with tiles and live status lights for Beacon Chat (Open WebUI), Music (Navidrome), Git (Forgejo) and Alerts (ntfy), model-tier readiness (Reflex qwen3:8b / Daily qwen3:30b / Deep qwen3-next:80b), RAM, system-disk and monster-drive free space, and uptime, refreshing every 15 seconds. Served by a stdlib Python service (beacon-launcher) on port 80; installable PWA via Tailscale HTTPS; listed in the Hartmann Apps Store."
    }
   ],
   "latest": {
    "version": 1,
    "date": "2026-12-11",
    "changes": "Beacon launcher hub v1, live on install day: one home-screen app for the Hartmann home server with tiles and live status lights for Beacon Chat (Open WebUI), Music (Navidrome), Git (Forgejo) and Alerts (ntfy), model-tier readiness (Reflex qwen3:8b / Daily qwen3:30b / Deep qwen3-next:80b), RAM, system-disk and monster-drive free space, and uptime, refreshing every 15 seconds. Served by a stdlib Python service (beacon-launcher) on port 80; installable PWA via Tailscale HTTPS; listed in the Hartmann Apps Store."
   }
  },
  {
   "id": "beacon-chat",
   "name": "Beacon Chat",
   "shortName": "Beacon Chat",
   "tagline": "Private AI chat on the home server",
   "folder": "../beacon-chat/",
   "installUrl": "https://beacon.tailce6f1d.ts.net:8443/",
   "icon": "../beacon-chat/icon.svg",
   "primaryCategory": "Agents",
   "categories": [
    "Agents",
    "Utilities"
   ],
   "audience": "Ray + Megan",
   "logNote": "The version log covers this app from v1 \u2014 its complete history is here.",
   "description": "Beacon Chat is the household's private AI, running entirely on the Beacon home server \u2014 Open WebUI in front of the local Qwen model tiers (Reflex 8B, Daily 30B, Deep 80B). No cloud, no per-message cost, conversations never leave the house. Installable as a real app over Tailscale HTTPS; Tailscale must be on to reach it.",
   "origin": "house",
   "history": [
    {
     "version": 1,
     "date": "2026-12-11",
     "changes": "Beacon launcher hub v1, live on install day: one home-screen app for the Hartmann home server with tiles and live status lights for Beacon Chat (Open WebUI), Music (Navidrome), Git (Forgejo) and Alerts (ntfy), model-tier readiness (Reflex qwen3:8b / Daily qwen3:30b / Deep qwen3-next:80b), RAM, system-disk and monster-drive free space, and uptime, refreshing every 15 seconds. Served by a stdlib Python service (beacon-launcher) on port 80; installable PWA via Tailscale HTTPS; listed in the Hartmann Apps Store."
    }
   ],
   "latest": {
    "version": 1,
    "date": "2026-12-11",
    "changes": "Beacon launcher hub v1, live on install day: one home-screen app for the Hartmann home server with tiles and live status lights for Beacon Chat (Open WebUI), Music (Navidrome), Git (Forgejo) and Alerts (ntfy), model-tier readiness (Reflex qwen3:8b / Daily qwen3:30b / Deep qwen3-next:80b), RAM, system-disk and monster-drive free space, and uptime, refreshing every 15 seconds. Served by a stdlib Python service (beacon-launcher) on port 80; installable PWA via Tailscale HTTPS; listed in the Hartmann Apps Store."
   }
  },
  {
   "id": "retro-console",
   "name": "Retro Console",
   "shortName": "Retro Console",
   "tagline": "Control Center + Game Store for G1 Pro + Kamrui",
   "folder": "../retro-console/",
   "installUrl": "https://beacon.tailce6f1d.ts.net:8446/",
   "icon": "../retro-console/icon.svg",
   "primaryCategory": "Games",
   "categories": [
    "Games",
    "Utilities"
   ],
   "audience": "Ray + Megan",
   "origin": "house",
   "history": [
    {
     "version": 1,
     "date": "2026-12-11",
     "changes": "Beacon launcher hub v1, live on install day: one home-screen app for the Hartmann home server with tiles and live status lights for Beacon Chat (Open WebUI), Music (Navidrome), Git (Forgejo) and Alerts (ntfy), model-tier readiness (Reflex qwen3:8b / Daily qwen3:30b / Deep qwen3-next:80b), RAM, system-disk and monster-drive free space, and uptime, refreshing every 15 seconds. Served by a stdlib Python service (beacon-launcher) on port 80; installable PWA via Tailscale HTTPS; listed in the Hartmann Apps Store."
    }
   ],
   "latest": {
    "version": 1,
    "date": "2026-12-11",
    "changes": "Beacon launcher hub v1, live on install day: one home-screen app for the Hartmann home server with tiles and live status lights for Beacon Chat (Open WebUI), Music (Navidrome), Git (Forgejo) and Alerts (ntfy), model-tier readiness (Reflex qwen3:8b / Daily qwen3:30b / Deep qwen3-next:80b), RAM, system-disk and monster-drive free space, and uptime, refreshing every 15 seconds. Served by a stdlib Python service (beacon-launcher) on port 80; installable PWA via Tailscale HTTPS; listed in the Hartmann Apps Store."
   }
  },
  {
   "id": "hartbot",
   "name": "Hart Bot",
   "shortName": "Hart Bot",
   "tagline": "Your Bots on Beacon \u2014 custom household app",
   "folder": "../hartbot/",
   "installUrl": "https://beacon.tailce6f1d.ts.net:8448/",
   "icon": "../hartbot/icon.svg",
   "primaryCategory": "Agents",
   "categories": [
    "Agents",
    "Utilities"
   ],
   "audience": "Ray + Megan",
   "origin": "house",
   "history": [
    {
     "version": 1,
     "date": "2026-12-13",
     "changes": "Store cutover: Hart Bot listing now installs the custom Hart Bot app on Beacon (https://beacon.tailce6f1d.ts.net:8448/) instead of the OpenBot-based app on :8444; old OpenBot wrapper redirects to :8448 for existing installs; store cache store-v14. OpenBot retired after live verification, data backup kept."
    }
   ],
   "latest": {
    "version": 1,
    "date": "2026-12-13",
    "changes": "Store cutover: Hart Bot listing now installs the custom Hart Bot app on Beacon (https://beacon.tailce6f1d.ts.net:8448/) instead of the OpenBot-based app on :8444; old OpenBot wrapper redirects to :8448 for existing installs; store cache store-v14. OpenBot retired after live verification, data backup kept."
   }
  },
  {
   "id": "drago-university",
   "name": "Drago University",
   "shortName": "Drago U",
   "tagline": "Professor Drago presiding \u2014 class is in session",
   "folder": "../drago-university/",
   "installUrl": "../drago-university/?install=1",
   "icon": "../drago-university/icon-512-v2.png",
   "primaryCategory": "Lifestyle",
   "categories": [
    "Lifestyle",
    "Agents"
   ],
   "audience": "Ray",
   "logNote": "The version log covers this app from v1 \u2014 its complete history is here.",
   "description": "Ray's personal university, presided over by Professor Drago (mustache, monocle, green academic gown). Twenty-five interactive courses across six faculties \u2014 Foundations of Code, AI & Machine Learning, Reporting & BI (Power Platform, Power BI, Qlik, Tableau, D3), Analytics Craft, Quality Faculty (root cause analysis, CAPA, fact finding, quality tools, auditing), and Game Development (Chromium, Godot, Unity, Unreal Engine, Game Design) \u2014 409 lessons in the video style: captioned steps with highlighted code and live output, a predict-the-output checkpoint, a hands-on exercise with hints and solutions, a cheat sheet, notes, and XP. Compact tiles grouped by faculty, gold-ringed medallion icons, Dark Academia green and gold. Course material lives in Drive and progress syncs through a Google Sheet, so a lesson started at work resumes at home. Google-hosted, so it launches on the work PC with no extra software.",
   "origin": "house",
   "history": [
    {
     "version": 13,
     "date": "2026-12-17",
     "changes": "Command Prompt & Environment Setup course added (Ray via Agent Text MSG-1232): 16 lessons/4 phases, Foundations of Code (now 6 courses), terminal medallion icon. 25 courses, 409 lessons. Course JSON uploaded to Drive folder; Dev copy first (v13 DEV, deployment Version 2), then production surgical Find & Replace, export audit identical vs canonical, deployment Version 18, same /exec. Device-surface verification pending Ray device browser availability."
    },
    {
     "version": 12,
     "date": "2026-12-16",
     "changes": "Title wrap polish: orphan single letters on longest words removed (overflow-wrap normal, mobile title 14px). Compact grouped layout verified clean on device. Deployment version 17."
    },
    {
     "version": 11,
     "date": "2026-12-16",
     "changes": "Compact CSS cascade fix: v8 compact block had landed before Dark Academia overrides (big-card padding/title/medallion won, titles broke mid-word); block moved to end of stylesheet. Export audit identical. Deployment version 16."
    },
    {
     "version": 10,
     "date": "2026-12-16",
     "changes": "Tile title wrap fix: long course names spilled across tile borders (inline cbody span); display block + overflow-wrap + pctrow gap. Export audit identical. Deployment version 15."
    },
    {
     "version": 9,
     "date": "2026-12-16",
     "changes": "Tile grid overflow fix: v8 right column clipped on phone (grid min-content); minmax(0,1fr) + min-width:0 on grid items. Export audit identical. Deployment version 14."
    },
    {
     "version": 8,
     "date": "2026-12-16",
     "changes": "Compact + grouped (Ray: big boxes without much inside; group classes/curriculum; liked faculty-list render): slim horizontal tiles (medallion left, name, lessons/hours, thin progress, level + %) under six faculty headings \u2014 Foundations of Code, AI & Machine Learning, Reporting & BI, Analytics Craft, Quality Faculty, Game Development (FACULTIES config in Index; ungrouped courses fall into More Courses). Hero tightened. Index only; export audit identical. Deployment version 13."
    },
    {
     "version": 7,
     "date": "2026-12-16",
     "changes": "Quality Faculty added at Ray's request (fact finding, problem statements, RCA tools/templates, CAPA, impact assessment): Problem Solving & Root Cause Analysis, CAPA & Quality Systems, Fact Finding & Investigations, Quality Tools: SPC/FMEA/MSA, Auditing & Continuous Improvement (16 lessons each, templates in lesson steps). 24 courses, 393 lessons. Export audit caught 5 rewritten icon lines; restored exactly, re-audited clean. Deployment version 12."
    },
    {
     "version": 6,
     "date": "2026-12-16",
     "changes": "Medallion icons (Ray: improve icons for class materials): letter circles replaced by gold-ringed emerald medallions with pictorial SVG glyphs per course (ICONS map + courseIcon()). Reporting Faculty added at Ray's request \u2014 Power BI, QlikView & Qlik Sense, D3.js, Tableau, Data Analytics Philosophy, Data Presentation & Storytelling (16 lessons each, schema-validated). 19 courses, 313 lessons. Code.gs surgical edit only; export audit clean; verified live on device browser. Deployment version 10."
    },
    {
     "version": 5,
     "date": "2026-12-16",
     "changes": "Five game-dev courses added at Ray's request (16 lessons each, authored in parallel, schema-validated): Chromium Web Games (Tier 4), Godot (Tier 3), Unity (Tier 2), Unreal Engine (Tier 1), Game Design & Production \u2014 13 courses, 217 lessons. Hero count updated to thirteen. Deploy incident: browser agent twice REWROTE Code.gs instead of transferring staging (markers passed, export audit caught wrong progress schema + professor-drago.png); fixed by four surgical Find & Replace edits restoring sheet schema (Course/LessonID/Status/XP/Checkpoint/Exercise/Notes/Updated/Person), export-audit verified, canonical Code.gs re-synced from live (114 lines, art cache kept). Deployment versions 7\u21929, same /exec."
    },
    {
     "version": 4,
     "date": "2026-12-16",
     "changes": "Dark Academia layout matched to the approved render (Ray: v3 was too subtle \u2014 \"Where is this theme? Like app layout and such\"): gold serif masthead with LEARN \u00b7 BUILD \u00b7 MASTER motto, double-ring professor medallion, gold XP pill, ornamental diamond dividers, \"Welcome back, scholar / Continue your academic journey\" hero + dragon-hoard quote, Your Courses heading with course-count pill, emerald cards with full gold border + inner pinstripe frame, level pills (Beginner/In progress/Mastered), gold glowing progress bars with %, Continue Learning/Start Course buttons, Est. MMXXIV footer; course/lesson screens restyled to match. Whole-file paste-entry deploy via cloud browser (saved Google password fixed by Ray same evening); export audit byte-exact vs canonical. Deployment version 6, same /exec."
    },
    {
     "version": 3,
     "date": "2026-12-16",
     "changes": "Dark Academia restyle (Ray picked render 1 of 4): deep green/gold, serif titles, professor gold medallion, gold-top-border cards, circular badges. New Power Platform course authored by Drago (16 lessons: Foundations & Power Apps, Power Automate, Dataverse & Power BI, Azure & Copilot Studio incl. AI Builder + governance) \u2014 8 courses, 137 lessons. Deployment version 5, same /exec."
    },
    {
     "version": 2,
     "date": "2026-12-16",
     "changes": "Professor Drago (Ray: professor outfit, old-man mustache, monocle): splash screen on load \u2014 full-screen Professor Drago artwork (Drive professor-drago.webp, served via getArt), title, motto \"Professor Drago presiding \u2014 class is in session\", loading line; fades after courses+progress load (1.6s minimum) to home with professor thumbnail in header. Installed via surgical Find & Replace on device browser (cloud sign-in blocked by stale saved Google password; paste-entry unsupported on device). Deployment version 4, same /exec. Export audit + node --check clean; canonical re-synced from live."
    },
    {
     "version": 1,
     "date": "2026-12-16",
     "changes": "Initial release (Ray order): all 7 curricula (Python 18, SQL 16, JavaScript 18, Google Apps Script 19, GitHub 16, AI 18, Machine Learning 16; 121 lessons) extracted from the spaces to one schema, stored as JSON in Drive; slim shell app (course picker with progress bars + XP, lesson player with captions/highlighted code/output/vars and play/step/scrub, predict-the-output checkpoint, exercise playground with check/hint/solution, cheat sheet, notes, mark-complete) loads courses per demand, progress synced via Drago University Progress sheet. Renamed from Hartmann Training to Drago University same evening (Ray) before first use; deployment version 3, same /exec."
    }
   ],
   "latest": {
    "version": 13,
    "date": "2026-12-17",
    "changes": "Command Prompt & Environment Setup course added (Ray via Agent Text MSG-1232): 16 lessons/4 phases, Foundations of Code (now 6 courses), terminal medallion icon. 25 courses, 409 lessons. Course JSON uploaded to Drive folder; Dev copy first (v13 DEV, deployment Version 2), then production surgical Find & Replace, export audit identical vs canonical, deployment Version 18, same /exec. Device-surface verification pending Ray device browser availability."
   }
  },
  {
   "id": "hartmann-cloner",
   "name": "Hartmann Cloner",
   "shortName": "Cloner",
   "tagline": "Clone any app \u2014 unlimited, automatic updates",
   "folder": "../cloner/",
   "installUrl": "../cloner/?install=1",
   "icon": "../cloner/icon.svg",
   "primaryCategory": "Utilities",
   "categories": [
    "Utilities"
   ],
   "audience": "Ray",
   "logNote": "The version log covers this app from v1 \u2014 its complete history is here.",
   "description": "Our own app cloner, built for the house \u2014 no third party, no premium tier, no ads. Tap any installed app and Hartmann Cloner makes a standalone clone with its own package name, signed with your own signing key, sitting in the app drawer like any other app. Clone as many apps as you want, and as many copies of the same app as you want. Give each clone its own name, recolor its icon, add a colored ring around it, or attach a small symbol or letter badge so copies are easy to tell apart. Copies are auto-numbered (.clone1, .clone2, \u2026) so a second clone never overwrites the first, and each clone can wear a colored ring around its icon. Best of all, clones update themselves: when the source app updates, the cloner quietly re-clones it in the background with the same package and key, so the clone installs as an update and keeps its data \u2014 you do nothing. My Clones shows every clone, its source, and whether it is up to date. Note: apps that check their own signature (Google sign-in, Play Integrity, banking) may refuse to run as clones, same as with any cloner.",
   "origin": "house",
   "history": [
    {
     "version": 14,
     "date": "2026-12-18",
     "changes": "v2.3 (versionCode 15): deep-research adaptive icon recipe \u2014 base-only adaptive-icon XML (anydpi-v26) with 432px xxxhdpi foreground/background/monochrome layers rendered separately from original vector layers, ring outer 280px stroke inward, badge inside mask, fresh drawable IDs above all splits."
    },
    {
     "version": 13,
     "date": "2026-12-18",
     "changes": "v2.1.1-rollback (versionCode 14): ROLL BACK of v2.2 per Ray \u2014 adaptive-icon XML inject and repoint-all icon wiring removed, restored v2.1 TwinnDroid-style single drawable inject in base with manifest repoint, splits untouched. Installs over v2.2."
    },
    {
     "version": 12,
     "date": "2026-12-18",
     "changes": "v2.2: clone icon is now a true adaptive icon \u2014 plain PNG manifest icons get legacy-shrunk by Pixel launcher onto a white disc. Injected adaptive-icon XML (white background, generated foreground pre-scaled into safe zone, monochrome) with manifest + launcher-activity icon repointed, plus belt-and-braces repoint of every icon entry in base and splits. Installer status logged; success only after version+icon verification."
    },
    {
     "version": 11,
     "date": "2026-12-18",
     "changes": "v2.1: tiny clone icon fix applied to raster branch too \u2014 Muse loadIcon likely returns raster (exact-density split beats anydpi adaptive), bypassing v2.0 adaptive scale and keeping transparent corners the launcher shrinks. Raster/layer masters now full-bleed background fill + 1.45x center-crop; header shows app version; icon diagnostic includes branch, master size, scale, glyph width."
    },
    {
     "version": 10,
     "date": "2026-12-18",
     "changes": "v2.0: clone icon scale fixed \u2014 v1.9 icon was sharp but tiny (adaptive safe-zone padding plus launcher masking shrank ring and glyph into a white margin). Adaptive content now scales up 1.45x center-crop in the 192px master, full-bleed with no transparent corners, ring and badge at the edge, so the launcher icon fills its circle like the preview."
    },
    {
     "version": 9,
     "date": "2026-12-18",
     "changes": "v1.9: clone icon blur fixed the TwinnDroid way \u2014 compared Muse (adaptive vector icon), App Cloner and TwinnDroid open source. Muse legacy raster is at most 192px and v1.7/v1.8 upscaled it to 512, baking in blur. Now adaptive icons render from vector layers at 192px, and the icon is injected as one new drawable resource in the base APK with manifest icon/roundIcon repointed (splits untouched), instead of repointing every icon entry in every part."
    },
    {
     "version": 8,
     "date": "2026-12-18",
     "changes": "v1.8: single-entry clone icon wiring \u2014 Ray's diagnostic proved the generated icon sharp (white circle, blue M, green ring, F badge) while the installed launcher icon stayed blurred. Now ONE 512px nodpi PNG per APK part and every icon/round/monochrome/adaptive resources.arsc entry in every part repoints to that single path; no per-density scaled variants for the launcher to resolve low and upscale. Synthetic split test asserts every icon entry resolves to the 512 nodpi path."
    },
    {
     "version": 7,
     "date": "2026-12-18",
     "changes": "v1.7: raster-first clone icons \u2014 ring was fixed but Muse-Soci launcher icon was a purple blur square with the M glyph lost, while preview looked perfect. Audit: preview/My Clones/clone each re-rendered adaptive-icon layers and the launcher masked the written PNG again. Now the highest-density ORIGINAL icon raster is extracted from the source APK parts, decoded exactly, and only ring/badge (tint only if selected) are drawn on top \u2014 no adaptive re-render, no mask clipping. Preview, My Clones and APK use the same master; glyph-loss guard aborts custom icon if glyph ratio drops >30%; result dialog shows icon diagnostic (source entry, dimensions, glyph before/after) with Share icon button for the exact generated PNG."
    },
    {
     "version": 6,
     "date": "2026-12-18",
     "changes": "v1.6: split-app icon wiring fixed \u2014 preview was perfect but installed Muse clone icon was a white square because the density split's own resources.arsc icon entries win at that density and only the base APK was patched. Now every split is patched: adaptive anydpi, round, monochrome and density icon entries in every part point at the generated PNG, written into each part at all density qualifiers. Glyph guard tightened so a ring alone can't pass a glyph-less render."
    },
    {
     "version": 5,
     "date": "2026-12-18",
     "changes": "v1.5: fixed white-square clone icons (Muse-Forge) \u2014 adaptive icons now rendered layer-by-layer like the launcher (background + foreground), clipped to the round launcher mask, ring/badge drawn on top; every icon entry points at one generated PNG (no more PNG bytes in .webp entries); preview and My Clones show the exact bitmap written into the clone; blank-render guard keeps the original icon and tells you instead of shipping a blank square."
    },
    {
     "version": 4,
     "date": "2026-12-18",
     "changes": "v1.4: second clone of same app no longer overwrites the first \u2014 package auto-increments to first unused .clone1/.clone2/.clone3 (with warning if you manually pick an existing clone's package); colored icon ring option (toggle/color/thickness, e.g. purple for Soci, green for Forge); symbol badge shrunk to 28% default with Small/Medium/Large sizes."
    },
    {
     "version": 3,
     "date": "2026-12-18",
     "changes": "v1.3: launcher icon (duplicate phone + green plus, Ray's pick) + listed in the Hartmann Apps Store with APK download."
    },
    {
     "version": 2,
     "date": "2026-12-18",
     "changes": "v1.2: icon color/symbol editor with live preview, redesigned GUI with search and My Clones tab (open/update/edit icon/uninstall)."
    },
    {
     "version": 1,
     "date": "2026-12-18",
     "changes": "v1.0\u20131.1: first build \u2014 unlimited standalone clones with own signing key, split-APK support, automatic clone updates when source apps update; install-confirmation fix."
    }
   ],
   "latest": {
    "version": 14,
    "date": "2026-12-18",
    "changes": "v2.3 (versionCode 15): deep-research adaptive icon recipe \u2014 base-only adaptive-icon XML (anydpi-v26) with 432px xxxhdpi foreground/background/monochrome layers rendered separately from original vector layers, ring outer 280px stroke inward, badge inside mask, fresh drawable IDs above all splits."
   }
  },
  {
   "audience": "Android \u00b7 also Windows, Mac, Linux & iOS",
   "categories": [
    "Utilities",
    "Lifestyle"
   ],
   "color": "#0284c7",
   "description": "The AirDrop-style answer for a house that doesn't live inside one company's ecosystem. LocalSend finds your other devices on the same Wi-Fi and moves photos, videos, ROMs, documents \u2014 anything \u2014 straight from this phone to that computer, peer to peer. Nothing is uploaded anywhere, there's no account to make and no size limit beyond your own network, which makes it a much friendlier way to shift files onto the PCs and the retro console than cables or Termux commands. It runs on Android, Windows, Mac, Linux and iOS, so the same app covers every screen in the house. Free, open source, no ads and no tracking.",
   "developer": "Tien Do Nam",
   "getUrl": "https://f-droid.org/packages/org.localsend.localsend_app/",
   "icon": "icons-ext/localsend.png",
   "id": "localsend",
   "latestNote": "Version 1.19.0 is the current build in the main F-Droid catalog (added Dec 2, 2026).",
   "latestVersion": "1.19.0",
   "letter": "L",
   "license": "Apache-2.0",
   "name": "LocalSend",
   "packageId": "org.localsend.localsend_app",
   "primaryCategory": "Utilities",
   "releasesUrl": "https://github.com/localsend/localsend/releases",
   "shortName": "LocalSend",
   "siteUrl": "https://localsend.org",
   "sourceName": "F-Droid",
   "sourceUrl": "https://github.com/localsend/localsend",
   "tagline": "Share files over your own Wi-Fi \u2014 no cloud, no cables",
   "versionDate": "2026-12-02",
   "origin": "external",
   "history": [],
   "latest": {
    "version": "1.19.0",
    "date": "2026-12-02",
    "changes": "Version 1.19.0 is the current build in the main F-Droid catalog (added Dec 2, 2026)."
   }
  },
  {
   "audience": "Android \u00b7 pairs with Syncthing on PC & Pi",
   "categories": [
    "Utilities"
   ],
   "color": "#0891b2",
   "description": "Syncthing keeps a folder identical on every device you own \u2014 change a file here and it quietly appears there, synced directly between your machines with no server and no cloud account in the middle. This listing is Syncthing-Fork, the actively maintained fork of the Syncthing Android app: the original official Android app was discontinued in late 2024, and the fork (started by Catfriend1, now maintained by researchxxl and contributors) is where Android development continues, with better battery and sync-condition controls than the original had. For this household it's the obvious engine for the Batocera plan \u2014 save files that follow you from the living-room console to the bedroom machine and back \u2014 and for keeping a phone folder mirrored to a PC without handing anything to a cloud drive.",
   "developer": "researchxxl \u00b7 Syncthing-Fork contributors",
   "getUrl": "https://f-droid.org/packages/com.github.catfriend1.syncthingfork/",
   "icon": "icons-ext/syncthing.png",
   "id": "syncthing",
   "latestNote": "Version 2.1.7.1 is the current build in the main F-Droid catalog (added Nov 28, 2026).",
   "latestVersion": "2.1.7.1",
   "letter": "S",
   "license": "MPL-2.0",
   "name": "Syncthing-Fork",
   "packageId": "com.github.catfriend1.syncthingfork",
   "primaryCategory": "Utilities",
   "releasesUrl": "https://github.com/researchxxl/syncthing-android/releases",
   "shortName": "Syncthing-Fork",
   "siteUrl": "https://github.com/researchxxl/syncthing-android/wiki",
   "sourceName": "F-Droid",
   "sourceUrl": "https://github.com/researchxxl/syncthing-android",
   "tagline": "Keep folders in sync between your devices \u2014 no cloud",
   "versionDate": "2026-11-28",
   "origin": "external",
   "history": [],
   "latest": {
    "version": "2.1.7.1",
    "date": "2026-11-28",
    "changes": "Version 2.1.7.1 is the current build in the main F-Droid catalog (added Nov 28, 2026)."
   }
  },
  {
   "audience": "Android \u00b7 free & open source",
   "categories": [
    "Lifestyle"
   ],
   "color": "#ea580c",
   "description": "The orange traffic cone that has outlived every format war. VLC plays essentially any video or audio file you throw at it \u2014 odd codecs, half-remembered rips, camera footage, network streams \u2014 without codec packs or conversion, and it doubles as a perfectly good music player with playlists and an equalizer. It can also pull media straight off the home network, which makes it the natural companion to a house media library: point it at a share and watch. No ads, no in-app purchases, no account \u2014 VideoLAN is a nonprofit and VLC has stayed free and open source for over two decades.",
   "developer": "VideoLAN",
   "getUrl": "https://f-droid.org/packages/org.videolan.vlc/",
   "icon": "icons-ext/vlc.png",
   "id": "vlc",
   "latestNote": "Version 3.7.2 is the current build in the main F-Droid catalog (added Oct 16, 2026).",
   "latestVersion": "3.7.2",
   "letter": "V",
   "license": "GPL-3.0-only",
   "name": "VLC",
   "packageId": "org.videolan.vlc",
   "primaryCategory": "Lifestyle",
   "releasesUrl": "https://code.videolan.org/videolan/vlc-android/blob/HEAD/NEWS",
   "shortName": "VLC",
   "siteUrl": "https://www.videolan.org/vlc/download-android.html",
   "sourceName": "F-Droid",
   "sourceUrl": "https://code.videolan.org/videolan/vlc-android",
   "tagline": "The media player that plays anything",
   "versionDate": "2026-10-16",
   "origin": "external",
   "history": [],
   "latest": {
    "version": "3.7.2",
    "date": "2026-10-16",
    "changes": "Version 3.7.2 is the current build in the main F-Droid catalog (added Oct 16, 2026)."
   }
  },
  {
   "audience": "Android \u00b7 also every other platform",
   "categories": [
    "Utilities"
   ],
   "color": "#175ddc",
   "description": "A password manager for the whole household: one encrypted vault holds every login, the app fills them into sites and other apps, generates strong unique passwords so no two accounts ever share one, and syncs the encrypted vault between phones and computers \u2014 the company stores only ciphertext it cannot read. Passkeys, credit cards, secure notes and a built-in authenticator are all in there, and the free tier is genuinely usable for a family getting its password house in order. Bitwarden's clients are open source and independently audited, which is why it gets recommended here over closed alternatives.",
   "developer": "Bitwarden Inc.",
   "getUrl": "https://mobileapp.bitwarden.com/fdroid/",
   "icon": "icons-ext/bitwarden.png",
   "id": "bitwarden",
   "latestNote": "Version 2026.11.1 (build 22056) is current in Bitwarden's own F-Droid repository (added Nov 20, 2026). One honest wrinkle: Bitwarden is NOT in the main F-Droid catalog \u2014 the GET button opens Bitwarden's official F-Droid page, which gives you their own repository link to add to the F-Droid app (their F-Droid build skips Firebase, so vault sync is manual there). Prefer one tap? The same app is also on Google Play.",
   "latestVersion": "2026.11.1",
   "letter": "B",
   "license": "GPL-3.0",
   "name": "Bitwarden",
   "packageId": "com.x8bit.bitwarden",
   "primaryCategory": "Utilities",
   "releasesUrl": "https://github.com/bitwarden/android/releases",
   "shortName": "Bitwarden",
   "siteUrl": "https://bitwarden.com",
   "sourceName": "Bitwarden F-Droid repo",
   "sourceUrl": "https://github.com/bitwarden/android",
   "tagline": "Every password in one encrypted vault",
   "versionDate": "2026-11-20",
   "origin": "external",
   "history": [],
   "latest": {
    "version": "2026.11.1",
    "date": "2026-11-20",
    "changes": "Version 2026.11.1 (build 22056) is current in Bitwarden's own F-Droid repository (added Nov 20, 2026). One honest wrinkle: Bitwarden is NOT in the main F-Droid catalog \u2014 the GET button opens Bitwarden's official F-Droid page, which gives you their own repository link to add to the F-Droid app (their F-Droid build skips Firebase, so vault sync is manual there). Prefer one tap? The same app is also on Google Play."
   }
  },
  {
   "audience": "Android \u00b7 works fully offline",
   "categories": [
    "Lifestyle"
   ],
   "color": "#16a34a",
   "description": "Maps for places where the signal isn't. Download a state or a whole country while you're on Wi-Fi and Organic Maps then navigates entirely offline \u2014 turn-by-turn driving directions, walking and cycling routes, hiking trails and contour lines \u2014 which makes it the app you want on a road trip through a dead zone or a trail in the hills. It's built on OpenStreetMap data by a community project, with no ads, no trackers and no account: your location history stays on your phone because there's no server collecting it. Search, bookmarks and dark mode for night driving are all included.",
   "developer": "Organic Maps contributors",
   "getUrl": "https://f-droid.org/packages/app.organicmaps/",
   "icon": "icons-ext/organicmaps.png",
   "id": "organicmaps",
   "latestNote": "Version 2026.11.11-39-FDroid is the current build in the main F-Droid catalog (added Nov 17, 2026) \u2014 the '-FDroid' suffix is just how F-Droid labels its own build of the Nov 11, 2026 release.",
   "latestVersion": "2026.11.11-39-FDroid",
   "letter": "O",
   "license": "Apache-2.0",
   "name": "Organic Maps",
   "packageId": "app.organicmaps",
   "primaryCategory": "Lifestyle",
   "releasesUrl": "https://github.com/organicmaps/organicmaps/releases",
   "shortName": "Organic Maps",
   "siteUrl": "https://organicmaps.app/",
   "sourceName": "F-Droid",
   "sourceUrl": "https://github.com/organicmaps/organicmaps",
   "tagline": "Offline maps that don't track you",
   "versionDate": "2026-11-17",
   "origin": "external",
   "history": [],
   "latest": {
    "version": "2026.11.11-39-FDroid",
    "date": "2026-11-17",
    "changes": "Version 2026.11.11-39-FDroid is the current build in the main F-Droid catalog (added Nov 17, 2026) \u2014 the '-FDroid' suffix is just how F-Droid labels its own build of the Nov 11, 2026 release."
   }
  },
  {
   "id": "dev-hub",
   "name": "Household Hub Dev",
   "shortName": "Household Hub Dev",
   "tagline": "Sandbox Hub \u2014 reads live data, writes guarded",
   "folder": "https://script.google.com/macros/s/AKfycbzoS6YFHPRKdOH-o5AyG2nEoKnfZOs9bxolF5Ptel7TXBqDsbHT1wKTSmFCtcBd9-FU-A/exec",
   "installUrl": "https://script.google.com/macros/s/AKfycbzoS6YFHPRKdOH-o5AyG2nEoKnfZOs9bxolF5Ptel7TXBqDsbHT1wKTSmFCtcBd9-FU-A/exec",
   "icon": "../dashboard/icon-512-v2.png",
   "primaryCategory": "Dev",
   "categories": [
    "Dev"
   ],
   "audience": "Ray",
   "description": "Dev copy of the Household Hub (v102). Reads production data so it looks real; the one write path (avatar save) is guarded off. Built Dec 17, 2026 for testing Hub changes without touching production.",
   "origin": "dev",
   "history": [],
   "latest": {
    "version": 1,
    "date": "2026-12-17",
    "changes": "Dev copy built and boot-verified Dec 17, 2026."
   }
  },
  {
   "id": "dev-scanner",
   "name": "Scanner Dev",
   "shortName": "Scanner Dev",
   "tagline": "Sandbox Scanner \u2014 writes to Dev sheets only",
   "folder": "https://script.google.com/macros/s/AKfycbz-6DX6KSaZzzLEePMdkQShxHFKYetWG-Qpqv2o4CzppW6zzARHt1rBEtRfJrmJTmZy9g/exec",
   "installUrl": "https://script.google.com/macros/s/AKfycbz-6DX6KSaZzzLEePMdkQShxHFKYetWG-Qpqv2o4CzppW6zzARHt1rBEtRfJrmJTmZy9g/exec",
   "icon": "../scanner/icon-512-v2.png",
   "primaryCategory": "Dev",
   "categories": [
    "Dev"
   ],
   "audience": "Ray",
   "description": "Dev copy of Scanner (v34). All sheets and folders point at ZZ Dev copies, so test scans never touch the real logs. Note: the Gemini API key property is not set in Dev yet, so AI reads will fail until it is added in the editor.",
   "origin": "dev",
   "history": [],
   "latest": {
    "version": 1,
    "date": "2026-12-17",
    "changes": "Dev copy built and boot-verified Dec 17, 2026."
   }
  },
  {
   "id": "dev-ratings",
   "name": "Meal Ratings Dev",
   "shortName": "Meal Ratings Dev",
   "tagline": "Sandbox Meal Ratings \u2014 Dev sheet only",
   "folder": "https://script.google.com/macros/s/AKfycbyHjgPSSyGoj6OGOtx0WTwLbFnNrwGtp1cRoSPUWc0z3HK27Ysipv_-sDIgpZR-LDD_9Q/exec",
   "installUrl": "https://script.google.com/macros/s/AKfycbyHjgPSSyGoj6OGOtx0WTwLbFnNrwGtp1cRoSPUWc0z3HK27Ysipv_-sDIgpZR-LDD_9Q/exec",
   "icon": "../ratings/icon-512-v2.png",
   "primaryCategory": "Dev",
   "categories": [
    "Dev"
   ],
   "audience": "Ray",
   "description": "Dev copy of Meal Ratings (v18), wired to a ZZ Dev copy of the ratings sheet. Rate freely \u2014 production ratings are untouched.",
   "origin": "dev",
   "history": [],
   "latest": {
    "version": 1,
    "date": "2026-12-17",
    "changes": "Dev copy built and boot-verified Dec 17, 2026."
   }
  },
  {
   "id": "dev-university",
   "name": "Drago University Dev",
   "shortName": "Drago University Dev",
   "tagline": "Sandbox university \u2014 Dev progress sheet",
   "folder": "https://script.google.com/macros/s/AKfycbx1hXpA6s7NQfVzJJNW3Qm9I3tbhqg-jMZqyUYK3EbyXLma_deiOcN38fsEstf8xtqZ/exec",
   "installUrl": "https://script.google.com/macros/s/AKfycbx1hXpA6s7NQfVzJJNW3Qm9I3tbhqg-jMZqyUYK3EbyXLma_deiOcN38fsEstf8xtqZ/exec",
   "icon": "../drago-university/icon-512-v2.png",
   "primaryCategory": "Dev",
   "categories": [
    "Dev"
   ],
   "audience": "Ray",
   "description": "Dev copy of Drago University (v13, 25 courses, 409 lessons). Course material reads the production Drive folder; progress writes to a ZZ Dev sheet, so test lessons never mark real progress complete.",
   "origin": "dev",
   "history": [],
   "latest": {
    "version": 1,
    "date": "2026-12-17",
    "changes": "Dev copy built and boot-verified Dec 17, 2026."
   }
  }
 ]
};
