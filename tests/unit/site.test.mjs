import { test } from 'node:test';
import assert from 'node:assert/strict';
import { site, yearsOfExperience } from '../../content/site.mjs';

test('career starts in July 2018', () => {
  assert.deepEqual(site.careerStart, { year: 2018, month: 7 });
});

test('experience counts only completed years', () => {
  assert.equal(yearsOfExperience(new Date(2026, 5, 30)), 7); // June 2026: 7 full years
  assert.equal(yearsOfExperience(new Date(2026, 6, 1)), 8); // July 2026: 8th anniversary
  assert.equal(yearsOfExperience(new Date(2026, 11, 18)), 8);
  assert.equal(yearsOfExperience(new Date(2027, 5, 30)), 8);
  assert.equal(yearsOfExperience(new Date(2027, 6, 1)), 9);
});

test('experience never goes negative', () => {
  assert.equal(yearsOfExperience(new Date(2010, 0, 1)), 0);
});

test('the public email is a plain address', () => {
  assert.match(site.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
});
