// The glasshouse itself: floor, beds of swaying foliage, the iron ribs and the
// glass vault, the fountain and its cupola, hanging lamps on three fuse boxes,
// sprinklers, broken glass, seed-pod plants, the orchid under its bell jar and
// the ladder to the roof hatch. It also keeps the state of what can change:
// which lamps burn, which sprinklers spray and how many pods each plant holds.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import {
  BEDS, BENCHES, COLUMNS, FOUNTAIN, FUSES, GLASS, HALF_X, HALF_Z, HATCH, LAMPS, ORCHID, POD_PLANTS, ROOF_RISE, SPRINKLERS, WALL_HEIGHT,
  type Zone,
} from './layout';
import { brickTexture, flagstoneTexture, glowTexture, grimeTexture, leafTexture, seeded, skyTexture, soilTexture } from './textures';
import type { Particles } from './particles';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { applySurface } from './surfaces';

/** Bakes many static meshes that share one material into a single mesh: one draw call instead of dozens. */
function bake(meshes: THREE.Mesh[], material: THREE.Material, shadows: boolean): THREE.Mesh {
  const parts: THREE.BufferGeometry[] = [];
  for (const m of meshes) {
    m.updateMatrixWorld(true);
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrixWorld);
    for (const name of ['position', 'normal', 'uv']) if (!g.getAttribute(name)) throw new Error(`bake: missing ${name}`);
    parts.push(g);
  }
  const merged = mergeGeometries(parts, false);
  for (const g of parts) g.dispose();
  const mesh = new THREE.Mesh(merged ?? new THREE.BufferGeometry(), material);
  mesh.castShadow = shadows;
  mesh.receiveShadow = true;
  return mesh;
}

export const LAMP_COLOR = new THREE.Color(0xffc47a);
const LAMP_POWER = 70;
export const FUSE_SECONDS = 40;

export interface Lamp { x: number; z: number; zone: Zone; light: THREE.PointLight; bulb: THREE.MeshStandardMaterial; halo: THREE.Sprite; level: number }
export interface Fuse { x: number; z: number; zone: Zone; off: number; lever: THREE.Object3D; led: THREE.MeshBasicMaterial }
export interface Sprinkler { x: number; z: number; r: number; phase: number; on: boolean; head: THREE.Object3D; mist: THREE.Mesh }
export interface PodPlant { x: number; z: number; pods: number; regrow: number; pods3d: THREE.Mesh[] }

export interface World {
  lamps: Lamp[];
  fuses: Fuse[];
  sprinklers: Sprinkler[];
  plants: PodPlant[];
  orchid: THREE.Group;
  bellJar: THREE.Mesh;
  searchlight: { light: THREE.SpotLight; beam: THREE.Mesh; head: THREE.Object3D; spot: THREE.Vector3; angle: number; off: number };
  /** Total light falling on a point from the lamps and the searchlight, 0 and up. */
  lightAt(x: number, z: number): number;
  zoneDark(zone: Zone): boolean;
  cutFuse(index: number, seconds: number): void;
  resetFuse(index: number): void;
  reset(): void;
  update(dt: number, time: number, pressure: number, particles: Particles, camera: THREE.Camera): void;
}

