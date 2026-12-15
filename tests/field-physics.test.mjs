import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceField, createField, fieldMotion } from '../src/experiences/working-form/fieldPhysics.ts';

const off = { x: 0, y: 0, hover: false };
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
function run(field, seconds, fps = 120, pointer = () => off) {
  for (let frame = 0; frame < seconds * fps; frame++) advanceField(field, 1 / fps, pointer(frame / fps));
  return field;
}

test('idle drift stays active and consistent at 30, 60 and 120 fps', () => {
  const fields = [30, 60, 120].map(fps => run(createField(), 5, fps));
  const initial = createField();
  for (const field of fields) {
    const meanTravel = field.bodies.reduce((sum, body, i) => sum + distance(body.position, initial.bodies[i].position), 0) / 28;
    assert.ok(meanTravel > 0.25, 'visible drift without pointer input');
    field.bodies.forEach((body, i) => {
      assert.ok(distance(body.position, fields[2].bodies[i].position) < 0.001);
      assert.ok(distance(body.rotation, fields[2].bodies[i].rotation) < 0.001);
    });
  }
});

test('a sweep imparts local momentum and rotation that coast then settle', () => {
  const baseline = run(createField(), 5);
  const swept = structuredClone(baseline);
  for (let frame = 0; frame < 60; frame++) {
    advanceField(swept, 1 / 120, { x: -4 + 8 * frame / 59, y: 0, hover: true });
    advanceField(baseline, 1 / 120, off);
  }
  const differences = () => swept.bodies.map((b, i) => distance(b.position, baseline.bodies[i].position));
  const peak = Math.max(...differences());
  assert.ok(peak > 0.7, 'pointer path must move tags substantially');
  assert.ok(Math.max(...swept.bodies.map((b, i) => distance(b.rotation, baseline.bodies[i].rotation))) > 0.1);
  const near = swept.tiles.map((t, i) => Math.abs(t.y) < 1.2 ? differences()[i] : 0);
  const far = swept.tiles.map((t, i) => Math.abs(t.y) > 2.3 ? differences()[i] : 0);
  assert.ok(Math.max(...near) > Math.max(...far) * 2, 'sweep stays local');
  run(swept, 0.5); run(baseline, 0.5);
  assert.ok(Math.max(...differences()) > peak * 0.6, 'momentum continues after the pointer leaves');
  run(swept, 12); run(baseline, 12);
  assert.ok(Math.max(...differences()) < 0.05, 'settles near the idle field without forcing tags through neighbors');
});

test('repeated fast swipes stay finite, bounded and front-facing', () => {
  const field = run(createField(), 20, 60, t => ({ x: Math.sin(t * 15) * 8, y: Math.cos(t * 11) * 4, hover: true }));
  field.bodies.forEach((body, i) => {
    const tile = field.tiles[i];
    for (const vector of [body.position, body.velocity, body.rotation, body.spin]) {
      assert.ok(Object.values(vector).every(Number.isFinite));
    }
    assert.ok(Math.abs(body.position.x - tile.x) <= fieldMotion.travel + 1e-9);
    assert.ok(Math.abs(body.position.y - tile.y) <= fieldMotion.travel + 1e-9);
    assert.ok(Math.abs(body.position.z - tile.z) <= 1.4 + 1e-9);
    assert.ok(Math.abs(body.rotation.x - tile.rx) <= 0.65 + 1e-9);
    assert.ok(Math.abs(body.rotation.y - tile.ry) <= 0.65 + 1e-9);
  });
});

test('suspension and pointer re-entry do not inject elapsed-time or teleport impulses', () => {
  const field = run(createField(), 3);
  const before = structuredClone(field);
  advanceField(field, 90, { x: 100, y: 100, hover: true });
  assert.ok(Math.abs(field.time - before.time - 0.05) < 1e-9);
  field.bodies.forEach((body, i) => assert.ok(distance(body.position, before.bodies[i].position) < 0.1));
  const snapshot = structuredClone(field);
  for (const delta of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) advanceField(field, delta, off);
  assert.deepEqual(field, snapshot);
});
