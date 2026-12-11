# Pixel Launch Control

A 16-bit, pixel-art "mission control" page with countdowns to upcoming rocket launches worldwide.

- **Live site:** https://thelegendtotam.github.io/pixel-launch-control/
- **Repository:** https://github.com/TheLegendTotam/pixel-launch-control (public)
- **Hosting:** GitHub Pages, deployed from `main` / root. **Every push to `main` goes live within a minute or two.**

## Workflow rules (non-negotiable)

1. **Never push to `main` or deploy without the owner's explicit approval for that specific change.** An approval for one change does not carry over to the next.
2. Make every change locally first. Run the local server (below) and let the owner test before anything is pushed.
3. **Substantial changes go on a separate branch** (e.g. `feature/<topic>`). Ask before pushing a branch, and merge into `main` only with approval.
4. Commit only when asked. Use clear messages: a summary line, then a short bullet list of what changed.
5. **Commit identity:** `TheLegendTotam <124314096+TheLegendTotam@users.noreply.github.com>`, set in the repo's local git config with `user.useConfigOnly=true`. Never commit with a real name or personal email; the history was rewritten once to remove them.
6. Before going public with anything new, check for secrets, personal info and local file paths. This file is committed to the public repo (though excluded from the website by `_config.yml`), so keep it free of them; private notes belong in the git-ignored `CLAUDE.local.md`.

## Goals

- A fun, fast, single-page view of upcoming launches: a world map of launch sites, a schedule list, a side-by-side "launch row" of rockets, and a per-launch pad scene with a simulated liftoff.
- A consistent SNES-era look (see the design notes at the top of `styles.css`).
- No build step, no dependencies, no backend, no accounts, no tracking, and no secrets anywhere.
- Keep working when the live data source is down or rate-limited.

## Technology stack

