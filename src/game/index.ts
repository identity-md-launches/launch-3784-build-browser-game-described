// Glass House Heist.
//
// A thief slips into a vast Victorian glasshouse at night to steal a rare
// orchid from under its bell jar, then climbs out through a roof hatch. The
// night watch walks its rounds with lanterns; a searchlight sweeps the
// fountain dome; sprinklers and broken glass give you away. Cut the lights at
// the fuse boxes, hide in the foliage and throw seed pods as decoys. Caught
// three times, or still inside at dawn, and the run is over.
//
// This file is the rules of the run. The plan is in layout.ts, the house in
// world.ts, the watch in guards.ts, the people in figures.ts, sound in
// audio.ts and the drawing over the view in overlay.ts.
//
// The game has no items: items.json is an empty list, nothing asks kit.owns,
// and there is no resume() and no preview.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { buildAtmosphere } from './atmosphere';
import { createSound } from './audio';
import { animateCuttings, buildCuttings, resetCuttings } from './cuttings';
import { buildThief } from './figures';
import { Hound, type HoundEvents, type HoundState, type HoundTuning } from './hound';
import { Watch, type Guard, type GuardEvents, type Tuning } from './guards';
import { FUSES, GLASS, HALF_X, HALF_Z, HATCH, ORCHID, START, ZONE_NAMES, inBed, resolve, type Point } from './layout';
import { clearOverlay, drawOverlay, type GuardMark } from './overlay';
import { Particles } from './particles';
import { dressScene } from './surfaces';
import { glowTexture } from './textures';
import { buildWorld, FUSE_SECONDS } from './world';

type Stage = 'steal' | 'escape' | 'climbing' | 'done';

const RADIUS = 0.35;
const WALK = 3.6;
const SNEAK = 1.8;
const SPRINT = 6.2;
const GRAVITY = 14;
const POD_CAPACITY = 3;
const CATCHES_ALLOWED = 3;
const FUSE_HOLD = 1.2;
const ORCHID_HOLD = 2;
const CLIMB_HOLD = 1.4;
const CUTTING_HOLD = 0.9;
const HIDEOUT: Point = { x: -14.5, z: -24.5 };
/** The fuse box that powers the orchid house, and the alarm wire on the bell jar. */
const NORTH_FUSE = 2;
/** The house alarm: how roused the watch is. Each level makes them quicker and keener. */
const ALARM_NAMES = ['Calm', 'Uneasy', 'Roused', 'Lockdown'];
const ALARM_STEPS = [0.25, 0.55, 0.85];
const ORCHID_ALARM_FLOOR = 0.56;
const HOUND_WORDS: Record<HoundState, string> = { kennel: 'Chained', roam: 'Roaming', track: 'On your trail', bay: 'Barking', worry: 'After a pod', settle: 'Resting' };

interface Pod { mesh: THREE.Mesh; vx: number; vy: number; vz: number; live: boolean }
interface Decoy { sprite: THREE.Sprite; life: number }

