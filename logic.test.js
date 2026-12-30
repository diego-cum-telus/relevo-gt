const test = require('node:test');
const assert = require('node:assert/strict');
const { parsePrice, filterListings } = require('./logic');

test('parsePrice should handle valid prices with commas and dots', () => {
  assert.strictEqual(parsePrice('1234,56'), 1234.56);
  assert.strictEqual(parsePrice('1234.56'), 1234.56);
});

test('parsePrice should handle invalid prices correctly', () => {
  assert.strictEqual(parsePrice('invalid'), 0);
  assert.strictEqual(parsePrice('12345678'), 0); // Too many digits
  assert.strictEqual(parsePrice('1234.567'), 0); // Too many decimal places
});

test('filterListings should filter by saved status when needed', () => {
  const listings = [
    { id: 1, zone: 'Zona A' },
    { id: 2, zone: 'Zona B' },
  ];
  const saved = [1];

  assert.deepStrictEqual(filterListings(listings, true, saved, 'Todas'), [listings[0]]);
  assert.deepStrictEqual(filterListings(listings, false, saved, 'Todas'), listings);
});

test('filterListings should filter by zone when specified', () => {
  const listings = [
    { id: 1, zone: 'Zona A' },
    { id: 2, zone: 'Zona B' },
  ];

  assert.deepStrictEqual(filterListings(listings, false, [], 'Zona A'), [listings[0]]);
  assert.deepStrictEqual(filterListings(listings, false, [], 'Todas'), listings);
});
