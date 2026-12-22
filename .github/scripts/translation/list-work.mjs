// Counts the lessons and client strings in each locale that are identical to
// the English, so not translated yet. With a locale, also writes the list for
// that locale inside the .git folder, one item per line.
//
// The English comes from the freeCodeCamp commit that the last sync copied. The
// sync workflow writes that commit in its own commit message.
//
// Reads the committed files of the current branch, so uncommitted translations
// still count as English. A translated lesson with only its title in English is
// not counted.
//
// Usage: node list-work.mjs [locale]

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ENGLISH_REPO_URL = 'https://github.com/freeCodeCamp/freeCodeCamp.git';
const ENGLISH_STRINGS = 'client/i18n/locales/english';
const CHALLENGES = 'curriculum/challenges';
const STRING_FILES = [
  'intro.json',
  'meta-tags.json',
  'motivation.json',
  'translations.json'
];

const git = (args, cwd) =>
  execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    maxBuffer: 1024 * 1024 * 1024
  });

function findSyncedCommit() {
  const message = git([
    'log',
    '-1',
    '--extended-regexp',
    '--grep=^English main commit: [0-9a-f]{40}$',
    '--format=%B'
  ]);
  const commit = /^English main commit: ([0-9a-f]{40})$/m.exec(message)?.[1];
  if (!commit) {
    throw new Error('No sync commit found in the history of this branch.');
  }
  return commit;
}

// The blob id of every lesson in a language, keyed by its path in that language.
function readLessonIds(commit, language, cwd) {
  const root = `${CHALLENGES}/${language}/`;
  return new Map(
    git(['ls-tree', '-r', '-z', commit, '--', root], cwd)
      .split('\0')
      .filter(line => line.endsWith('.md'))
      .map(line => {
        const [info, file] = line.split('\t');
        return [file.slice(root.length), info.split(' ')[2]];
      })
  );
}

// Every string in a client file, keyed by its path in the JSON.
function flattenStrings(value, prefix = []) {
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) =>
      flattenStrings(item, [...prefix, key])
    );
  }
  return [[prefix.join('.'), value]];
}

const readStrings = (commit, file, cwd) =>
  new Map(
    flattenStrings(JSON.parse(git(['show', `${commit}:${file}`], cwd)))
  );

function readEnglish(commit) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'freeCodeCamp-'));
  try {
    git(['init', '--quiet'], dir);
    git(['remote', 'add', 'origin', ENGLISH_REPO_URL], dir);
    // Skips file contents. Git downloads the few that are read below.
    git(
      ['fetch', '--quiet', '--depth=1', '--filter=blob:none', 'origin', commit],
      dir
    );
    return {
      lessons: readLessonIds(commit, 'english', dir),
      strings: new Map(
        STRING_FILES.map(file => [
          file,
          readStrings(commit, `${ENGLISH_STRINGS}/${file}`, dir)
        ])
      )
    };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function findUntranslated(locale, english) {
  const lessons = [...readLessonIds('HEAD', locale)]
    .filter(([lesson, id]) => english.lessons.get(lesson) === id)
    .map(([lesson]) => ({
      type: 'lesson',
      file: `${CHALLENGES}/${locale}/${lesson}`
    }));
  const strings = STRING_FILES.flatMap(name => {
    const file = `client/${locale}/${name}`;
    const englishStrings = english.strings.get(name);
    return [...readStrings('HEAD', file)]
      .filter(
        ([key, value]) =>
          value === englishStrings.get(key) && /\p{L}/u.test(value)
      )
      .map(([key, value]) => ({ type: 'string', file, key, english: value }));
  });
  return { lessons, strings };
}

process.chdir(git(['rev-parse', '--show-toplevel']).trim());

const locales = git(['ls-tree', '-d', '--name-only', `HEAD:${CHALLENGES}`])
  .trim()
  .split('\n');
const locale = process.argv[2];
if (locale !== undefined && !locales.includes(locale)) {
  throw new Error(
    `Unknown locale "${locale}". Use one of: ${locales.join(', ')}.`
  );
}

const commit = findSyncedCommit();
const english = readEnglish(commit);

console.log(`Identical to the English in freeCodeCamp ${commit.slice(0, 10)}:

| Locale | Lessons | Client strings |
| --- | ---: | ---: |`);
for (const name of locale === undefined ? locales : [locale]) {
  const { lessons, strings } = findUntranslated(name, english);
  console.log(`| ${name} | ${lessons.length} | ${strings.length} |`);
  if (locale !== undefined) {
    const listFile = git([
      'rev-parse',
      '--git-path',
      `translation-work-${name}.jsonl`
    ]).trim();
    fs.writeFileSync(
      listFile,
      [...lessons, ...strings]
        .map(item => `${JSON.stringify(item)}\n`)
        .join('')
    );
    console.log(`\nList: ${listFile}`);
  }
}
