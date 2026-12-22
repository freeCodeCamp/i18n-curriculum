// Applies English client string changes between two freeCodeCamp commits to
// every locale in this repo. Strings are merged key by key, so a change to one
// string leaves the translations of the others in place.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const ENGLISH_DIR = 'client/i18n/locales/english';
const CLIENT_DIR = 'client';
// The files freeCodeCamp reads from this repo. It keeps the `links.json` of
// every locale itself.
const FILES = [
  'intro.json',
  'meta-tags.json',
  'motivation.json',
  'translations.json'
];
const LINE_WIDTH = 80;

const isObject = value =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

// The locale's version of `newEnglish`: the same keys in the same order, with
// the translation wherever the English text is the same as in `oldEnglish`.
export function mergeStrings(locale, oldEnglish, newEnglish) {
  if (isObject(newEnglish)) {
    return Object.fromEntries(
      Object.entries(newEnglish).map(([key, value]) => [
        key,
        mergeStrings(locale?.[key], oldEnglish?.[key], value)
      ])
    );
  }
  if (locale === undefined) {
    return newEnglish;
  }
  // A key that is new in English but already in the locale was translated ahead
  // of the sync.
  if (oldEnglish === undefined || isDeepStrictEqual(oldEnglish, newEnglish)) {
    return locale;
  }
  // Lists such as the FAQ keep the translation of each unchanged item. Items
  // can only be paired up when the translation has as many as English had.
  if (
    [locale, oldEnglish, newEnglish].every(Array.isArray) &&
    locale.length === oldEnglish.length
  ) {
    return newEnglish.map(item => {
      const index = oldEnglish.findIndex(old => isDeepStrictEqual(old, item));
      return index === -1 ? item : locale[index];
    });
  }
  return newEnglish;
}

// Writes JSON close to the layout of the English files, which the locale files
// share, to keep diffs small. Objects always span several lines. A list of strings goes on one line when the English list fits there.
// `extraWidth` is what else is on that line: the key and any trailing comma.
export function formatStrings(value, english, indent = '', extraWidth = 0) {
  const inner = `${indent}  `;
  if (Array.isArray(value)) {
    const inline = list =>
      `[${list.map(item => JSON.stringify(item)).join(', ')}]`;
    const fits = extraWidth + inline(english).length <= LINE_WIDTH;
    if (value.length === 0 || (fits && !value.some(isObject))) {
      return inline(value);
    }
    const items = value.map(
      (item, index) =>
        inner + formatStrings(item, english[index], inner)
    );
    return `[\n${items.join(',\n')}\n${indent}]`;
  }
  if (isObject(value)) {
    const entries = Object.entries(value).map(([key, item], index, all) => {
      const prefix = `${inner}${JSON.stringify(key)}: `;
      const comma = index < all.length - 1 ? 1 : 0;
      return (
        prefix +
        formatStrings(item, english[key], inner, prefix.length + comma)
      );
    });
    return entries.length === 0 ? '{}' : `{\n${entries.join(',\n')}\n${indent}}`;
  }
  return JSON.stringify(value);
}

function flatten(value, prefix = []) {
  return isObject(value)
    ? Object.entries(value).flatMap(([key, item]) =>
        flatten(item, [...prefix, key])
      )
    : [[JSON.stringify(prefix), value]];
}

function countChanges(before, after) {
  const old = new Map(flatten(before));
  const current = new Map(flatten(after));
  const shared = [...current.keys()].filter(key => old.has(key));
  return {
    added: current.size - shared.length,
    modified: shared.filter(
      key => !isDeepStrictEqual(old.get(key), current.get(key))
    ).length,
    deleted: old.size - shared.length
  };
}

function readEnglish(repo, commit, file) {
  return JSON.parse(
    execFileSync('git', ['-C', repo, 'show', `${commit}:${ENGLISH_DIR}/${file}`], {
      encoding: 'utf8',
      maxBuffer: 1024 * 1024 * 1024
    })
  );
}

export function syncClientStrings({ englishRepo, from, to, i18nRepo, locales }) {
  const english = FILES.map(file => ({
    file,
    oldEnglish: readEnglish(englishRepo, from, file),
    newEnglish: readEnglish(englishRepo, to, file)
  }));

  return Object.fromEntries(
    locales.map(locale => {
      const totals = { added: 0, modified: 0, deleted: 0 };
      for (const { file, oldEnglish, newEnglish } of english) {
        const localeFile = path.join(i18nRepo, CLIENT_DIR, locale, file);
        const before = JSON.parse(fs.readFileSync(localeFile, 'utf8'));
        const after = mergeStrings(before, oldEnglish, newEnglish);
        fs.writeFileSync(localeFile, `${formatStrings(after, newEnglish)}\n`);
        for (const [type, count] of Object.entries(countChanges(before, after))) {
          totals[type] += count;
        }
      }
      return [locale, totals];
    })
  );
}
