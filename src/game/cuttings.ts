// Rare cuttings: four prize plants in pots, each standing somewhere exposed
// (under a lamp, on the fountain rim in the searchlight's sweep, by a
// sprinkler, beside the watch's round in the orchid house). Snipping one is
// worth a good deal to the fence, but the sap clings: every cutting you carry
// makes your scent stronger, so the hound picks up your trail from further off.
import * as THREE from 'three';
import type { Point } from './layout';

export interface CuttingPlan extends Point { name: string; hue: number }

export const CUTTINGS: CuttingPlan[] = [
  { x: 1.6, z: 37.2, name: 'night jasmine', hue: 0xfff2c0 },
  { x: 0, z: 4.3, name: 'ghost lily', hue: 0x9fe8ff },
  { x: 22.6, z: -15.2, name: 'blue vanda', hue: 0x7f9cff },
  { x: 16.2, z: -38.4, name: 'moon cactus', hue: 0xff8fd0 },
];

export interface Cutting extends CuttingPlan {
  taken: boolean;
  group: THREE.Group;
  bloom: THREE.MeshStandardMaterial;
  halo: THREE.Sprite;
}

export function buildCuttings(scene: THREE.Scene, glow: THREE.Texture): Cutting[] {
  const clay = new THREE.MeshStandardMaterial({ color: 0x8a4a30, roughness: 0.85 });
  const stem = new THREE.MeshStandardMaterial({ color: 0x2f5a30, roughness: 0.8 });
  const potGeo = new THREE.CylinderGeometry(0.32, 0.22, 0.45, 14);
  const rimGeo = new THREE.TorusGeometry(0.32, 0.04, 6, 18).rotateX(Math.PI / 2);
  const stemGeo = new THREE.CylinderGeometry(0.025, 0.035, 0.7, 6);
  const leafGeo = new THREE.SphereGeometry(0.16, 8, 6).scale(1, 0.18, 0.45);
  const petalGeo = new THREE.SphereGeometry(0.1, 8, 6).scale(1, 0.3, 0.55);
  return CUTTINGS.map((plan) => {
    const group = new THREE.Group();
    group.position.set(plan.x, 0, plan.z);
    const pot = new THREE.Mesh(potGeo, clay);
    pot.position.y = 0.22;
    const rim = new THREE.Mesh(rimGeo, clay);
    rim.position.y = 0.45;
    const s = new THREE.Mesh(stemGeo, stem);
    s.position.y = 0.8;
    group.add(pot, rim, s);
    for (let i = 0; i < 4; i += 1) {
      const leaf = new THREE.Mesh(leafGeo, stem);
      const a = (i / 4) * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.14, 0.6 + i * 0.07, Math.sin(a) * 0.14);
      leaf.rotation.y = -a;
      leaf.rotation.z = 0.4;
      group.add(leaf);
    }
    const bloom = new THREE.MeshStandardMaterial({ color: plan.hue, emissive: plan.hue, emissiveIntensity: 1.4, roughness: 0.4 });
    for (let i = 0; i < 5; i += 1) {
      const petal = new THREE.Mesh(petalGeo, bloom);
      const a = (i / 5) * Math.PI * 2;
      petal.position.set(Math.cos(a) * 0.09, 1.18, Math.sin(a) * 0.09);
      petal.rotation.y = -a;
      petal.rotation.z = 0.5;
      group.add(petal);
    }
    group.traverse((o) => { o.castShadow = true; });
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: plan.hue, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(1.3);
    halo.position.y = 1.18;
    group.add(halo);
    scene.add(group);
    return { ...plan, taken: false, group, bloom, halo };
  });
}

export function resetCuttings(cuttings: Cutting[]): void {
  for (const c of cuttings) {
    c.taken = false;
    c.group.visible = true;
    c.group.scale.setScalar(1);
  }
}

export function animateCuttings(cuttings: Cutting[], dt: number, time: number): void {
  for (const c of cuttings) {
    if (c.taken) {
      // Shrinks away after the snip.
      if (c.group.visible) {
        const s = Math.max(0, c.group.scale.x - dt * 3);
        c.group.scale.setScalar(s);
        if (s <= 0) c.group.visible = false;
      }
      continue;
    }
    const pulse = 0.5 + Math.sin(time * 2.2 + c.x) * 0.5;
    c.bloom.emissiveIntensity = 1 + pulse * 0.9;
    c.halo.material.opacity = 0.35 + pulse * 0.3;
  }
}
