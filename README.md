# Tokies game template

A Vite + Three.js starting point for the 3D browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

The game in `src/game` is **Glass House Heist** (stage 3 of 3: finish; see "Stage 3" and "Stage 2"
below). Sneak through a vast Victorian glasshouse on a rainy night, steal a rare orchid from under its bell jar in the north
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

## Stage 3: finish

What stage 3 adds on top of the stage 2 game, without changing its rules:

- **Atmosphere** (`src/game/atmosphere.ts`): rain streaking down outside the glass walls (GPU-animated,
  one draw call), moths circling every lit lamp that scatter when you cut its fuse, koi in the fountain,
  slanted moonbeams that dim in heavier rain, and low mist drifting over the flagstones.
- **Materials** (`src/game/surfaces.ts`): generated grain and bump maps for wood, bark, clay, painted iron,
  cloth, fur, stone and leaf. Every opaque material that had no texture now has one that suits it; the
  potting benches gained seedlings in their pots.
- **Sound** (`src/game/audio.ts`): a rain bed (hiss on the panes, drumming on the vault) that swells with
  the rain, a sparse music-box line over the pad that quickens in the alarm, and positional effects:
  watchmen's boots and creaking lanterns, and the hound's panting, placed by distance and panned by bearing.
  A hatch clang on the climb out.
- **Effects**: a pod leaves a spark trail; picking pods, lights coming back on and being spotted each have
  a burst or a flash. The screen-edge tint and the caught, spotted and alarm flashes moved from the HUD
  canvas into the 3D scene (a screen-space shader), so nothing the game draws lies under or over the kit's
  own pieces. All flashes are skipped under reduced motion.
- **Performance**: the static iron frame, bed kerbs, benches and pots are baked into one mesh each.
- **Words**: the tagline and briefing were rewritten for the finished game (`gameDefinition` in
  `src/game/index.ts`). The goal marker lifts clear of the thief's head when the goal lies straight ahead.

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

## Revision (stage 3, reviewer findings)

Changes, all in `src/game`:
- White wash at the start (844×390, 1280×720): not reproduced on this machine. Playwright Chromium headless
  with SwiftShader, the export served by `vite preview`, Play pressed after 3 s and a screenshot 5 s later,
  showed the path, the lit pot, the dome and the searchlight at 844×390 on High quality before the change. The likely cause
  is one pixel brighter than half-float can hold (a glint on the glossy broken glass, roughness 0.02, under a
  lamp of power 70) or a NaN, which the bloom's widest blur spreads across the frame. That depends on the GPU.
  Fixed defensively: a pass after the scene render caps colour at 24 and zeroes NaN pixels before the bloom.
  The start moved from z 42.5 to z 40.5. The wall clamp no longer pulls the camera in: it lifts the camera
  by 0.6 of the length it loses.
- Upright phone camera: boom 8.5 m (was 6.4), pitch +0.08 rad, aimed 0.6 m higher.
- End screen: `idle()` now gives the hound and the watch quiet events after a run ends. There is no bark,
  no notice and no alarm, and a light a watchman repairs just comes back on.
- Tagline: "Take the orchid. Leave by the roof." The briefing is unchanged.

Checks run for this revision:
- `npx tsc --noEmit -p .`: passed. `npm run build`: passed. The head tags in `dist/index.html` were
  restored and checked (5 of 5).
- Browser (Playwright Chromium headless shell 1255, SwiftShader, needed system libraries unpacked into
  /tmp), after the change, Medium quality (bloom on, new pass in the chain):
  - 844×390, mouse: Play pressed, screenshot 5 s later. The scene is fully drawn: the path, the pot, the
    beds either side, the dome and the searchlight. The thief takes up about 30% of the height. No white wash.
  - 390×844, touch emulated: the thief runs from about y 475 to y 600, roughly 15% of the height (it was about 34%).
    The path is visible up to the approaching watchman and the sprinkler mist. The touch buttons barely touch the figure.
  - 1280×720: not re-shot. Three software browsers in parallel timed out, and a single run takes about
    7 minutes here.
  - No page errors. The only warnings were the browser's autoplay notice for the AudioContext.
- Not performed: a GPU run (the original white wash was reported on software WebGL and could not be
  triggered here), the design probe `taste.mjs` (software rendering cannot draw a frame within its
  30 s screenshot timeout, as in earlier rounds), and checking the end-screen hound fix in a browser.
  That fix was checked by reading the code: `idle()` passes `quietHound`, whose events do nothing.

## Validation (Glass House Heist, stage 3)

Run on this machine on the final source and export:

