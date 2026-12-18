// The night around and inside the glass: a soft rain that streaks down outside
// the panes, moths that circle the lit lamps and scatter when the
// lights die, koi turning in the fountain, moonbeams slanting through the panes
// and a low mist that drifts over the flagstones. Also the screen's own edge:
// a vignette drawn in the scene (not over the kit's display) that closes in as
// the thief is noticed, and flashes when caught or when the alarm rises.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { FOUNTAIN, HALF_X, HALF_Z, ROOF_RISE, WALL_HEIGHT } from './layout';
import { seeded } from './textures';
import type { Lamp } from './world';

const RAIN_VERTEX = `
attribute float aSpeed;
uniform float uTime;
uniform float uHalfX;
uniform float uHalfZ;
uniform float uWall;
uniform float uRise;
varying float vFade;
void main() {
  vec3 p = position;
  // The roof under this drop: the barrel vault inside the walls, the lawn outside.
  float inside = step(abs(p.x), uHalfX) * step(abs(p.z), uHalfZ + 0.3);
  float nx = clamp(p.x / uHalfX, -1.0, 1.0);
  float floorY = inside * (uWall + sqrt(max(0.0, 1.0 - nx * nx)) * uRise);
  float span = 34.0;
  float tail = p.y; // 0 for the head of a streak, the streak length for its tail
  float fall = mod(aSpeed * 40.0 - uTime * aSpeed, span);
  p.y = floorY + fall + tail;
  vFade = smoothstep(0.0, 2.0, fall) * (1.0 - fall / span);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const RAIN_FRAGMENT = `
