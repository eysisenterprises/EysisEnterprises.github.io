import test from 'node:test';
import assert from 'node:assert/strict';
import { limitSceneResolution } from '../src/scene-resolution.js';

test('the phone framebuffer shrinks without changing the layout, then readjusts on resize', () => {
  const canvas = { clientWidth: 390, clientHeight: 844, width: 1170, height: 2532 };
  let ratio = 3;
  let redraws = 0;
  const renderer = { getPixelRatio: () => ratio, setPixelRatio: value => { ratio = value; } };
  const viewer = { _spline: {
    canvas,
    _renderer: renderer,
    _resize(force) {
      assert.equal(force, true);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
    },
    requestRender() { redraws++; },
  } };

  limitSceneResolution(viewer, 3);
  assert.equal(ratio, 1.5);
  assert.deepEqual(canvas, { clientWidth: 390, clientHeight: 844, width: 585, height: 1266 });
  limitSceneResolution(viewer, 3);
  assert.equal(redraws, 1);

  canvas.clientWidth = 2560;
  canvas.clientHeight = 1440;
  limitSceneResolution(viewer, 2);
  assert.equal(ratio, .75);

  canvas.clientWidth = 1440;
  canvas.clientHeight = 900;
  limitSceneResolution(viewer, 1);
  assert.equal(ratio, 1);
});
