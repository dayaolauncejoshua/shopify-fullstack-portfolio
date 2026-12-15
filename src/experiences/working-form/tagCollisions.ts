// Resolve contacts in the camera's projection plane. Tags retain their 3D depth
// and tilt, but cannot pass in front of one another and hide their stack marks.
export const tagShape = { width: 1.65, height: 1.15, depth: 0.18, faceZ: 0.115 } as const;
export const tagContact = { gap: 0.035, restitution: 0.28, friction: 0.18 } as const;
interface Point { x: number; y: number }
interface Vector extends Point { z: number }
export interface CollisionBody {
  position: Vector; velocity: Vector; rotation: Vector; spin: Vector;
}
export interface TagFootprint {
  scale: number; points: Point[]; hull: Point[]; axes: Point[]; count: number;
  minX: number; minY: number; maxX: number; maxY: number;
  x: number; y: number; perspective: number; inverseMass: number; inverseInertia: number;
}
export interface Contact { x: number; y: number; nx: number; ny: number; depth: number }
export function createFootprint(scale: number): TagFootprint {
  return {
    scale, points: Array.from({ length: 8 }, () => ({ x: 0, y: 0 })),
    hull: new Array<Point>(16), axes: Array.from({ length: 8 }, () => ({ x: 0, y: 0 })),
    count: 0, minX: 0, minY: 0, maxX: 0, maxY: 0,
    x: 0, y: 0, perspective: 1, inverseMass: 1 / scale ** 2, inverseInertia: 1,
  };
}
const cross = (a: Point, b: Point, c: Point) =>
  (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
const orderPoints = (a: Point, b: Point) => a.x - b.x || a.y - b.y;

export function projectTag(body: CollisionBody, shape: TagFootprint, cameraZ: number, depthShift = 0) {
  const { position: p, rotation: r } = body;
  const cx = Math.cos(r.x), sx = Math.sin(r.x);
  const cy = Math.cos(r.y), sy = Math.sin(r.y);
  const cz = Math.cos(r.z), sz = Math.sin(r.z);
  // Match Three.js Euler XYZ and perspective projection, including thickness.
  for (let i = 0; i < 8; i++) {
    const x = (i & 1 ? 1 : -1) * tagShape.width * shape.scale / 2;
    const y = (i & 2 ? 1 : -1) * tagShape.height * shape.scale / 2;
    const z = (i & 4 ? tagShape.faceZ : -tagShape.depth / 2) * shape.scale;
    const wx = p.x + cy * cz * x - cy * sz * y + sy * z;
    const wy = p.y + (cx * sz + sx * sy * cz) * x + (cx * cz - sx * sy * sz) * y - sx * cy * z;
    const wz = p.z - depthShift + (sx * sz - cx * sy * cz) * x + (sx * cz + cx * sy * sz) * y + cx * cy * z;
    const projection = cameraZ / (cameraZ - wz);
    shape.points[i].x = wx * projection;
    shape.points[i].y = wy * projection;
  }
  shape.points.sort(orderPoints);
  let count = 0;
  for (let i = 0; i < 8; i++) {
    const point = shape.points[i];
    while (count >= 2 && cross(shape.hull[count - 2], shape.hull[count - 1], point) <= 0) count--;
    shape.hull[count++] = point;
  }
  const lower = count + 1;
  for (let i = 6; i >= 0; i--) {
    const point = shape.points[i];
    while (count >= lower && cross(shape.hull[count - 2], shape.hull[count - 1], point) <= 0) count--;
    shape.hull[count++] = point;
  }
  shape.count = count - 1;
  shape.minX = shape.minY = Infinity;
  shape.maxX = shape.maxY = -Infinity;
  for (let i = 0; i < shape.count; i++) {
    const a = shape.hull[i], b = shape.hull[(i + 1) % shape.count];
    const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy);
    shape.axes[i].x = -dy / length; shape.axes[i].y = dx / length;
    shape.minX = Math.min(shape.minX, a.x); shape.maxX = Math.max(shape.maxX, a.x);
    shape.minY = Math.min(shape.minY, a.y); shape.maxY = Math.max(shape.maxY, a.y);
  }
  shape.perspective = (cameraZ - p.z + depthShift) / cameraZ;
  shape.x = p.x / shape.perspective; shape.y = p.y / shape.perspective;
  const width = tagShape.width * shape.scale / shape.perspective;
  const height = tagShape.height * shape.scale / shape.perspective;
  shape.inverseInertia = 12 * shape.inverseMass / (width * width + height * height);
}