function clock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 600);
  kit.renderer.toneMappingExposure = 1.1;

  const world = buildWorld(kit, scene);
  const particles = new Particles(kit.quality === 'low' ? 900 : 2200);
  scene.add(particles.points);
  const watch = new Watch(scene, kit.quality);
  const sound = createSound(kit);
  const thief = buildThief();
  thief.group.traverse((o) => { o.castShadow = true; });
  scene.add(thief.group);
  const glow = glowTexture(kit);
  const hound = new Hound(scene);
  const cuttings = buildCuttings(scene, glow);

  // The ring on the floor where a thrown pod will land.
  const aimMat = new THREE.MeshBasicMaterial({ color: 0xffc35a, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
  const aim = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.55, 32).rotateX(-Math.PI / 2), aimMat);
  aim.position.y = 0.05;
  scene.add(aim);
  // Thrown pods and the glow they leave.
  const podMat = new THREE.MeshStandardMaterial({ color: 0x7a5a20, emissive: 0xffa020, emissiveIntensity: 1.6 });
  const podGeo = new THREE.SphereGeometry(0.12, 10, 8);
  const pods: Pod[] = [];
  for (let i = 0; i < 4; i += 1) {
    const mesh = new THREE.Mesh(podGeo, podMat);
    mesh.visible = false;
    scene.add(mesh);
    pods.push({ mesh, vx: 0, vy: 0, vz: 0, live: false });
  }
  const decoys: Decoy[] = [];
  for (let i = 0; i < 4; i += 1) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb040, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    sprite.scale.setScalar(1.6);
    sprite.visible = false;
    scene.add(sprite);
    decoys.push({ sprite, life: 0 });
  }
  // A soft hand light around the thief so the player can always read the figure.
  const rim = new THREE.PointLight(0x8aaeff, 6.5, 5.5, 2);
  scene.add(rim);
  const atmosphere = buildAtmosphere(kit, scene, glow);
  // Every surface that came without a texture gets grain that suits it.
  dressScene(kit, scene);
  // Where each watchman's last footfall was, for the sound of the watch walking.
  const strides = new Map<Guard, { x: number; z: number; walked: number }>();
  let pantIn = 0;

  // ---- the run -------------------------------------------------------------
  const player = new THREE.Vector3(START.x, 0, START.z);
  const velocity = new THREE.Vector3();
  const focus = new THREE.Vector3(START.x, 1.4, START.z);
  const viewSize = new THREE.Vector2();
  const handAt = new THREE.Vector3();
  let facing = Math.PI;
  let camYaw = 0;
  let camPitch = 0.32;
  let shake = 0;

  let stage: Stage = 'steal';
  let hard = false;
  let tuning: Tuning = { walk: 1.7, run: 4.4, sight: 13, keen: 1.15 };
  let dawnAt = 480;
  let time = 0;
  let worldTime = 0;
  let score = 0;
  let progress = 0;
  let catches = 0;
  let timesSpotted = 0;
  let fusesCut = 0;
  let podsThrown = 0;
  let decoyed = 0;
  let podsHeld = 2;
  let breath = 1;
  let winded = false;
  let grace = 0;
  let caughtFlash = 0;
  let hold = 0;
  let holdKind = '';
  let holdIndex = -1;
  let promptFor = '';
  let climb = 0;
  let stepIn = 0;
  let crunchIn = 0;
  let splashIn = 0;
  let rustleIn = 0;
  let loiter = 0;
  let searchIn = 0;
  let visibility = 0;
  let exposure = 0;
  let over = false;
  let started = false;
  let checkpoint: Point = START;
  const pendingFix: Array<{ index: number; in: number }> = [];
  // Depth: the house alarm, the hound and the cuttings.
  let alarm = 0;
  let alarmLevel = 0;
  let alertFlash = 0;
  let houndAt = 80;
  let houndTuning: HoundTuning = { track: 3.9, nose: 3.6 };
  let houndDecoyed = 0;
  let barks = 0;
  let houndSaidIn = 0;
  let soaked = 0;
  let cuttingsTaken = 0;
  let hintAt = 0;

  /** The watch's tuning with the house alarm on top: a roused watch walks faster and sees sooner. */
  const roused = (): Tuning => ({
    walk: tuning.walk * (1 + alarm * 0.22),
    run: tuning.run * (1 + alarm * 0.1),
    sight: tuning.sight * (1 + alarm * 0.15),
    keen: tuning.keen * (1 + alarm * 0.6),
  });

  const levelOf = (a: number): number => (a >= ALARM_STEPS[2] ? 3 : a >= ALARM_STEPS[1] ? 2 : a >= ALARM_STEPS[0] ? 1 : 0);

  const raiseAlarm = (amount: number) => {
    if (over) return;
    alarm = Math.min(1, alarm + amount * (hard ? 1.3 : 1));
    const level = levelOf(alarm);
    if (level <= alarmLevel) return;
    alarmLevel = level;
    alertFlash = 1;
    sound.play('bell');
    if (level === 1) kit.hud.say('The watch is uneasy. They walk quicker now, and look harder.', 3.5);
    else if (level === 2) {
      const fourth = watch.guards[3];
      if (!fourth.active) watch.setActive(fourth, true);
      kit.hud.say(hound.loose ? 'The watch is roused. A fourth watchman takes the cross walk.' : 'The watch is roused. The hound is let loose, and a fourth watchman takes the cross walk.', 4.5);
      if (!hound.loose) { hound.release(); sound.play('howl'); }
    } else kit.hud.say('Lockdown! The whole watch is hunting. Lights cut now come back fast.', 4.5);
  };

  const houndEvents: HoundEvents = {
    bark(x: number, z: number) {
      barks += 1;
      sound.play('bark');
      if (!kit.reducedMotion) shake = Math.max(shake, 0.08);
      particles.burst(x + Math.sin(hound.facing) * 0.7, 0.85, z + Math.cos(hound.facing) * 0.7, 10, 1.4, 0.2, 0.08, 0.9, 0.9, 0.95);
      raiseAlarm(0.025);
      watch.hear(x, z, 18, events);
      if (houndSaidIn <= 0) {
        houndSaidIn = 6;
        kit.hud.say('The hound has found you, and every bark brings the watch. Throw a pod to pull it off, or soak your trail in a sprinkler.', 4.5);
      }
    },
    found() {
      sound.play('whine');
      if (houndSaidIn <= 0) { houndSaidIn = 6; kit.hud.say('The hound has your scent. Water washes it off; a pod pulls it away.', 3.5); }
    },
    lost() {
      if (houndSaidIn <= 0) { houndSaidIn = 4; kit.hud.say('The hound has lost your trail.', 2.5); }
    },
  };

  /** The hound's events on the title and end screens: it keeps moving, but nothing it does reaches the player. */
  const quietHound: HoundEvents = { bark() {}, found() {}, lost() {} };

  const useWord = (input: InputState): string => (input.device === 'touch' ? 'Hold Use' : input.device === 'gamepad' ? 'Hold X' : 'Hold E');

  const respawn = () => {
    player.set(checkpoint.x, 0, checkpoint.z);
    velocity.set(0, 0, 0);
    facing = checkpoint === START ? Math.PI : Math.PI / 2;
    camYaw = checkpoint === START ? 0 : -Math.PI / 2;
    grace = 3;
    loiter = 0;
    hold = 0;
  };

  const finish = (won: boolean, title: string, reason: string) => {
    over = true;
    stage = 'done';
    const results = [
      { label: 'Time inside', value: clock(time) },
      { label: 'Times caught', value: `${catches} of ${CATCHES_ALLOWED}` },
      { label: 'Rare cuttings', value: `${cuttingsTaken} of ${cuttings.length}` },
      { label: 'Times spotted', value: String(timesSpotted) },
      { label: 'Lights cut', value: String(fusesCut) },
      { label: 'Decoyed', value: `${decoyed} watch, hound ${houndDecoyed}` },
    ];
    const slot = hard ? 'bestFullWatch' : 'best';
    kit.store.set(slot, Math.max(Math.floor(score), Number(kit.store.get(slot)) || 0));
    sound.play(won ? 'win' : 'lose');
    kit.end({ won, title, reason, results });
  };

  const events: GuardEvents = {
    spotted(g: Guard) {
      timesSpotted += 1;
      sound.play('spotted');
      caughtFlash = Math.max(caughtFlash, 0.35);
      raiseAlarm(0.15);
      kit.hud.say(grace > 0 ? 'He is after you.' : 'Spotted! Run, break his line of sight, or hide.', 3);
      // He shouts: anyone close comes running.
      watch.hear(g.x, g.z, 16, events);
    },
    suspicious() { sound.play('huh'); },
    caught() {
      if (grace > 0 || over || stage === 'climbing') return;
      catches += 1;
      caughtFlash = 1;
      if (!kit.reducedMotion) shake = 0.4;
      sound.play('caught');
      particles.burst(player.x, 1.2, player.z, 30, 4, 0.8, 0.25, 1.6, 0.5, 0.3);
      if (catches >= CATCHES_ALLOWED) {
        finish(false, 'Caught red-handed', stage === 'steal'
          ? 'The night watch caught you a third time, before you ever reached the orchid.'
          : 'The night watch caught you a third time, orchid and all, short of the roof hatch.');
        return;
      }
      raiseAlarm(0.06);
      watch.calm();
      hound.calm();
      respawn();
      kit.hud.say(`Caught! You twisted free and fled back to ${checkpoint === START ? 'the south door' : 'the ferns in the orchid house'}. ${CATCHES_ALLOWED - catches} more and it is over.`, 5);
    },
    fixed(index: number) {
      if (world.fuses[index].off > 0) {
        world.resetFuse(index);
        sound.play('lightsOn');
        particles.burst(FUSES[index].x, 1.6, FUSES[index].z, 20, 2.5, 0.4, 0.08, 2, 2.2, 1.6);
        kit.hud.say(`The lights in the ${ZONE_NAMES[world.fuses[index].zone].toLowerCase()} are back on.`, 3);
      }
    },
  };

  /** The watch's events on the end screen: a light put right comes back on, but nothing is said or sounded. */
  const quietWatch: GuardEvents = {
    spotted() {},
    suspicious() {},
    caught() {},
    fixed(index: number) { if (world.fuses[index].off > 0) world.resetFuse(index); },
  };

  const noise = (x: number, z: number, radius: number) => watch.hear(x, z, radius, events);

  const throwPod = () => {
    const pod = pods.find((p) => !p.live);
    if (!pod) return;
    thief.throwPose();
    thief.hand.getWorldPosition(handAt);
    const fx = -Math.sin(camYaw);
    const fz = -Math.cos(camYaw);
    const flat = 15 - camPitch * 8;
    pod.vx = fx * flat;
    pod.vz = fz * flat;
    pod.vy = 5;
    pod.mesh.position.set(player.x + fx * 0.4, 1.6, player.z + fz * 0.4);
    pod.mesh.visible = true;
    pod.live = true;
    podsHeld -= 1;
    podsThrown += 1;
    sound.play('throw');
  };

  const landingPoint = (out: THREE.Vector3) => {
    const flat = 15 - camPitch * 8;
    const t = (5 + Math.sqrt(25 + 2 * GRAVITY * 1.6)) / GRAVITY;
    out.set(player.x - Math.sin(camYaw) * flat * t, 0.05, player.z - Math.cos(camYaw) * flat * t);
    out.x = Math.max(-HALF_X + 0.5, Math.min(HALF_X - 0.5, out.x));
    out.z = Math.max(-HALF_Z + 0.5, Math.min(HALF_Z - 0.5, out.z));
  };

  const updatePods = (dt: number) => {
    for (const pod of pods) {
      if (!pod.live) continue;
      pod.vy -= GRAVITY * dt;
      const m = pod.mesh.position;
      m.x += pod.vx * dt;
      m.y += pod.vy * dt;
      m.z += pod.vz * dt;
      if (Math.random() < 0.7) particles.emit({ x: m.x, y: m.y, z: m.z, vx: 0, vy: 0.2, vz: 0, life: 0.5, size: 0.06, r: 1.2, g: 0.7, b: 0.2 });
      if (Math.abs(m.x) > HALF_X - 0.4) { m.x = Math.sign(m.x) * (HALF_X - 0.4); pod.vx *= -0.3; }
      if (Math.abs(m.z) > HALF_Z - 0.4) { m.z = Math.sign(m.z) * (HALF_Z - 0.4); pod.vz *= -0.3; }
      if (m.y <= 0.1) {
        pod.live = false;
        pod.mesh.visible = false;
        sound.play('pop');
        particles.burst(m.x, 0.3, m.z, 40, 3.5, 0.9, 0.22, 2.2, 1.3, 0.3, 0.6);
        const decoy = decoys.find((d) => d.life <= 0);
        if (decoy) { decoy.life = 6; decoy.sprite.position.set(m.x, 0.4, m.z); decoy.sprite.visible = true; }
        if (over) continue;
        const drawn = noise(m.x, m.z, 15);
        if (drawn > 0) {
          decoyed += drawn;
          score += drawn * 40;
          kit.hud.say(drawn > 1 ? `${drawn} watchmen go to see what that was.` : 'A watchman goes to see what that was.', 2.5);
        }
        const chased = hound.state === 'track' || hound.state === 'bay';
        if (hound.pod(m.x, m.z)) {
          houndDecoyed += 1;
          score += chased ? 120 : 30;
          sound.play('whine');
          if (chased) { houndSaidIn = 5; kit.hud.say('The hound bounds off after the pod. It will worry at it a good while.', 3); }
        }
      }
    }
    for (const d of decoys) {
      if (d.life <= 0) continue;
      d.life -= dt;
      d.sprite.material.opacity = Math.min(1, d.life / 2) * (0.7 + Math.sin(worldTime * 8) * 0.2);
      if (d.life <= 0) d.sprite.visible = false;
    }
  };

  const placeCamera = (dt: number, snap: boolean, lift = 0) => {
    const target = new THREE.Vector3(player.x, 1.4 + lift, player.z);
    if (snap) focus.copy(target); else focus.lerp(target, 1 - Math.exp(-dt * 10));
    // On an upright phone the view is narrow: a longer, slightly higher boom keeps the thief in the
    // lower third and shows the path ahead.
    const upright = camera.aspect < 1;
    const distance = upright ? 8.5 : 6.4;
    const pitch = camPitch + (upright ? 0.08 : 0);
    const flat = Math.cos(pitch) * distance;
    const wantX = focus.x + Math.sin(camYaw) * flat;
    const wantZ = focus.z + Math.cos(camYaw) * flat;
    const x = Math.max(-HALF_X + 0.6, Math.min(HALF_X - 0.6, wantX));
    const z = Math.max(-HALF_Z + 0.6, Math.min(HALF_Z - 0.6, wantZ));
    // Against the glass the boom cannot reach back: rise by what it loses, so the camera looks down
    // over the thief instead of closing in on it.
    const lost = Math.hypot(wantX - x, wantZ - z);
    camera.position.set(x, Math.max(0.6, focus.y + Math.sin(pitch) * distance + lost * 0.6), z);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    camera.lookAt(focus.x, focus.y + (upright ? 1.1 : 0.5), focus.z);
  };

  /** How loud and where a sound at x, z is for the player: gain by distance, pan by bearing from the camera. */
  const placeSound = (x: number, z: number, reach: number): { gain: number; pan: number } => {
    const dx = x - camera.position.x;
    const dz = z - camera.position.z;
    const d = Math.max(0.5, Math.hypot(dx, dz));
    const fall = Math.max(0, 1 - Math.hypot(x - player.x, z - player.z) / reach);
    return { gain: fall * fall, pan: ((dx * Math.cos(camYaw) - dz * Math.sin(camYaw)) / d) * 0.85 };
  };

  /** The watch heard walking: boots on the flagstones, lanterns creaking, the hound panting when it is near. */
  const listen = (dt: number) => {
    for (const g of watch.guards) {
      if (!g.active) continue;
      let st = strides.get(g);
      if (!st) { st = { x: g.x, z: g.z, walked: 0 }; strides.set(g, st); }
      const moved = Math.hypot(g.x - st.x, g.z - st.z);
      st.x = g.x; st.z = g.z;
      if (moved > 2) { st.walked = 0; continue; }
      st.walked += moved;
      if (st.walked > 0.85) {
        st.walked = 0;
        const at = placeSound(g.x, g.z, 24);
        sound.play('guardStep', at.gain * (g.state === 'chase' ? 1 : 0.7), at.pan);
        if (Math.random() < 0.18) sound.play('creak', at.gain, at.pan);
      }
    }
    pantIn -= dt;
    if (hound.loose && pantIn <= 0) {
      pantIn = hound.state === 'track' || hound.state === 'bay' ? 0.38 : 0.6;
      const at = placeSound(hound.x, hound.z, 16);
      sound.play('pant', at.gain, at.pan);
    }
  };

  /** The guards' state as the overlay wants it. */
  const marks = (): GuardMark[] => {
    const list: GuardMark[] = watch.guards.filter((g) => g.active).map((g) => ({ x: g.x, z: g.z, suspicion: g.suspicion, chasing: g.state === 'chase' }));
    if (hound.state === 'track' || hound.state === 'bay') list.push({ x: hound.x, z: hound.z, suspicion: 1, chasing: hound.state === 'bay', hound: true });
    return list;
  };

  const pressure = (): number => Math.min(1, Math.max((stage === 'steal' ? 0 : 0.5) + time / dawnAt * 0.5, alarm * 0.85));

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number, speed: number, crouch: number) => {
    worldTime += dt;
    thief.group.position.set(player.x, player.y, player.z);
    thief.group.rotation.y = facing;
    thief.animate(dt, speed, crouch);
    thief.group.visible = !(grace > 0 && !over && !kit.reducedMotion && Math.floor(worldTime * 12) % 2 === 0);
    rim.position.set(player.x, player.y + 2.2, player.z);
    world.update(dt, worldTime, pressure(), particles, camera);
    animateCuttings(cuttings, dt, worldTime);
    updatePods(dt);
    // Once the hound is out, the thief's own trail shows as faint green motes, brightest where fresh.
    const trail = hound.scent.points;
    if (hound.loose && trail.length > 0 && Math.random() < dt * 14) {
      const sp = trail[Math.floor(Math.random() * trail.length)];
      const fresh = 1 - sp.age / hound.scent.life;
      particles.emit({ x: sp.x + (Math.random() - 0.5) * 0.4, y: 0.15, z: sp.z + (Math.random() - 0.5) * 0.4, vx: 0, vy: 0.25, vz: 0, life: 1.6, size: 0.07, r: 0.25 * fresh, g: 0.75 * fresh, b: 0.45 * fresh });
    }
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
    // Motes drifting in the warm air.
    if (Math.random() < dt * 8) {
      const a = Math.random() * Math.PI * 2;
      const r = 2 + Math.random() * 10;
      particles.emit({ x: player.x + Math.cos(a) * r, y: 0.4 + Math.random() * 3, z: player.z + Math.sin(a) * r, vx: 0.15, vy: 0.05, vz: 0.1, life: 4, size: 0.06, r: 0.35, g: 0.42, b: 0.35 });
    }
    atmosphere.update(dt, worldTime, world.lamps);
    const calm = kit.reducedMotion;
    const beat = Math.abs(Math.sin(alertFlash * Math.PI * 2));
    atmosphere.screen(over ? 0 : exposure, calm ? 0 : caughtFlash, calm ? 0 : beat * alertFlash, camera.aspect);
    // The dawn creeps up the sky.
    const dawn = Math.max(0, Math.min(1, (time / dawnAt - 0.55) / 0.45));
    const fog = scene.fog;
    if (fog instanceof THREE.FogExp2) fog.color.setRGB(0.043 + dawn * 0.12, 0.078 + dawn * 0.08, 0.125 + dawn * 0.06);
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  // A glint on wet glass under a lamp can be brighter than a half-float pixel holds. One such pixel
  // (infinite, or not a number) would be spread across the whole screen by the glow's widest blur and
  // wash the view out white. This pass caps every pixel and drops any that are not a number before the glow.
  const tame = new ShaderPass({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  vec3 rgb = clamp(c.rgb, 0.0, 24.0);
  if (any(isnan(c.rgb))) rgb = vec3(0.0);
  gl_FragColor = vec4(rgb, clamp(c.a, 0.0, 1.0));
}`,
  });
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(tame);
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.6, 0.92));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const landing = new THREE.Vector3();

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      hard = options.difficulty === 'watch';
      tuning = hard ? { walk: 2.0, run: 4.9, sight: 15, keen: 1.6 } : { walk: 1.7, run: 4.4, sight: 13, keen: 1.15 };
      dawnAt = hard ? 390 : 480;
      houndAt = hard ? 45 : 80;
      houndTuning = hard ? { track: 4.4, nose: 4.4 } : { track: 3.9, nose: 3.6 };
      hound.reset();
      hound.scent.life = hard ? 60 : 40;
      resetCuttings(cuttings);
      alarm = 0; alarmLevel = 0; alertFlash = 0; houndDecoyed = 0; barks = 0; houndSaidIn = 0; soaked = 0; cuttingsTaken = 0;
      hintAt = 0;
      stage = 'steal';
      checkpoint = START;
      time = 0; score = 0; progress = 0; catches = 0; timesSpotted = 0; fusesCut = 0; podsThrown = 0; decoyed = 0;
      podsHeld = 2; breath = 1; winded = false; caughtFlash = 0; hold = 0; holdKind = ''; holdIndex = -1; promptFor = '';
      climb = 0; loiter = 0; searchIn = 0; exposure = 0; visibility = 0;
      over = false;
      started = true;
      pendingFix.length = 0;
      world.reset();
      watch.reset(hard ? 4 : 3);
      particles.clear();
      for (const p of pods) { p.live = false; p.mesh.visible = false; }
      for (const d of decoys) { d.life = 0; d.sprite.visible = false; }
      respawn();
      grace = 0;
      placeCamera(0, true);
      const best = Number(kit.store.get(hard ? 'bestFullWatch' : 'best')) || 0;
      kit.hud.say(`A watchman is coming down the south hall. Get into the foliage.${best > 0 ? ` Best haul: ${best}.` : ''}`, 6);
    },
    update(dt: number, input: InputState) {
      time += dt;
      grace = Math.max(0, grace - dt);
      caughtFlash = Math.max(0, caughtFlash - dt * 1.5);
      alertFlash = Math.max(0, alertFlash - dt * 0.8);
      houndSaidIn = Math.max(0, houndSaidIn - dt);
      soaked = Math.max(0, soaked - dt);

      // The opening teaches by play: a few nudges, each only if the player has not found it already.
      if (hintAt === 0 && time > 16) {
        hintAt = 1;
        kit.hud.say('Sneak to move quietly. Broken glass and running sprinklers carry a long way.', 4);
      } else if (hintAt === 1 && time > 34) {
        hintAt = 2;
        if (world.fuses[NORTH_FUSE].off <= 0 && stage === 'steal') kit.hud.say('The bell jar is wired to the orchid house lights. Cut them at the fuse box on the west wall first.', 5);
      } else if (hintAt === 2 && time > houndAt - 8 && !hound.loose) {
        hintAt = 3;
        kit.hud.say('A dog whines in the dome. The head gardener is waking.', 3.5);
      }
      if (!hound.loose && time >= houndAt && stage !== 'climbing') {
        hound.release();
        sound.play('howl');
        kit.hud.say('The hound is off its chain. It follows your scent, not your light: foliage will not hide your trail.', 5);
      }

      // Look.
      camYaw -= input.look.x;
      camPitch = Math.max(0.05, Math.min(1.2, camPitch - input.look.y));

      // Move.
      const sneaking = input.held('secondary');
      const wantsSprint = input.held('dash') && !sneaking;
      const hidden = inBed(player.x, player.z);
      let wantX = -Math.sin(camYaw) * input.move.y + Math.cos(camYaw) * input.move.x;
      let wantZ = -Math.cos(camYaw) * input.move.y - Math.sin(camYaw) * input.move.x;
      const want = Math.min(1, Math.hypot(wantX, wantZ));
      const sprinting = wantsSprint && !winded && want > 0.3;
      if (sprinting) { breath = Math.max(0, breath - dt * 0.22); if (breath <= 0) winded = true; }
      else { breath = Math.min(1, breath + dt * 0.14); if (breath > 0.35) winded = false; }
      let top = sprinting ? SPRINT : sneaking ? SNEAK : WALK;
      if (hidden) top *= 0.72;
      if (stage === 'climbing') { wantX = 0; wantZ = 0; }
      if (holdKind !== '' && input.held('use')) { wantX *= 0.2; wantZ *= 0.2; }
      const ease = Math.min(1, dt * 11);
      velocity.x += (wantX * top - velocity.x) * ease;
      velocity.z += (wantZ * top - velocity.z) * ease;
      if (stage !== 'climbing') {
        player.x += velocity.x * dt;
        player.z += velocity.z * dt;
        resolve(player, RADIUS);
      }
      const speed = Math.hypot(velocity.x, velocity.z);
      if (speed > 0.3) {
        let turn = Math.atan2(velocity.x, velocity.z) - facing;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        facing += turn * Math.min(1, dt * 12);
      }

      // Noise: footsteps, broken glass, sprinkler splashes, rustling leaves.
      stepIn -= dt * speed;
      if (speed > 0.5 && stepIn <= 0) {
        stepIn = 0.75;
        if (!hidden) sound.play('step');
        if (sprinting) noise(player.x, player.z, 8.5);
        else if (!sneaking && speed > 2.5) noise(player.x, player.z, 2.6);
      }
      crunchIn -= dt;
      if (speed > 0.6 && crunchIn <= 0) {
        for (const g of GLASS) {
          if (Math.hypot(g.x - player.x, g.z - player.z) < g.r) {
            crunchIn = sneaking ? 0.9 : 0.45;
            sound.play('crunch');
            noise(player.x, player.z, sneaking ? 7 : sprinting ? 18 : 13);
            raiseAlarm(sneaking ? 0.005 : 0.02);
            particles.burst(player.x, 0.1, player.z, 8, 1.5, 0.3, 0.06, 1.4, 1.6, 1.9);
            break;
          }
        }
      }
      let inSpray = false;
      let spray = 0;
      for (const sp of world.sprinklers) {
        const d = Math.hypot(sp.x - player.x, sp.z - player.z);
        if (sp.on) spray = Math.max(spray, 1 - Math.min(1, d / 14));
        if (sp.on && d < sp.r) inSpray = true;
      }
      splashIn -= dt;
      if (inSpray && speed > 0.6 && splashIn <= 0) {
        splashIn = 0.5;
        sound.play('splash');
        noise(player.x, player.z, sneaking ? 4 : 8);
        particles.burst(player.x, 0.1, player.z, 10, 2, 0.4, 0.08, 0.5, 0.7, 0.9);
      }
      // Water washes scent: running sprinklers wet the floor round them, and a soaked thief leaves no trail for a while.
      for (const sp of world.sprinklers) if (sp.on) hound.scent.wash(sp.x, sp.z, sp.r + 0.6);
      if (inSpray) {
        if (soaked <= 0 && hound.loose) {
          const washed = hound.scent.wash(player.x, player.z, 14);
          if (washed > 3) {
            sound.play('wash');
            particles.burst(player.x, 1, player.z, 24, 1.6, 0.6, 0.1, 0.6, 1.4, 1.2);
            if (houndSaidIn <= 0 || hound.state === 'track' || hound.state === 'bay') { houndSaidIn = 5; kit.hud.say('Soaked through: the water has washed your trail away.', 3); }
          }
        }
        soaked = 7;
      }
      if (soaked <= 0 && stage !== 'climbing') hound.scent.drop(player.x, player.z);
      rustleIn -= dt;
      if (hidden && speed > 0.8 && rustleIn <= 0) { rustleIn = 0.5; sound.play('rustle'); if (sprinting) noise(player.x, player.z, 6); }

      // How visible the thief is.
      let vis = 0.24 + world.lightAt(player.x, player.z);
      if (stage !== 'steal') vis += 0.15; // the orchid glows
      if (sneaking) vis *= 0.75;
      if (sprinting) vis *= 1.35;
      if (inSpray) vis += 0.5;
      if (hidden) vis *= speed > 2.5 ? 0.45 : 0.15;
      visibility = vis;

      // Seed pods: refill at a pod plant, throw with primary.
      for (const plant of world.plants) {
        if (plant.pods > 0 && podsHeld < POD_CAPACITY && Math.hypot(plant.x - player.x, plant.z - player.z) < 1.3) {
          const take = Math.min(plant.pods, POD_CAPACITY - podsHeld);
          plant.pods -= take;
          plant.regrow = 0;
          podsHeld += take;
          sound.play('pickup');
          particles.burst(plant.x, 1.2, plant.z, 18, 1.6, 0.6, 0.1, 2.2, 1.4, 0.3, 0.4);
          kit.hud.say(`Picked ${take} seed pod${take > 1 ? 's' : ''}. Throw one to draw a watchman away.`, 3);
        }
      }
      if (input.pressed('primary') && stage !== 'climbing') {
        if (podsHeld > 0) throwPod(); else { sound.play('empty'); kit.hud.say('No seed pods. Brush past a glowing pod plant.', 2.5); }
      }
      landingPoint(landing);
      aim.visible = podsHeld > 0 && stage !== 'climbing';
      aim.position.set(landing.x, 0.05, landing.z);
      aimMat.opacity = 0.45 + Math.sin(worldTime * 5) * 0.15;

      // What can be worked from here.
      let kind = '';
      let index = -1;
      if (stage === 'steal' && Math.hypot(ORCHID.x - player.x, ORCHID.z - player.z) < 2.1) kind = 'orchid';
      else if (stage === 'escape' && Math.hypot(HATCH.x - player.x, HATCH.z - player.z) < 2.2) kind = 'hatch';
      else {
        FUSES.forEach((f, i) => {
          if (world.fuses[i].off <= 0 && Math.hypot(f.x - player.x, f.z - player.z) < 1.9) { kind = 'fuse'; index = i; }
        });
        cuttings.forEach((c, i) => {
          if (kind === '' && !c.taken && Math.hypot(c.x - player.x, c.z - player.z) < 1.5) { kind = 'cutting'; index = i; }
        });
      }
      // The bell jar is wired to the orchid house lights: with the power on, it will not lift.
      const wired = kind === 'orchid' && world.fuses[NORTH_FUSE].off <= 0;
      const wiredWords = 'The bell jar is wired to the orchid house lights. Cut them at the fuse box on the west wall first.';
      if (wired && input.pressed('use')) {
        sound.play('locked');
        hold = 0;
        kit.hud.say(wiredWords, 4);
      }
      if (stage === 'steal' && kind === '' && Math.hypot(HATCH.x - player.x, HATCH.z - player.z) < 2.2 && promptFor !== 'hatchEarly') {
        promptFor = 'hatchEarly';
        kit.hud.say('The roof hatch. Not without the orchid.', 2.5);
      }
      if (kind !== holdKind || index !== holdIndex) { holdKind = kind; holdIndex = index; hold = 0; }
      const prompt = `${kind}${index}`;
      if (kind !== '' && prompt !== promptFor) {
        promptFor = prompt;
        const word = useWord(input);
        if (wired) kit.hud.say(wiredWords, 4);
        else if (kind === 'orchid') kit.hud.say(`${word} to lift the bell jar and take the orchid`, 3);
        else if (kind === 'hatch') kit.hud.say(`${word} to climb out through the hatch`, 3);
        else if (kind === 'cutting') kit.hud.say(`${word} to take a cutting of the ${cuttings[index].name}`, 3);
        else kit.hud.say(`${word} to cut the lights in the ${ZONE_NAMES[FUSES[index].zone].toLowerCase()}`, 3);
      }
      if (kind === '' && promptFor !== 'hatchEarly') promptFor = '';
      const need = kind === 'orchid' ? ORCHID_HOLD : kind === 'hatch' ? CLIMB_HOLD : kind === 'cutting' ? CUTTING_HOLD : FUSE_HOLD;
      const working = kind !== '' && !wired && input.held('use') && stage !== 'climbing';
      if (working) {
        hold += dt;
        if (kind === 'orchid') world.bellJar.position.y = 1.1 + Math.min(1, hold / need) * 0.9;
        if (hold >= need) {
          hold = 0;
          if (kind === 'fuse') {
            world.cutFuse(index, FUSE_SECONDS);
            fusesCut += 1;
            score += 50;
            sound.play('fuse');
            particles.burst(FUSES[index].x, 1.6, FUSES[index].z, 30, 3, 0.5, 0.1, 2.5, 2.2, 1.2);
            pendingFix.push({ index, in: (hard ? 7 : 12) * (alarmLevel >= 3 ? 0.6 : 1 - alarm * 0.4) });
            raiseAlarm(0.06);
            kit.hud.say(`The ${ZONE_NAMES[FUSES[index].zone].toLowerCase()} goes dark${FUSES[index].zone === 'dome' ? ', searchlight and all' : ''}. Someone will come to fix it.`, 4);
          } else if (kind === 'orchid') {
            stage = 'escape';
            checkpoint = HIDEOUT;
            score += 1000;
            sound.play('orchid');
            sound.play('alarm');
            world.bellJar.position.y = 2.2;
            world.bellJar.rotation.z = 0.5;
            thief.pack.add(world.orchid);
            world.orchid.position.set(0, -0.2, 0);
            world.orchid.rotation.set(-0.3, 0, 0);
            world.orchid.scale.setScalar(0.7);
            const fourth = watch.guards[3];
            if (!fourth.active) { watch.setActive(fourth, true); }
            tuning = { walk: tuning.walk * 1.12, run: tuning.run * 1.08, sight: tuning.sight * 1.1, keen: tuning.keen * 1.15 };
            noise(ORCHID.x, ORCHID.z, 12);
            alertFlash = 1;
            alarm = Math.max(alarm, ORCHID_ALARM_FLOOR);
            alarmLevel = Math.max(alarmLevel, levelOf(alarm));
            hound.setOnTrail();
            particles.burst(ORCHID.x, 1.6, ORCHID.z, 60, 4, 1.2, 0.2, 2.2, 1.2, 2.6);
            kit.hud.say('The orchid is yours, the bell is ringing and the hound is on your trail. Get to the roof hatch on the east wall.', 6);
          } else if (kind === 'cutting') {
            const c = cuttings[index];
            c.taken = true;
            cuttingsTaken += 1;
            score += 300;
            sound.play('snip');
            const col = new THREE.Color(c.hue);
            particles.burst(c.x, 1.2, c.z, 36, 2.4, 0.8, 0.12, col.r * 2, col.g * 2, col.b * 2);
            kit.hud.say(cuttingsTaken === 1
              ? `A cutting of the ${c.name}, worth a fortune. But the sap clings: the hound will smell you from further off.`
              : `A cutting of the ${c.name}. ${cuttingsTaken} of ${cuttings.length}, and your scent grows stronger.`, 4.5);
          } else if (kind === 'hatch') {
            stage = 'climbing';
            climb = 0;
            sound.play('climb');
            sound.play('hatch');
            player.set(HATCH.x + 0.3, 0, HATCH.z);
            facing = Math.PI / 2;
          }
        }
      } else if (kind === 'orchid') {
        hold = Math.max(0, hold - dt * 2);
        world.bellJar.position.y = 1.1 + Math.min(1, hold / need) * 0.9;
      } else {
        hold = Math.max(0, hold - dt * 2);
      }

      // Lights that went out: a watchman comes to fix them after a while.
      for (let i = pendingFix.length - 1; i >= 0; i -= 1) {
        pendingFix[i].in -= dt;
        if (pendingFix[i].in <= 0) {
          const idx = pendingFix[i].index;
          pendingFix.splice(i, 1);
          if (world.fuses[idx].off > 0 && watch.sendToFix(idx)) sound.play('huh');
        }
      }

      // The searchlight: stand in its pool and the watch comes running.
      searchIn = Math.max(0, searchIn - dt);
      const sl = world.searchlight;
      if (sl.off <= 0 && searchIn <= 0 && grace <= 0 && stage !== 'climbing' && Math.hypot(sl.spot.x - player.x, sl.spot.z - player.z) < 3 && !(hidden && speed < 2.5)) {
        searchIn = 6;
        sound.play('searchlight');
        const near = watch.guards.filter((g) => g.active && g.state !== 'chase').sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z));
        near.slice(0, 2).forEach((g) => { g.state = 'investigate'; g.target.set(player.x, player.z); g.searchFor = 5; g.suspicion = Math.max(g.suspicion, 0.6); });
        kit.hud.say('The searchlight found you. Watchmen are on their way.', 3);
        raiseAlarm(0.08);
      }

      // Hanging about by the door draws the south watchman.
      if (Math.hypot(player.x - checkpoint.x, player.z - checkpoint.z) < 7) loiter += dt; else loiter = 0;
      if (loiter > 22) {
        loiter = 0;
        const g = watch.guards.filter((x) => x.active && x.state !== 'chase').sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z))[0];
        if (g) { g.state = 'investigate'; g.target.set(player.x, player.z); g.searchFor = 6; g.suspicion = Math.max(g.suspicion, 0.5); sound.play('huh'); }
      }

      const catchable = grace <= 0 && stage !== 'climbing' && !over;
      watch.update(dt, worldTime, { x: player.x, z: player.z, visibility, catchable }, roused(), events);
      if (over) { placeCamera(dt, false); animate(dt, 0, 0); return; }
      // The hound: each cutting carried makes the trail easier to find.
      hound.update(dt, worldTime, player.x, player.z, catchable, { track: houndTuning.track * (1 + alarm * 0.08), nose: houndTuning.nose + cuttingsTaken * 1.3 }, houndEvents);
      if (over) { placeCamera(dt, false); animate(dt, 0, 0); return; }

      // The house alarm settles slowly while nobody is after you, but never below what the theft set off.
      const hunted = hound.state === 'bay' || watch.guards.some((g) => g.active && g.state === 'chase');
      if (!hunted) {
        alarm = Math.max(stage === 'steal' ? 0 : ORCHID_ALARM_FLOOR, alarm - dt * (hard ? 0.0035 : 0.006));
        alarmLevel = Math.min(alarmLevel, Math.max(levelOf(alarm), stage === 'steal' ? 0 : 2));
      }

      // Climbing out.
      let lift = 0;
      if (stage === 'climbing') {
        climb += dt;
        player.y = Math.min(5.8, climb * 3.6);
        lift = player.y * 0.6;
        if (climb > 1.9) {
          progress = 1;
          score += Math.round(1500 + Math.max(0, dawnAt - time) * 3 + (CATCHES_ALLOWED - catches) * 400 + (timesSpotted === 0 ? 1000 : 0) + podsThrown * 10);
          if (hard) score = Math.round(score * 1.3);
          finish(true, 'Out through the roof', timesSpotted === 0
            ? 'You took the orchid and slipped out over the glass without a single watchman seeing you.'
            : 'You took the orchid from under the watch and slipped out over the glass before dawn.');
          return;
        }
      }

      // Dawn.
      if (time >= dawnAt && stage !== 'climbing') {
        finish(false, 'Dawn broke', 'The sun came up over the glass and the gardeners arrived with you still inside.');
        return;
      }

      // Progress never goes down.
      let now = 0;
      if (stage === 'steal') {
        const total = Math.hypot(START.x - ORCHID.x, START.z - ORCHID.z);
        now = 0.45 * Math.max(0, 1 - Math.hypot(player.x - ORCHID.x, player.z - ORCHID.z) / total);
      } else if (stage === 'escape') {
        const total = Math.hypot(ORCHID.x - HATCH.x, ORCHID.z - HATCH.z);
        now = 0.5 + 0.45 * Math.max(0, 1 - Math.hypot(player.x - HATCH.x, player.z - HATCH.z) / total);
      } else now = 0.97;
      progress = Math.max(progress, now);

      exposure = 0;
      for (const g of watch.guards) if (g.active) exposure = Math.max(exposure, g.state === 'chase' ? 1 : Math.min(1, g.suspicion));
      placeCamera(dt, false, lift);
      animate(dt, speed, sneaking ? 1 : 0);
      if (hound.state === 'bay') exposure = Math.max(exposure, 0.8);
      else if (hound.state === 'track') exposure = Math.max(exposure, 0.35);
      sound.update(dt, { tension: exposure, spray, alarm: stage !== 'steal' || alarmLevel >= 3, rain: atmosphere.rain });
      listen(dt);

      // The heads-up display.
      const hud = kit.hud;
      const powered = world.fuses[NORTH_FUSE].off <= 0;
      if (stage === 'steal') hud.objective(powered ? 'Cut the orchid house lights, then steal the orchid' : 'Lift the bell jar and steal the orchid');
      else hud.objective('Climb out through the roof hatch on the east wall');
      hud.meter('seen', 'Noticed', exposure);
      hud.meter('light', 'In the light', Math.min(1, visibility / 1.2));
      hud.meter('alarm', `Alarm: ${ALARM_NAMES[alarmLevel]}`, alarm);
      hud.meter('breath', 'Breath', breath < 0.99 ? breath : null);
      hud.counter('pods', 'Seed pods', `${podsHeld} / ${POD_CAPACITY}`);
      hud.counter('caught', 'Caught', `${catches} / ${CATCHES_ALLOWED}`);
      hud.counter('hound', 'Hound', hound.loose ? HOUND_WORDS[hound.state] : `Out in ${clock(houndAt - time)}`);
      hud.counter('cuttings', 'Cuttings', cuttingsTaken > 0 ? `${cuttingsTaken} / ${cuttings.length}` : null);
      hud.counter('dawn', 'Dawn in', clock(dawnAt - time));

      const north = FUSES[NORTH_FUSE];
      const goal = stage === 'steal'
        ? (powered ? { x: north.x - 1.2, y: 2.4, z: north.z, label: 'Fuse box' } : { x: ORCHID.x, y: 2.4, z: ORCHID.z, label: 'Orchid' })
        : { x: HATCH.x, y: 6.4, z: HATCH.z, label: 'Roof hatch' };
      const holdLabel = holdKind === 'orchid' ? 'Lifting the bell jar' : holdKind === 'hatch' ? 'Climbing' : holdKind === 'cutting' ? 'Taking a cutting' : 'Cutting the lights';
      drawOverlay(hud.canvas, hud.layout(), {
        camera, guards: marks(), goal: stage === 'climbing' ? null : goal, playerX: player.x, playerZ: player.z,
        exposure, caught: caughtFlash, alert: alertFlash, hold: working && hold > 0 ? { progress: hold / need, label: holdLabel } : null,
        reducedMotion: kit.reducedMotion, time: worldTime,
      });
    },
    idle(dt: number) {
      // Title and end screens: the watch keeps walking and the camera drifts round the thief.
      if (!(over && progress >= 1)) camYaw += dt * (started ? 0.1 : 0.06);
      caughtFlash = Math.max(0, caughtFlash - dt);
      velocity.set(0, 0, 0);
      watch.update(dt, worldTime, { x: player.x, z: player.z, visibility: 0, catchable: false }, tuning, over ? quietWatch : events);
      // After a run has ended the hound is not heard from: no bark, notice or alarm over the end screen.
      hound.update(dt, worldTime, player.x, player.z, false, houndTuning, quietHound);
      alertFlash = Math.max(0, alertFlash - dt);
      placeCamera(dt, false, player.y * 0.6);
      animate(dt, 0, 0);
      aim.visible = false;
      sound.update(dt, { tension: 0, spray: 0, alarm: false, rain: atmosphere.rain });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health: Math.max(0, (CATCHES_ALLOWED - catches) / CATCHES_ALLOWED),
        stats: {
          walkSpeed: WALK,
          sprintSpeed: SPRINT,
          sneakSpeed: SNEAK,
          podCapacity: POD_CAPACITY,
          podsHeld,
          catchesLeft: CATCHES_ALLOWED - catches,
          breath: Math.round(breath * 100) / 100,
          visibility: Math.round(visibility * 100) / 100,
          alarm: Math.round(alarm * 100) / 100,
          alarmLevel,
          houndLoose: hound.loose ? 1 : 0,
          houndNose: houndTuning.nose + cuttingsTaken * 1.3,
          cuttings: cuttingsTaken,
          scentPoints: hound.scent.points.length,
        },
      };
    },
  };
  camYaw = 0.6;
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Glass House Heist',
  tagline: 'Take the orchid. Leave by the roof.',
  briefing: 'Rain on the glass, lanterns on their rounds, and a rare orchid under a bell jar in the north house. Cut the lights, hide in the foliage and throw seed pods to pull the watch and the hound away. Take the orchid and climb out through the roof hatch before dawn; caught three times and the night is lost.',
  theme: { accent: '#c99bff', ink: '#eef2ea', surface: '#0b1214' },
  actions: { primary: 'Throw pod', secondary: 'Sneak', dash: 'Sprint', use: 'Use' },
  options: [
    { id: 'difficulty', label: 'Night', choices: [{ id: 'quiet', label: 'Quiet night' }, { id: 'watch', label: 'Full watch' }] },
  ],
  setup,
};
