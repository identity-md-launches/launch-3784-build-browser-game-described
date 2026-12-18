// What is drawn over the view on the kit's HUD canvas: a mark over each
// watchman who is suspicious (a filling "?" or a red "!"), arrows at the edge
// for those behind you, a marker for where to go next, the ring that fills
// while you work a fuse box, lift the bell jar or climb, and the dark edges of
// the screen that close in when you are exposed.
//
// Everything except the full-screen tint keeps inside the room the kit's own
// heads-up display leaves (hudroom.ts), in all three of the kit's layouts.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { keepClear } from './hudroom';

/** A watchman (or, with `hound`, the hound: `chasing` is baying, otherwise on the trail). */
export interface GuardMark { x: number; z: number; suspicion: number; chasing: boolean; hound?: boolean }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  guards: GuardMark[];
  goal: { x: number; y: number; z: number; label: string } | null;
  playerX: number;
  playerZ: number;
  /** 0 to 1: how exposed the thief is. */
  exposure: number;
  /** 1 just after being caught, falling to 0. */
  caught: number;
  /** 1 just after the house alarm rose a level, falling to 0. */
  alert: number;
  /** The hold ring, or null. */
  hold: { progress: number; label: string } | null;
  reducedMotion: boolean;
  time: number;
}

const p = new THREE.Vector3();
const FONT_MARK = '700 22px system-ui, -apple-system, Segoe UI, sans-serif';
const FONT_LABEL = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/** Projects a world point. Returns null behind the camera. */
function project(camera: THREE.PerspectiveCamera, x: number, y: number, z: number, w: number, h: number): { sx: number; sy: number; behind: boolean } {
  p.set(x, y, z).project(camera);
  const behind = p.z > 1;
  return { sx: (p.x * 0.5 + 0.5) * w, sy: (-p.y * 0.5 + 0.5) * h, behind };
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // The edges of the view darken as you are seen, and flash cold when caught.
  const corner = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  corner.addColorStop(0, 'rgba(0, 0, 0, 0)');
  corner.addColorStop(1, `rgba(${Math.round(60 * s.exposure)}, 8, 10, ${(0.45 + s.exposure * 0.25).toFixed(3)})`);
  ctx.fillStyle = corner;
  ctx.fillRect(0, 0, w, h);
  if (s.caught > 0.01 && !s.reducedMotion) {
    ctx.fillStyle = `rgba(200, 40, 30, ${(s.caught * 0.35).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }
  if (s.alert > 0.01 && !s.reducedMotion) {
    // The house alarm rising: an amber pulse at the edges, twice.
    const beat = Math.abs(Math.sin(s.alert * Math.PI * 2));
    const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.56);
    edge.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edge.addColorStop(1, `rgba(255, 150, 40, ${(beat * s.alert * 0.4).toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }

  const free = layout.free;
  const margin = 18;
  const left = free.left + margin;
  const right = free.right - margin;
  const top = free.top + margin;
  const bottom = free.bottom - margin;
  if (right - left < 40 || bottom - top < 40) return;

  ctx.save();
  keepClear(ctx, layout);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Where to go next.
  if (s.goal) {
    const g = project(s.camera, s.goal.x, s.goal.y, s.goal.z, w, h);
    let gx = g.sx;
    let gy = g.sy;
    if (g.behind) { gx = w - gx; gy = bottom; }
    gx = Math.max(left + 10, Math.min(right - 10, gx));
    gy = Math.max(top + 10, Math.min(bottom - 26, gy));
    const pulse = s.reducedMotion ? 1 : 0.85 + Math.sin(s.time * 3) * 0.15;
    ctx.fillStyle = `rgba(190, 140, 255, ${(0.9 * pulse).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(gx, gy - 9); ctx.lineTo(gx + 7, gy); ctx.lineTo(gx, gy + 9); ctx.lineTo(gx - 7, gy);
    ctx.closePath();
    ctx.fill();
    const dist = Math.round(Math.hypot(s.goal.x - s.playerX, s.goal.z - s.playerZ));
    ctx.font = FONT_LABEL;
    const text = `${s.goal.label} ${dist} m`;
    const tw = ctx.measureText(text).width;
    const lx = Math.max(left + tw / 2 + 4, Math.min(right - tw / 2 - 4, gx));
    ctx.fillStyle = 'rgba(8, 10, 16, 0.6)';
    ctx.fillRect(lx - tw / 2 - 6, gy + 13, tw + 12, 19);
    ctx.fillStyle = '#efe6ff';
    ctx.fillText(text, lx, gy + 23);
  }

  // The watchmen who are on to you.
  ctx.font = FONT_MARK;
  for (const g of s.guards) {
    if (g.suspicion < 0.08 && !g.chasing) continue;
    const at = project(s.camera, g.x, 2.6, g.z, w, h);
    const onScreen = !at.behind && at.sx > left && at.sx < right && at.sy > top && at.sy < bottom;
    const colour = g.hound ? (g.chasing ? '#ff9a40' : '#7fe8c8') : g.chasing ? '#ff5a4a' : '#ffd166';
    const glyph = g.hound ? (g.chasing ? '!!' : '~') : g.chasing ? '!' : '?';
    if (onScreen) {
      // A ring that fills with suspicion, around the mark.
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(10, 10, 14, 0.55)';
      ctx.beginPath();
      ctx.arc(at.sx, at.sy, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = colour;
      ctx.beginPath();
      ctx.arc(at.sx, at.sy, 15, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, g.chasing ? 1 : g.suspicion));
      ctx.stroke();
      ctx.fillStyle = colour;
      ctx.fillText(glyph, at.sx, at.sy + 1);
    } else {
      // An arrow at the edge of the free room pointing toward him.
      const bearing = Math.atan2(g.x - s.playerX, g.z - s.playerZ);
      const camDir = new THREE.Vector3();
      s.camera.getWorldDirection(camDir);
      const camBearing = Math.atan2(camDir.x, camDir.z);
      let rel = bearing - camBearing;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      const cx = (left + right) / 2;
      const cy = (top + bottom) / 2;
      const rx = (right - left) / 2 - 16;
      const ry = (bottom - top) / 2 - 16;
      const ax = cx - Math.sin(rel) * rx;
      const ay = cy - Math.cos(rel) * ry;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(-rel);
      ctx.fillStyle = colour;
      ctx.globalAlpha = 0.4 + 0.6 * Math.min(1, g.chasing ? 1 : g.suspicion);
      ctx.beginPath();
      ctx.moveTo(0, -12); ctx.lineTo(9, 6); ctx.lineTo(-9, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // The hold ring, a little above the centre.
  if (s.hold) {
    const cx = (left + right) / 2;
    const cy = Math.max(top + 30, Math.min(bottom - 40, h * 0.42));
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(10, 10, 14, 0.6)';
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#c99bff';
    ctx.beginPath();
    ctx.arc(cx, cy, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, s.hold.progress));
    ctx.stroke();
    ctx.font = FONT_LABEL;
    const tw = ctx.measureText(s.hold.label).width;
    ctx.fillStyle = 'rgba(8, 10, 16, 0.6)';
    ctx.fillRect(cx - tw / 2 - 6, cy + 32, tw + 12, 19);
    ctx.fillStyle = '#f2ecff';
    ctx.fillText(s.hold.label, cx, cy + 42);
  }
  ctx.restore();
}