uniform float uStrength;
varying float vFade;
void main() {
  gl_FragColor = vec4(vec3(0.55, 0.65, 0.8) * vFade * uStrength, 1.0);
}`;

const SCREEN_VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const SCREEN_FRAGMENT = `
uniform float uExposure;
uniform float uCaught;
uniform float uAlert;
uniform float uAspect;
varying vec2 vUv;
void main() {
  vec2 c = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = length(c) / length(vec2(uAspect, 1.0) * 0.5);
  float edge = smoothstep(0.45, 1.05, d);
  vec3 tint = mix(vec3(0.0), vec3(0.24, 0.02, 0.03), uExposure);
  float a = edge * (0.42 + uExposure * 0.3);
  vec3 col = tint;
  // Amber when the house alarm rises, red when caught.
  col = mix(col, vec3(1.0, 0.55, 0.12), uAlert * edge);
  a = max(a, uAlert * edge * 0.45);
  col = mix(col, vec3(0.8, 0.12, 0.08), uCaught);
  a = max(a, uCaught * (0.2 + edge * 0.35));
  gl_FragColor = vec4(col, a);
}`;

interface Moth { lamp: number; a: number; r: number; y: number; speed: number; x: number; z: number; py: number }
interface Koi { a: number; r: number; speed: number; mesh: THREE.Group; tail: THREE.Object3D }

export interface Atmosphere {
  update(dt: number, time: number, lamps: Lamp[]): void;
  /** The screen edge: exposure 0 to 1, caught and alert flashes 0 to 1. */
  screen(exposure: number, caught: number, alert: number, aspect: number): void;
  /** How hard the rain falls now, 0.3 to 1, for the sound. */
  readonly rain: number;
}

export function buildAtmosphere(kit: Kit, scene: THREE.Scene, glow: THREE.Texture): Atmosphere {
  const rand = seeded(91);
  const low = kit.quality === 'low';
  const high = kit.quality === 'high';

  // ---- rain ---------------------------------------------------------------
  const drops = low ? 1800 : high ? 6000 : 3800;
  const pos = new Float32Array(drops * 6);
  const speed = new Float32Array(drops * 2);
  for (let i = 0; i < drops; i += 1) {
    // Only outside the walls: seen through the side glass it reads as rain beyond the panes, never indoors.
    let x = 0;
    let z = 0;
    do {
      x = (rand() - 0.5) * (HALF_X * 2 + 70);
      z = (rand() - 0.5) * (HALF_Z * 2 + 70);
    } while (Math.abs(x) < HALF_X + 1.5 && Math.abs(z) < HALF_Z + 1.5);
    const len = 0.5 + rand() * 0.5;
    pos.set([x, 0, z, x + 0.06, len, z + 0.03], i * 6);
    const s = 13 + rand() * 6;
    speed[i * 2] = s; speed[i * 2 + 1] = s;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  rainGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
  const rainMat = new THREE.ShaderMaterial({
    vertexShader: RAIN_VERTEX,
    fragmentShader: RAIN_FRAGMENT,
    uniforms: {
      uTime: { value: 0 }, uHalfX: { value: HALF_X }, uHalfZ: { value: HALF_Z }, uWall: { value: WALL_HEIGHT }, uRise: { value: ROOF_RISE }, uStrength: { value: 0.5 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.frustumCulled = false;
  scene.add(rain);

  // ---- moths round the lamps ----------------------------------------------
  const wing = new THREE.BufferGeometry();
  wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.07, 0, 0.04, -0.05, 0, -0.04, 0, 0, 0, 0.07, 0, 0.04, 0.05, 0, -0.04], 3));
  wing.computeVertexNormals();
  const mothMat = new THREE.MeshStandardMaterial({ color: 0xd8c8a8, emissive: 0x6a5030, emissiveIntensity: 0.6, side: THREE.DoubleSide, roughness: 0.9 });
  const perLamp = low ? 3 : 6;
  const moths: Moth[] = [];
  for (let l = 0; l < 8; l += 1) {
    for (let i = 0; i < perLamp; i += 1) moths.push({ lamp: l, a: rand() * Math.PI * 2, r: 0.4 + rand() * 0.7, y: (rand() - 0.5) * 0.8, speed: 2 + rand() * 3, x: 0, z: 0, py: 6 });
  }
  const mothMesh = new THREE.InstancedMesh(wing, mothMat, moths.length);
  mothMesh.frustumCulled = false;
  scene.add(mothMesh);

  // ---- koi in the fountain ------------------------------------------------
  const koi: Koi[] = [];
  const koiColours = [0xff7a30, 0xf2efe6, 0xff5020, 0xe8d070];
  for (let i = 0; i < 5; i += 1) {
    const mesh = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({ color: koiColours[i % koiColours.length], roughness: 0.35, metalness: 0.1, emissive: koiColours[i % koiColours.length], emissiveIntensity: 0.08 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 6), skin);
    body.scale.set(0.8, 0.45, 2.2);
    mesh.add(body);
    const tail = new THREE.Group();
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 4), skin);
    fin.rotation.x = -Math.PI / 2;
    fin.scale.set(1, 1, 0.25);
    fin.position.z = -0.1;
    tail.add(fin);
    tail.position.z = -0.24;
    mesh.add(tail);
    mesh.position.y = 0.48;
    scene.add(mesh);
    koi.push({ a: rand() * Math.PI * 2, r: 1.4 + rand() * 1.6, speed: 0.25 + rand() * 0.25, mesh, tail });
  }

  // ---- moonbeams through the glass ----------------------------------------
  const beamCanvas = kit.canvas2d(64, 256);
  const bc = beamCanvas.getContext('2d');
  if (bc) {
    const g = bc.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(255,255,255,0.0)');
    g.addColorStop(0.2, 'rgba(255,255,255,0.8)');
    g.addColorStop(1, 'rgba(255,255,255,0.0)');
    bc.fillStyle = g;
    bc.fillRect(0, 0, 64, 256);
    const side = bc.createLinearGradient(0, 0, 64, 0);
    side.addColorStop(0, 'rgba(0,0,0,1)');
    side.addColorStop(0.5, 'rgba(0,0,0,0)');
    side.addColorStop(1, 'rgba(0,0,0,1)');
    bc.globalCompositeOperation = 'destination-out';
    bc.fillStyle = side;
    bc.fillRect(0, 0, 64, 256);
  }
  const beamTex = new THREE.CanvasTexture(beamCanvas);
  const beams: THREE.Mesh[] = [];
  const beamCount = low ? 4 : 9;
  for (let i = 0; i < beamCount; i += 1) {
    const mat = new THREE.MeshBasicMaterial({ map: beamTex, color: 0x6f8cc8, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.2 + rand() * 1.5, 16), mat);
    const x = -16 + rand() * 30;
    const z = -40 + (i / beamCount) * 80 + rand() * 6;
    beam.position.set(x, 6.5, z);
    // Slanted along the moonlight, which comes from the west.
    beam.rotation.set(0, Math.PI / 2 + (rand() - 0.5) * 0.3, -0.55);
    scene.add(beam);
    beams.push(beam);
  }

  // ---- low mist -----------------------------------------------------------
  const mistCanvas = kit.canvas2d(128, 128);
  const mc = mistCanvas.getContext('2d');
  if (mc) {
    const mr = seeded(5);
    for (let i = 0; i < 26; i += 1) {
      const x = 24 + mr() * 80; const y = 24 + mr() * 80; const r = 14 + mr() * 26;
      const g = mc.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      mc.fillStyle = g;
      mc.fillRect(0, 0, 128, 128);
    }
  }
  const mistTex = new THREE.CanvasTexture(mistCanvas);
  const mists: Array<{ mesh: THREE.Mesh; vx: number; vz: number }> = [];
  const mistCount = low ? 6 : high ? 18 : 12;
  for (let i = 0; i < mistCount; i += 1) {
    const mat = new THREE.MeshBasicMaterial({ map: mistTex, color: 0x5a7090, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = rand() * Math.PI * 2;
    mesh.position.set((rand() - 0.5) * HALF_X * 1.8, 0.35 + rand() * 0.4, (rand() - 0.5) * HALF_Z * 1.8);
    mesh.renderOrder = 2;
    scene.add(mesh);
    mists.push({ mesh, vx: 0.15 + rand() * 0.2, vz: (rand() - 0.5) * 0.15 });
  }

  // ---- the screen edge ----------------------------------------------------
  const screenMat = new THREE.ShaderMaterial({
    vertexShader: SCREEN_VERTEX,
    fragmentShader: SCREEN_FRAGMENT,
    uniforms: { uExposure: { value: 0 }, uCaught: { value: 0 }, uAlert: { value: 0 }, uAspect: { value: 16 / 9 } },
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const screenQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), screenMat);
  screenQuad.frustumCulled = false;
  screenQuad.renderOrder = 1000;
  scene.add(screenQuad);

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const one = new THREE.Vector3(1, 1, 1);
  const at = new THREE.Vector3();
  let strength = 0.6;

  return {
    get rain() { return strength; },
    update(dt, time, lamps) {
      // The rain comes and goes in long swells.
      strength = 0.55 + 0.3 * Math.sin(time * 0.05) + 0.15 * Math.sin(time * 0.17);
      rainMat.uniforms.uTime.value = time;
      rainMat.uniforms.uStrength.value = 0.35 + strength * 0.35;
      // Moths circle a lit lamp; with the lamp out they drift and fall away slowly.
      moths.forEach((m, i) => {
        const lamp = lamps[m.lamp % lamps.length];
        const lit = lamp.level;
        m.a += dt * m.speed * (0.6 + lit);
        const r = m.r * (lit > 0.3 ? 1 : 2.4);
        const tx = lamp.x + Math.cos(m.a) * r;
        const tz = lamp.z + Math.sin(m.a * 1.3) * r;
        const ty = lit > 0.3 ? 5.9 + m.y + Math.sin(time * 5 + i) * 0.15 : 3.5 + m.y + Math.sin(time * 0.7 + i) * 0.6;
        const k = Math.min(1, dt * (lit > 0.3 ? 6 : 0.8));
        m.x += (tx - m.x) * k; m.z += (tz - m.z) * k; m.py += (ty - m.py) * k;
        const flap = Math.sin(time * 38 + i * 1.7);
        e.set(flap * 0.9, m.a + Math.PI / 2, 0);
        q.setFromEuler(e);
        m4.compose(at.set(m.x, m.py, m.z), q, one);
        mothMesh.setMatrixAt(i, m4);
      });
      mothMesh.instanceMatrix.needsUpdate = true;
      // Koi.
      for (const k of koi) {
        k.a += dt * k.speed;
        const r = k.r + Math.sin(time * 0.3 + k.r) * 0.3;
        const x = FOUNTAIN.x + Math.cos(k.a) * Math.min(r, FOUNTAIN.r - 0.4);
        const z = FOUNTAIN.z + Math.sin(k.a) * Math.min(r, FOUNTAIN.r - 0.4);
        k.mesh.position.set(x, 0.47 + Math.sin(time * 1.3 + k.r) * 0.02, z);
        k.mesh.rotation.y = -k.a;
        k.tail.rotation.y = Math.sin(time * 7 + k.r * 3) * 0.5;
      }
      // Moonbeams breathe as cloud passes, and dim with heavier rain.
      beams.forEach((b, i) => {
        const mat = b.material;
        if (mat instanceof THREE.MeshBasicMaterial) mat.opacity = (0.08 + 0.06 * Math.sin(time * 0.21 + i * 1.9)) * (1.3 - strength * 0.6);
      });
      for (const m of mists) {
        m.mesh.position.x += m.vx * dt;
        m.mesh.position.z += m.vz * dt;
        m.mesh.rotation.z += dt * 0.02;
        if (m.mesh.position.x > HALF_X) m.mesh.position.x = -HALF_X;
        if (Math.abs(m.mesh.position.z) > HALF_Z) m.vz = -m.vz;
      }
    },
    screen(exposure, caught, alert, aspect) {
      screenMat.uniforms.uExposure.value = exposure;
      screenMat.uniforms.uCaught.value = caught;
      screenMat.uniforms.uAlert.value = alert;
      screenMat.uniforms.uAspect.value = aspect;
    },
  };
}
