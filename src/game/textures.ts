// Every texture in the glasshouse is drawn here on canvases the kit hands out:
// worn flagstones, soil, brick, leaf cards, frosted glass grime, the night sky
// and the soft glows used for lamps and lanterns.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** A small seeded random, so the same house is drawn every time. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  return ctx;
}

/** Big worn flagstones with moss in the joints. */
export function flagstoneTexture(kit: Kit): THREE.CanvasTexture {
  const size = 512;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rand = seeded(11);
  ctx.fillStyle = '#2b3130';
  ctx.fillRect(0, 0, size, size);
  const cells = 4;
  const step = size / cells;
  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const shade = 70 + Math.floor(rand() * 30);
      ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade - 2})`;
      ctx.fillRect(x * step + 4, y * step + 4, step - 8, step - 8);
      for (let i = 0; i < 260; i += 1) {
        const v = Math.floor(rand() * 40) - 20;
        ctx.fillStyle = `rgba(${shade + v}, ${shade + v + 3}, ${shade + v - 4}, 0.35)`;
        ctx.fillRect(x * step + 4 + rand() * (step - 10), y * step + 4 + rand() * (step - 10), 2 + rand() * 6, 2 + rand() * 6);
      }
      if (rand() < 0.4) {
        ctx.strokeStyle = 'rgba(20, 24, 22, 0.6)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        let px = x * step + rand() * step;
        let py = y * step + 6;
        ctx.moveTo(px, py);
        for (let k = 0; k < 6; k += 1) { px += (rand() - 0.5) * 24; py += step / 7; ctx.lineTo(px, py); }
        ctx.stroke();
      }
    }
  }
  // Moss creeping along the joints.
  for (let i = 0; i < 900; i += 1) {
    const onX = rand() < 0.5;
    const line = Math.floor(rand() * cells) * step;
    const along = rand() * size;
    ctx.fillStyle = `rgba(${40 + rand() * 30}, ${80 + rand() * 50}, ${40 + rand() * 20}, ${0.25 + rand() * 0.4})`;
    const r = 1 + rand() * 4;
    ctx.beginPath();
    ctx.arc(onX ? line + (rand() - 0.5) * 10 : along, onX ? along : line + (rand() - 0.5) * 10, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas, true, true);
}

export function soilTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rand = seeded(23);
  ctx.fillStyle = '#2a1d14';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3000; i += 1) {
    const v = Math.floor(rand() * 40);
    ctx.fillStyle = `rgba(${40 + v}, ${28 + v * 0.7}, ${18 + v * 0.5}, 0.6)`;
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 3, 1 + rand() * 3);
  }
  return finish(canvas, true, true);
}

export function brickTexture(kit: Kit): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = kit.canvas2d(w, h);
  const ctx = context(canvas);
  const rand = seeded(5);
  ctx.fillStyle = '#3a2c27';
  ctx.fillRect(0, 0, w, h);
  const rows = 8;
  const bh = h / rows;
  for (let r = 0; r < rows; r += 1) {
    const offset = r % 2 === 0 ? 0 : 16;
    for (let x = -32 + offset; x < w; x += 32) {
      const s = 80 + rand() * 40;
      ctx.fillStyle = `rgb(${s + 30}, ${s * 0.55}, ${s * 0.45})`;
      ctx.fillRect(x + 1.5, r * bh + 1.5, 29, bh - 3);
    }
  }
  return finish(canvas, true, true);
}

/** A card of leaves on transparent ground, for crossed foliage quads. */
export function leafTexture(kit: Kit, seed: number, hue: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rand = seeded(seed);
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 26; i += 1) {
    const baseX = size / 2 + (rand() - 0.5) * 30;
    const baseY = size;
    const angle = -Math.PI / 2 + (rand() - 0.5) * 2.2;
    const length = 90 + rand() * 140;
    const width = 14 + rand() * 22;
    const tipX = baseX + Math.cos(angle) * length;
    const tipY = baseY + Math.sin(angle) * length;
    const midX = (baseX + tipX) / 2;
    const midY = (baseY + tipY) / 2;
    const nx = -Math.sin(angle) * width;
    const ny = Math.cos(angle) * width;
    const light = 22 + rand() * 22;
    ctx.fillStyle = `hsl(${hue + (rand() - 0.5) * 18}, ${45 + rand() * 25}%, ${light}%)`;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo(midX + nx, midY + ny, tipX, tipY);
    ctx.quadraticCurveTo(midX - nx, midY - ny, baseX, baseY);
    ctx.fill();
    ctx.strokeStyle = `hsla(${hue}, 40%, ${light + 18}%, 0.55)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
  }
  const texture = finish(canvas, false, true);
  texture.premultiplyAlpha = false;
  return texture;
}

/** Faint grime and streaks for the glass panes, used as an alpha map. */
export function grimeTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rand = seeded(77);
  ctx.fillStyle = 'rgb(40, 40, 40)';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 60; i += 1) {
    const x = rand() * size;
    const g = ctx.createLinearGradient(x, 0, x, size);
    g.addColorStop(0, 'rgba(120, 120, 120, 0)');
    g.addColorStop(1, `rgba(150, 150, 150, ${0.2 + rand() * 0.3})`);
    ctx.fillStyle = g;
    ctx.fillRect(x, rand() * size * 0.5, 1 + rand() * 4, size);
  }
  // Pane edges catch more grime.
  ctx.strokeStyle = 'rgba(170, 170, 170, 0.6)';
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, size, size);
  return finish(canvas, true, false);
}

/** A night sky: deep blue fading to a green-grey horizon, with stars. */
export function skyTexture(kit: Kit): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = kit.canvas2d(w, h);
  const ctx = context(canvas);
  const rand = seeded(3);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#02040b');
  g.addColorStop(0.45, '#0a1426');
  g.addColorStop(0.62, '#1a2a3a');
  g.addColorStop(1, '#05070a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i += 1) {
    const y = rand() * h * 0.6;
    const a = 0.25 + rand() * 0.75;
    ctx.fillStyle = `rgba(220, 230, 255, ${a * (1 - y / (h * 0.6))})`;
    const s = rand() < 0.05 ? 2 : 1;
    ctx.fillRect(rand() * w, y, s, s);
  }
  const texture = finish(canvas, false, true);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  return texture;
}

/** A soft round glow for sprites and halos. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.25, 'rgba(255, 255, 255, 0.45)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, false);
}
