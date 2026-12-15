import test from 'node:test';
import assert from 'node:assert/strict';
import { Euler, Matrix4, Vector3 } from 'three';
import { advanceField, createField, fieldMotion } from '../src/experiences/working-form/fieldPhysics.ts';
import { createFootprint, projectTag, resolveTagContacts, tagShape } from '../src/experiences/working-form/tagCollisions.ts';

function body(x, y, z = 0, rz = 0) {
  return {
    position: { x, y, z }, velocity: { x: 0, y: 0, z: 0 },
    rotation: { x: 0, y: 0, z: rz }, spin: { x: 0, y: 0, z: 0 },
  };
}

// Independent overlap measurement: no contact-solver normal or depth is used.
function penetration(a, b) {
  let minimum = Infinity;
  for (const shape of [a, b]) {
    for (let i = 0; i < shape.count; i++) {
      const p = shape.hull[i], q = shape.hull[(i + 1) % shape.count];
      const length = Math.hypot(q.x - p.x, q.y - p.y);
      const x = (p.y - q.y) / length, y = (q.x - p.x) / length;
      const project = item => item.hull.slice(0, item.count).map(v => v.x * x + v.y * y);
      const pa = project(a), pb = project(b);
      const overlap = Math.min(Math.max(...pa), Math.max(...pb)) - Math.max(Math.min(...pa), Math.min(...pb));
      if (overlap <= 0) return 0;
      minimum = Math.min(minimum, overlap);
    }
  }
  return minimum;
}

test('collision silhouettes match independently transformed Three.js corners', () => {
  const item = body(2.1, -0.7, 1.2, 0.42);
  item.rotation.x = -0.36; item.rotation.y = 0.53;
  const scale = 1.3, cameraZ = 11, shift = 0.8;
  const shape = createFootprint(scale);
  projectTag(item, shape, cameraZ, shift);
  const matrix = new Matrix4().makeRotationFromEuler(new Euler(item.rotation.x, item.rotation.y, item.rotation.z));
  const corners = [];
  for (const x of [-tagShape.width / 2, tagShape.width / 2]) {
    for (const y of [-tagShape.height / 2, tagShape.height / 2]) {
      for (const z of [-tagShape.depth / 2, tagShape.faceZ]) {
        const corner = new Vector3(x, y, z).multiplyScalar(scale).applyMatrix4(matrix).add(new Vector3(2.1, -0.7, 1.2 - shift));
        const factor = cameraZ / (cameraZ - corner.z);
        corners.push({ x: corner.x * factor, y: corner.y * factor });
      }
    }
  }
  for (const corner of corners) {
    assert.ok(shape.points.some(p => Math.hypot(p.x - corner.x, p.y - corner.y) < 1e-9));
  }
  assert.ok(Math.abs(shape.minX - Math.min(...corners.map(p => p.x))) < 1e-9);
  assert.ok(Math.abs(shape.maxY - Math.max(...corners.map(p => p.y))) < 1e-9);
});

test('head-on tags bounce and transfer momentum without silhouette overlap', () => {
  const a = body(-0.78, 0), b = body(0.78, 0);
  a.velocity.x = 2; b.velocity.x = -2;
  const shapes = [createFootprint(1), createFootprint(1)];
  resolveTagContacts([a, b], shapes, 11);
  assert.ok(a.velocity.x < 0 && b.velocity.x > 0, 'approaching tags reverse after the collision');
  assert.ok(Math.abs(a.velocity.x + b.velocity.x) < 1e-9, 'equal-mass momentum conserved');
  assert.ok(a.velocity.x ** 2 + b.velocity.x ** 2 < 8, 'contact does not add energy');
  assert.equal(penetration(...shapes), 0);
});

test('offset collisions rotate tags and separate even across different depth layers', () => {
  const a = body(0, 0, 1, 0.2), b = body(0.95, 0.45, -1, -0.3);
  a.rotation.y = 0.3; b.rotation.x = -0.2;
  a.velocity.x = 3;
  const shapes = [createFootprint(1), createFootprint(1.15)];
  resolveTagContacts([a, b], shapes, 11);
  assert.equal(penetration(...shapes), 0);
  assert.ok(Math.abs(a.spin.z) + Math.abs(b.spin.z) > 0.01, 'off-center contact creates rotation');
  assert.ok(b.velocity.x > 0, 'struck tag receives movement');
});

test('entire field stays separated during idle, repeated sweeps and scroll depth changes', () => {
  const field = createField();
  function check() {
    for (let i = 0; i < field.bodies.length; i++) {
      for (let j = i + 1; j < field.bodies.length; j++) {
        assert.ok(penetration(field.footprints[i], field.footprints[j]) < 0.001, `tags ${i} and ${j} overlap`);
      }
    }
  }
  check();
  for (let frame = 0; frame < 600; frame++) {
    const t = frame / 60;
    advanceField(field, 1 / 60, {
      x: Math.sin(t * 9) * 8, y: Math.cos(t * 7) * 3.5,
      hover: frame > 120 && frame < 480,
      depthShift: (Math.sin(t * 0.7) + 1) * 0.65,
    });
    if (frame % 5 === 0) check();
    field.bodies.forEach(b => assert.ok(Math.hypot(b.velocity.x, b.velocity.y, b.velocity.z) <= fieldMotion.maxSpeed + 1e-9));
  }
});
