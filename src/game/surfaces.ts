// Surface detail for everything that is not drawn with a texture of its own:
// wood grain for benches, the kennel and palm trunks, a clay glaze for pots,
// scratched and rust-flecked paint for iron, a weave for cloth and a coat for
// the hound. Each is a near-white canvas so it keeps the material's own colour
// and only adds grain, plus a matching bump map so light rakes across it.
//
// `dressScene` runs once after the house is built and gives every standard
// material that still has no map the surface that fits it, so nothing in the
// glasshouse is a flat, untextured placeholder.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seeded } from './textures';

export type SurfaceKind = 'wood' | 'bark' | 'clay' | 'metal' | 'cloth' | 'fur' | 'stone' | 'leaf';

export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; bumpScale: number }

function ctxOf(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  return ctx;
}

function toTexture(canvas: HTMLCanvasElement, colour: boolean): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** Draws one kind of surface as a grey height field; the colour map is the same field lifted toward white. */
function paint(ctx: CanvasRenderingContext2D, size: number, kind: SurfaceKind, rand: () => number): void {
  ctx.fillStyle = 'rgb(200, 200, 200)';
  ctx.fillRect(0, 0, size, size);
  if (kind === 'wood' || kind === 'bark') {
    // Long grain lines with knots; bark is coarser and split.
    const lines = kind === 'wood' ? 70 : 40;
    for (let i = 0; i < lines; i += 1) {
      const x0 = rand() * size;
      const v = kind === 'wood' ? 140 + rand() * 90 : 90 + rand() * 120;
      ctx.strokeStyle = `rgba(${v}, ${v}, ${v}, ${0.35 + rand() * 0.4})`;
      ctx.lineWidth = kind === 'wood' ? 1 + rand() * 2.5 : 2 + rand() * 6;
      ctx.beginPath();
      let x = x0;
      ctx.moveTo(x, 0);
      for (let y = 0; y <= size; y += 16) { x += (rand() - 0.5) * (kind === 'wood' ? 3 : 8); ctx.lineTo(x, y); }
      ctx.stroke();
    }
    const knots = kind === 'wood' ? 4 : 10;
    for (let i = 0; i < knots; i += 1) {
      const kx = rand() * size; const ky = rand() * size;
      for (let r = 10; r > 1; r -= 2) {
        const v = 110 + r * 8;
        ctx.strokeStyle = `rgba(${v}, ${v}, ${v}, 0.5)`;
        ctx.beginPath();
        ctx.ellipse(kx, ky, r * 0.6, r * 1.6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else if (kind === 'clay' || kind === 'stone') {
    for (let i = 0; i < 2400; i += 1) {
      const v = 150 + rand() * 105;
      ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.35)`;
      const r = kind === 'clay' ? 1 + rand() * 3 : 1 + rand() * 5;
      ctx.fillRect(rand() * size, rand() * size, r, r);
    }
    // Throwing rings on clay, veins in stone.
    ctx.lineWidth = 1;
    for (let i = 0; i < (kind === 'clay' ? 30 : 8); i += 1) {
      const y = rand() * size;
      ctx.strokeStyle = `rgba(120, 120, 120, ${0.2 + rand() * 0.25})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      if (kind === 'clay') ctx.lineTo(size, y);
      else { let px = 0; let py = y; for (let k = 0; k < 8; k += 1) { px += size / 8; py += (rand() - 0.5) * 30; ctx.lineTo(px, py); } }
      ctx.stroke();
    }
  } else if (kind === 'metal') {
    // Paint worn to bare iron at scratches, with flecks of rust.
    for (let i = 0; i < 220; i += 1) {
      const v = 150 + rand() * 105;
      ctx.strokeStyle = `rgba(${v}, ${v}, ${v}, 0.5)`;
      ctx.lineWidth = 0.6 + rand();
      const x = rand() * size; const y = rand() * size; const a = rand() * Math.PI;
      const l = 6 + rand() * 30;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
    for (let i = 0; i < 160; i += 1) {
      const v = 90 + rand() * 60;
      ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.45)`;
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 1 + rand() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'cloth') {
    for (let y = 0; y < size; y += 4) {
      for (let x = 0; x < size; x += 4) {
        const v = ((x + y) / 4) % 2 === 0 ? 215 : 175;
        ctx.fillStyle = `rgb(${v + rand() * 25}, ${v + rand() * 25}, ${v + rand() * 25})`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
    for (let i = 0; i < 40; i += 1) {
      ctx.fillStyle = `rgba(120, 120, 120, ${0.1 + rand() * 0.2})`;
      ctx.fillRect(rand() * size, rand() * size, 10 + rand() * 40, 8 + rand() * 30);
    }
  } else if (kind === 'fur') {
    for (let i = 0; i < 2600; i += 1) {
      const v = 120 + rand() * 135;
      ctx.strokeStyle = `rgba(${v}, ${v}, ${v}, 0.55)`;
      ctx.lineWidth = 1;
      const x = rand() * size; const y = rand() * size;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 3, y + 4 + rand() * 6); ctx.stroke();
    }
  } else {
    // Leaf: veins running out from a midrib.
    ctx.strokeStyle = 'rgba(240, 240, 240, 0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size); ctx.stroke();
    ctx.lineWidth = 1.2;
    for (let y = 8; y < size; y += 14) {
      ctx.beginPath(); ctx.moveTo(size / 2, y); ctx.lineTo(0, y - 30); ctx.moveTo(size / 2, y); ctx.lineTo(size, y - 30); ctx.stroke();
    }
    for (let i = 0; i < 800; i += 1) {
      const v = 160 + rand() * 80;
      ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.25)`;
      ctx.fillRect(rand() * size, rand() * size, 2, 2);
    }
  }
}

const cache = new Map<SurfaceKind, Surface>();

/** The surface of this kind, drawn once and shared. */
export function surface(kit: Kit, kind: SurfaceKind): Surface {
  const have = cache.get(kind);
  if (have) return have;
  const size = 256;
  const seed = ['wood', 'bark', 'clay', 'metal', 'cloth', 'fur', 'stone', 'leaf'].indexOf(kind) * 97 + 13;
  const bumpCanvas = kit.canvas2d(size, size);
  paint(ctxOf(bumpCanvas), size, kind, seeded(seed));
  // The colour map: the same field, lifted so the material's colour shows through with grain on it.
  const colourCanvas = kit.canvas2d(size, size);
  const c = ctxOf(colourCanvas);
  paint(c, size, kind, seeded(seed));
  c.globalAlpha = kind === 'metal' ? 0.45 : kind === 'cloth' ? 0.5 : 0.3;
  c.fillStyle = '#ffffff';
  c.fillRect(0, 0, size, size);
  c.globalAlpha = 1;
  if (kind === 'metal') {
    // Rust in the colour only.
    const rand = seeded(seed + 1);
    for (let i = 0; i < 70; i += 1) {
      c.fillStyle = `rgba(${150 + rand() * 60}, ${70 + rand() * 30}, 30, ${0.15 + rand() * 0.25})`;
      c.beginPath();
      c.arc(rand() * size, rand() * size, 2 + rand() * 7, 0, Math.PI * 2);
      c.fill();
    }
  }
  const made: Surface = {
    map: toTexture(colourCanvas, true),
    bump: toTexture(bumpCanvas, false),
    bumpScale: kind === 'bark' ? 3 : kind === 'metal' ? 0.8 : kind === 'cloth' ? 1.2 : 1.5,
  };
  cache.set(kind, made);
  return made;
}

/** Puts a surface on a material, tiled `repeat` times. Materials that share a surface share its textures, so the repeat is per kind. */
export function applySurface(kit: Kit, material: THREE.MeshStandardMaterial, kind: SurfaceKind): void {
  const s = surface(kit, kind);
  material.map = s.map;
  material.bumpMap = s.bump;
  material.bumpScale = s.bumpScale;
  material.needsUpdate = true;
}

/** Which surface suits a material that came without one, judged by how it was set up. */
function guess(m: THREE.MeshStandardMaterial): SurfaceKind {
  if (m.metalness >= 0.5) return 'metal';
  const c = m.color;
  const warm = c.r > c.b * 1.4;
  if (m.roughness >= 0.88) return warm && c.r < 0.45 ? 'fur' : 'cloth';
  if (warm && c.r > 0.3) return 'clay';
  if (c.g > c.r && c.g > c.b) return 'leaf';
  return 'stone';
}

/**
 * Gives every opaque standard material in the scene that has no map a fitting
 * surface. Glowing and see-through materials (lamps, glass, the orchid's petals)
 * are left as they are.
 */
export function dressScene(kit: Kit, root: THREE.Object3D): number {
  const seen = new Set<THREE.Material>();
  let dressed = 0;
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const list: THREE.Material[] = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of list) {
      if (seen.has(m)) continue;
      seen.add(m);
      if (!(m instanceof THREE.MeshStandardMaterial)) continue;
      if (m.map || m.transparent || m.alphaMap) continue;
      if (m.emissiveIntensity > 0.5 && (m.emissive.r + m.emissive.g + m.emissive.b) > 0.3) continue;
      applySurface(kit, m, guess(m));
      dressed += 1;
    }
  });
  return dressed;
}
