import assert from 'node:assert/strict';
import test from 'node:test';

import { loadDefaultIndex, lookupPostalCandidates, parseGeoNamesPostalRows, searchLocalityCandidates } from '../src/index.js';

test('loads the attributed Kenya GeoNames snapshot as postal and locality candidates', () => {
  const index = loadDefaultIndex();
  const [candidate] = lookupPostalCandidates(index, '00100');

  assert.equal(index.records.length, 890);
  assert.equal(candidate.countryCode, 'KE');
  assert.equal(candidate.postalCode, '00100');
  assert.equal(candidate.locality, 'Nairobi Gpo');
  assert.equal(candidate.administrativeArea, 'Nairobi');
  assert.equal(candidate.sourceLicense, 'CC BY 4.0');
  assert.equal(candidate.manualReviewRequired, true);
  assert.match(candidate.limitations[0], /house number/);
});

test('supports locality search without exposing source coordinates', () => {
  const index = loadDefaultIndex();
  const results = searchLocalityCandidates(index, 'Nairobi');

  assert.ok(results.some((candidate) => candidate.postalCode === '00100'));
  assert.equal(Object.hasOwn(results[0], 'latitude'), false);
  assert.equal(Object.hasOwn(results[0], 'longitude'), false);
});

test('rejects malformed input and keeps only Kenya five-digit records', () => {
  const index = parseGeoNamesPostalRows([
    'KE\t99999\tSynthetic locality\tSynthetic region\t99',
    'KE\t9999\tMalformed\tSynthetic region\t99',
    'PE\t99999\tWrong country\tSynthetic region\t99',
  ].join('\n'));

  assert.equal(index.records.length, 1);
  assert.deepEqual(lookupPostalCandidates(index, 'abcdef'), []);
  assert.deepEqual(searchLocalityCandidates(index, ''), []);
});
