# Glass House Heist: design

This describes what the game's source implements. The menus (title, pause, settings, controls, end
screen) and the HUD pieces (objective, meters, counters, notices, touch buttons) are drawn by the
platform kit (`src/platform/**`, protected). The game sets their colours and words, and draws its
own overlay on `kit.hud.canvas` (`src/game/overlay.ts`).

## Tokens

### Kit theme (`src/game/index.ts`, `gameDefinition.theme`)

| Token | Value | Use |
| --- | --- | --- |
| accent | `#c99bff` | Play button, tagline, meter fills, focus ring on the kit's screens |
| ink | `#eef2ea` | Text on the kit's screens |
| surface | `#0b1214` | Panel backgrounds on the kit's screens |

### Overlay colours (`src/game/overlay.ts`)

| Role | Value |
| --- | --- |
| Goal marker (diamond) | `rgba(190, 140, 255, 0.9)`, pulsing 0.75 to 0.9 alpha unless reduced motion is on |
| Label text | `#efe6ff` (goal), `#f2ecff` (hold ring) |
| Label plate | `rgba(8, 10, 16, 0.6)` |
| Suspicious watchman | `#ffd166` with a `?` |
| Chasing watchman | `#ff5a4a` with a `!` |
| Ring track | `rgba(10, 10, 14, 0.55 to 0.6)` |
| Hold ring fill | `#c99bff` (the accent) |
| Screen edge | drawn in the scene, not on the HUD canvas (`src/game/atmosphere.ts`, `SCREEN_FRAGMENT`): black at 0.42 alpha, turning red-brown `vec3(0.24, 0.02, 0.03)` and up to 0.72 alpha as you are noticed |
| Caught and spotted flash | red `vec3(0.8, 0.12, 0.08)` over the whole view (1 when caught, 0.35 when spotted), in the same scene shader, skipped under reduced motion |
| Hound on the trail | `#7fe8c8` with a `~` |
| Hound baying | `#ff9a40` with `!!` |
| Alarm rising | amber edge pulse `vec3(1.0, 0.55, 0.12)` up to 0.45 alpha, beating twice, in the same scene shader, skipped under reduced motion |

### World palette (`src/game/world.ts`, `src/game/textures.ts`, `src/game/index.ts`)

| Role | Value |
| --- | --- |
| Night fog | `#0b1420` (FogExp2 0.018), warming toward dawn |
| Moonlight | `#9db8ff` directional, hemisphere `#5a78a8` / `#10140f` |
| Hanging lamps | `#ffc47a` point lights |
| Watchmen's lanterns | `#ffc070`, `#ff9a60` while chasing |
| Searchlight | `#dfeeff` spot, beam `#bfd8ff` |
| Orchid | petals `#e8b8ff`, emissive `#b040ff`, glow `#c070ff` |
| Seed pods and decoys | `#ffa020` emissive, decoy glow `#ffb040`, aim ring `#ffc35a` |
| Hound | coat `#3a2c22`, eyes and eye light green `#9cffc0` turning warm as it tracks and bays |
| Scent trail | green motes, brightness by freshness |
| Rare cuttings | night jasmine `#fff2c0`, ghost lily `#9fe8ff`, blue vanda `#7f9cff`, moon cactus `#ff8fd0` |
| Iron | `#1d2622`, metalness 0.75, with the `metal` surface (scratched paint, rust flecks) |
| Rain (outside the panes) | streaks `vec3(0.55, 0.65, 0.8)`, additive, strength swelling 0.3 to 1 |
| Moonbeams | `#6f8cc8` additive shafts, 0.02 to 0.18 opacity, dimming in heavier rain |
| Ground mist | `#5a7090` additive drifting cards at 0.35 opacity |
| Moths | `#d8c8a8`, emissive `#6a5030` |
| Koi | `#ff7a30`, `#f2efe6`, `#ff5020`, `#e8d070` |
| Benches and pots | wood `#8a6a4a`, clay `#b06a48`, palm bark `#6a5440`, seedlings `#4f7a3a` |
| Glass | `#9fc8c0`, opacity 0.16, grime alpha map |

### Surfaces (`src/game/surfaces.ts`)

Every opaque material without a texture gets a generated near-white detail map and a matching bump map,
so it keeps its colour and gains grain: `wood`, `bark`, `clay`, `metal`, `cloth`, `fur`, `stone`, `leaf`.
Benches, palm trunks, pots and seedlings are given theirs by name; the rest are matched by
`dressScene` from metalness, roughness and hue. Glowing and see-through materials are left alone.

## Typography

The game draws text in two sizes only, both in the system UI stack
(`system-ui, -apple-system, Segoe UI, sans-serif`):

- `700 22px`: the `?` and `!` marks over watchmen.
- `600 13px`: the goal label ("Orchid 41 m", "Roof hatch 18 m") and the hold-ring label
  ("Cutting the lights", "Lifting the bell jar", "Climbing").

Headings, buttons and HUD labels use the kit's own type (`src/platform/shell.css`), which the game
cannot change.

