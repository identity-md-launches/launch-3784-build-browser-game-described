// All sound is made here from oscillators and noise: the night outside the
// glass (crickets, drips on the panes), a low pad that tightens when a
// watchman is on to you, a heartbeat, the hiss of sprinklers, and an effect for
// everything that happens. It all goes to the kit's output.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'step' | 'crunch' | 'splash' | 'rustle' | 'throw' | 'pop' | 'pickup' | 'empty' | 'fuse' | 'lightsOn'
  | 'huh' | 'spotted' | 'caught' | 'orchid' | 'alarm' | 'searchlight' | 'climb' | 'win' | 'lose'
  | 'bark' | 'howl' | 'whine' | 'snip' | 'wash' | 'bell' | 'locked'
  | 'guardStep' | 'pant' | 'creak' | 'hatch';

export interface SoundState {
  /** 0 to 1: how close a watchman is to seeing you. */
  tension: number;
  /** 0 to 1: how loud the nearest running sprinkler is. */
  spray: number;
  /** True once the orchid is taken: the pad moves up and quickens. */
  alarm: boolean;
  /** 0 to 1: how hard the rain drums on the glass. */
  rain: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** One effect. `gain` scales it (0 to 1, for distance); `pan` places it left (-1) to right (1). */
  play(name: SoundName, gain?: number, pan?: number): void;
}