- `npx tsc --noEmit -p .`: passed, no errors.
- `npm run build`: passed (Vite 5; one CSS asset and one JS asset of 849 kB, 235 kB gzipped). The head
  tags of `dist/index.html` (title, description, `og:title`, `og:description`, `og:image`, favicon) were
  restored over the fresh build by a scratch script, then checked present (5 of 5 tags matched). The
  script tag points at `./assets/...` (relative).
- Browser (Playwright 1.64, Chromium headless, software WebGL through SwiftShader), the production
  export served from a `/sub/` subpath, quality set to Low through the kit's Settings screen:
  - 1280×720, keyboard: Play started a run; W walked the thief, F threw a pod. Screenshot checked: the
    objective (top left), meters (bottom left), counters (bottom right) and the goal marker and label do not
    overlap; the label sits above the thief. 371 draw calls and 53,124 triangles a frame (counted by
    wrapping WebGL draw calls). No horizontal scroll. Page title "Glass House Heist".
  - 390×844, emulated touch: tapped Play, dragged the move stick. The kit's pause and action buttons
    (Throw pod, Sneak, Sprint, Use), the meters and the counters along the bottom, and the overlay's goal
    marker do not overlap; nothing is cut off. Title screen: name, tagline, briefing, the Night choice and
    Play are all on the first screen (Play at about y 550 to 600 of 844).
  - 844×390, emulated touch: same; counters in the top row beside the pause button, the action buttons
    bottom right, meters bottom left, the overlay marker in the free area.
  - Console: no page errors and no failed requests. Warnings: the browser's autoplay notice from the kit's
    AudioContext before the first tap.
  - Software rendering ran at about 5 frames a second, so the 30 frames a second target was not measured
    here. Mitigations in source: baked static meshes, rain on the GPU, particle, rain, moth and mist counts
    scaled by `kit.quality`, and the kit's own pixel budget.
- Headless rules run (scratch, not committed): the real `src/game` bundled with esbuild and stepped at 30
  updates a second in Chromium with a mock kit (real WebGL renderer, canvases and AudioContext):
  - Idle player: lost ("Caught red-handed") at 56.5 s on Quiet night (medium quality) and 48.0 s on Full
    watch (high quality, reduced motion on). Both are under the 120 s limit.
  - A walking bot on low and medium quality ran 200 s and 157 s with the new footstep, panting, rain and
    music code firing. `progress` never went down. No page errors in any run. Low quality drew 340 calls
    and 49,254 triangles.
- Design probe (`taste.mjs --out test/scratch/taste`): ran and **did not complete**. Its `render` check
  failed with "page.screenshot: Timeout 30000ms exceeded". It renders the live 3D title scene at the default
  High quality in software, and a frame does not finish inside its fixed timeout. The same happened at stage 1.
  None of its other checks ran. The 390 first screen was instead confirmed from this stage's own screenshot.
- Not performed: frame rate on a real GPU, listening to the mix (the audio graph was exercised but not
  heard), real touch devices and controllers, a screen reader, native 200% zoom, and measured contrast of
  the overlay over the live scene.

### Better Interface review (stage 3)

Coverage: the HUD canvas overlay, the kit's screens as the game sets their words and colours, and the
export's `index.html`. The checks were done on screenshots at 1280×720, 390×844 and 844×390, plus source review.

- Accessibility: checked. The new flashes (spotted, caught, alarm) are all skipped under reduced motion
  (`src/game/index.ts`, `atmosphere.screen` call in `animate`). Watch and hound state are still shown by
  glyph and ring fill as well as colour. Positional sound adds a cue and replaces no visual one.
- Layout: checked on screenshots. Nothing overlaps the kit's pieces in any of the three layouts. Finding
  (MEDIUM, fixed): the full-screen edge tint and flashes were drawn on the HUD canvas under the kit's
  pieces (`src/game/overlay.ts:57` at stage 2). They now render in the scene (`src/game/atmosphere.ts`,
  `SCREEN_FRAGMENT`). Finding (LOW, fixed): the goal label sat on the thief's head when the goal was
  straight ahead (`src/game/overlay.ts:78`). It now lifts clear; rechecked on the 1280×720 screenshot.
- Writing: checked. The tagline is one plain line saying what the game is. The briefing gives the
  situation, the tools and the win and loss conditions in the game's own terms.
- Typography: checked. There are no new sizes; the overlay still uses 22 px and 13 px. The kit's tracked
  capitals for the tagline and buttons come from protected CSS (`src/platform/shell.css`) and are recorded,
  not fixed.
- Colours: partly checked. New world colours are in DESIGN.md. Overlay label contrast over the live scene
  was not measured.
- UI: checked. Every in-play event answers with sound and, where it has a place, particles or light.

Completion: incomplete for the design probe, which could not render in software, and for frame rate on
real hardware. Build, typecheck, layout screenshots and the rules run completed as stated.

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
