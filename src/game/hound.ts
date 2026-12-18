// The head gardener's hound, and the scent the thief leaves behind.
//
// The hound is the second kind of opponent and it plays by other rules than
// the watch. It cannot be fooled by the dark or the foliage: it follows the
// trail of scent the thief lays down step by step. It does not grab anyone
// either. When it finds the thief it bays, and every bark brings the watch.
//
//   kennel  lying in its kennel on the west side of the dome, until let loose
//   roam    trotting round the house, nose down, casting for a trail
//   track   on the trail: it follows the scent from older to newer, faster than
//           a walking thief
//   bay     it has found the thief: it keeps close and barks
//   worry   a seed pod landed near it: it runs to it and worries it a while
//   settle  tired of barking or just back from a chase, it sits and pants
//
// Water washes scent away, so running sprinklers break a trail. Seed pods pull
// the hound off for longer than they hold a watchman.
import * as THREE from 'three';
import { resolve, type Point } from './layout';

export type HoundState = 'kennel' | 'roam' | 'track' | 'bay' | 'worry' | 'settle';

export const KENNEL: Point = { x: -25.2, z: -1 };
const ROAM: Point[] = [
  { x: -20, z: -1 }, { x: -11, z: 13 }, { x: 0, z: 13 }, { x: 11, z: 13 }, { x: 20, z: 0 }, { x: 11, z: -15 },
  { x: 0, z: -24 }, { x: -3, z: -31 }, { x: 3, z: -31 }, { x: 0, z: -18 }, { x: -11, z: -15 },
];

interface ScentPoint { id: number; x: number; z: number; age: number }

/** The thief's trail: a point every stride, fading with age. */
export class Scent {
  readonly points: ScentPoint[] = [];
  private nextId = 1;
  private lastX = 1e9;
  private lastZ = 1e9;
  life = 45;

  drop(x: number, z: number): void {
    if (Math.hypot(x - this.lastX, z - this.lastZ) < 0.9) return;
    this.lastX = x;
    this.lastZ = z;
    this.points.push({ id: this.nextId, x, z, age: 0 });
    this.nextId += 1;
    if (this.points.length > 220) this.points.shift();
  }

  update(dt: number): void {
    for (const p of this.points) p.age += dt;
    while (this.points.length > 0 && this.points[0].age > this.life) this.points.shift();
  }

  /** Water on the floor: every point inside the circle is gone. Returns how many. */
  wash(x: number, z: number, r: number): number {
    const before = this.points.length;
    for (let i = this.points.length - 1; i >= 0; i -= 1) {
      const p = this.points[i];
      if (Math.hypot(p.x - x, p.z - z) < r) this.points.splice(i, 1);
    }
    if (this.points.length === 0) { this.lastX = 1e9; this.lastZ = 1e9; }
    return before - this.points.length;
  }

  clear(): void {
    this.points.length = 0;
    this.lastX = 1e9;
    this.lastZ = 1e9;
  }

  /** The freshest point within `r` of a place, or null. */
  freshestNear(x: number, z: number, r: number): ScentPoint | null {
    let best: ScentPoint | null = null;
    for (const p of this.points) {
      if (Math.hypot(p.x - x, p.z - z) < r && (!best || p.id > best.id)) best = p;
    }
    return best;
  }

  /** The point with this id, or the next newer one if it is gone. Null when the trail is broken after it. */
  after(id: number): ScentPoint | null {
    for (const p of this.points) if (p.id > id) return p;
    return null;
  }

  find(id: number): ScentPoint | null {
    for (const p of this.points) if (p.id === id) return p;
    return null;
  }
}

export interface HoundTuning {
  /** Speed on a trail, metres a second. */
  track: number;
  /** How far the nose reaches for a trail. */
  nose: number;
}

export interface HoundEvents {
  bark(x: number, z: number): void;
  found(): void;
  lost(): void;
}

