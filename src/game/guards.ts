// The night watch. Each watchman walks a fixed round with a lantern whose beam
// is what he sees. What he sees and hears moves him between five states:
//
//   patrol      walking his round, pausing to look about at each corner
//   investigate walking to a noise, a glimpse or a decoy, then searching there
//   chase       he has seen you clearly: he runs at you and shouts for the others
//   fix         the lights in his part of the house went out: he goes to the fuse box
//   return      walking back to the nearest point of his round
//
// Suspicion fills while the thief is inside a lantern beam, faster when the
// thief is well lit, close or moving fast, and drains when out of sight.
import * as THREE from 'three';
import { buildGuardFigure, type GuardFigure } from './figures';
import { FUSES, inBed, resolve, type Point } from './layout';

export type GuardState = 'patrol' | 'investigate' | 'chase' | 'fix' | 'return';

const ROUTES: Point[][] = [
  // South hall: past the south door.
  [{ x: 0, z: 17 }, { x: 4.5, z: 30 }, { x: 0, z: 41 }, { x: -4.5, z: 30 }],
  // Round the fountain.
  [{ x: 6.5, z: 0 }, { x: 4.5, z: 7 }, { x: -4.5, z: 7 }, { x: -6.5, z: 0 }, { x: -4.5, z: -7 }, { x: 4.5, z: -7 }],
  // The orchid house.
  [{ x: -3, z: -19 }, { x: -3, z: -31 }, { x: -18, z: -31 }, { x: -18, z: -44.5 }, { x: 18, z: -44.5 }, { x: 18, z: -31 }, { x: 3, z: -31 }, { x: 3, z: -19 }],
  // The cross walk, called up once the orchid is gone.
  [{ x: 11, z: 14 }, { x: 24, z: 14 }, { x: 24, z: -16 }, { x: 11, z: -16 }, { x: -11, z: -16 }, { x: -24, z: -16 }, { x: -24, z: 14 }, { x: -11, z: 14 }],
];
const COATS = [0x2a3a5a, 0x3a2a4a, 0x2a4a3a, 0x4a2a2a];

export interface Guard {
  figure: GuardFigure;
  beam: THREE.SpotLight;
  x: number;
  z: number;
  facing: number;
  look: number;
  state: GuardState;
  suspicion: number;
  route: Point[];
  leg: number;
  wait: number;
  target: THREE.Vector2;
  searchFor: number;
  lostFor: number;
  fixIndex: number;
  active: boolean;
  speed: number;
}

export interface Senses {
  /** Where the thief is. */
  x: number;
  z: number;
  /** How visible the thief is right now, 0 (invisible) and up. */
  visibility: number;
  /** True while the thief can be grabbed (not just caught, not climbing out). */
  catchable: boolean;
}

export interface GuardEvents {
  spotted(guard: Guard): void;
  caught(guard: Guard): void;
  suspicious(guard: Guard): void;
  fixed(fuseIndex: number): void;
}

export interface Tuning {
  walk: number;
  run: number;
  sight: number;
  /** Scales how fast suspicion fills. */
  keen: number;
}

export class Watch {
  readonly guards: Guard[] = [];
  private readonly forward = new THREE.Vector2();

  constructor(scene: THREE.Scene, quality: 'low' | 'medium' | 'high') {
    ROUTES.forEach((route, i) => {
      const figure = buildGuardFigure(COATS[i]);
      scene.add(figure.group);
      const beam = new THREE.SpotLight(0xffc070, 55, 16, 0.52, 0.55, 1.4);
      beam.castShadow = quality === 'high' && i < 2;
      beam.shadow.mapSize.set(512, 512);
      scene.add(beam, beam.target);
      this.guards.push({
        figure, beam, x: route[0].x, z: route[0].z, facing: 0, look: 0, state: 'patrol', suspicion: 0, route, leg: 1, wait: 0,
        target: new THREE.Vector2(), searchFor: 0, lostFor: 0, fixIndex: -1, active: true, speed: 0,
      });
    });
  }

