import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_RENDER_PIXEL_RATIO, renderPixelRatio } from '../src/performance.js';

test('keeps low device pixel ratios unchanged', () => {
  assert.equal(renderPixelRatio(1), 1);
  assert.equal(renderPixelRatio(1.25), 1.25);
});

test('caps high device pixel ratios at the configured limit', () => {
  assert.equal(renderPixelRatio(2), MAX_RENDER_PIXEL_RATIO);
  assert.equal(renderPixelRatio(3), MAX_RENDER_PIXEL_RATIO);
});

test('uses a safe ratio for invalid device values', () => {
  for (const value of [0, -1, NaN, Infinity, undefined]) {
    assert.equal(renderPixelRatio(value), 1);
  }
});

test('rejects invalid pixel ratio caps', () => {
  for (const cap of [0, -1, NaN, Infinity]) {
    assert.throws(() => renderPixelRatio(2, cap), RangeError);
  }
});