// SAT on the convex silhouette, not a circular radius around the tag center.
export function findTagContact(a: TagFootprint, b: TagFootprint, out: Contact): boolean {
  const gap = tagContact.gap;
  if (a.maxX + gap < b.minX || b.maxX + gap < a.minX || a.maxY + gap < b.minY || b.maxY + gap < a.minY) return false;
  out.depth = Infinity;
  for (let source = 0; source < 2; source++) {
    const shape = source ? b : a;
    for (let k = 0; k < shape.count; k++) {
      const { x: nx, y: ny } = shape.axes[k];
      let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
      for (let i = 0; i < a.count; i++) {
        const dot = a.hull[i].x * nx + a.hull[i].y * ny;
        minA = Math.min(minA, dot); maxA = Math.max(maxA, dot);
      }
      for (let i = 0; i < b.count; i++) {
        const dot = b.hull[i].x * nx + b.hull[i].y * ny;
        minB = Math.min(minB, dot); maxB = Math.max(maxB, dot);
      }
      const positive = maxA - minB + gap, negative = maxB - minA + gap;
      if (positive <= 0 || negative <= 0) return false;
      const depth = Math.min(positive, negative);
      if (depth < out.depth) {
        out.depth = depth;
        const sign = positive < negative ? 1 : -1;
        out.nx = nx * sign; out.ny = ny * sign;
      }
    }
  }
  const { nx, ny } = out, tx = -ny, ty = nx;
  let maxA = -Infinity, minB = Infinity;
  let lowA = Infinity, highA = -Infinity, lowB = Infinity, highB = -Infinity;
  for (let i = 0; i < a.count; i++) {
    const p = a.hull[i], tangent = p.x * tx + p.y * ty;
    maxA = Math.max(maxA, p.x * nx + p.y * ny);
    lowA = Math.min(lowA, tangent); highA = Math.max(highA, tangent);
  }
  for (let i = 0; i < b.count; i++) {
    const p = b.hull[i], tangent = p.x * tx + p.y * ty;
    minB = Math.min(minB, p.x * nx + p.y * ny);
    lowB = Math.min(lowB, tangent); highB = Math.max(highB, tangent);
  }
  const normal = (maxA + minB) / 2;
  const tangent = (Math.max(lowA, lowB) + Math.min(highA, highB)) / 2;
  out.x = nx * normal + tx * tangent; out.y = ny * normal + ty * tangent;
  return true;
}

function bump(a: CollisionBody, b: CollisionBody, sa: TagFootprint, sb: TagFootprint, c: Contact) {
  const ax = c.x - sa.x, ay = c.y - sa.y, bx = c.x - sb.x, by = c.y - sb.y;
  const vaX = a.velocity.x / sa.perspective - a.spin.z * ay;
  const vaY = a.velocity.y / sa.perspective + a.spin.z * ax;
  const vbX = b.velocity.x / sb.perspective - b.spin.z * by;
  const vbY = b.velocity.y / sb.perspective + b.spin.z * bx;
  const closing = (vbX - vaX) * c.nx + (vbY - vaY) * c.ny;
  if (closing >= 0) return;
  const ra = ax * c.ny - ay * c.nx, rb = bx * c.ny - by * c.nx;
  const denominator = sa.inverseMass + sb.inverseMass + ra * ra * sa.inverseInertia + rb * rb * sb.inverseInertia;
  const restitution = closing < -0.3 ? tagContact.restitution : 0;
  const impulse = -(1 + restitution) * closing / denominator;
  const tx = -c.ny, ty = c.nx;
  const tangentSpeed = (vbX - vaX) * tx + (vbY - vaY) * ty;
  const rta = ax * ty - ay * tx, rtb = bx * ty - by * tx;
  const frictionDenominator = sa.inverseMass + sb.inverseMass + rta * rta * sa.inverseInertia + rtb * rtb * sb.inverseInertia;
  const friction = Math.max(-impulse * tagContact.friction, Math.min(impulse * tagContact.friction, -tangentSpeed / frictionDenominator));
  const ix = c.nx * impulse + tx * friction, iy = c.ny * impulse + ty * friction;
  a.velocity.x -= ix * sa.inverseMass * sa.perspective;
  a.velocity.y -= iy * sa.inverseMass * sa.perspective;
  b.velocity.x += ix * sb.inverseMass * sb.perspective;
  b.velocity.y += iy * sb.inverseMass * sb.perspective;
  a.spin.z -= (ax * iy - ay * ix) * sa.inverseInertia;
  b.spin.z += (bx * iy - by * ix) * sb.inverseInertia;
}

export function resolveTagContacts(
  bodies: CollisionBody[], shapes: TagFootprint[], cameraZ: number,
  depthShift = 0, iterations = 10, impulses = true,
) {
  for (let i = 0; i < bodies.length; i++) projectTag(bodies[i], shapes[i], cameraZ, depthShift);
  const contact: Contact = { x: 0, y: 0, nx: 0, ny: 0, depth: 0 };
  for (let pass = 0; pass < iterations; pass++) {
    let maximum = 0;
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i], b = bodies[j], sa = shapes[i], sb = shapes[j];
        if (!findTagContact(sa, sb, contact)) continue;
        maximum = Math.max(maximum, contact.depth);
        if (impulses) bump(a, b, sa, sb, contact);
        const correction = (contact.depth + 0.00001) / (sa.inverseMass + sb.inverseMass);
        a.position.x -= contact.nx * correction * sa.inverseMass * sa.perspective;
        a.position.y -= contact.ny * correction * sa.inverseMass * sa.perspective;
        b.position.x += contact.nx * correction * sb.inverseMass * sb.perspective;
        b.position.y += contact.ny * correction * sb.inverseMass * sb.perspective;
        projectTag(a, sa, cameraZ, depthShift); projectTag(b, sb, cameraZ, depthShift);
      }
    }
    if (maximum < 0.0001) break;
  }
}