interface HoundFigure {
  group: THREE.Group;
  head: THREE.Group;
  tail: THREE.Group;
  legs: THREE.Group[];
  body: THREE.Group;
  eyes: THREE.MeshBasicMaterial;
}

function buildHound(): HoundFigure {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const coat = new THREE.MeshStandardMaterial({ color: 0x3a2c22, roughness: 0.85 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1c1510, roughness: 0.9 });
  const collar = new THREE.MeshStandardMaterial({ color: 0x8a2a20, roughness: 0.5, metalness: 0.2 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9a040, roughness: 0.3, metalness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 4, 10).rotateX(Math.PI / 2), coat);
  trunk.position.y = 0.6;
  trunk.castShadow = true;
  body.add(trunk);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), coat);
  chest.position.set(0, 0.62, 0.3);
  chest.castShadow = true;
  body.add(chest);
  const head = new THREE.Group();
  head.position.set(0, 0.86, 0.5);
  body.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), coat);
  skull.scale.set(1, 0.95, 1.15);
  head.add(skull);
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.24, 10).rotateX(Math.PI / 2), coat);
  snout.position.set(0, -0.04, 0.2);
  head.add(snout);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), dark);
  nose.position.set(0, -0.02, 0.33);
  head.add(nose);
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.1), dark);
    ear.position.set(side * 0.13, -0.02, -0.02);
    ear.rotation.z = side * 0.3;
    head.add(ear);
  }
  const eyes = new THREE.MeshBasicMaterial({ color: 0x9cffc0 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), eyes);
    eye.position.set(side * 0.07, 0.04, 0.14);
    head.add(eye);
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 6, 16), collar);
  ring.position.set(0, 0.74, 0.4);
  ring.rotation.x = Math.PI / 2 - 0.5;
  body.add(ring);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), brass);
  bell.position.set(0, 0.6, 0.5);
  body.add(bell);
  const tail = new THREE.Group();
  tail.position.set(0, 0.72, -0.48);
  body.add(tail);
  const tailMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.045, 0.42, 6), coat);
  tailMesh.position.y = 0.2;
  tail.add(tailMesh);
  tail.rotation.x = -0.7;
  const legs: THREE.Group[] = [];
  for (const [x, z] of [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.32], [0.12, -0.32]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.52, z);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.38, 3, 6), coat);
    leg.position.y = -0.26;
    leg.castShadow = true;
    pivot.add(leg);
    body.add(pivot);
    legs.push(pivot);
  }
  return { group, head, tail, legs, body, eyes };
}

export class Hound {
  readonly figure = buildHound();
  readonly scent = new Scent();
  state: HoundState = 'kennel';
  x = KENNEL.x;
  z = KENNEL.z;
  facing = Math.PI / 2;
  private speed = 0;
  private leg = 0;
  private wait = 0;
  private trailId = 0;
  private barkIn = 0;
  private bayFor = 0;
  private ignore = 0;
  private sniffIn = 0;
  private gait = 0;
  private barkPose = 0;
  private readonly target = new THREE.Vector2();
  /** Light from the hound's eyes, so it can be picked out in the dark. */
  readonly glow = new THREE.PointLight(0x7affb0, 0, 3.5, 2);

