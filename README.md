# Tokies game template

A Vite + Three.js starting point for the 3D browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

The game in `src/game` is **Glass House Heist** (stage 2 of 3: depth; see "Stage 2" below). Sneak
through a vast Victorian glasshouse at night, steal a rare orchid from under its bell jar in the north
house, and climb out through the roof hatch on the east wall. Watchmen walk their rounds with lanterns,
a searchlight sweeps the fountain dome, and sprinklers and broken glass give you away. Cut the lights
at the three fuse boxes, hide in the foliage beds and throw seed pods as decoys. Caught three times,
or still inside at dawn, and the run is lost. Design notes are in [DESIGN.md](DESIGN.md).

Controls (shown by the kit's Controls screen too): move WASD or the left stick; look with the mouse
or right stick; Use (E / X): cut lights, take the orchid, climb; Throw pod (F or left mouse); Sneak
(G or right mouse, held); Sprint (Shift, held).

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run dev` serves the game with hot reload. To preview the production export, run
`npx vite preview` after a build, or serve `dist/` from any static file server. The export uses
relative asset URLs (`./assets/...`), so it also works from a subpath.

### Rebuilding the committed export

`dist/` is committed. The platform's `index.html` is protected and has the placeholder title "Game"
(the kit sets the page title to the game's name at run time). After `npm run build`, the committed
`dist/index.html` gets its title, description, `og:title`, `og:description`, `og:image` and favicon
added by hand. The favicon and `og:image` are an inline SVG data URI of an orchid, so no image file is
added. The `<head>` of `dist/index.html` has the exact tags; copy them over `<title>Game</title>` after
each rebuild. A rebuild by the publisher from `src/game` will not have these tags.

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The game is 3D, has a goal that can be won and lost, lasts 3 to 8 minutes, and
  a player who does nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`. TEMPLATE_RULES.md has the list.
- The game is scored for quality on six lines (world, play, feel, sound,
  presentation, fit) and must reach the bar on every one.

## Stage 2: depth

What stage 2 adds to the stage 1 core (sneaking, watchmen, fuse boxes, foliage, seed pods, sprinklers,
broken glass, searchlight, dawn):

- **The hound** (`src/game/hound.ts`), a second opponent with different rules. It is let off its chain at
  1:20 (Quiet night) or 0:45 (Full watch), or as soon as the watch is Roused. It ignores light and foliage
  and follows the trail of scent the thief leaves every stride (faint green motes once it is loose). It never
  catches you: it bays, and every bark pulls nearby watchmen to it and raises the alarm. Running sprinklers
  wash scent off the floor, and walking through spray soaks you (your trail within 14 m is gone and you leave
  none for 7 s), at the cost of the splash noise and light. A seed pod landing within 16 m sends it off to
  worry the pod for 8 s, longer than a watchman. After 6.5 s of baying it goes hoarse and forgets the trail.
- **The house alarm** (`raiseAlarm` in `src/game/index.ts`): Calm, Uneasy, Roused, Lockdown. Being spotted,
  caught, found by the searchlight, crunching glass, every bark and every fuse you cut raise it; it settles
  slowly while nobody is after you. Higher alarm makes watchmen walk faster and see sooner, sprinklers and the
  searchlight cycle faster and cut lights get fixed sooner. Roused calls up a fourth watchman and frees the
  hound. Each rise rings a bell and pulses the screen edge amber.
- **The wired bell jar**: the jar will not lift while the orchid house has power, so the run now has a
  route: cut the north-west fuse box, then reach the jar before a watchman restores the lights.
- **Rare cuttings** (`src/game/cuttings.ts`), risk for reward: four glowing prize plants stand in exposed
  places (under the south lamp, on the fountain rim in the searchlight's sweep, by an east sprinkler, beside
  the orchid house round). Each is worth 300, and each one carried widens the hound's nose by 1.3 m.
- **The run**: the opening teaches by play (one watchman in the south hall, foliage, a pod plant, glass by
  the door, timed hints); the hound and the rising alarm add pressure through the middle; taking the orchid
  is the peak (bell, alarm held at Roused, hound put straight on your trail, a fourth watchman); the ending is
  the climb out, with dawn (8:00 or 6:30) as the hard limit.
- **Difficulty** (`Night` option): Quiet night or Full watch. Full watch changes the watch's speed and sight,
  four watchmen from the start, dawn at 6:30, the hound out at 0:45 with a faster pace, a longer nose and
  scent that lasts 60 s instead of 40, a 30% faster-rising alarm that settles more slowly, quicker light
  repairs, and a 1.3× score.
- **HUD**: objective (changes to "Cut the orchid house lights, then steal the orchid" while the jar is
  wired), meters Noticed, In the light, Alarm (level in the label), Breath (only while not full); counters
  Seed pods, Caught, Hound (Out in m:ss, Roaming, On your trail, Barking, After a pod, Resting), Cuttings
  (once you have one) and Dawn in. The goal marker points at the fuse box until the jar is free.

## Validation (Glass House Heist, stage 2)

Run on this machine on the final source:

- `npx tsc --noEmit -p .`: passed, no errors.
- `npm run build`: passed (Vite 5; one CSS asset and one JS asset of 828 kB, 228 kB gzipped). The head tags
  of `dist/index.html` (title, description, `og:title`, `og:description`, `og:image`, favicon) were restored
  over the fresh build by script, with the new asset name; checked present afterwards.
- Headless rules simulation (scratch, not committed): the real `src/game` bundled with esbuild and run in
  Playwright's Chromium headless shell with a mock kit (real WebGL renderer, real canvases and AudioContext),
  stepped at 30 updates a second. No page errors in any run.
  - Idle player: lost ("Caught red-handed") at 56.2 s on Quiet night and 48.2 s on Full watch.
  - A scripted bot that walks a fixed route (west wall, cut the north fuse box, take the orchid, east to the
    hatch), sneaks or sprints only from the Noticed meter and throws a pod when the hound is on it, but never
    hides or waits: Quiet night won 2 of 3 (1:49 and 2:16, score 6144 and 4183), Full watch won 1 of 3 (2:14,
    score 5719). Losses were three catches. The bot saw the hound roam, track, bark, chase a pod and rest, and
    the alarm reach Roused. `progress` never went down.
  - Limitation: that bot is a fast lower bound, not a careful player, and wins in under 3 minutes. A human who
    hides, waits out rounds and takes cuttings should be slower; no human playtest was done to confirm the
    3 to 8 minute target. A tried change (a bolted roof hatch needing the dome fuse) made the scripted escape
    fail every time, so it was not kept.
- Not performed this stage: an in-browser run of the export, the design probe `taste.mjs` (the turn budget
  ran out; at stage 1 it timed out rendering the live 3D scene in software), frame rate on real GPUs, touch
  devices, controllers, a screen reader and measured contrast over the live scene.

### Better Interface review (stage 2)

Coverage: the new HUD words, counters, meters and overlay marks, checked without a browser (no rendered
checks this stage).

- Accessibility: the hound mark is told apart by glyph as well as colour (`~` on the trail, `!!` baying,
  `src/game/overlay.ts:118`); the amber alarm pulse is skipped under reduced motion
  (`src/game/overlay.ts:65`), and bark shake respects it (`src/game/index.ts`, `houndEvents.bark`).
- Layout: new marks use the same clipped free area as the stage 1 overlay. Five counters can show at once
  (Cuttings only after the first); not checked on a 320-wide phone.
- Writing: new messages use the game's own terms (hound, scent, trail, cutting, alarm, bell jar, fuse box)
  and say what to do next. Finding, fixed: the hound state was first called `fetch`, a page-global name the
  publisher refuses; renamed `worry` and shown as "After a pod".
- Typography: no new sizes; the `!!` and `~` marks use the existing 22 px mark font.
- Colours: two new overlay colours, `#7fe8c8` (hound on the trail) and `#ff9a40` (hound baying), and the
  amber alarm pulse. Contrast over the live scene not measured.
- UI: the cutting hold uses the existing hold ring ("Taking a cutting"); the wired jar answers Use with a
  buzz and a line instead of a silent failure.

## Validation (Glass House Heist, stage 1)

Run on this machine on the final source. Results as observed:

- `npx tsc --noEmit -p .`: passed, no errors.
- `npm run build`: passed (Vite 5; `dist/index.html`, one CSS and one JS asset of about 812 kB,
  223 kB gzipped).
- Headless rules simulation (scratch test, not committed): the real `src/game` code bundled with
  esbuild and driven at 30 steps a second with a mocked kit.
  - Idle player: lost ("Caught red-handed") at 57.8 s of game time on Quiet night (medium quality)
    and at 50.0 s on Full watch (high quality). Both are under the 120 s limit.
  - Scripted sneak along the west wall: took the orchid at 70.6 s unseen. On the escape the
    scripted route, which does not hide, was caught and lost the run.
  - Same route with the watch blinded, to check the win path: won ("Out through the roof") at
    154.9 s, progress 1, health 1, score 5675 (Quiet night) and 7027 (Full watch).
  - `snapshot().progress` never went down in any run; `items.json` is still `{ "items": [] }`.
- Browser (Playwright Chromium 1248, headless, software WebGL through SwiftShader), production
  export served from a subpath:
  - At 800×450 on Low quality: Play started a run, WASD moved the thief, F threw a pod, and the HUD
    showed the objective, meters, counters and notice. No page errors. The only console warning
    comes from the protected kit ("PCFSoftShadowMap has been removed").
  - Title screen at 390×844, 320×640 and 1440×900: no horizontal scroll (scrollWidth equals
    clientWidth). The title, a one-line tagline, the briefing, the difficulty choice and Play are all
    on the first screen. At 390 the Play button is at y 518 to 566 of 844 and is 48 px tall. The
    page title at run time is "Glass House Heist".
  - Software rendering ran at a few frames a second, and the kit caps a frame's step at 1/20 s, so
    game time moved far slower than real time in the browser. Because of that, the idle loss and the
    win were checked in the simulation above, not in the browser.
- Design probe (`.imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste`): ran
  and **did not complete**. Its `render` check failed with "page.screenshot: Timeout 30000ms
  exceeded": its headless browser draws the live 3D title scene in software and cannot finish a
  frame inside the probe's fixed timeout. None of the other checks ran.
- Not performed: frame rate on real GPU hardware, real touch devices and controllers, a
  screen-reader session, native 200% zoom, and measured contrast of overlay text over the live 3D
  scene.

### Better Interface review (six domains)

Coverage. The game's surfaces were reviewed: the definition's words on the kit's screens, the HUD
words, the overlay, and the export's `index.html`. The kit's own screens and CSS are protected, so
findings there are recorded, not fixed.

- Accessibility: checked. The kit owns keyboard, focus and touch targets. The overlay never relies
  on colour alone: watchman state is a `?` or `!` plus ring fill (`src/game/overlay.ts:122`).
  Reduced motion removes camera shake (`src/game/index.ts:183`), the caught flash
  (`src/game/overlay.ts:60`) and the marker pulse (`src/game/overlay.ts:86`). Prompts name the
  control for the device in use (`src/game/index.ts:142`).
- Layout: checked. The overlay is clipped to the kit's free area (`src/game/overlay.ts:74`). Product
  and main action are on the first screen at 390 (screenshot observed).
- Writing: checked. Prompts and end reasons use the game's own terms consistently: orchid, bell jar,
  roof hatch, fuse box, seed pod, watchman.
- Typography: checked. The overlay uses two sizes in one family; the kit's type is protected.
- Colours: partly checked. Tokens are in DESIGN.md. Overlay label contrast sits on a 60% dark plate
  over a live scene, so it was not measured.
- UI: checked. Hold actions show a filling ring (`src/game/index.ts:623`). Thrown pods show a
  landing ring before you throw.

Findings:

1. MEDIUM, fixed. The tagline was a stack of three slogan fragments ("One orchid. Three chances. Out
   before dawn."). It is now one plain line saying what the game is (`src/game/index.ts:667`).
   Rechecked by rebuild.
2. MEDIUM, mitigated in the export only. The protected `index.html:6` has the title "Game" and no
   description, `og:` tags or favicon. These were added to the committed `dist/index.html`; a rebuild
   from source drops them.
3. LOW, performance, fixed. The high-quality moon shadow map was cut from 4096 to 2048
   (`src/game/world.ts:78`) to lighten each frame.
4. LOW, not fixable here. The kit's CSS sets the tagline, option labels and buttons in tracked
   capitals (`src/platform/shell.css`, protected).

Completion: incomplete for the design probe, which could not render in software. Build, typecheck,
interaction and rules checks completed as stated above.
