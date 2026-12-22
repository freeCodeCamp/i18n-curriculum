// Run with: node --test .github/scripts/sync-curriculum-with-fcc-main/

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatStrings, mergeStrings } from './client-strings.mjs';

const cases = [
  {
    name: 'should keep the translation when English is unchanged',
    locale: { a: 'Hola' },
    oldEnglish: { a: 'Hello' },
    newEnglish: { a: 'Hello' },
    expected: { a: 'Hola' }
  },
  {
    name: 'should use English for a reworded string and keep its neighbors',
    locale: { a: 'Hola', b: 'Adiós' },
    oldEnglish: { a: 'Hello', b: 'Bye' },
    newEnglish: { a: 'Hi', b: 'Bye' },
    expected: { a: 'Hi', b: 'Adiós' }
  },
  {
    name: 'should copy a string the locale is missing, even without an English change',
    locale: {},
    oldEnglish: { a: { title: 'Hello' } },
    newEnglish: { a: { title: 'Hello' } },
    expected: { a: { title: 'Hello' } }
  },
  {
    name: 'should drop a string English does not have',
    locale: { a: 'Hola', note: 'Beta' },
    oldEnglish: { a: 'Hello', note: 'Beta' },
    newEnglish: { a: 'Hello' },
    expected: { a: 'Hola' }
  },
  {
    name: 'should keep a new string that is already translated',
    locale: { a: 'Hola' },
    oldEnglish: {},
    newEnglish: { a: 'Hello' },
    expected: { a: 'Hola' }
  },
  {
    name: 'should keep translated list items when others are added, reworded, or removed',
    locale: ['Uno', 'Dos', 'Tres'],
    oldEnglish: ['One', 'Two', 'Three'],
    newEnglish: ['Zero', 'One', 'Second'],
    expected: ['Zero', 'Uno', 'Second']
  },
  {
    name: 'should use English for a changed list whose items cannot be paired up',
    locale: ['Uno y dos'],
    oldEnglish: ['One', 'Two'],
    newEnglish: ['One', 'Second'],
    expected: ['One', 'Second']
  }
];

for (const { name, locale, oldEnglish, newEnglish, expected } of cases) {
  test(name, () => {
    assert.deepEqual(mergeStrings(locale, oldEnglish, newEnglish), expected);
  });
}

test('should lay out a translated list the way English lays it out', () => {
  const long = 'x'.repeat(100);
  assert.equal(
    formatStrings({ a: [long], b: ['corto'] }, { a: ['short'], b: [long] }),
    `{\n  "a": ["${long}"],\n  "b": [\n    "corto"\n  ]\n}`
  );
});
