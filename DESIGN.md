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
| Screen edge | black, turning red-brown as you are noticed: `rgba(60 × exposure, 8, 10, 0.45 to 0.7)` |
| Caught flash | `rgba(200, 40, 30, up to 0.35)`, skipped under reduced motion |
| Hound on the trail | `#7fe8c8` with a `~` |
| Hound baying | `#ff9a40` with `!!` |
| Alarm rising | amber edge pulse `rgba(255, 150, 40, up to 0.4)`, skipped under reduced motion |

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
| Iron | `#1d2622`, metalness 0.75 |
| Glass | `#9fc8c0`, opacity 0.16, grime alpha map |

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

## Responsive behaviour

- Everything the overlay draws is clipped to the kit's free rectangle plus the gap in its top row
  (`keepClear` in `src/game/hudroom.ts`), and positions are clamped inside the free rectangle less
  the margin. The layout is read with `kit.hud.layout()` every frame, so it follows the kit between
  `wide`, `upright` and `short` and when the touch buttons appear.
- If the free area is under 40 px in either direction, the overlay draws only the screen-edge tint.
- On touch, the kit's buttons are named Throw pod, Sneak, Sprint and Use. Movement comes from the
  kit's stick, looking from dragging.
- Quality: low drops the moon's shadows, foliage shadows and the bloom pass and thins the foliage;
  high adds watchman lantern shadows and 4× MSAA in the bloom target. Render targets are sized from
  `renderer.getDrawingBufferSize()`.
- Reduced motion: no camera shake, no caught flash, no blinking while you recover, and the goal
  marker does not pulse.