/** Instanced foliage cards with a wind sway worked into the vertex shader. */
function swayingMaterial(map: THREE.Texture, clock: { value: number }): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85, metalness: 0 });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float seed = instanceMatrix[3][0] * 0.37 + instanceMatrix[3][2] * 0.61;
      #else
        float seed = 0.0;
      #endif
      float bend = max(0.0, position.y);
      transformed.x += sin(uTime * 1.3 + seed) * 0.06 * bend;
      transformed.z += cos(uTime * 1.1 + seed * 1.7) * 0.05 * bend;`,
    );
  };
  return m;
}

export function buildWorld(kit: Kit, scene: THREE.Scene): World {
  const rand = seeded(42);
  const high = kit.quality === 'high';
  const low = kit.quality === 'low';
  const swayClock = { value: 0 };

  scene.background = skyTexture(kit);
  scene.fog = new THREE.FogExp2(0x0b1420, 0.018);

  // ---- light -------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x5a78a8, 0x10140f, 0.55);
  scene.add(hemi);
  const moon = new THREE.DirectionalLight(0x9db8ff, 1.15);
  moon.position.set(-30, 60, 25);
  moon.target.position.set(0, 0, 0);
  moon.castShadow = !low;
  const shadowSize = high ? 2048 : 1024;
  moon.shadow.mapSize.set(shadowSize, shadowSize);
  moon.shadow.camera.left = -52; moon.shadow.camera.right = 52;
  moon.shadow.camera.top = 52; moon.shadow.camera.bottom = -52;
  moon.shadow.camera.near = 10; moon.shadow.camera.far = 140;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.04;
  scene.add(moon, moon.target);
  // The moon itself, low over the west glass.
  const glow = glowTexture(kit);
  const moonSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xdce6ff, depthWrite: false, fog: false }));
  moonSprite.position.set(-140, 120, 90);
  moonSprite.scale.setScalar(40);
  scene.add(moonSprite);
  const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: 0xf2f4ff, fog: false }));
  moonDisc.position.copy(moonSprite.position);
  moonDisc.lookAt(0, 0, 0);
  scene.add(moonDisc);

  // ---- floor -------------------------------------------------------------
  const flag = flagstoneTexture(kit);
  flag.repeat.set(HALF_X / 3, HALF_Z / 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALF_X * 2, HALF_Z * 2), new THREE.MeshStandardMaterial({ map: flag, roughness: 0.8, metalness: 0.05, color: 0xb9c3bb }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  // Wet sheen near the fountain.
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(7, 48), new THREE.MeshStandardMaterial({ color: 0x0d1418, roughness: 0.08, metalness: 0.4, transparent: true, opacity: 0.55, depthWrite: false }));
  puddle.rotation.x = -Math.PI / 2;
  puddle.position.y = 0.01;
  scene.add(puddle);
  // The lawn outside, beyond the glass.
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x0b140d, roughness: 1 }));
  outside.rotation.x = -Math.PI / 2;
  outside.position.y = -0.02;
  outside.receiveShadow = true;
  scene.add(outside);

  // ---- iron and glass ----------------------------------------------------
  const iron = new THREE.MeshStandardMaterial({ color: 0x1d2622, roughness: 0.55, metalness: 0.75 });
  const glassGrime = grimeTexture(kit);
  const glass = new THREE.MeshStandardMaterial({
    color: 0x9fc8c0, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.16, alphaMap: glassGrime, side: THREE.DoubleSide, depthWrite: false,
  });
  const brick = brickTexture(kit);
  brick.repeat.set(HALF_Z / 2, 1);
  const plinthMat = new THREE.MeshStandardMaterial({ map: brick, roughness: 0.9 });

  const ironParts: THREE.Mesh[] = [];
  const ribGroup = { add: (m: THREE.Mesh) => { ironParts.push(m); } };
  // Low brick walls along each side and end.
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, HALF_Z * 2), plinthMat);
    wall.position.set(side * (HALF_X + 0.1), 0.45, 0);
    wall.castShadow = wall.receiveShadow = true;
    scene.add(wall);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(HALF_Z * 2, WALL_HEIGHT - 0.9), glass);
    pane.rotation.y = Math.PI / 2;
    pane.position.set(side * (HALF_X + 0.1), 0.9 + (WALL_HEIGHT - 0.9) / 2, 0);
    scene.add(pane);
  }
  for (const end of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2, 0.9, 0.6), plinthMat);
    wall.position.set(0, 0.45, end * (HALF_Z + 0.1));
    wall.castShadow = wall.receiveShadow = true;
    scene.add(wall);
    // The gable: a half ellipse of glass over a rectangle.
    const shape = new THREE.Shape();
    shape.moveTo(-HALF_X, 0.9);
    shape.lineTo(-HALF_X, WALL_HEIGHT);
    shape.absellipse(0, WALL_HEIGHT, HALF_X, ROOF_RISE, Math.PI, 0, true, 0);
    shape.lineTo(HALF_X, 0.9);
    shape.lineTo(-HALF_X, 0.9);
    const gable = new THREE.Mesh(new THREE.ShapeGeometry(shape, 24), glass);
    gable.position.z = end * (HALF_Z + 0.1);
    scene.add(gable);
  }
  // The barrel vault of glass.
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(HALF_X, HALF_X, HALF_Z * 2, 40, 1, true, -Math.PI / 2, Math.PI), glass);
  vault.rotation.x = Math.PI / 2;
  vault.scale.set(1, 1, ROOF_RISE / HALF_X);
  vault.position.y = WALL_HEIGHT;
  scene.add(vault);

  // Ribs: arches every four metres, with posts down the walls.
  const archCurve = (z: number): THREE.CatmullRomCurve3 => {
    const pts: THREE.Vector3[] = [];
    pts.push(new THREE.Vector3(-HALF_X, 0.9, z));
    for (let i = 0; i <= 24; i += 1) {
      const a = Math.PI - (i / 24) * Math.PI;
      pts.push(new THREE.Vector3(Math.cos(a) * HALF_X, WALL_HEIGHT + Math.sin(a) * ROOF_RISE, z));
    }
    pts.push(new THREE.Vector3(HALF_X, 0.9, z));
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05);
  };
  for (let z = -HALF_Z; z <= HALF_Z + 0.01; z += 4) {
    const big = Math.abs(z) % 8 < 0.01;
    const rib = new THREE.Mesh(new THREE.TubeGeometry(archCurve(z), 80, big ? 0.12 : 0.06, 5, false), iron);
    rib.castShadow = true;
    ribGroup.add(rib);
  }
  // Purlins running the length of the vault, and rails along the walls.
  for (let i = 1; i < 12; i += 1) {
    const a = (i / 12) * Math.PI;
    const purlin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, HALF_Z * 2), iron);
    purlin.position.set(Math.cos(a) * HALF_X, WALL_HEIGHT + Math.sin(a) * ROOF_RISE, 0);
    purlin.castShadow = true;
    ribGroup.add(purlin);
  }
  for (const side of [-1, 1]) {
    for (const y of [0.95, 3, WALL_HEIGHT]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, HALF_Z * 2), iron);
      rail.position.set(side * HALF_X, y, 0);
      ribGroup.add(rail);
    }
  }
  // Columns.
  const columnGeo = new THREE.CylinderGeometry(0.22, 0.3, 1, 10);
  const columns = new THREE.InstancedMesh(columnGeo, iron, COLUMNS.length);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const v = new THREE.Vector3();
  COLUMNS.forEach((c, i) => {
    const inner = Math.abs(c.x) < 20;
    const height = inner ? 11.6 : WALL_HEIGHT;
    m4.compose(v.set(c.x, height / 2, c.z), q.identity(), s.set(1, height, 1));
    columns.setMatrixAt(i, m4);
  });
  columns.castShadow = true;
  scene.add(columns);

  // The cupola over the fountain: a drum of glass and a small ribbed dome.
  const cupolaY = WALL_HEIGHT + ROOF_RISE - 1.2;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(10.5, 0.16, 8, 64), iron);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 11.6;
  ironParts.push(ring);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 3, 32, 1, true), glass);
  drum.position.y = cupolaY + 1.5;
  scene.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  dome.position.y = cupolaY + 3;
  scene.add(dome);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const domeRib = new THREE.Mesh(new THREE.TorusGeometry(7, 0.07, 5, 24, Math.PI / 2), iron);
    domeRib.position.y = cupolaY + 3;
    domeRib.rotation.y = a;
    ironParts.push(domeRib);
  }
  scene.add(bake(ironParts, iron, !low));

  // ---- fountain ----------------------------------------------------------
  const stone = new THREE.MeshStandardMaterial({ color: 0x7d8580, roughness: 0.7, map: flag });
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(FOUNTAIN.r, FOUNTAIN.r + 0.2, 0.7, 40, 1, true), stone);
  basin.position.y = 0.35;
  basin.castShadow = basin.receiveShadow = true;
  scene.add(basin);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(FOUNTAIN.r, 0.15, 8, 48), stone);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 0.7;
  scene.add(lip);
  const water = new THREE.Mesh(new THREE.CircleGeometry(FOUNTAIN.r - 0.05, 40), new THREE.MeshStandardMaterial({ color: 0x163038, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.85 }));
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.55;
  scene.add(water);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.5, 2.2, 12), stone);
  spout.position.y = 1.1;
  spout.castShadow = true;
  scene.add(spout);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(1.1, 20, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), stone);
  bowl.position.y = 2.4;
  bowl.castShadow = true;
  scene.add(bowl);

  // ---- beds and foliage --------------------------------------------------
  const soil = soilTexture(kit);
  const soilMat = new THREE.MeshStandardMaterial({ map: soil, roughness: 1, bumpMap: soil, bumpScale: 2 });
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x6a5440, roughness: 0.95 });
  applySurface(kit, barkMat, 'bark');
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x5c5850, roughness: 0.85, map: flag });
  const leafMats = [
    swayingMaterial(leafTexture(kit, 1, 110), swayClock),
    swayingMaterial(leafTexture(kit, 2, 140), swayClock),
    swayingMaterial(leafTexture(kit, 3, 90), swayClock),
  ];
  const edgeParts: THREE.Mesh[] = [];
  const card = new THREE.PlaneGeometry(1, 1);
  card.translate(0, 0.5, 0);
  const density = low ? 0.55 : high ? 1.2 : 0.85;
  const cards: THREE.Matrix4[][] = [[], [], []];
  const e = new THREE.Euler();
  const addPlant = (x: number, z: number, height: number, width: number, kind: number) => {
    const spin = rand() * Math.PI;
    for (let k = 0; k < 2; k += 1) {
      e.set((rand() - 0.5) * 0.25, spin + k * (Math.PI / 2), (rand() - 0.5) * 0.25);
      q.setFromEuler(e);
      cards[kind].push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.2, z), q.clone(), new THREE.Vector3(width, height, width)));
    }
  };
  for (const b of BEDS) {
    const w = b.x1 - b.x0;
    const d = b.z1 - b.z0;
    const cx = (b.x0 + b.x1) / 2;
    const cz = (b.z0 + b.z1) / 2;
    const bed = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), soilMat);
    bed.position.set(cx, 0.15, cz);
    bed.receiveShadow = true;
    scene.add(bed);
    for (const [ex, ez, ew, ed] of [[cx, b.z0, w + 0.3, 0.3], [cx, b.z1, w + 0.3, 0.3], [b.x0, cz, 0.3, d], [b.x1, cz, 0.3, d]]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(ew, 0.4, ed), edgeMat);
      edge.position.set(ex, 0.2, ez);
      edgeParts.push(edge);
    }
    const count = Math.floor(w * d * 0.32 * density);
    for (let i = 0; i < count; i += 1) {
      const x = b.x0 + 0.5 + rand() * (w - 1);
      const z = b.z0 + 0.5 + rand() * (d - 1);
      addPlant(x, z, 1.1 + rand() * 1.6, 1.2 + rand() * 1.4, Math.floor(rand() * 3));
    }
    // A few tall palms per bed.
    const palms = Math.max(1, Math.floor((w * d) / 45));
    for (let i = 0; i < palms; i += 1) {
      const x = b.x0 + 1.5 + rand() * (w - 3);
      const z = b.z0 + 1.5 + rand() * (d - 3);
      const height = 3.5 + rand() * 3;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, height, 7), barkMat);
      trunk.position.set(x, height / 2, z);
      trunk.rotation.z = (rand() - 0.5) * 0.15;
      trunk.castShadow = true;
      scene.add(trunk);
      for (let f = 0; f < 6; f += 1) {
        e.set(-0.9 - rand() * 0.5, (f / 6) * Math.PI * 2, 0, 'YXZ');
        q.setFromEuler(e);
        cards[1].push(new THREE.Matrix4().compose(new THREE.Vector3(x, height - 0.2, z), q.clone(), new THREE.Vector3(1.4, 2.6, 1.4)));
      }
    }
  }
  scene.add(bake(edgeParts, edgeMat, !low));
  cards.forEach((list, kind) => {
    const mesh = new THREE.InstancedMesh(card, leafMats[kind], list.length);
    list.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.castShadow = !low;
    mesh.receiveShadow = true;
    scene.add(mesh);
  });

  // Potting benches with clay pots.
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.8 });
  const leafSprout = new THREE.MeshStandardMaterial({ color: 0x4f7a3a, roughness: 0.7 });
  applySurface(kit, leafSprout, 'leaf');
  const clay = new THREE.MeshStandardMaterial({ color: 0xb06a48, roughness: 0.8 });
  applySurface(kit, wood, 'wood');
  applySurface(kit, clay, 'clay');
  const woodParts: THREE.Mesh[] = [];
  const potParts: THREE.Mesh[] = [];
  for (const b of BENCHES) {
    const top = new THREE.Mesh(new THREE.BoxGeometry(b.x1 - b.x0, 0.1, b.z1 - b.z0), wood);
    top.position.set((b.x0 + b.x1) / 2, 0.9, (b.z0 + b.z1) / 2);
    woodParts.push(top);
    for (const [lx, lz] of [[b.x0 + 0.1, b.z0 + 0.1], [b.x1 - 0.1, b.z0 + 0.1], [b.x0 + 0.1, b.z1 - 0.1], [b.x1 - 0.1, b.z1 - 0.1]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.1), wood);
      leg.position.set(lx, 0.45, lz);
      woodParts.push(leg);
    }
    const pots = Math.floor((b.z1 - b.z0 + b.x1 - b.x0) * 0.8);
    for (let i = 0; i < pots; i += 1) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.3, 10), clay);
      pot.position.set(b.x0 + 0.2 + rand() * (b.x1 - b.x0 - 0.4), 1.1, b.z0 + 0.2 + rand() * (b.z1 - b.z0 - 0.4));
      potParts.push(pot);
      // Some pots hold a seedling.
      if (rand() < 0.6) {
        const sprout = new THREE.Mesh(new THREE.ConeGeometry(0.12 + rand() * 0.08, 0.25 + rand() * 0.3, 5), barkMat);
        sprout.position.set(pot.position.x, 1.35, pot.position.z);
        potParts.push(sprout);
      }
    }
  }
  scene.add(bake(woodParts, wood, true), bake(potParts.filter((m) => m.material === clay), clay, true), bake(potParts.filter((m) => m.material === barkMat), leafSprout, true));

  // ---- broken glass ------------------------------------------------------
  const shardGeo = new THREE.BufferGeometry();
  shardGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.18, 0, 0.05, 0.05, 0, 0.22], 3));
  shardGeo.computeVertexNormals();
  const shardMat = new THREE.MeshStandardMaterial({ color: 0xcfe9ff, roughness: 0.02, metalness: 0.9, emissive: 0x1a2c38, side: THREE.DoubleSide });
  const perPatch = 26;
  const shards = new THREE.InstancedMesh(shardGeo, shardMat, GLASS.length * perPatch);
  GLASS.forEach((g, gi) => {
    for (let i = 0; i < perPatch; i += 1) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * g.r;
      e.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
      q.setFromEuler(e);
      const sc = 0.6 + rand() * 1.6;
      m4.compose(v.set(g.x + Math.cos(a) * r, 0.02, g.z + Math.sin(a) * r), q, s.set(sc, sc, sc));
      shards.setMatrixAt(gi * perPatch + i, m4);
    }
  });
  scene.add(shards);
  // The empty frame overhead each patch fell from: a dark pane in the roof would be invisible, so a bent frame lies nearby.
  for (const g of GLASS) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.6), iron);
    frame.position.set(g.x + g.r * 0.6, 0.03, g.z - g.r * 0.4);
    frame.rotation.y = rand() * Math.PI;
    scene.add(frame);
  }

  // ---- lamps -------------------------------------------------------------
  const lamps: Lamp[] = LAMPS.map((plan) => {
    const group = new THREE.Group();
    group.position.set(plan.x, 6.2, plan.z);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, WALL_HEIGHT + ROOF_RISE - 6.2 - (Math.abs(plan.x) / HALF_X) * 3, 4), iron);
    chain.position.y = (WALL_HEIGHT + ROOF_RISE - 6.2) / 2;
    group.add(chain);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.45, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x2c3a33, metalness: 0.7, roughness: 0.4, side: THREE.DoubleSide }));
    shade.position.y = 0.15;
    group.add(shade);
    const bulb = new THREE.MeshStandardMaterial({ color: 0x332211, emissive: LAMP_COLOR, emissiveIntensity: 3 });
    const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), bulb);
    bulbMesh.position.y = -0.02;
    group.add(bulbMesh);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: LAMP_COLOR, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(2.4);
    group.add(halo);
    const light = new THREE.PointLight(LAMP_COLOR, LAMP_POWER, 17, 1.6);
    light.position.y = -0.3;
    group.add(light);
    scene.add(group);
    return { x: plan.x, z: plan.z, zone: plan.zone, light, bulb, halo, level: 1 };
  });

  // ---- fuse boxes --------------------------------------------------------
  const fuses: Fuse[] = FUSES.map((plan) => {
    const group = new THREE.Group();
    const side = Math.sign(plan.wallX);
    group.position.set(plan.wallX - side * 0.45, 1.5, plan.z);
    group.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1, 0.3), new THREE.MeshStandardMaterial({ color: 0x4a5a3c, roughness: 0.5, metalness: 0.6 }));
    box.castShadow = true;
    group.add(box);
    const lever = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.08), new THREE.MeshStandardMaterial({ color: 0xb03a20, roughness: 0.5 }));
    handle.position.y = 0.2;
    lever.add(handle);
    lever.position.set(0.2, 0, 0.18);
    group.add(lever);
    const led = new THREE.MeshBasicMaterial({ color: 0x66ff88 });
    const ledMesh = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), led);
    ledMesh.position.set(-0.22, 0.32, 0.16);
    group.add(ledMesh);
    const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, WALL_HEIGHT - 2), iron);
    conduit.position.y = (WALL_HEIGHT - 2) / 2 + 0.5;
    group.add(conduit);
    scene.add(group);
    return { x: plan.x, z: plan.z, zone: plan.zone, off: 0, lever, led };
  });

  // ---- sprinklers ---------------------------------------------------------
  const mistMat = new THREE.MeshBasicMaterial({ map: glow, color: 0x9fc4d8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const sprinklers: Sprinkler[] = SPRINKLERS.map((plan) => {
    const head = new THREE.Group();
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6), iron);
    pipe.position.y = 0.25;
    head.add(pipe);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.1, 8), new THREE.MeshStandardMaterial({ color: 0x9a8a5a, metalness: 0.9, roughness: 0.3 }));
    nozzle.position.y = 0.52;
    head.add(nozzle);
    head.position.set(plan.x, 0, plan.z);
    scene.add(head);
    const mist = new THREE.Mesh(new THREE.CircleGeometry(plan.r, 32), mistMat.clone());
    mist.rotation.x = -Math.PI / 2;
    mist.position.set(plan.x, 0.04, plan.z);
    scene.add(mist);
    return { x: plan.x, z: plan.z, r: plan.r, phase: plan.phase, on: false, head, mist };
  });

  // ---- seed pod plants ---------------------------------------------------
  const podMat = new THREE.MeshStandardMaterial({ color: 0x7a5a20, emissive: 0xc88a1a, emissiveIntensity: 0.9, roughness: 0.5 });
  const stalkMat = new THREE.MeshStandardMaterial({ color: 0x3d5a2a, roughness: 0.8 });
  const plants: PodPlant[] = POD_PLANTS.map((p) => {
    const group = new THREE.Group();
    group.position.set(p.x, 0, p.z);
    const pods3d: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2;
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 1.3, 5), stalkMat);
      stalk.position.set(Math.cos(a) * 0.2, 0.6, Math.sin(a) * 0.2);
      stalk.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
      group.add(stalk);
      const pod = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), podMat);
      pod.scale.set(1, 1.4, 1);
      pod.position.set(Math.cos(a) * 0.42, 1.25, Math.sin(a) * 0.42);
      group.add(pod);
      pods3d.push(pod);
    }
    const leaves = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.6, 7), stalkMat);
    leaves.position.y = 0.3;
    group.add(leaves);
    scene.add(group);
    return { x: p.x, z: p.z, pods: 3, regrow: 0, pods3d };
  });

  // ---- the orchid --------------------------------------------------------
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 1.1, 24), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.35, metalness: 0.1 }));
  plinth.position.set(ORCHID.x, 0.55, ORCHID.z);
  plinth.castShadow = plinth.receiveShadow = true;
  scene.add(plinth);
  const orchid = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({ color: 0xe8b8ff, emissive: 0xb040ff, emissiveIntensity: 1.4, roughness: 0.4, side: THREE.DoubleSide });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffc040, emissiveIntensity: 1.2, roughness: 0.4 });
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3a6a3a, roughness: 0.6 });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.3, 14), new THREE.MeshStandardMaterial({ color: 0xe6e0d6, roughness: 0.3 }));
  pot.position.y = 0.15;
  orchid.add(pot);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.7, 5), stemMat);
  stem.position.y = 0.6;
  orchid.add(stem);
  for (const sideLeaf of [-1, 1]) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 6), stemMat);
    leaf.scale.set(1, 0.15, 0.45);
    leaf.position.set(sideLeaf * 0.16, 0.34, 0);
    leaf.rotation.z = sideLeaf * 0.3;
    orchid.add(leaf);
  }
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 6), petalMat);
    petal.scale.set(1, 0.25, 0.55);
    petal.position.set(Math.cos(a) * 0.11, 0.98 + Math.sin(a) * 0.11, 0.02);
    petal.rotation.z = a;
    petal.rotation.x = Math.PI / 2;
    orchid.add(petal);
  }
  const orchidLip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), lipMat);
  orchidLip.position.set(0, 0.95, 0.06);
  orchid.add(orchidLip);
  const orchidGlow = new THREE.PointLight(0xc070ff, 6, 6, 2);
  orchidGlow.position.y = 1;
  orchid.add(orchidGlow);
  const orchidHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xc070ff, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
  orchidHalo.position.y = 0.98;
  orchidHalo.scale.setScalar(1.3);
  orchid.add(orchidHalo);
  orchid.position.set(ORCHID.x, 1.1, ORCHID.z);
  scene.add(orchid);
  const bellJar = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.2, roughness: 0.02, metalness: 0.3, depthWrite: false }));
  bellJar.scale.set(1, 2.1, 1);
  bellJar.position.set(ORCHID.x, 1.1, ORCHID.z);
  scene.add(bellJar);

  // ---- the ladder and the roof hatch -------------------------------------
  const ladder = new THREE.Group();
  for (const side of [-0.3, 0.3]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, WALL_HEIGHT + 1.2, 0.06), iron);
    rail.position.set(0, (WALL_HEIGHT + 1.2) / 2, side);
    ladder.add(rail);
  }
  for (let y = 0.35; y < WALL_HEIGHT + 1; y += 0.4) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.6), iron);
    rung.position.set(0, y, 0);
    ladder.add(rung);
  }
  ladder.position.set(HALF_X - 0.5, 0, HATCH.z);
  scene.add(ladder);
  const hatch = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 1.4), new THREE.MeshStandardMaterial({ color: 0x2e3a30, metalness: 0.7, roughness: 0.4, emissive: 0x0f2a18 }));
  hatch.position.set(HALF_X - 1.4, WALL_HEIGHT + 1.35, HATCH.z);
  hatch.rotation.z = 0.25;
  scene.add(hatch);
  const hatchGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x9fe0b0, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  hatchGlow.position.set(HALF_X - 1.4, WALL_HEIGHT + 1.2, HATCH.z);
  hatchGlow.scale.setScalar(2.2);
  scene.add(hatchGlow);

  // ---- the searchlight in the cupola -------------------------------------
  const searchHead = new THREE.Group();
  searchHead.position.set(0, cupolaY + 0.6, 0);
  const drumLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.8, 16), new THREE.MeshStandardMaterial({ color: 0x3a4440, metalness: 0.8, roughness: 0.3 }));
  drumLamp.rotation.x = Math.PI / 2;
  searchHead.add(drumLamp);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.33, 20), new THREE.MeshBasicMaterial({ color: 0xeaf4ff }));
  lens.position.z = 0.41;
  searchHead.add(lens);
  scene.add(searchHead);
  const searchLight = new THREE.SpotLight(0xdfeeff, 900, 40, 0.13, 0.4, 1.6);
  searchLight.position.copy(searchHead.position);
  scene.add(searchLight, searchLight.target);
  const beamGeo = new THREE.ConeGeometry(1, 1, 24, 1, true);
  beamGeo.translate(0, -0.5, 0);
  beamGeo.rotateX(-Math.PI / 2);
  const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0xbfd8ff, transparent: true, opacity: 0.07, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  beam.position.copy(searchHead.position);
  scene.add(beam);
  const searchlight = { light: searchLight, beam, head: searchHead, spot: new THREE.Vector3(0, 0, 14), angle: 0, off: 0 };

  // ---- state -------------------------------------------------------------
  const zoneDark = (zone: Zone): boolean => {
    for (const f of fuses) if (f.zone === zone) return f.off > 0;
    return false;
  };

  const world: World = {
    lamps, fuses, sprinklers, plants, orchid, bellJar, searchlight,
    lightAt(x, z) {
      let total = 0;
      for (const l of lamps) {
        if (l.level < 0.05) continue;
        const d = Math.hypot(l.x - x, l.z - z);
        if (d < 12) total += l.level * Math.pow(1 - d / 12, 1.3);
      }
      if (searchlight.off <= 0) {
        const d = Math.hypot(searchlight.spot.x - x, searchlight.spot.z - z);
        if (d < 3.4) total += 1.6 * (1 - d / 3.4) + 0.6;
      }
      return total;
    },
    zoneDark,
    cutFuse(index, seconds) {
      const f = fuses[index];
      f.off = seconds;
      if (f.zone === 'dome') searchlight.off = seconds;
    },
    resetFuse(index) {
      const f = fuses[index];
      f.off = 0;
      if (f.zone === 'dome') searchlight.off = 0;
    },
    reset() {
      for (const f of fuses) f.off = 0;
      searchlight.off = 0;
      for (const p of plants) { p.pods = 3; p.regrow = 0; }
      orchid.position.set(ORCHID.x, 1.1, ORCHID.z);
      orchid.rotation.set(0, 0, 0);
      orchid.scale.setScalar(1);
      scene.add(orchid);
      bellJar.position.set(ORCHID.x, 1.1, ORCHID.z);
      bellJar.rotation.set(0, 0, 0);
    },
    update(dt, time, pressure, particles, camera) {
      swayClock.value = time;
      // Lamps follow their fuses, with a flicker as they come and go.
      for (const f of fuses) {
        if (f.off > 0) f.off = Math.max(0, f.off - dt);
        f.lever.rotation.z += ((f.off > 0 ? -2.2 : 0) - f.lever.rotation.z) * Math.min(1, dt * 12);
        f.led.color.setHex(f.off > 0 ? (Math.floor(time * 4) % 2 === 0 ? 0xff4422 : 0x331108) : 0x66ff88);
      }
      if (searchlight.off > 0) searchlight.off = Math.max(0, searchlight.off - dt);
      for (const l of lamps) {
        const target = zoneDark(l.zone) ? 0 : 1;
        const before = l.level;
        l.level += (target - l.level) * Math.min(1, dt * (target > l.level ? 2.5 : 8));
        const flicker = target > 0 && before < 0.9 ? (Math.sin(time * 70) > 0 ? 1 : 0.3) : 1;
        const lvl = l.level * flicker * (0.97 + Math.sin(time * 9 + l.x) * 0.03);
        l.light.intensity = LAMP_POWER * lvl;
        l.bulb.emissiveIntensity = 0.05 + 3 * lvl;
        l.halo.material.opacity = 0.55 * lvl;
      }
      // The searchlight sweeps in a widening, narrowing spiral, faster as pressure rises.
      const sl = searchlight;
      const on = sl.off <= 0;
      sl.angle += dt * (0.32 + pressure * 0.22);
      const radius = 13 + Math.sin(time * 0.23) * 9;
      sl.spot.set(Math.cos(sl.angle) * radius, 0, Math.sin(sl.angle) * radius * 1.4);
      sl.light.target.position.copy(sl.spot);
      sl.light.intensity = on ? 900 : 0;
      sl.head.lookAt(sl.spot);
      sl.beam.visible = on;
      const len = sl.head.position.distanceTo(sl.spot);
      sl.beam.lookAt(sl.spot);
      sl.beam.scale.set(len * Math.tan(0.13) * 1.15, len * Math.tan(0.13) * 1.15, len);
      // Sprinklers run on cycles that come round faster as pressure rises.
      const cycle = 22 - pressure * 8;
      for (const sp of sprinklers) {
        const t = (time + sp.phase * 2) % cycle;
        sp.on = t < 6 + pressure * 2;
        const mat = sp.mist.material;
        if (mat instanceof THREE.MeshBasicMaterial) mat.opacity += ((sp.on ? 0.22 : 0) - mat.opacity) * Math.min(1, dt * 4);
        sp.head.rotation.y += dt * (sp.on ? 9 : 0);
        if (sp.on && camera.position.distanceTo(sp.head.position) < 45) {
          const n = low ? 3 : 7;
          for (let i = 0; i < n; i += 1) {
            const a = sp.head.rotation.y + (i / n) * Math.PI * 2 + Math.random() * 0.4;
            const speed = sp.r * (0.9 + Math.random() * 0.5);
            particles.emit({ x: sp.x, y: 0.6, z: sp.z, vx: Math.cos(a) * speed, vy: 2.6 + Math.random(), vz: Math.sin(a) * speed, life: 0.9, size: 0.07, r: 0.45, g: 0.6, b: 0.75, lift: -6, drag: 0.4 });
          }
        }
      }
      // Pods regrow slowly.
      for (const p of plants) {
        if (p.pods < 3) {
          p.regrow += dt;
          if (p.regrow > 18) { p.regrow = 0; p.pods += 1; }
        }
        p.pods3d.forEach((m, i) => {
          m.visible = i < p.pods;
          m.position.y = 1.25 + Math.sin(time * 1.6 + i * 2 + p.x) * 0.04;
        });
      }
      hatchGlow.material.opacity = 0.25 + Math.sin(time * 2) * 0.1;
      orchidHalo.material.opacity = 0.55 + Math.sin(time * 2.5) * 0.15;
      // Water shimmer in the fountain.
      if (Math.random() < dt * 20) {
        particles.emit({ x: (Math.random() - 0.5) * 0.4, y: 2.7, z: (Math.random() - 0.5) * 0.4, vx: (Math.random() - 0.5) * 2.2, vy: 1.2, vz: (Math.random() - 0.5) * 2.2, life: 0.9, size: 0.05, r: 0.35, g: 0.5, b: 0.6, lift: -7 });
      }
    },
  };
  return world;
}