const A = 110;
const note = (n: number): number => A * Math.pow(2, n / 12);
const CHORDS: number[][] = [[0, 7, 12, 15], [-4, 3, 8, 12], [-2, 5, 10, 14], [-5, 2, 7, 10]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.connect(out);

  // A generated room: decaying noise, long, like a glass hall.
  const seconds = 3.2;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  reverb.connect(wet).connect(out);
  const send = ctx.createGain();
  send.connect(reverb);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noiseBuffer.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  const noise = (loop: boolean): AudioBufferSourceNode => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    n.loop = loop;
    return n;
  };

  // ---- the bed -----------------------------------------------------------
  // Night air outside the glass.
  const airFilter = ctx.createBiquadFilter();
  airFilter.type = 'bandpass';
  airFilter.frequency.value = 600;
  airFilter.Q.value = 0.5;
  const air = ctx.createGain();
  air.gain.value = 0.05;
  const airSource = noise(true);
  airSource.connect(airFilter).connect(air).connect(dry);
  airSource.start();

  // Sprinkler hiss, louder near one that is running.
  const hissFilter = ctx.createBiquadFilter();
  hissFilter.type = 'highpass';
  hissFilter.frequency.value = 2500;
  const hiss = ctx.createGain();
  hiss.gain.value = 0;
  const hissSource = noise(true);
  hissSource.connect(hissFilter).connect(hiss).connect(dry);
  hiss.connect(send);
  hissSource.start();

  // The pad: four soft voices through a lowpass that opens with tension.
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 500;
  padFilter.Q.value = 2;
  const pad = ctx.createGain();
  pad.gain.value = 0.05;
  padFilter.connect(pad).connect(dry);
  pad.connect(send);
  const voices: OscillatorNode[] = [];
  for (let i = 0; i < 4; i += 1) {
    const o = ctx.createOscillator();
    o.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
    o.frequency.value = note(CHORDS[0][i]);
    o.detune.value = (i - 1.5) * 6;
    const g = ctx.createGain();
    g.gain.value = i % 2 === 0 ? 0.5 : 0.12;
    o.connect(g).connect(padFilter);
    o.start();
    voices.push(o);
  }
  // A low throb for danger.
  const throbOsc = ctx.createOscillator();
  throbOsc.type = 'sine';
  throbOsc.frequency.value = 55;
  const throb = ctx.createGain();
  throb.gain.value = 0;
  throbOsc.connect(throb).connect(dry);
  throbOsc.start();

  // ---- rain on the glass ---------------------------------------------------
  // A fine hiss of drops on the panes and a soft drumming on the vault.
  const rainHiss = ctx.createBiquadFilter();
  rainHiss.type = 'bandpass';
  rainHiss.frequency.value = 5200;
  rainHiss.Q.value = 0.35;
  const rainDrum = ctx.createBiquadFilter();
  rainDrum.type = 'lowpass';
  rainDrum.frequency.value = 420;
  const rainGain = ctx.createGain();
  rainGain.gain.value = 0;
  const drumGain = ctx.createGain();
  drumGain.gain.value = 0;
  const rainSource = noise(true);
  rainSource.connect(rainHiss).connect(rainGain).connect(dry);
  rainSource.connect(rainDrum).connect(drumGain).connect(dry);
  drumGain.connect(send);
  rainSource.start();

  // ---- one-shots ---------------------------------------------------------
  // Each effect plays into a bus of its own, so it can be quietened for distance and panned.
  let bus: AudioNode = dry;
  let busSend: AudioNode = send;
  const env = (gain: GainNode, at: number, attack: number, peak: number, decay: number) => {
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  };
  const tone = (type: OscillatorType, freq: number, to: number, at: number, attack: number, peak: number, decay: number, wetMix = 0.3) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (to !== freq) o.frequency.exponentialRampToValueAtTime(to, at + attack + decay);
    const g = ctx.createGain();
    env(g, at, attack, peak, decay);
    o.connect(g).connect(bus);
    if (wetMix > 0) { const s = ctx.createGain(); s.gain.value = wetMix; g.connect(s).connect(busSend); }
    o.start(at);
    o.stop(at + attack + decay + 0.05);
  };
  const burst = (filterType: BiquadFilterType, freq: number, q: number, at: number, attack: number, peak: number, decay: number, sweepTo = freq, wetMix = 0.2) => {
    const n = noise(false);
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(freq, at);
    if (sweepTo !== freq) f.frequency.exponentialRampToValueAtTime(sweepTo, at + attack + decay);
    f.Q.value = q;
    const g = ctx.createGain();
    env(g, at, attack, peak, decay);
    n.connect(f).connect(g).connect(bus);
    if (wetMix > 0) { const s = ctx.createGain(); s.gain.value = wetMix; g.connect(s).connect(busSend); }
    n.start(at, Math.random() * 1.5);
    n.stop(at + attack + decay + 0.05);
  };

  const play = (name: SoundName, gain = 1, pan = 0) => {
    if (gain < 0.01) return;
    const t = ctx.currentTime + 0.005;
    if (gain < 0.999 || pan !== 0) {
      const g = ctx.createGain();
      g.gain.value = gain;
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      g.connect(p).connect(dry);
      const sg = ctx.createGain();
      sg.gain.value = gain;
      sg.connect(send);
      bus = g;
      busSend = sg;
      // Let the bus go once the longest effect is over.
      setTimeout(() => { g.disconnect(); sg.disconnect(); p.disconnect(); }, 4000);
    } else { bus = dry; busSend = send; }
    voice(name, t);
    bus = dry;
    busSend = send;
  };

  const voice = (name: SoundName, t: number) => {
    switch (name) {
      case 'step':
        burst('lowpass', 500 + Math.random() * 200, 1, t, 0.005, 0.05, 0.07, 500, 0.05);
        break;
      case 'crunch':
        for (let i = 0; i < 6; i += 1) burst('highpass', 3000 + Math.random() * 3000, 2, t + i * 0.025 + Math.random() * 0.02, 0.002, 0.25, 0.05 + Math.random() * 0.06, 6000, 0.5);
        tone('sine', 4200, 3800, t, 0.002, 0.04, 0.4, 0.6);
        break;
      case 'splash':
        burst('bandpass', 1200, 0.8, t, 0.01, 0.16, 0.18, 500, 0.3);
        break;
      case 'rustle':
        burst('bandpass', 2400, 0.6, t, 0.03, 0.05, 0.22, 1600, 0.05);
        break;
      case 'throw':
        burst('bandpass', 900, 2, t, 0.02, 0.12, 0.2, 2400, 0.1);
        break;
      case 'pop':
        tone('sine', 380, 140, t, 0.003, 0.35, 0.18, 0.5);
        burst('bandpass', 1600, 1.5, t, 0.002, 0.25, 0.1, 800, 0.5);
        tone('triangle', 900, 700, t + 0.05, 0.003, 0.06, 0.25, 0.8);
        break;
      case 'pickup':
        tone('triangle', note(19), note(19), t, 0.005, 0.08, 0.18);
        tone('triangle', note(24), note(24), t + 0.07, 0.005, 0.08, 0.25);
        break;
      case 'empty':
        tone('square', 160, 120, t, 0.005, 0.04, 0.12, 0);
        break;
      case 'fuse':
        burst('lowpass', 900, 3, t, 0.002, 0.5, 0.12, 300, 0.4);
        tone('sawtooth', 120, 30, t + 0.05, 0.01, 0.12, 0.9, 0.3);
        for (let i = 0; i < 5; i += 1) burst('highpass', 5000, 1, t + 0.02 + Math.random() * 0.15, 0.001, 0.12, 0.03, 5000, 0.2);
        break;
      case 'lightsOn':
        tone('sawtooth', 50, 120, t, 0.2, 0.07, 0.8, 0.2);
        burst('highpass', 4000, 1, t + 0.1, 0.001, 0.1, 0.05, 4000, 0.3);
        break;
      case 'huh':
        tone('triangle', 196, 262, t, 0.03, 0.14, 0.3, 0.3);
        tone('sine', 98, 98, t, 0.02, 0.06, 0.3, 0);
        break;
      case 'spotted':
        tone('sawtooth', note(15), note(15), t, 0.01, 0.12, 0.6, 0.4);
        tone('sawtooth', note(16), note(16), t, 0.01, 0.1, 0.6, 0.4);
        tone('sine', 2200, 2600, t + 0.05, 0.02, 0.1, 0.5, 0.5); // a whistle
        tone('sine', 2200, 2600, t + 0.35, 0.02, 0.1, 0.5, 0.5);
        break;
      case 'caught':
        tone('square', 220, 60, t, 0.005, 0.2, 0.6, 0.4);
        burst('lowpass', 300, 1, t, 0.005, 0.5, 0.4, 100, 0.4);
        tone('sine', note(-12), note(-13), t + 0.1, 0.02, 0.25, 1.4, 0.6);
        break;
      case 'orchid':
        [0, 4, 7, 12, 16, 19].forEach((n, i) => tone('sine', note(24 + n), note(24 + n), t + i * 0.08, 0.005, 0.1, 1.2, 0.8));
        break;
      case 'alarm':
        for (let i = 0; i < 6; i += 1) {
          tone('square', 880, 880, t + i * 0.22, 0.005, 0.05, 0.16, 0.3);
          tone('square', 660, 660, t + i * 0.22 + 0.11, 0.005, 0.05, 0.1, 0.3);
        }
        break;
      case 'searchlight':
        tone('sawtooth', 300, 700, t, 0.3, 0.06, 0.5, 0.5);
        tone('sawtooth', 700, 300, t + 0.8, 0.05, 0.05, 0.6, 0.5);
        break;
      case 'climb':
        for (let i = 0; i < 4; i += 1) tone('triangle', 520 + i * 15, 500, t + i * 0.25, 0.002, 0.1, 0.15, 0.4);
        break;
      case 'bark':
        // A deep woof: a falling growl of filtered noise over a dropping tone.
        tone('sawtooth', 190 + Math.random() * 30, 95, t, 0.01, 0.2, 0.2, 0.6);
        burst('bandpass', 700, 1.4, t, 0.008, 0.45, 0.16, 300, 0.6);
        tone('square', 120, 80, t + 0.02, 0.01, 0.06, 0.15, 0.4);
        break;
      case 'howl':
        tone('sawtooth', 300, 520, t, 0.4, 0.07, 1.4, 0.8);
        tone('sine', 600, 1040, t, 0.4, 0.05, 1.4, 0.8);
        break;
      case 'whine':
        tone('sine', 900, 600, t, 0.05, 0.05, 0.5, 0.4);
        tone('sine', 820, 560, t + 0.35, 0.05, 0.04, 0.4, 0.4);
        break;
      case 'snip':
        burst('highpass', 5000, 3, t, 0.001, 0.3, 0.04, 5000, 0.2);
        burst('highpass', 4200, 3, t + 0.09, 0.001, 0.25, 0.05, 4200, 0.2);
        [7, 12, 19].forEach((n, i) => tone('sine', note(24 + n), note(24 + n), t + 0.12 + i * 0.07, 0.005, 0.07, 0.8, 0.8));
        break;
      case 'wash':
        burst('lowpass', 1800, 0.7, t, 0.05, 0.1, 0.5, 400, 0.4);
        tone('sine', 1400, 2200, t + 0.1, 0.02, 0.03, 0.3, 0.6);
        break;
      case 'bell':
        // The house bell: a struck, inharmonic clang, rung three times.
        for (let i = 0; i < 3; i += 1) {
          [1, 2.76, 5.4].forEach((m, k) => tone('sine', 440 * m, 440 * m, t + i * 0.5, 0.002, 0.12 / (k + 1), 1.2 - k * 0.3, 0.9));
        }
        break;
      case 'locked':
        tone('square', 220, 220, t, 0.003, 0.05, 0.08, 0);
        tone('square', 165, 165, t + 0.1, 0.003, 0.05, 0.14, 0);
        break;
      case 'guardStep':
        // A heavy boot on stone, and the creak of leather.
        burst('lowpass', 260 + Math.random() * 80, 1.2, t, 0.004, 0.22, 0.11, 140, 0.25);
        burst('bandpass', 1400, 2, t + 0.01, 0.002, 0.03, 0.05, 1400, 0.1);
        break;
      case 'pant':
        burst('bandpass', 900 + Math.random() * 200, 1.5, t, 0.03, 0.08, 0.12, 600, 0.1);
        burst('bandpass', 700, 1.5, t + 0.2, 0.03, 0.06, 0.12, 500, 0.1);
        break;
      case 'creak':
        // The lantern swinging on its bail.
        tone('sawtooth', 640 + Math.random() * 120, 560, t, 0.05, 0.015, 0.25, 0.4);
        break;
      case 'hatch':
        tone('square', 90, 60, t, 0.005, 0.1, 0.3, 0.5);
        burst('lowpass', 1800, 1, t, 0.002, 0.3, 0.4, 300, 0.6);
        [0, 7, 12].forEach((n, i) => tone('triangle', note(12 + n), note(12 + n), t + 0.15 + i * 0.1, 0.01, 0.06, 1, 0.7));
        break;
      case 'win':
        [0, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(12 + n), note(12 + n), t + i * 0.12, 0.01, 0.09, 1.6, 0.7));
        break;
      case 'lose':
        [12, 8, 5, 0].forEach((n, i) => tone('sawtooth', note(n), note(n - 0.3), t + i * 0.3, 0.02, 0.07, 0.9, 0.5));
        break;
    }
  };

  // ---- the bed over time --------------------------------------------------
  let chord = 0;
  let chordIn = 0;
  let cricketIn = 0;
  let dripIn = 0;
  let beatIn = 0;
  let tension = 0;
  let pluckIn = 3;
  // A slow music-box line over the pad: a few notes of a minor pentatonic, sparse when calm, busier in the alarm.
  const SCALE = [0, 3, 5, 7, 10, 12, 15, 17];
  let step = 0;

  return {
    play,
    update(dt, state) {
      const now = ctx.currentTime;
      tension += (state.tension - tension) * Math.min(1, dt * 3);
      chordIn -= dt;
      if (chordIn <= 0) {
        chordIn = state.alarm ? 4.5 : 8;
        chord = (chord + 1) % CHORDS.length;
        const lift = state.alarm ? 2 : 0;
        voices.forEach((o, i) => o.frequency.setTargetAtTime(note(CHORDS[chord][i] + lift), now, 0.9));
      }
      padFilter.frequency.setTargetAtTime(380 + tension * 1300 + (state.alarm ? 300 : 0), now, 0.2);
      pad.gain.setTargetAtTime(0.045 + tension * 0.03, now, 0.3);
      throb.gain.setTargetAtTime(tension * 0.09 * (0.5 + 0.5 * Math.sin(now * 9)), now, 0.03);
      hiss.gain.setTargetAtTime(state.spray * 0.09, now, 0.15);
      rainGain.gain.setTargetAtTime(0.012 + state.rain * 0.035, now, 0.8);
      drumGain.gain.setTargetAtTime(0.02 + state.rain * 0.05, now, 0.8);
      pluckIn -= dt;
      if (pluckIn <= 0) {
        pluckIn = state.alarm ? 0.55 : 1.4 + Math.random() * 1.2;
        if (Math.random() < (state.alarm ? 0.8 : 0.65)) {
          step = Math.max(0, Math.min(SCALE.length - 1, step + Math.floor(Math.random() * 5) - 2));
          const n = 24 + SCALE[step] + CHORDS[chord][0] + (state.alarm ? 2 : 0);
          tone('triangle', note(n), note(n), now, 0.004, 0.035 * (1 - tension * 0.5), 1.6, 0.9);
          tone('sine', note(n + 12), note(n + 12), now, 0.003, 0.012, 0.6, 0.9);
        }
      }
      // Crickets outside: short trills of a high tone.
      cricketIn -= dt;
      if (cricketIn <= 0) {
        cricketIn = 0.4 + Math.random() * 1.6;
        const f = 3800 + Math.random() * 900;
        const pulses = 3 + Math.floor(Math.random() * 4);
        for (let i = 0; i < pulses; i += 1) tone('sine', f, f, now + i * 0.045, 0.004, 0.012 * (1 - tension * 0.7), 0.03, 0.2);
      }
      // Drips on the glass.
      dripIn -= dt;
      if (dripIn <= 0) {
        dripIn = 0.6 + Math.random() * 2.4;
        const f = 900 + Math.random() * 1400;
        tone('sine', f, f * 0.5, now, 0.002, 0.03, 0.12, 0.8);
      }
      // A heartbeat when someone is close to seeing you.
      if (tension > 0.25) {
        beatIn -= dt;
        if (beatIn <= 0) {
          beatIn = 0.95 - tension * 0.45;
          tone('sine', 62, 45, now, 0.01, 0.12 * tension, 0.15, 0);
          tone('sine', 58, 42, now + 0.18, 0.01, 0.09 * tension, 0.15, 0);
        }
      }
    },
  };
}