- Plain HTML + CSS + vanilla JavaScript (ES2020+). No frameworks, no npm, no bundler.
- **Canvas 2D** draws everything pixel-art: sprites are built procedurally from small per-rocket specs, plus the dithered world map, pad scenes, flames and smoke.
- **Web Audio**: optional beeps and rumble (off by default).
- **Fonts:** self-hosted Pixelify Sans and VT323 (`fonts/`, Latin + Latin Extended, `.woff2`) under the SIL OFL 1.1. The license files must stay alongside the fonts.
- **Data:** [Launch Library 2](https://thespacedevs.com/llapi) by The Space Devs, free unauthenticated tier (**15 requests/hour per IP**). Credit it in the footer.
- **Local dev server:** `dev/serve.mjs`, run with Node.js (v20.11+; the owner has v26). It uses only Node's built-in modules: no npm packages, no `package.json`. It is git-ignored and never deployed. Node and npm are used only for local tooling, never by the website itself.

## File layout

```
index.html        Markup for all views, CSP + referrer meta tags, footer credits
styles.css        @font-face rules, design notes, CSS custom properties (--bg, --go, --fl, ...), layout
script.js         All behaviour (one block-scoped classic script; see sections below)
fonts/            4 woff2 files + OFL-PixelifySans.txt + OFL-VT323.txt
.gitignore        Secrets, logs, OS/editor files, dev/, .claude/, CLAUDE.local.md, node_modules/
_config.yml       GitHub Pages: excludes CLAUDE.md / CLAUDE.local.md from the published site
CLAUDE.md         This file (in the repo, not on the website)
CLAUDE.local.md   Optional private notes for Claude; git-ignored, never committed
dev/serve.mjs     Local-only preview server, zero dependencies (git-ignored)
.claude/          Local Claude Code config, e.g. launch.json with server name "site" (git-ignored)
```

### `script.js` sections, in order

| Section | What it holds |
|---|---|
| top | `$`, `$$`, `esc()` (HTML escaper), `KNOWN_SITES`, `R` (rocket sprite specs + facts), `FALLBACK` (built-in Nov 29, 2026 snapshot) |
| schedule state | `SITES`, `L` (launches), `byId`, `order`, and `setData()`. These are replaced wholesale whenever new data arrives |
| live data | `API`, cache constants, `clean()` / `norm()` / `num()` sanitisers, `compact()`, alias tables, `rocketKey()`, `siteKey()`, `netLabel()`, `mapLaunches()` |
| pixel flags | `FLAGS` (16x11 pixel flags keyed by ISO alpha-2 code), `ccKey()` (whitelists API country codes, maps `GF` to `FR`), `flagURL()` (draws once, caches a `data:` URL), `flag()` (`<img>` markup) |
| pixel helpers, 16-bit sprites, scenes | `build()` makes a sprite from a spec; `buildSS()` hand-draws Starship (specs with a `draw` function skip `build()`); `finish()` adds the outline and makes the canvas; `sprite(k)` caches them lazily; `mkScene()` runs the row and pad animations |
| time | `cd()` (countdown text), `fLoc`, `fUtc` |
| 16-bit map | Coastline bands rendered once to `#map`; land is coloured by climate (`BIO` palettes, `biome(x,y)`). Then `drawNight()` paints the day/night layer on `#night`, which is redrawn every minute |
| map/list, lineup, detail | `renderMarks()`, `spreadMarks()` (pushes overlapping pins apart in screen pixels and keeps them inside the frame), `renderList()`, `renderRow()`, `WATCH` + `watchLink()` (the detail page's watch-live button), `fillInfo()`, `openDetail()` |
| router + ticker | `route()` (hash routes `#map`, `#lineup`, `#launch-<id>`), `tick()` every 250 ms |
| holiday decorations | Draped C9 bulbs around the map frame (one pixel-art canvas, `.xlights`, redrawn by a ResizeObserver; seeded so the string hangs the same way every visit), a Santa hat on the title's P (`.hat`, tip flopping left), a snowdrift under the title (`.drift`) and snowfall behind the header (`.snow`). Shown only Dec 1 to Jan 6 by the visitor's local date |
| data feed | `showFeed()`, `renderAll()`, `useData()`, `useFallback()`, `fetchLL2()`, `schedule()`, `readCache()`, `load()`, then start-up |

## How live data works

1. **First paint:** if any saved data is in `localStorage` (`plc-ll2-v1`), it is shown; otherwise the built-in `FALLBACK` snapshot.
2. `load()` then fetches `launches/upcoming/?limit=25&mode=normal`, unless the saved data is under **15 minutes** old or a back-off is active.
3. **Back-off:**
   - On a **429**, wait at least 15 minutes, or longer if the API says so (`detail: "... N seconds"`), capped at 1 day.
   - On any other failure (HTTP error, timeout, non-JSON or empty reply), wait **5 minutes**.
   - Meanwhile keep showing the saved data, or the fallback if there is none.
4. **Refresh:** every 15 minutes while the page is open, and again on tab focus if a refresh is due. Timer delays are clamped to 30 s–1 h, because browsers fire timers over ~24.8 days immediately.
5. **Status line** (`#feed`): green "Live data", gold "Saved live data", or grey "Offline schedule", plus the last-updated time and any back-off note.
6. **Mapping to the art:**
   - Known rockets and sites are matched through `ROCKET_ALIAS` / `SITE_ALIAS`.
   - Unknown rockets get a generic sprite (`x<name>` keys), with heights from `HEIGHTS`, defaulting to 40 m and capped at 75 m for drawing.
   - Unknown sites get a new map pin (`p<name>` keys) from the pad's coordinates, or no pin if the coordinates are invalid.
   - Launch times precise to the second, minute or hour get a countdown; coarser ones show a label such as `NET DEC 2026`, `NET Q1 2027` or `NET 2027`.
   - API statuses map to the fixed set `GO TBC TBD HOLD FLY DONE FAIL`; anything else becomes TBD.

## World map

- **Geometry:** the map is a 360×145 canvas, 1 px = 1°: x → longitude `x - 179.5`, y → latitude `85 - y` (85°N to 60°S).
  - Everything is computed in those coordinates, then drawn rotated `SHIFT` (20°) east by `putWrapped()`, so the view runs 160°W to 160°W the long way round. This keeps Mahia (NZ, 178°E) off the right edge; the Aleutians and Chukotka wrap to the right.
  - Pins use `mapX(lon)`, which applies the same shift.
- **Climate biomes:** every land pixel gets a 5-tone palette from `BIO`, chosen by `biome(x,y)` from rough latitude/longitude boxes.
  - Biomes: `ice`, `tun` tundra, `tai` taiga, `jun` rainforest, `sav` savanna, `des` desert, `out` outback, `mtn` mountains, and `temp` (the original olive).
  - Borders are wobbled with `vn()` noise and dithered with `hash()`.
  - Snow is a cool off-white so the white pin icons stay visible.
  - Regions are deliberately broad, cartridge-style approximations.
- **Day/night:** a transparent `#night` canvas sits over `#map` and under the pins (`#marks`), with `pointer-events:none`.
  - `sun()` gives the sub-solar point from standard low-precision formulas, accurate to about 1°.
  - Night is a blue tint capped at `MAXA` (~42%) so the map stays readable; twilight is 4 Bayer-dithered steps over ~11° below the horizon.
  - `LIGHTS` (city lights) are fixed habitable-land pixels, denser in the `DENSE` regions, shown only in full night.
  - It redraws once a minute: no animation, no network.

## Security model (keep these properties)

- **All API and cached data is untrusted.** Cached data goes through exactly the same validation as live data, because `localStorage` is shared by every Pages site under `thelegendtotam.github.io`.
  - Text goes through `clean()`: control, zero-width and bidi characters stripped, whitespace collapsed, length capped.
  - IDs and keys are reduced to `[a-z0-9-]`; numbers must be finite and in range.
  - Statuses are looked up with an own-property check (`hasOwnProperty`), so values like `constructor` or `__proto__` fall through to TBD.
  - **Never** use URLs or images from the API. The watch-live button only links to the hand-checked official pages in `WATCH`, or to a YouTube search whose query (rocket and mission names) is URL-encoded.
- **HTML output:** anything that isn't a constant must go through `esc()` inside `innerHTML` templates, or be set with `textContent`. Only sanitised IDs and keys, whitelisted statuses and numbers may be interpolated raw.
- **Routing:** check `Object.prototype.hasOwnProperty.call(byId, id)` before opening a launch, never a plain `byId[id]` truthiness check.
- **CSP** (meta tag in `index.html`): `default-src 'none'`, scripts, styles and fonts from `'self'`, `connect-src https://ll.thespacedevs.com` only. `style-src` allows `'unsafe-inline'` because markers and cards use inline `style` attributes. **Adding any new external host means updating the CSP.** No inline `<script>`, no `eval`.
- **Fetch:** `credentials:'omit'`, `referrerPolicy:'no-referrer'`, 12 s timeout, `Accept: application/json` only (no custom headers, so no CORS preflight).
- **No credentials anywhere.** If a paid API key is ever needed, it cannot go in client-side code on GitHub Pages; that would need a server or proxy (discuss first). Local-only secrets go in `.env`, which is git-ignored.

## Cost guardrails (goal: $0 per year, apart from an optional domain)

**Current state:** nothing in this project can bill anyone, at any traffic level. The site has no backend, database, analytics or API keys, and no service in it is linked to a payment method.
- **GitHub Pages and Actions:** free for public repos. Pages has soft limits (about 100 GB transfer a month, a 1 GB site, about 10 builds an hour). Going over them leads to throttling or a warning, never a charge.
- **Launch Library 2:** has no billing at all. Each visitor uses their own 15-requests-per-hour allowance.
- **Size:** the published site is about 110 KB, and a first visit downloads about 80 KB.

**Rules for any change:**
1. **No paid or metered service without the owner's explicit approval.** Point out any cost implications before proposing a change.
2. **Only use free tiers with a hard cap that fails closed**, meaning they stop or error at the limit and never bill.
   - **Acceptable:** GitHub Pages and Actions on a public repo, Cloudflare Workers Free (100k requests/day, then errors), Cloudflare Web Analytics.
   - **Not acceptable:** Firebase Blaze, AWS, Google Cloud, Azure, or any plan whose spending controls are alerts only.
   - Re-check current pricing and terms before adopting any service; free tiers change.
3. **No API keys in client-side code, ever.** If a key or higher API limits are needed, discuss a Cloudflare Workers Free proxy first. It would need:
   - the key stored as a Worker secret
   - a shared 15-minute cache
   - an Origin allowlist
   - a per-IP rate limit
   - a fallback when the daily cap is reached
4. **Keep the repo public.** Pages on a private repo needs a paid plan, and Actions minutes for private repos are metered.
5. **No Git LFS, Packages or Codespaces, and no large media.** Keep the published site under 5 MB.
6. **Keep the existing protections:**
   - the 15-minute cache, back-off after errors and built-in fallback
   - the CSP's single `connect-src` host, which stops the page calling any other (possibly paid) service
   - no new external hosts without updating the CSP and getting approval
7. **A scheduled data-refresh Action** (fetching launch data into a static JSON file) would be $0. However, it would auto-commit to `main` and redeploy the site, which breaks the deploy-approval rule, so it needs explicit approval as a standing exception, or a separate data branch.

**Owner-side settings** (account settings only the owner can change):
- **GitHub → Settings → Billing and licensing:** either have no payment method, or set $0 budgets with "Stop usage when budget limit is reached" for Actions, Packages, Codespaces, Git LFS and Copilot.
- **Custom domain, if added:**
  - pick a registrar whose renewal price matches the first-year price
  - turn off paid add-ons; GitHub Pages provides free HTTPS, so no paid "SSL" is needed
  - keep auto-renew on, with a reminder before renewal
  - verify the domain in GitHub (Settings → Pages → Verified domains) to prevent takeover
  - the CSP needs no change, because `'self'` covers whatever domain serves the site

## Local development

```powershell
node dev/serve.mjs
```

Run it from the project folder (an optional port can follow, e.g. `node dev/serve.mjs 8766`), then open http://localhost:8765/ and press Ctrl+C to stop. In Claude Code, `preview_start` with the name `site` runs the same thing.

**PowerShell note:** the owner's PowerShell execution policy is the Windows default, so `npm.ps1` is blocked there. Use `npm.cmd` / `npx.cmd` if npm is ever needed, and **never change the execution policy**. Running `node` itself is unaffected.

The server:
- listens on **127.0.0.1 only**, needs no admin rights, and makes no firewall or system changes;
- answers only requests whose Host header is localhost, and only GET and HEAD;
- serves only allowlisted file types inside the project. Never dot-files, `dev/`, `node_modules/`, or anything reached through a symlink or junction, and it blocks traversal and Windows path tricks.

Keep those properties if the server is ever changed, and keep it dependency-free.

**Testing tips**
- Clear site data (F12 → Application → Clear site data) to force a fresh fetch.
- Each live fetch uses one of the 15 hourly requests, so avoid needless reloads with the cache cleared.
- To test errors or rate limits, use a throwaway copy pointed at a mock API outside the repo. Don't add test hooks to production code.

## Coding conventions

- **Match the existing style:** compact one-liners, short names (`l` launch, `r` rocket, `s`/`S` site, `t` time in ms), arrow functions, template literals, everything inside the single top-level `{ ... }` block (no globals).
- Keep `script.js` a **classic script** loaded at the end of `<body>`, not a module, so the site also works from `file://`.
- Section headers look like `/* ---------- name ---------- */`. Add a comment only where the *why* isn't obvious (security choices, browser quirks).
- **Source files must stay ASCII-safe in regexes and code.** A raw U+2028 in a regex literal once broke the whole script; write character ranges as numeric checks, as `BAD_CH` does, instead. Non-ASCII is fine inside ordinary string literals (`'Andøya'`, `'·'`).
- CSS: use the custom properties in `:root` for colours; status pill classes are `.pill.GO/.TBC/.TBD/.HOLD/.FLY/.DONE/.FAIL`; respect `prefers-reduced-motion`.
- **New rocket art:** add a spec to `R` (`n`, `hm` height in m, `cw` core width, `st` stages `[height px, colour]`, `fa` fairing, optional `bo` boosters / `legs` / `fins`, plus `fact`), then add its API names to `ROCKET_ALIAS`.
- **New named site:** add it to `KNOWN_SITES` (`n`, `c`, `cc` country code, `lat`, `lon`) and to `SITE_ALIAS`.
- Use relative paths only (`styles.css`, `fonts/...`), so the site works under the `/pixel-launch-control/` sub-path.

## Important decisions (and why)

- **Split into separate HTML/CSS/JS** from the original single file, for maintainability. Code was moved as-is.
- **Self-hosted fonts instead of Google Fonts**, so visitors' IPs aren't sent to Google and the site makes no third-party requests apart from the launch API.
- **Launch Library 2 free tier, called directly from the browser.** It allows CORS (`*`) and needs no key, so no backend. `mode=normal` is used because `mode=list` lacks the pad, provider and rocket.
- **15-minute client cache and back-off** keep each visitor under the 15 requests/hour limit (at most about 4 per hour).
- **Built-in fallback snapshot** (Nov 29, 2026, from Space Launch Live and SpaceNexus) so the page is never empty. Its sources stay credited in the footer.
- **CSP in a meta tag**, since GitHub Pages can't set response headers.
- **`dev/` is git-ignored** so the local server is never committed or deployed. `.claude/` is ignored too.
- **The `#launch-<id>` router** validates IDs with an own-property check (fixes `#launch-__proto__` crashing the page).
- **Status pills use VT323 at 20px** (with hover tooltips), because 12px Pixelify made GO / TBD read as "80" / "T80".
- **Climate-coloured map and a live day/night layer** (Nov 30, 2026), built on a feature branch and tested locally before merging. The night layer is a separate canvas, so the biome map is drawn only once.
- **Country flags are drawn as pixel art** (Dec 1, 2026), not emoji, because Windows shows flag emoji as letters. They are generated in the page as `data:` images, so no new hosts and no CSP change. API country codes only pass if `FLAGS` has an own-property entry; countries without one show no flag.
- **Holiday decorations are date-limited** (Dec 10, 2026): they switch themselves on Dec 1 and off after Jan 6, so nothing has to be removed after the season. To retire them for good, delete the `holiday decorations` section in `script.js` and its CSS block at the end of `styles.css`. The bulbs glow steadily (no blinking), and snowfall stays still for visitors who prefer reduced motion.
- **Watch-live links from a fixed list** (Dec 10, 2026): each launch page links to the provider's official stream page (`WATCH`, matched by provider name), else to a YouTube search. The API's own video links were rejected: they need `mode=detailed` (about 880 KB per fetch instead of a small reply), exist for only a few launches days ahead, and would mean trusting URLs from the API. Links open in a new tab with `rel="noopener noreferrer"`; the CSP doesn't restrict link navigation, so it is unchanged.
- **Starship has its own sprite** (Dec 10, 2026): the spec-based builder could only make a white Falcon-style rocket, so `buildSS()` draws the steel body, black heat-shield tiles, vented hot-staging ring, grid fins and both pairs of flaps. It is drawn at the 143 px maximum that fits the launch-row canvas, so it is the tallest sprite.
- **Map view shifted 20° east** (Dec 10, 2026) so the Rocket Lab LC-1 pin (Mahia, NZ) no longer sits on the edge of the frame.
- **Flying saucer removed** (Dec 8, 2026): a saucer that crossed the screen after each live fetch was added on Dec 1 and taken out a week later at the owner's request.
- **Repository history was rewritten and the remote recreated** (Nov 30, 2026) to remove personal details from commit metadata, before the repo went public.

## Status and possible next steps

- **Status:** live and public since Nov 30, 2026, with all security and privacy audits passed and no known bugs.
- **Ideas (not started; each needs approval):**
  - hand-drawn sprites for more rockets that currently get the generic one
  - named pins for more launch sites (Baikonur, Starbase, Tanegashima, etc.)