  reset(activeCount: number): void {
    this.guards.forEach((g, i) => {
      g.x = g.route[0].x;
      g.z = g.route[0].z;
      g.leg = 1;
      g.state = 'patrol';
      g.suspicion = 0;
      g.wait = 0;
      g.searchFor = 0;
      g.lostFor = 0;
      g.fixIndex = -1;
      g.facing = Math.atan2(g.route[1].x - g.x, g.route[1].z - g.z);
      g.look = 0;
      g.speed = 0;
      this.setActive(g, i < activeCount);
    });
  }

  setActive(g: Guard, on: boolean): void {
    g.active = on;
    g.figure.group.visible = on;
    g.beam.visible = true;
    g.beam.intensity = on ? 55 : 0;
  }

  /** After the thief is caught: everyone goes back to his round, a little warier. */
  calm(): void {
    for (const g of this.guards) {
      if (!g.active) continue;
      g.suspicion = 0;
      if (g.state === 'chase' || g.state === 'investigate') { g.state = 'return'; }
      g.lostFor = 0;
    }
  }

  /** A noise at a point: every watchman in earshot goes to look, unless he is already chasing. */
  hear(x: number, z: number, radius: number, events: GuardEvents): number {
    let heard = 0;
    for (const g of this.guards) {
      if (!g.active || g.state === 'chase') continue;
      if (Math.hypot(g.x - x, g.z - z) > radius) continue;
      heard += 1;
      if (g.state === 'fix') continue;
      g.state = 'investigate';
      g.target.set(x, z);
      g.searchFor = 4.5;
      g.wait = 0.6;
      events.suspicious(g);
    }
    return heard;
  }

  /** The lights in a zone went out: the nearest free watchman goes to fix them. */
  sendToFix(fuseIndex: number): Guard | null {
    const f = FUSES[fuseIndex];
    let best: Guard | null = null;
    let bestD = Infinity;
    for (const g of this.guards) {
      if (!g.active || g.state === 'chase' || g.state === 'fix') continue;
      const d = Math.hypot(g.x - f.x, g.z - f.z);
      if (d < bestD) { bestD = d; best = g; }
    }
    if (best) {
      best.state = 'fix';
      best.fixIndex = fuseIndex;
      best.target.set(f.x + (f.wallX > 0 ? -1.2 : 1.2), f.z);
      best.wait = 1.5;
    }
    return best;
  }

  update(dt: number, time: number, senses: Senses, tuning: Tuning, events: GuardEvents): void {
    for (const g of this.guards) {
      if (!g.active) continue;
      this.think(g, dt, time, senses, tuning, events);
      // Place the figure and its lantern beam.
      g.figure.group.position.set(g.x, 0, g.z);
      g.figure.group.rotation.y = g.facing;
      g.figure.head.rotation.y = g.look;
      g.figure.animate(dt, g.speed, 0);
      const dir = g.facing + g.look * 0.8;
      g.beam.position.set(g.x + Math.sin(g.facing) * 0.5, 1.6, g.z + Math.cos(g.facing) * 0.5);
      g.beam.target.position.set(g.x + Math.sin(dir) * 9, 0, g.z + Math.cos(dir) * 9);
      const flicker = 0.92 + Math.sin(time * 17 + g.x) * 0.05 + Math.sin(time * 31) * 0.03;
      g.beam.intensity = (g.state === 'chase' ? 80 : 55) * flicker;
      g.beam.color.setHex(g.state === 'chase' ? 0xff9a60 : 0xffc070);
    }
  }

