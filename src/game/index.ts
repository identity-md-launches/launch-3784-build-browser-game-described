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
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { buildThief } from './figures';
import { Watch, type Guard, type GuardEvents, type Tuning } from './guards';
import { FUSES, GLASS, HALF_X, HALF_Z, HATCH, ORCHID, START, ZONE_NAMES, inBed, resolve, type Point } from './layout';
import { clearOverlay, drawOverlay, type GuardMark } from './overlay';
import { Particles } from './particles';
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
const HIDEOUT: Point = { x: -14.5, z: -24.5 };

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
  const rim = new THREE.PointLight(0x7aa0ff, 4, 5, 2);
  scene.add(rim);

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
      { label: 'Times spotted', value: String(timesSpotted) },
      { label: 'Lights cut', value: String(fusesCut) },
      { label: 'Guards decoyed', value: String(decoyed) },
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
      watch.calm();
      respawn();
      kit.hud.say(`Caught! You twisted free and fled back to ${checkpoint === START ? 'the south door' : 'the ferns in the orchid house'}. ${CATCHES_ALLOWED - catches} more and it is over.`, 5);
    },
    fixed(index: number) {
      if (world.fuses[index].off > 0) {
        world.resetFuse(index);
        sound.play('lightsOn');
        kit.hud.say(`The lights in the ${ZONE_NAMES[world.fuses[index].zone].toLowerCase()} are back on.`, 3);
      }
    },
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
    const distance = 6.4;
    const flat = Math.cos(camPitch) * distance;
    camera.position.set(focus.x + Math.sin(camYaw) * flat, focus.y + Math.sin(camPitch) * distance, focus.z + Math.cos(camYaw) * flat);
    camera.position.x = Math.max(-HALF_X + 0.6, Math.min(HALF_X - 0.6, camera.position.x));
    camera.position.z = Math.max(-HALF_Z + 0.6, Math.min(HALF_Z - 0.6, camera.position.z));
    camera.position.y = Math.max(0.6, camera.position.y);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    camera.lookAt(focus.x, focus.y + 0.5, focus.z);
  };

  /** The guards' state as the overlay wants it. */
  const marks = (): GuardMark[] => watch.guards.filter((g) => g.active).map((g) => ({ x: g.x, z: g.z, suspicion: g.suspicion, chasing: g.state === 'chase' }));

  const pressure = (): number => Math.min(1, (stage === 'steal' ? 0 : 0.5) + time / dawnAt * 0.5);

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number, speed: number, crouch: number) => {
    worldTime += dt;
    thief.group.position.set(player.x, player.y, player.z);
    thief.group.rotation.y = facing;
    thief.animate(dt, speed, crouch);
    thief.group.visible = !(grace > 0 && !over && !kit.reducedMotion && Math.floor(worldTime * 12) % 2 === 0);
    rim.position.set(player.x, player.y + 2.2, player.z);
    world.update(dt, worldTime, pressure(), particles, camera);
    updatePods(dt);
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
    // Motes drifting in the warm air.
    if (Math.random() < dt * 8) {
      const a = Math.random() * Math.PI * 2;
      const r = 2 + Math.random() * 10;
      particles.emit({ x: player.x + Math.cos(a) * r, y: 0.4 + Math.random() * 3, z: player.z + Math.sin(a) * r, vx: 0.15, vy: 0.05, vz: 0.1, life: 4, size: 0.06, r: 0.35, g: 0.42, b: 0.35 });
    }
    // The dawn creeps up the sky.
    const dawn = Math.max(0, Math.min(1, (time / dawnAt - 0.55) / 0.45));
    const fog = scene.fog;
    if (fog instanceof THREE.FogExp2) fog.color.setRGB(0.043 + dawn * 0.12, 0.078 + dawn * 0.08, 0.125 + dawn * 0.06);
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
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
        if (kind === 'orchid') kit.hud.say(`${word} to lift the bell jar and take the orchid`, 3);
        else if (kind === 'hatch') kit.hud.say(`${word} to climb out through the hatch`, 3);
        else kit.hud.say(`${word} to cut the lights in the ${ZONE_NAMES[FUSES[index].zone].toLowerCase()}`, 3);
      }
      if (kind === '' && promptFor !== 'hatchEarly') promptFor = '';
      const need = kind === 'orchid' ? ORCHID_HOLD : kind === 'hatch' ? CLIMB_HOLD : FUSE_HOLD;
      const working = kind !== '' && input.held('use') && stage !== 'climbing';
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
            pendingFix.push({ index, in: hard ? 4 : 6 });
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
            kit.hud.say('The orchid is yours, and the alarm bell is ringing. Get to the roof hatch on the east wall.', 6);
          } else if (kind === 'hatch') {
            stage = 'climbing';
            climb = 0;
            sound.play('climb');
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
      }

      // Hanging about by the door draws the south watchman.
      if (Math.hypot(player.x - checkpoint.x, player.z - checkpoint.z) < 7) loiter += dt; else loiter = 0;
      if (loiter > 22) {
        loiter = 0;
        const g = watch.guards.filter((x) => x.active && x.state !== 'chase').sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z))[0];
        if (g) { g.state = 'investigate'; g.target.set(player.x, player.z); g.searchFor = 6; g.suspicion = Math.max(g.suspicion, 0.5); sound.play('huh'); }
      }

      watch.update(dt, worldTime, { x: player.x, z: player.z, visibility, catchable: grace <= 0 && stage !== 'climbing' && !over }, tuning, events);
      if (over) { placeCamera(dt, false); animate(dt, 0, 0); return; }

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
      sound.update(dt, { tension: exposure, spray, alarm: stage !== 'steal' });

      // The heads-up display.
      const hud = kit.hud;
      if (stage === 'steal') hud.objective('Steal the orchid from the north house');
      else hud.objective('Climb out through the roof hatch on the east wall');
      hud.meter('seen', 'Noticed', exposure);
      hud.meter('light', 'In the light', Math.min(1, visibility / 1.2));
      hud.meter('breath', 'Breath', breath);
      hud.counter('pods', 'Seed pods', `${podsHeld} / ${POD_CAPACITY}`);
      hud.counter('caught', 'Caught', `${catches} / ${CATCHES_ALLOWED}`);
      hud.counter('dawn', 'Dawn in', clock(dawnAt - time));

      const goal = stage === 'steal'
        ? { x: ORCHID.x, y: 2.4, z: ORCHID.z, label: 'Orchid' }
        : { x: HATCH.x, y: 6.4, z: HATCH.z, label: 'Roof hatch' };
      const holdLabel = holdKind === 'orchid' ? 'Lifting the bell jar' : holdKind === 'hatch' ? 'Climbing' : 'Cutting the lights';
      drawOverlay(hud.canvas, hud.layout(), {
        camera, guards: marks(), goal: stage === 'climbing' ? null : goal, playerX: player.x, playerZ: player.z,
        exposure, caught: caughtFlash, hold: working && hold > 0 ? { progress: hold / need, label: holdLabel } : null,
        reducedMotion: kit.reducedMotion, time: worldTime,
      });
    },
    idle(dt: number) {
      // Title and end screens: the watch keeps walking and the camera drifts round the thief.
      if (!(over && progress >= 1)) camYaw += dt * (started ? 0.1 : 0.06);
      caughtFlash = Math.max(0, caughtFlash - dt);
      velocity.set(0, 0, 0);
      watch.update(dt, worldTime, { x: player.x, z: player.z, visibility: 0, catchable: false }, tuning, events);
      placeCamera(dt, false, player.y * 0.6);
      animate(dt, 0, 0);
      aim.visible = false;
      sound.update(dt, { tension: 0, spray: 0, alarm: false });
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
  tagline: 'Steal a rare orchid from a guarded glasshouse at night',
  briefing: 'A rare orchid sits under a bell jar in the north house of a vast glasshouse. The night watch walks its rounds with lanterns. Cut the lights, hide in the foliage, throw seed pods as decoys, and climb out through the roof hatch before dawn.',
  theme: { accent: '#c99bff', ink: '#eef2ea', surface: '#0b1214' },
  actions: { primary: 'Throw pod', secondary: 'Sneak', dash: 'Sprint', use: 'Use' },
  options: [
    { id: 'difficulty', label: 'Night', choices: [{ id: 'quiet', label: 'Quiet night' }, { id: 'watch', label: 'Full watch' }] },
  ],
  setup,
};
