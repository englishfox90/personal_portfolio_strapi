'use strict';

/** Starter award seed. Run with:  node --test tests/ */

const test = require('node:test');
const assert = require('node:assert/strict');

const makeSeed = require('../src/api/award/services/seed');
const starters = require('../data/awards/starter-awards.json');

function fakeStrapi(initial = []) {
  const rows = [...initial];
  return {
    rows,
    documents: () => ({
      count: async () => rows.length,
      create: async ({ data }) => {
        rows.push(data);
        return data;
      },
    }),
  };
}

test('creates every starter award when the collection is empty', async () => {
  const strapi = fakeStrapi();
  const result = await makeSeed({ strapi }).seedIfEmpty(starters);
  assert.deepEqual(result, { created: starters.length, skipped: false });
  assert.equal(strapi.rows.length, starters.length);
});

test('leaves an existing list alone', async () => {
  const strapi = fakeStrapi([{ name: 'Kept' }]);
  const result = await makeSeed({ strapi }).seedIfEmpty(starters);
  assert.deepEqual(result, { created: 0, skipped: true });
  assert.equal(strapi.rows.length, 1);
});

test('starter data is valid for the schema', () => {
  const slugs = new Set();
  for (const award of starters) {
    assert.ok(award.name && award.name.trim(), 'name is required');
    assert.match(award.slug, /^[a-z0-9-]+$/);
    assert.ok(!slugs.has(award.slug), `duplicate slug ${award.slug}`);
    slugs.add(award.slug);
    if (award.url) assert.match(award.url, /^https:\/\/\S+$/);
  }
});