  private think(g: Guard, dt: number, time: number, s: Senses, t: Tuning, events: GuardEvents): void {
    // --- see ---
    const dx = s.x - g.x;
    const dz = s.z - g.z;
    const d = Math.hypot(dx, dz);
    const view = g.facing + g.look * 0.8;
    this.forward.set(Math.sin(view), Math.cos(view));
    const cos = d > 0.001 ? (dx * this.forward.x + dz * this.forward.y) / d : 1;
    const range = t.sight * Math.min(1.25, 0.35 + s.visibility * 0.75);
    let seeing = 0;
    if (s.catchable && s.visibility > 0.02) {
      if (d < range && cos > Math.cos(0.62)) seeing = (1.25 - d / range) * (0.4 + s.visibility);
      else if (d < 2.2 && !(inBed(s.x, s.z) && s.visibility < 0.25)) seeing = 1.4; // right beside him
    }
    if (seeing > 0) {
      g.suspicion = Math.min(1.2, g.suspicion + seeing * t.keen * dt * (g.state === 'investigate' ? 1.4 : 1));
      g.lostFor = 0;
    } else {
      g.suspicion = Math.max(0, g.suspicion - dt * (g.state === 'chase' ? 0.12 : 0.22));
    }

    if (g.state !== 'chase' && g.suspicion >= 1) {
      g.state = 'chase';
      g.lostFor = 0;
      events.spotted(g);
    } else if ((g.state === 'patrol' || g.state === 'return') && g.suspicion > 0.4) {
      g.state = 'investigate';
      g.target.set(s.x, s.z);
      g.searchFor = 3.5;
      g.wait = 0.8;
      events.suspicious(g);
    } else if (g.state === 'investigate' && seeing > 0) {
      g.target.set(s.x, s.z);
    }

    // --- act ---
    let goX = g.x;
    let goZ = g.z;
    let speed = 0;
    if (g.wait > 0) {
      g.wait -= dt;
      g.look = Math.sin(time * 1.4 + g.x) * 0.9;
    } else if (g.state === 'patrol' || g.state === 'return') {
      const p = g.route[g.leg];
      goX = p.x; goZ = p.z; speed = t.walk;
      g.look *= 1 - Math.min(1, dt * 2);
      if (Math.hypot(p.x - g.x, p.z - g.z) < 0.4) {
        g.state = 'patrol';
        g.leg = (g.leg + 1) % g.route.length;
        g.wait = 1.4;
      }
    } else if (g.state === 'investigate') {
      goX = g.target.x; goZ = g.target.y; speed = t.walk * 1.35;
      g.look = Math.sin(time * 2.2) * 0.25;
      if (Math.hypot(g.target.x - g.x, g.target.y - g.z) < 0.9) {
        speed = 0;
        g.searchFor -= dt;
        g.look = Math.sin(time * 1.8 + g.z) * 1.1;
        if (g.searchFor <= 0) this.backToRound(g);
      }
    } else if (g.state === 'chase') {
      if (seeing > 0 || d < 4) g.target.set(s.x, s.z);
      else g.lostFor += dt;
      goX = g.target.x; goZ = g.target.y; speed = t.run;
      g.look = 0;
      if (g.lostFor > 3.5 || !s.catchable) {
        g.state = 'investigate';
        g.searchFor = 4;
        g.suspicion = 0.6;
      }
      if (d < 1.05 && s.catchable) events.caught(g);
    } else if (g.state === 'fix') {
      goX = g.target.x; goZ = g.target.y; speed = t.walk * 1.2;
      if (Math.hypot(g.target.x - g.x, g.target.y - g.z) < 0.5) {
        speed = 0;
        g.searchFor += dt;
        g.facing += (Math.atan2(FUSES[g.fixIndex].wallX - g.x, 0) - g.facing) * Math.min(1, dt * 4);
        if (g.searchFor > 3) {
          events.fixed(g.fixIndex);
          g.searchFor = 0;
          this.backToRound(g);
        }
      } else {
        g.searchFor = 0;
      }
    }

    if (speed > 0) {
      const mx = goX - g.x;
      const mz = goZ - g.z;
      const md = Math.hypot(mx, mz);
      if (md > 0.05) {
        const slow = inBed(g.x, g.z) ? 0.7 : 1;
        const step = Math.min(md, speed * slow * dt);
        g.x += (mx / md) * step;
        g.z += (mz / md) * step;
        let turn = Math.atan2(mx, mz) - g.facing;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        g.facing += turn * Math.min(1, dt * 6);
      }
      const p = { x: g.x, z: g.z };
      resolve(p, 0.4);
      g.x = p.x;
      g.z = p.z;
    }
    g.speed += (speed - g.speed) * Math.min(1, dt * 8);
  }

  private backToRound(g: Guard): void {
    let best = 0;
    let bestD = Infinity;
    g.route.forEach((p, i) => {
      const d = Math.hypot(p.x - g.x, p.z - g.z);
      if (d < bestD) { bestD = d; best = i; }
    });
    g.leg = best;
    g.state = 'return';
    g.fixIndex = -1;
  }
}
