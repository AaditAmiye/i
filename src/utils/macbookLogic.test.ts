import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIndiaPrice,
  formatAppleInr,
  computeBenchmarkWidths,
  wrapGalleryIndex,
  clampIndex,
  getAvailableMemoryOptions,
  getAvailableStorageOptions,
} from './macbookLogic';

test('base 14-inch M5 Pro pricing matches Apple India exact MRP and 6-month No Cost EMI', () => {
  const price = calculateIndiaPrice({
    size: '14',
    finish: 'space-black',
    chip: 'm5-pro',
    glass: 'standard',
    memoryGb: 24,
    storageTb: 1,
  });

  assert.equal(price.mrpInr, 349900);
  assert.equal(price.instantCashbackInr, 15000);
  assert.equal(price.netAfterCashbackInr, 334900);
  assert.equal(price.monthlyEmi6MoInr, 55817);
  assert.equal(formatAppleInr(price.mrpInr), '₹349900.00');
  assert.equal(formatAppleInr(price.monthlyEmi6MoInr), '₹55817.00');
});

test('nano-texture display, 16-inch size, M5 Max, and memory/storage upgrades calculate accurately', () => {
  const price = calculateIndiaPrice({
    size: '16',
    finish: 'silver',
    chip: 'm5-max',
    glass: 'nano-texture',
    memoryGb: 128,
    storageTb: 16,
  });

  // 499900 + 15000 (nano) + 120000 (128GB) + 420000 (16TB) = 1054900
  assert.equal(price.mrpInr, 1054900);
  assert.equal(price.netAfterCashbackInr, 1039900);
  assert.equal(price.monthlyEmi6MoInr, Math.round(1039900 / 6));
});

test('chip option helpers expose Apple valid unified memory and SSD tiers', () => {
  assert.deepEqual(getAvailableMemoryOptions('m5-pro'), [24, 48, 64]);
  assert.deepEqual(getAvailableMemoryOptions('m5-max'), [36, 48, 64, 128]);
  assert.deepEqual(getAvailableStorageOptions('m5-pro'), [1, 2, 4, 8]);
  assert.deepEqual(getAvailableStorageOptions('m5-max'), [2, 4, 8, 16]);
});

test('benchmark width normalization preserves relative scale and readable baseline floor', () => {
  const widths = computeBenchmarkWidths([
    { label: 'M5 Max', multiplier: 12.0 },
    { label: 'M4 Max', multiplier: 2.8 },
    { label: 'M1 Max', multiplier: 1.0, isBaseline: true },
  ]);

  assert.equal(widths.length, 3);
  assert.equal(widths[0], 100);
  assert.equal(widths[1], 23.3);
  assert.equal(widths[2], 8.3);
});

test('gallery index wrapping and clamping handle edge bounds', () => {
  assert.equal(wrapGalleryIndex(0, -1, 6), 5);
  assert.equal(wrapGalleryIndex(5, 1, 6), 0);
  assert.equal(wrapGalleryIndex(2, 2, 6), 4);
  assert.equal(clampIndex(-3, 5), 0);
  assert.equal(clampIndex(99, 5), 4);
  assert.equal(clampIndex(2, 5), 2);
});
