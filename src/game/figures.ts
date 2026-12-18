// The two kinds of people in the glasshouse, built from primitives: the
// hooded thief and the night watchmen with their lanterns. Each figure has a
// simple walk cycle driven by how fast it is moving.
import * as THREE from 'three';

export interface Figure {
  group: THREE.Group;
  /** Advance the walk cycle. `speed` is metres per second; `crouch` is 0 to 1. */
  animate(dt: number, speed: number, crouch: number): void;
}

function limb(material: THREE.Material, length: number, radius: number): { pivot: THREE.Group; mesh: THREE.Mesh } {
  const pivot = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 4, 8), material);
  mesh.position.y = -length / 2;
  mesh.castShadow = true;
  pivot.add(mesh);
  return { pivot, mesh };
}

export interface Thief extends Figure {
  /** Where the orchid rides once it is taken. */
  pack: THREE.Group;
  /** The throwing hand, for where a pod leaves from. */
  hand: THREE.Object3D;
  throwPose(): void;
}

export function buildThief(): Thief {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const cloth = new THREE.MeshStandardMaterial({ color: 0x2b2f3a, roughness: 0.9 });
  const darker = new THREE.MeshStandardMaterial({ color: 0x15171d, roughness: 0.95 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x8a6650, roughness: 0.7 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x3f6b5a, roughness: 0.8 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.5, 4, 10), cloth);
  torso.position.y = 1.05;
  torso.castShadow = true;
  body.add(torso);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.07, 6, 14), accent);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.42;
  body.add(scarf);
  const head = new THREE.Group();
  head.position.y = 1.62;
  body.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), skin);
  head.add(face);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), darker);
  hood.position.set(0, 0.02, -0.03);
  hood.rotation.x = -0.35;
  hood.castShadow = true;
  head.add(hood);
  const mask = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.08), darker);
  mask.position.set(0, 0.02, 0.13);
  head.add(mask);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 4), new THREE.MeshBasicMaterial({ color: 0xcfe8ff }));
    eye.position.set(side * 0.06, 0.03, 0.17);
    head.add(eye);
  }
  const satchel = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.12), new THREE.MeshStandardMaterial({ color: 0x5a3f28, roughness: 0.8 }));
  satchel.position.set(0.24, 0.8, 0.12);
  satchel.rotation.y = 0.4;
  body.add(satchel);
  const pack = new THREE.Group();
  pack.position.set(0, 1.15, -0.32);
  body.add(pack);

  const legs = [limb(darker, 0.5, 0.09), limb(darker, 0.5, 0.09)];
  legs.forEach((l, i) => { l.pivot.position.set(i === 0 ? -0.12 : 0.12, 0.78, 0); body.add(l.pivot); });
  const arms = [limb(cloth, 0.45, 0.075), limb(cloth, 0.45, 0.075)];
  arms.forEach((a, i) => { a.pivot.position.set(i === 0 ? -0.33 : 0.33, 1.36, 0); body.add(a.pivot); });
  const hand = new THREE.Object3D();
  hand.position.y = -0.6;
  arms[1].pivot.add(hand);

  let phase = 0;
  let throwing = 0;
  return {
    group, pack, hand,
    throwPose() { throwing = 1; },
    animate(dt, speed, crouch) {
      phase += dt * (2.2 + speed * 2.1);
      const swing = Math.min(1, speed / 3.5) * 0.75;
      legs[0].pivot.rotation.x = Math.sin(phase) * swing;
      legs[1].pivot.rotation.x = -Math.sin(phase) * swing;
      arms[0].pivot.rotation.x = -Math.sin(phase) * swing * 0.8;
      throwing = Math.max(0, throwing - dt * 3);
      arms[1].pivot.rotation.x = throwing > 0 ? -2.6 * Math.sin(throwing * Math.PI) : Math.sin(phase) * swing * 0.8;
      body.position.y = Math.abs(Math.sin(phase)) * 0.05 * swing - crouch * 0.32;
      body.rotation.x = crouch * 0.35 + swing * 0.12;
      legs.forEach((l) => { l.pivot.rotation.x -= crouch * 0.6; });
    },
  };
}

export interface GuardFigure extends Figure {
  lantern: THREE.Object3D;
  lanternMat: THREE.MeshStandardMaterial;
  head: THREE.Group;
}

export function buildGuardFigure(coat: number): GuardFigure {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const uniform = new THREE.MeshStandardMaterial({ color: coat, roughness: 0.75 });
  const trousers = new THREE.MeshStandardMaterial({ color: 0x1b1f2a, roughness: 0.85 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xb48a6e, roughness: 0.7 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb08a3a, metalness: 0.9, roughness: 0.35 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.62, 4, 10), uniform);
  torso.position.y = 1.15;
  torso.castShadow = true;
  body.add(torso);
  for (let i = 0; i < 3; i += 1) {
    const button = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), brass);
    button.position.set(0, 1.0 + i * 0.16, 0.31);
    body.add(button);
  }
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.04, 6, 18), new THREE.MeshStandardMaterial({ color: 0x241a12, roughness: 0.6 }));
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.92;
  body.add(belt);
  const head = new THREE.Group();
  head.position.y = 1.82;
  body.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10), skin);
  face.castShadow = true;
  head.add(face);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.14, 16), uniform);
  cap.position.y = 0.14;
  head.add(cap);
  const peak = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.16), trousers);
  peak.position.set(0, 0.08, 0.18);
  head.add(peak);
  const badge = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), brass);
  badge.position.set(0, 0.15, 0.211);
  head.add(badge);
  const moustache = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.04), new THREE.MeshStandardMaterial({ color: 0x3a2a1e }));
  moustache.position.set(0, -0.05, 0.18);
  head.add(moustache);

  const legs = [limb(trousers, 0.55, 0.11), limb(trousers, 0.55, 0.11)];
  legs.forEach((l, i) => { l.pivot.position.set(i === 0 ? -0.15 : 0.15, 0.85, 0); body.add(l.pivot); });
  const arms = [limb(uniform, 0.5, 0.09), limb(uniform, 0.5, 0.09)];
  arms.forEach((a, i) => { a.pivot.position.set(i === 0 ? -0.42 : 0.42, 1.5, 0); body.add(a.pivot); });
  // The lantern is held out in front in the right hand.
  arms[1].pivot.rotation.x = -1.1;
  const lantern = new THREE.Group();
  lantern.position.set(0, -0.62, 0.05);
  arms[1].pivot.add(lantern);
  const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.26, 8, 1, true), brass);
  cage.rotation.x = 1.1;
  lantern.add(cage);
  const lanternMat = new THREE.MeshStandardMaterial({ color: 0x332200, emissive: 0xffb050, emissiveIntensity: 4 });
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), lanternMat);
  lantern.add(flame);

  let phase = Math.random() * 6;
  return {
    group, lantern, lanternMat, head,
    animate(dt, speed) {
      phase += dt * (1.6 + speed * 2.2);
      const swing = Math.min(1, speed / 3) * 0.6;
      legs[0].pivot.rotation.x = Math.sin(phase) * swing;
      legs[1].pivot.rotation.x = -Math.sin(phase) * swing;
      arms[0].pivot.rotation.x = -Math.sin(phase) * swing * 0.7;
      arms[1].pivot.rotation.x = -1.1 + Math.sin(phase * 2) * 0.05;
      body.position.y = Math.abs(Math.sin(phase)) * 0.04 * swing;
    },
  };
}