  constructor(scene: THREE.Scene) {
    scene.add(this.figure.group, this.glow);
    // The kennel: a little wooden house against the west wall.
    const wood = new THREE.MeshStandardMaterial({ color: 0x4a3524, roughness: 0.9 });
    const kennel = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 1.5), wood);
    box.position.y = 0.45;
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1.05, 0.55, 4, 1).rotateY(Math.PI / 4), wood);
    roof.scale.set(1, 1, 1.15);
    roof.position.y = 1.17;
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0x050403 }));
    door.position.set(0.66, 0.36, 0);
    door.rotation.y = Math.PI / 2;
    kennel.add(box, roof, door);
    kennel.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
    kennel.position.set(KENNEL.x - 1.6, 0, KENNEL.z);
    scene.add(kennel);
    this.reset();
  }

  reset(): void {
    this.state = 'kennel';
    this.x = KENNEL.x;
    this.z = KENNEL.z;
    this.facing = Math.PI / 2;
    this.speed = 0;
    this.leg = 0;
    this.wait = 0;
    this.ignore = 0;
    this.bayFor = 0;
    this.scent.clear();
    this.place(0, 0);
  }

  get loose(): boolean { return this.state !== 'kennel'; }

  release(): void {
    if (this.state !== 'kennel') return;
    this.state = 'roam';
    this.leg = 0;
    this.wait = 0.6;
  }

  /** After the thief is caught: back to casting about, the old trail forgotten. */
  calm(): void {
    if (this.state === 'kennel') return;
    this.scent.clear();
    this.state = 'settle';
    this.wait = 5;
  }

  /** The orchid is gone: it is put straight onto the thief's trail. */
  setOnTrail(): void {
    if (this.state === 'kennel') this.release();
    const first = this.scent.after(0);
    if (!first) return;
    const fresh = this.scent.points[Math.max(0, this.scent.points.length - 12)];
    this.trailId = fresh ? fresh.id : first.id;
    this.state = 'track';
    this.ignore = 0;
  }

  /** A pod landed. Returns true if the hound goes after it. */
  pod(x: number, z: number): boolean {
    if (this.state === 'kennel' || this.state === 'worry') return false;
    if (Math.hypot(x - this.x, z - this.z) > 16) return false;
    this.state = 'worry';
    this.target.set(x, z);
    this.wait = 0;
    this.bayFor = 0;
    return true;
  }

  update(dt: number, time: number, thiefX: number, thiefZ: number, catchable: boolean, t: HoundTuning, events: HoundEvents): void {
    this.ignore = Math.max(0, this.ignore - dt);
    this.barkPose = Math.max(0, this.barkPose - dt * 4);
    const d = Math.hypot(thiefX - this.x, thiefZ - this.z);
    let goX = this.x;
    let goZ = this.z;
    let speed = 0;
    if (this.wait > 0 && this.state !== 'bay') {
      this.wait -= dt;
      if (this.wait <= 0 && this.state === 'settle') { this.state = 'roam'; this.ignore = 3; }
    } else if (this.state === 'roam') {
      const p = ROAM[this.leg];
      goX = p.x; goZ = p.z; speed = 2.4;
      if (Math.hypot(p.x - this.x, p.z - this.z) < 0.6) { this.leg = (this.leg + 1) % ROAM.length; this.wait = 0.8; }
      this.sniffIn -= dt;
      if (this.sniffIn <= 0 && this.ignore <= 0 && catchable) {
        this.sniffIn = 0.25;
        if (d < t.nose * 0.6) { this.startBay(events); }
        else {
          const p2 = this.scent.freshestNear(this.x, this.z, t.nose);
          if (p2) { this.trailId = p2.id; this.state = 'track'; events.found(); }
        }
      }
    } else if (this.state === 'track') {
      let p = this.scent.find(this.trailId);
      if (!p) {
        // The trail is washed or gone cold here: cast about for a fresher piece.
        const near = this.scent.freshestNear(this.x, this.z, t.nose);
        if (near) { this.trailId = near.id; p = near; }
      }
      if (!p || !catchable) {
        this.state = 'settle';
        this.wait = 3.5;
        events.lost();
      } else {
        goX = p.x; goZ = p.z; speed = t.track;
        if (Math.hypot(p.x - this.x, p.z - this.z) < 0.7) {
          const next = this.scent.after(p.id);
          if (next) this.trailId = next.id;
        }
        if (d < 2.6) this.startBay(events);
      }
    } else if (this.state === 'bay') {
      // Keep a little way off and bark.
      this.bayFor += dt;
      if (d > 1.9) { goX = thiefX; goZ = thiefZ; speed = Math.min(t.track * 1.05, (d - 1.6) * 3); }
      this.barkIn -= dt;
      if (this.barkIn <= 0) {
        this.barkIn = 0.85;
        this.barkPose = 1;
        events.bark(this.x, this.z);
      }
      if (!catchable || d > 8) {
        const near = this.scent.freshestNear(this.x, this.z, t.nose);
        if (near && catchable) { this.trailId = near.id; this.state = 'track'; }
        else { this.state = 'settle'; this.wait = 3; }
      } else if (this.bayFor > 6.5) {
        // Hoarse: it sits and pants a while, and forgets the trail.
        this.state = 'settle';
        this.wait = 7;
        this.scent.clear();
      }
    } else if (this.state === 'worry') {
      goX = this.target.x; goZ = this.target.y; speed = 5.2;
      if (Math.hypot(this.target.x - this.x, this.target.y - this.z) < 0.6) {
        this.state = 'settle';
        this.wait = 8;
      }
    }

    if (speed > 0) {
      const mx = goX - this.x;
      const mz = goZ - this.z;
      const md = Math.hypot(mx, mz);
      if (md > 0.05) {
        const step = Math.min(md, speed * dt);
        this.x += (mx / md) * step;
        this.z += (mz / md) * step;
        let turn = Math.atan2(mx, mz) - this.facing;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        this.facing += turn * Math.min(1, dt * 8);
      }
      const p = { x: this.x, z: this.z };
      resolve(p, 0.35);
      this.x = p.x;
      this.z = p.z;
    } else if (this.state === 'bay') {
      let turn = Math.atan2(thiefX - this.x, thiefZ - this.z) - this.facing;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      this.facing += turn * Math.min(1, dt * 8);
    }
    this.speed += (speed - this.speed) * Math.min(1, dt * 8);
    this.place(dt, time);
  }

  private startBay(events: HoundEvents): void {
    if (this.state !== 'bay') { this.bayFor = 0; this.barkIn = 0.15; }
    this.state = 'bay';
  }

  /** Pose the figure: gait from speed, nose down on a trail, head up and jaw working when it barks. */
  private place(dt: number, time: number): void {
    const f = this.figure;
    f.group.position.set(this.x, 0, this.z);
    f.group.rotation.y = this.facing;
    this.gait += dt * (2 + this.speed * 3.2);
    const swing = Math.min(1, this.speed / 3) * 0.7;
    f.legs.forEach((leg, i) => { leg.rotation.x = Math.sin(this.gait + (i === 0 || i === 3 ? 0 : Math.PI)) * swing; });
    const sitting = this.state === 'kennel' || this.state === 'settle';
    f.body.position.y += ((sitting ? -0.18 : 0) - f.body.position.y) * Math.min(1, dt * 6);
    f.body.rotation.x += ((sitting ? -0.25 : 0) - f.body.rotation.x) * Math.min(1, dt * 6);
    const sniffing = this.state === 'track' || this.state === 'roam';
    const headDown = sniffing ? 0.55 + Math.sin(time * 9) * 0.08 : this.state === 'bay' ? -0.35 - this.barkPose * 0.3 : 0;
    f.head.rotation.x += (headDown - f.head.rotation.x) * Math.min(1, dt * 10);
    f.tail.rotation.z = Math.sin(time * (this.state === 'bay' ? 18 : 6)) * (this.state === 'worry' || this.state === 'bay' ? 0.6 : 0.25);
    const eyeHot = this.state === 'bay' ? 1 : this.state === 'track' ? 0.7 : 0.25;
    f.eyes.color.setRGB(0.4 + eyeHot * 0.6, 1 - eyeHot * 0.45, 0.6 - eyeHot * 0.45);
    this.glow.position.set(this.x + Math.sin(this.facing) * 0.6, 0.9, this.z + Math.cos(this.facing) * 0.6);
    this.glow.color.setRGB(0.5 + eyeHot * 0.5, 1 - eyeHot * 0.5, 0.7 - eyeHot * 0.5);
    this.glow.intensity = this.state === 'kennel' ? 0.3 : 1 + eyeHot * 2 + this.barkPose * 4;
  }
}
