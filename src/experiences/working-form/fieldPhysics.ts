import { createFootprint, resolveTagContacts } from './tagCollisions.ts';
import type { TagFootprint } from './tagCollisions.ts';

// Floating motion with rigid silhouette contacts. World units and seconds.
// Keep tuning together: the longer spring return is intentional scene motion,
// independent of the site's short UI transition tokens.
export const fieldMotion = {
  cameraZ: 11,
  maxStep: 1 / 120,
  maxFrame: 0.05,
  returnSpring: 2.6,
  drag: 1.35,
  angularSpring: 7,
  angularDrag: 2.8,
  pointerRadius: 2.5,
  pointerPush: 12,
  pointerFlow: 4.2,
  maxPointerSpeed: 18,
  maxSpeed: 7,
  maxSpin: 2.2,
  travel: 2.8,
} as const;

interface Vector { x: number; y: number; z: number }
export interface FieldPointer { x: number; y: number; hover: boolean; depthShift?: number }
export interface FieldTile extends Vector {
  rx: number; ry: number; rz: number; phase: number; scale: number;
}
export interface FieldBody {
  position: Vector; velocity: Vector; rotation: Vector; spin: Vector;
  force: Vector; torque: Vector;
}
export interface FieldState {
  tiles: FieldTile[]; bodies: FieldBody[]; time: number;
  pointer: FieldPointer; footprints: TagFootprint[];
}
const vector = (): Vector => ({ x: 0, y: 0, z: 0 });
const seed = (n: number) => {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const clamp = (n: number, limit: number) => Math.max(-limit, Math.min(limit, n));

export function createField(): FieldState {
  const tiles = Array.from({ length: 28 }, (_, i) => ({
    x: (i % 7 - 3) * 2.05 + (seed(i + 1) - 0.5) * 0.7,
    y: (Math.floor(i / 7) - 1.5) * 1.8 + (seed(i + 30) - 0.5) * 0.4,
    z: (seed(i + 60) - 0.5) * 2.7,
    rx: (seed(i + 90) - 0.5) * 0.7,
    ry: (seed(i + 120) - 0.5) * 0.9,
    rz: (seed(i + 150) - 0.5) * 0.9,
    phase: seed(i + 180) * Math.PI * 2,
    scale: 0.9 + seed(i + 210) * 0.6,
  }));
  const field: FieldState = {
    tiles, time: 0, pointer: { x: 0, y: 0, hover: false },
    footprints: tiles.map(tile => createFootprint(tile.scale)),
    bodies: tiles.map(tile => ({
      position: { x: tile.x, y: tile.y, z: tile.z },
      rotation: { x: tile.rx, y: tile.ry, z: tile.rz },
      velocity: vector(), spin: vector(), force: vector(), torque: vector(),
    })),
  };
  // Resolve the original overlapping layout before the first visible frame.
  resolveTagContacts(field.bodies, field.footprints, fieldMotion.cameraZ, 0, 40, false);
  return field;
}

function limitLength(v: Vector, max: number) {
  const length = Math.hypot(v.x, v.y, v.z);
  if (length > max) {
    const factor = max / length;
    v.x *= factor; v.y *= factor; v.z *= factor;
  }
}

export function advanceField(field: FieldState, delta: number, pointer: FieldPointer) {
  if (!Number.isFinite(delta) || delta <= 0) return;
  // Suspension must not advance idle phases or inject a huge physics step.
  const elapsed = Math.min(delta, fieldMotion.maxFrame);
  const steps = Math.ceil(elapsed / fieldMotion.maxStep);
  const dt = elapsed / steps;
  const previous = field.pointer;
  const continuous = pointer.hover && previous.hover;
  let vx = continuous ? (pointer.x - previous.x) / elapsed : 0;
  let vy = continuous ? (pointer.y - previous.y) / elapsed : 0;
  const speed = Math.hypot(vx, vy);
  const speedRatio = Math.min(1, fieldMotion.maxPointerSpeed / Math.max(speed, 0.001));
  vx *= speedRatio; vy *= speedRatio;

  for (let step = 0; step < steps; step++) {
    field.time += dt;
    const t = field.time;
    const fraction = (step + 1) / steps;
    const px = continuous ? previous.x + (pointer.x - previous.x) * fraction : pointer.x;
    const py = continuous ? previous.y + (pointer.y - previous.y) * fraction : pointer.y;

    field.bodies.forEach((body, i) => {
      const tile = field.tiles[i];
      const { position: p, velocity: v, rotation: r, spin, force: f, torque } = body;
      const phase = tile.phase;
      // Different periods and phases create a current, rather than a synchronized bob.
      const targetX = tile.x + Math.sin(t * 0.68 + phase) * 0.46;
      const targetY = tile.y + Math.sin(t * 0.83 + phase * 1.3) * 0.38;
      const targetZ = tile.z + Math.sin(t * 0.59 + phase) * 0.3;
      f.x = (targetX - p.x) * fieldMotion.returnSpring;
      f.y = (targetY - p.y) * fieldMotion.returnSpring;
      f.z = (targetZ - p.z) * fieldMotion.returnSpring;
      torque.x = (tile.rx + Math.sin(t * 0.61 + phase) * 0.19 - r.x) * fieldMotion.angularSpring;
      torque.y = (tile.ry + Math.cos(t * 0.53 + phase) * 0.23 - r.y) * fieldMotion.angularSpring;
      torque.z = (tile.rz + Math.sin(t * 0.72 + phase) * 0.16 - r.z) * fieldMotion.angularSpring;

      if (pointer.hover) {
        // Project the pointer onto this tag's depth, not every tag onto z=0.
        const perspective = (fieldMotion.cameraZ - p.z + (pointer.depthShift ?? 0)) / fieldMotion.cameraZ;
        let dx = p.x - px * perspective, dy = p.y - py * perspective;
        const distance = Math.hypot(dx, dy);
        const falloff = Math.max(0, 1 - distance / fieldMotion.pointerRadius);
        const influence = falloff * falloff;
        if (distance < 0.001) { dx = Math.cos(phase) * 0.01; dy = Math.sin(phase) * 0.01; }
        const normal = Math.max(Math.hypot(dx, dy), 0.01);
        // Held pointer parts the field; a sweep also carries the tags along its path.
        f.x += influence * (dx / normal * fieldMotion.pointerPush + vx * fieldMotion.pointerFlow);
        f.y += influence * (dy / normal * fieldMotion.pointerPush + vy * fieldMotion.pointerFlow);
        f.z -= influence * (3 + Math.hypot(vx, vy) * 0.28);
        torque.x += influence * (-vy * 0.65 - dy * 2);
        torque.y += influence * (vx * 0.65 + dx * 2);
        torque.z += influence * (dx * vy - dy * vx) * 0.5;
      }
      // Progressive tether keeps repeated swipes from emptying the field.
      const ox = p.x - tile.x, oy = p.y - tile.y, oz = p.z - tile.z;
      const travel = Math.hypot(ox, oy, oz);
      if (travel > 1.5) {
        const tension = (travel - 1.5) * 8 / travel;
        f.x -= ox * tension; f.y -= oy * tension; f.z -= oz * tension;
      }
      // Larger tags have more inertia.
      const mass = tile.scale * tile.scale;
      f.x /= mass; f.y /= mass; f.z /= mass;
      spin.x *= Math.exp(-fieldMotion.angularDrag * dt);
      spin.y *= Math.exp(-fieldMotion.angularDrag * dt);
      spin.z *= Math.exp(-fieldMotion.angularDrag * dt);
      v.x *= Math.exp(-fieldMotion.drag * dt);
      v.y *= Math.exp(-fieldMotion.drag * dt);
      v.z *= Math.exp(-fieldMotion.drag * dt);
    });

    field.bodies.forEach((body, i) => {
      const tile = field.tiles[i];
      const { position: p, velocity: v, rotation: r, spin, force: f, torque } = body;
      v.x += f.x * dt; v.y += f.y * dt; v.z += f.z * dt;
      spin.x += torque.x * dt; spin.y += torque.y * dt; spin.z += torque.z * dt;
      limitLength(v, fieldMotion.maxSpeed); limitLength(spin, fieldMotion.maxSpin);
      p.x += v.x * dt; p.y += v.y * dt; p.z += v.z * dt;
      // Keep depth bounded. Planar contact corrections take priority over the
      // soft tether so an anchor cannot pull its tag through a neighbor.
      p.z = tile.z + clamp(p.z - tile.z, 1.4);
      r.x += spin.x * dt; r.y += spin.y * dt; r.z += spin.z * dt;
      // Keep the branded face readable instead of allowing continuous flips.
      r.x = tile.rx + clamp(r.x - tile.rx, 0.65);
      r.y = tile.ry + clamp(r.y - tile.ry, 0.65);
      r.z = tile.rz + clamp(r.z - tile.rz, 0.8);
    });
    resolveTagContacts(field.bodies, field.footprints, fieldMotion.cameraZ, pointer.depthShift ?? 0);
    field.bodies.forEach(body => {
      limitLength(body.velocity, fieldMotion.maxSpeed);
      limitLength(body.spin, fieldMotion.maxSpin);
    });
  }
  previous.x = pointer.x; previous.y = pointer.y; previous.hover = pointer.hover;
}
