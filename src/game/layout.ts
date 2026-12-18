// The plan of the glasshouse: one long iron-and-glass nave running north to
// south, with a cupola over the fountain in the middle. The thief comes in at
// the south door, the orchid waits under its bell jar in the north house, and
// the roof hatch is up a ladder on the east wall.
//
// Everything here is plain numbers so the world, the guards and the rules all
// read the same plan.

export const HALF_X = 28;
export const HALF_Z = 46;
export const WALL_HEIGHT = 5;
export const ROOF_RISE = 8;

export interface Rect { x0: number; x1: number; z0: number; z1: number }
export interface Point { x: number; z: number }

export const START: Point = { x: 0, z: 42.5 };
export const ORCHID: Point = { x: 0, z: -40 };
export const HATCH: Point = { x: 26.4, z: -8 };

export type Zone = 'south' | 'dome' | 'north';
export const ZONES: Zone[] = ['south', 'dome', 'north'];
export const ZONE_NAMES: Record<Zone, string> = { south: 'South hall', dome: 'Fountain dome', north: 'Orchid house' };

export function zoneAt(z: number): Zone {
  if (z > 14) return 'south';
  if (z < -16) return 'north';
  return 'dome';
}

/** Raised beds of thick foliage. Inside one, a still thief is very hard to see. */
export const BEDS: Rect[] = [
  // South hall.
  { x0: -23, x1: -7, z0: 19, z1: 27 },
  { x0: 7, x1: 23, z0: 19, z1: 27 },
  { x0: -23, x1: -7, z0: 31, z1: 40 },
  { x0: 7, x1: 23, z0: 31, z1: 40 },
  // Fountain dome corners.
  { x0: -23, x1: -14, z0: 3, z1: 11 },
  { x0: 14, x1: 23, z0: 3, z1: 11 },
  { x0: -23, x1: -14, z0: -12, z1: -3 },
  { x0: 14, x1: 22, z0: -13, z1: -3 },
  // Orchid house.
  { x0: -22, x1: -7, z0: -29, z1: -20 },
  { x0: 7, x1: 22, z0: -29, z1: -20 },
  { x0: -14, x1: -5, z0: -42, z1: -33 },
  { x0: 5, x1: 14, z0: -42, z1: -33 },
];

/** Hanging lamps, each wired to its zone's fuse box. */
export interface LampPlan { x: number; z: number; zone: Zone }
export const LAMPS: LampPlan[] = [
  { x: 0, z: 37, zone: 'south' },
  { x: -14, z: 29, zone: 'south' },
  { x: 14, z: 29, zone: 'south' },
  { x: -9, z: 0, zone: 'dome' },
  { x: 9, z: 0, zone: 'dome' },
  { x: 0, z: -27, zone: 'north' },
  { x: -9, z: -38, zone: 'north' },
  { x: 9, z: -38, zone: 'north' },
];

/** Fuse boxes on the walls. The thief stands at `x, z`; the box is on the wall beside it. */
export interface FusePlan { x: number; z: number; zone: Zone; wallX: number }
export const FUSES: FusePlan[] = [
  { x: -26.2, z: 16, zone: 'south', wallX: -HALF_X },
  { x: 26.2, z: 13, zone: 'dome', wallX: HALF_X },
  { x: -26.2, z: -17, zone: 'north', wallX: -HALF_X },
];

/** Plants that grow seed pods. Brush past one to fill your satchel. */
export const POD_PLANTS: Point[] = [
  { x: -5.6, z: 30 },
  { x: 5.6, z: 22 },
  { x: -12.5, z: 1.5 },
  { x: 12.5, z: -14.5 },
  { x: -5.2, z: -24 },
  { x: 16, z: -31 },
];

/** Patches of broken glass on the floor. Walking on one crunches loudly. */
export const GLASS: Array<Point & { r: number }> = [
  { x: 0.5, z: 29, r: 1.6 },
  { x: -3.5, z: 15.5, r: 1.4 },
  { x: 4, z: 13, r: 1.3 },
  { x: -25.5, z: 4, r: 1.5 },
  { x: 0, z: -13, r: 1.7 },
  { x: 25, z: -1, r: 1.4 },
  { x: -1.5, z: -31.5, r: 1.5 },
  { x: 3.5, z: -45, r: 1.2 },
  { x: 24.5, z: -18, r: 1.3 },
  { x: -18, z: -31, r: 1.2 },
];