## Components

- **Objective** (kit): "Cut the orchid house lights, then steal the orchid" (while the bell jar is
  wired), "Lift the bell jar and steal the orchid", then "Climb out through the roof hatch on the east
  wall".
- **Meters** (kit, bottom left): Noticed (the highest suspicion of any watchman, or the hound's), In the
  light (how visible you are now), Alarm with its level in the label (Calm, Uneasy, Roused, Lockdown),
  Breath (sprint stamina, shown only while not full).
- **Counters** (kit): Seed pods `n / 3`, Caught `n / 3`, Hound (`Out in m:ss`, Roaming, On your trail,
  Barking, After a pod, Resting), Cuttings `n / 4` (after the first), Dawn in `m:ss`.
- **Hound mark** (overlay): like a watchman's mark, with `~` while it is on your trail and `!!` while it
  bays.
- **Notices** (kit `say`): prompts named for the device in use ("Hold E", "Hold X", "Hold Use"),
  and what just happened ("The orchid house goes dark. Someone will come to fix it.").
- **Goal marker** (overlay): a diamond over the orchid or the roof hatch with its distance. When
  the goal is behind the camera it sticks to the bottom edge of the free area.
- **Watchman marks** (overlay): a ring that fills with suspicion around a `?`; a full red ring and
  `!` while chasing. Off screen, a triangle at the edge of the free area points at him. The state
  is carried by the glyph and the fill as well as the colour.
- **Hold ring** (overlay): fills while Use is held at a fuse box, the bell jar or the ladder.
- **Aim ring** (in the world): an amber ring on the floor where a thrown pod will land.
- **End screen** (kit): the title and reason in the game's words ("Out through the roof", "Caught
  red-handed", "Dawn broke") and five result lines.

## Spacing

The overlay keeps an 18 px margin inside `layout.free`. Label plates pad 6 px on each side and are
19 px tall. Rings are 15 px (watchmen) and 24 px (hold) in radius.

## Atmosphere and sound

- **Weather and life** (`src/game/atmosphere.ts`): rain streaks outside the glass walls (GPU-animated
  lines, one draw call), moths circling each lit lamp that scatter and sink when its fuse is cut, koi
  turning in the fountain, slanted moonbeams that breathe as cloud passes, low mist drifting over the
  flagstones. The foliage sways in a vertex shader, lamps flicker as they come back, the searchlight
  sweeps, and sprinklers, the fountain and the scent trail emit particles.
- **Bed** (`src/game/audio.ts`): night air, rain hiss and a soft drumming on the vault that swell with
  the rain, crickets, drips, a four-voice pad that opens with tension and moves up in the alarm, a sparse
  music-box line on a minor pentatonic (busier in the alarm), and a heartbeat when you are close to being seen.
- **Effects that follow play**: every event has a sound and most have particles or light. Watchmen's
  boots and creaking lanterns, and the hound's panting, are placed by distance and panned by bearing from
  the camera (`placeSound` and `listen` in `src/game/index.ts`), so you can hear the watch coming from
  behind a bed.

## Responsive behaviour

- Everything the overlay draws is clipped to the kit's free rectangle plus the gap in its top row
  (`keepClear` in `src/game/hudroom.ts`), and positions are clamped inside the free rectangle less
  the margin. The layout is read with `kit.hud.layout()` every frame, so it follows the kit between
  `wide`, `upright` and `short` and when the touch buttons appear.
- If the free area is under 40 px in either direction, the overlay draws nothing. The screen-edge tint
  and flashes are part of the 3D scene, so they never sit over or under the kit's pieces on the HUD canvas.
- On touch, the kit's buttons are named Throw pod, Sneak, Sprint and Use. Movement comes from the
  kit's stick, looking from dragging.
- Quality: low drops the moon's shadows, foliage shadows and the bloom pass, thins the foliage and
  halves the rain (1,800 streaks), moths (3 a lamp), moonbeams (4) and mist (6); high adds watchman lantern
  shadows, 4× MSAA in the bloom target, 6,000 rain streaks and 18 mist cards. Static iron, bed kerbs,
  benches and pots are baked into one mesh each to keep draw calls down. Render targets are sized from
  `renderer.getDrawingBufferSize()`.
- Camera: a chase boom of 6.4 m in a wide or landscape view and 8.5 m, pitched 0.08 rad higher and
  aimed 0.6 m higher, on an upright phone (`camera.aspect < 1`), so the thief sits low in the frame with
  the path ahead visible. Against the glass the boom is not shortened: the camera rises by 0.6 of
  what the wall takes off it (`placeCamera` in `src/game/index.ts`). The run starts at z 40.5.
- Glow: before the bloom, a pass caps every pixel at 24 and drops any that are not a number, so a single
  over-bright glint cannot be spread across the screen by the bloom's widest blur.
- Reduced motion: no camera shake, no caught, spotted or alarm flash, no blinking while you recover,
  and the goal marker does not pulse.