/** Sprinkler heads. While one sprays, moving through its mist splashes and shows you. */
export interface SprinklerPlan { x: number; z: number; r: number; phase: number }
export const SPRINKLERS: SprinklerPlan[] = [
  { x: 0, z: 25, r: 3.4, phase: 0 },
  { x: -15, z: 15, r: 3.2, phase: 5 },
  { x: 15, z: 15.5, r: 3.2, phase: 9 },
  { x: 0, z: -16, r: 3.6, phase: 3 },
  { x: -15, z: -16, r: 3.2, phase: 11 },
  { x: 16, z: -17, r: 3.2, phase: 7 },
  { x: 0, z: -33, r: 3.4, phase: 1 },
];

/** Solid things: iron columns, the fountain basin, potting benches, the orchid plinth. */
export interface Circle { x: number; z: number; r: number }
export const COLUMNS: Circle[] = [];
for (let z = -40; z <= 40; z += 10) {
  COLUMNS.push({ x: -HALF_X + 0.6, z, r: 0.35 });
  COLUMNS.push({ x: HALF_X - 0.6, z, r: 0.35 });
}
for (let i = 0; i < 6; i += 1) {
  const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
  COLUMNS.push({ x: Math.cos(a) * 10.5, z: Math.sin(a) * 10.5, r: 0.4 });
}
export const FOUNTAIN: Circle = { x: 0, z: 0, r: 3.4 };
export const PLINTH: Circle = { x: ORCHID.x, z: ORCHID.z, r: 1.1 };
export const BENCHES: Rect[] = [
  { x0: -26.5, x1: -24.5, z0: 26, z1: 33 },
  { x0: 24.5, x1: 26.5, z0: 26, z1: 33 },
  { x0: -26.5, x1: -24.5, z0: -40, z1: -33 },
  { x0: 24.5, x1: 26.5, z0: 2, z1: 8 },
  { x0: -4, x1: 4, z0: 44.6, z1: 45.4 },
];

export function inRect(r: Rect, x: number, z: number, pad = 0): boolean {
  return x > r.x0 - pad && x < r.x1 + pad && z > r.z0 - pad && z < r.z1 + pad;
}

export function inBed(x: number, z: number): boolean {
  for (const b of BEDS) if (inRect(b, x, z, -0.3)) return true;
  return false;
}

/** Pushes a body of radius `r` out of every solid thing and keeps it inside the house. */
export function resolve(p: { x: number; z: number }, r: number): void {
  p.x = Math.max(-HALF_X + r + 0.2, Math.min(HALF_X - r - 0.2, p.x));
  p.z = Math.max(-HALF_Z + r + 0.2, Math.min(HALF_Z - r - 0.2, p.z));
  const circles: Circle[] = [FOUNTAIN, PLINTH];
  for (const c of COLUMNS) circles.push(c);
  for (const c of circles) {
    const dx = p.x - c.x;
    const dz = p.z - c.z;
    const d = Math.hypot(dx, dz);
    const min = c.r + r;
    if (d < min && d > 0.0001) { p.x = c.x + (dx / d) * min; p.z = c.z + (dz / d) * min; }
  }
  for (const b of BENCHES) {
    const cx = Math.max(b.x0, Math.min(b.x1, p.x));
    const cz = Math.max(b.z0, Math.min(b.z1, p.z));
    const dx = p.x - cx;
    const dz = p.z - cz;
    const d = Math.hypot(dx, dz);
    if (d < r) {
      if (d > 0.0001) { p.x = cx + (dx / d) * r; p.z = cz + (dz / d) * r; }
      else {
        // Inside the box: leave by the nearest side.
        const left = p.x - b.x0; const right = b.x1 - p.x; const up = p.z - b.z0; const down = b.z1 - p.z;
        const m = Math.min(left, right, up, down);
        if (m === left) p.x = b.x0 - r; else if (m === right) p.x = b.x1 + r; else if (m === up) p.z = b.z0 - r; else p.z = b.z1 + r;
      }
    }
  }
}
