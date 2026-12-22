// Applies English challenge and client string changes between two freeCodeCamp
// commits to every locale in this repo, then checks that each locale has
// exactly the English set of challenge files. Dependency-free so it runs on a
// bare runner.
//
// Usage:
//   node apply-english-changes.mjs --english-repo <dir> --from <sha> \
//     --to <sha> --i18n-repo <dir> --summary-file <path>

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import { syncClientStrings } from './client-strings.mjs';

const ENGLISH_DIR = 'curriculum/challenges/english/';
const CHALLENGES_DIR = 'curriculum/challenges';
const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;
const RENUMBER_KEY = /^(title|dashedName):/;
const STEP_TITLE = /^title: (?:Step|Task) (\d+)\s*$/;

function git(repo, args, options = {}) {
  return execFileSync('git', ['-C', repo, ...args], {
    maxBuffer: 1024 * 1024 * 1024,
    ...options
  });
}

// Parses `git diff --raw -z --no-abbrev` output into change entries with paths
// relative to the English challenges folder.
export function parseRawDiff(output) {
  const fields = output.toString('utf8').split('\0');
  const changes = [];
  let i = 0;
  while (i < fields.length && fields[i] !== '') {
    const [, , oldOid, newOid, status] = fields[i].slice(1).split(' ');
    const type = status[0];
    if (type === 'R') {
      changes.push({
        type,
        oldOid,
        newOid,
        oldPath: toRelative(fields[i + 1]),
        newPath: toRelative(fields[i + 2])
      });
      i += 3;
    } else if (type === 'A' || type === 'D' || type === 'M') {
      changes.push({ type, oldOid, newOid, path: toRelative(fields[i + 1]) });
      i += 2;
    } else {
      throw new Error(`Unexpected diff status ${status} for ${fields[i + 1]}`);
    }
  }
  return changes;
}

function toRelative(englishPath) {
  if (!englishPath.startsWith(ENGLISH_DIR)) {
    throw new Error(`Path outside ${ENGLISH_DIR}: ${englishPath}`);
  }
  return englishPath.slice(ENGLISH_DIR.length);
}

function splitFrontmatter(text) {
  const match = FRONTMATTER.exec(text);
  if (!match) {
    return null;
  }
  return { lines: match[1].split('\n'), body: text.slice(match[0].length) };
}

// True when the two English versions differ only in the frontmatter `title`
// and `dashedName` lines, which is what renumbering workshop steps produces.
export function isRenumberOnly(oldText, newText) {
  const before = splitFrontmatter(oldText);
  const after = splitFrontmatter(newText);
  if (!before || !after || before.body !== after.body) {
    return false;
  }
  const others = lines => lines.filter(line => !RENUMBER_KEY.test(line));
  return others(before.lines).join('\n') === others(after.lines).join('\n');
}

const renumberLines = lines =>
  Object.fromEntries(
    lines.flatMap(line => {
      const key = RENUMBER_KEY.exec(line)?.[1];
      return key ? [[key, line]] : [];
    })
  );

// The number in an English step title, such as 14 in `Step 14` or `Task 14`.
const stepNumber = titleLine => STEP_TITLE.exec(titleLine)?.[1];

// The translated title line for a renumbered step. Translations write the
// number as digits next to a translated word (`Paso 13`, `13단계`, `第 13 步`),
// so swapping the digits keeps the word. A title already at the new number
// stays, so a repeated sync changes nothing. A title with no single matching
// number, such as `第一步`, takes the English line instead.
function renumberTitle(localeLine, oldEnglishLine, newEnglishLine) {
  const oldNumber = stepNumber(oldEnglishLine);
  const newNumber = stepNumber(newEnglishLine);
  const numbers = localeLine.match(/\d+/g) ?? [];
  if (
    oldNumber === undefined ||
    newNumber === undefined ||
    numbers.length !== 1 ||
    ![oldNumber, newNumber].includes(numbers[0])
  ) {
    return newEnglishLine;
  }
  return localeLine.replace(/\d+/, newNumber);
}

// Applies an English `title` and `dashedName` change to a translated file and
// keeps everything else. Returns null when the translated frontmatter doesn't
// have exactly one line for a changed key, so the caller falls back to English.
export function applyRenumber(localeText, oldEnglishText, newEnglishText) {
  const locale = splitFrontmatter(localeText);
  if (!locale) {
    return null;
  }
  const oldEnglish = renumberLines(splitFrontmatter(oldEnglishText).lines);
  const newEnglish = renumberLines(splitFrontmatter(newEnglishText).lines);
  const lines = [...locale.lines];
  for (const [key, newEnglishLine] of Object.entries(newEnglish)) {
    if (oldEnglish[key] === newEnglishLine) {
      continue;
    }
    const indexes = lines.flatMap((line, index) =>
      line.startsWith(`${key}:`) ? [index] : []
    );
    if (indexes.length !== 1) {
      return null;
    }
    const index = indexes[0];
    lines[index] =
      key === 'title'
        ? renumberTitle(lines[index], oldEnglish.title, newEnglishLine)
        : newEnglishLine;
  }
  return `---\n${lines.join('\n')}\n---\n${locale.body}`;
}

function readBlobs(repo, oids) {
  const wanted = [...new Set(oids)];
  const output = git(repo, ['cat-file', '--batch'], {
    input: wanted.map(oid => `${oid}\n`).join('')
  });
  const blobs = new Map();
  let offset = 0;
  for (const oid of wanted) {
    const headerEnd = output.indexOf(0x0a, offset);
    const [headerOid, type, size] = output
      .subarray(offset, headerEnd)
      .toString('utf8')
      .split(' ');
    if (headerOid !== oid || type !== 'blob') {
      throw new Error(`Could not read blob ${oid}`);
    }
    const start = headerEnd + 1;
    blobs.set(oid, output.subarray(start, start + Number(size)));
    offset = start + Number(size) + 1;
  }
  return blobs;
}

// In a partial clone, `cat-file` would fetch missing blobs one request at a
// time. Fetch them in a single request instead.
function prefetchBlobs(repo, oids) {
  if (oids.length === 0) {
    return;
  }
  let promisors;
  try {
    promisors = git(
      repo,
      ['config', '--get-regexp', '^remote\\..*\\.promisor$', '^true$'],
      { stdio: ['ignore', 'pipe', 'inherit'] }
    ).toString('utf8');
  } catch (error) {
    // `git config` exits with 1 when nothing matches: a full clone.
    if (error.status === 1) {
      return;
    }
    throw error;
  }
  const remote = /^remote\.(.+)\.promisor /.exec(promisors)[1];
  git(
    repo,
    [
      'fetch',
      '--quiet',
      '--no-tags',
      '--no-write-fetch-head',
      '--filter=blob:none',
      '--stdin',
      remote
    ],
    { input: oids.map(oid => `${oid}\n`).join('') }
  );
}

export function listLocales(i18nRepo) {
  return fs
    .readdirSync(path.join(i18nRepo, CHALLENGES_DIR), { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort();
}

function readIfExists(file) {
  return fs.existsSync(file) ? fs.readFileSync(file) : null;
}

function writeIfChanged(file, content) {
  const current = readIfExists(file);
  if (current && current.equals(content)) {
    return false;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return true;
}

const toLf = buffer => buffer.toString('utf8').replaceAll('\r\n', '\n');

// The translated file after English changed from `oldEnglish` to `newEnglish`.
// A change of line endings alone leaves the text as it was, so the
// translation stays and takes LF line endings: freeCodeCamp stores every text
// file with LF, so English only ever moves from CRLF to LF.
function updatedContent(current, oldEnglish, newEnglish) {
  if (!current) {
    return newEnglish;
  }
  const oldText = toLf(oldEnglish);
  const newText = toLf(newEnglish);
  if (oldText === newText) {
    return Buffer.from(toLf(current), 'utf8');
  }
  if (isRenumberOnly(oldText, newText)) {
    const renumbered = applyRenumber(toLf(current), oldText, newText);
    if (renumbered !== null) {
      return Buffer.from(renumbered, 'utf8');
    }
  }
  return newEnglish;
}

function syncLocale(localeRoot, changes, blobs) {
  const counts = { added: 0, modified: 0, deleted: 0, renamed: 0 };
  const localePath = relative => path.join(localeRoot, relative);

  for (const change of changes) {
    if (change.type === 'A') {
      if (writeIfChanged(localePath(change.path), blobs.get(change.newOid))) {
        counts.added++;
      }
    } else if (change.type === 'D') {
      const file = localePath(change.path);
      if (fs.existsSync(file)) {
        fs.rmSync(file);
        counts.deleted++;
      }
    } else if (change.type === 'M') {
      const file = localePath(change.path);
      const current = readIfExists(file);
      const content = updatedContent(
        current,
        blobs.get(change.oldOid),
        blobs.get(change.newOid)
      );
      if (writeIfChanged(file, content)) {
        counts[current ? 'modified' : 'added']++;
      }
    } else {
      const source = localePath(change.oldPath);
      const moved = readIfExists(source);
      fs.rmSync(source, { force: true });
      const destination = localePath(change.newPath);
      const current = moved ?? readIfExists(destination);
      const content = updatedContent(
        current,
        blobs.get(change.oldOid),
        blobs.get(change.newOid)
      );
      const changed = writeIfChanged(destination, content);
      if (moved) {
        counts.renamed++;
      } else if (changed) {
        counts[current ? 'modified' : 'added']++;
      }
    }
  }
  return counts;
}

export function syncLocales({ englishRepo, from, to, i18nRepo }) {
  const changes = parseRawDiff(
    git(englishRepo, [
      'diff',
      '--raw',
      '-z',
      '--no-abbrev',
      '--find-renames',
      // No limit, so large ranges keep rename detection instead of silently
      // turning moves into a delete and an add.
      '-l0',
      from,
      to,
      '--',
      ENGLISH_DIR
    ])
  );
  const oids = changes.flatMap(change => {
    if (change.type === 'A') {
      return [change.newOid];
    }
    if (change.type === 'D') {
      return [];
    }
    return [change.oldOid, change.newOid];
  });
  prefetchBlobs(englishRepo, oids);
  const blobs = readBlobs(englishRepo, oids);

  return Object.fromEntries(
    listLocales(i18nRepo).map(locale => [
      locale,
      syncLocale(path.join(i18nRepo, CHALLENGES_DIR, locale), changes, blobs)
    ])
  );
}

function listFiles(root, prefix = '') {
  return fs
    .readdirSync(path.join(root, prefix), { withFileTypes: true })
    .flatMap(entry => {
      const relative = path.posix.join(prefix, entry.name);
      return entry.isDirectory() ? listFiles(root, relative) : [relative];
    });
}

// Lists, per locale, the files English has and the locale lacks, and the
// reverse. An empty result means every locale matches English.
export function findFileSetDifferences({ englishRepo, to, i18nRepo }) {
  const englishFiles = new Set(
    git(englishRepo, ['ls-tree', '-r', '-z', '--name-only', to, '--', ENGLISH_DIR])
      .toString('utf8')
      .split('\0')
      .filter(Boolean)
      .map(toRelative)
  );
  const differences = {};
  for (const locale of listLocales(i18nRepo)) {
    const localeFiles = new Set(
      listFiles(path.join(i18nRepo, CHALLENGES_DIR, locale))
    );
    const missing = [...englishFiles].filter(file => !localeFiles.has(file));
    const extra = [...localeFiles].filter(file => !englishFiles.has(file));
    if (missing.length > 0 || extra.length > 0) {
      differences[locale] = { missing: missing.sort(), extra: extra.sort() };
    }
  }
  return differences;
}

export function formatSummary(countsByLocale) {
  const rows = Object.entries(countsByLocale).map(
    ([locale, { added, modified, deleted, renamed }]) =>
      `| ${locale} | ${added} | ${modified} | ${deleted} | ${renamed} |`
  );
  return [
    'Challenge files:',
    '',
    '| Locale | Added | Modified | Deleted | Renamed |',
    '| --- | ---: | ---: | ---: | ---: |',
    ...rows
  ].join('\n');
}

function formatStringsSummary(countsByLocale) {
  const rows = Object.entries(countsByLocale).map(
    ([locale, { added, modified, deleted }]) =>
      `| ${locale} | ${added} | ${modified} | ${deleted} |`
  );
  return [
    'Client strings:',
    '',
    '| Locale | Added | Modified | Deleted |',
    '| --- | ---: | ---: | ---: |',
    ...rows
  ].join('\n');
}

function formatDifferences(differences) {
  return Object.entries(differences)
    .flatMap(([locale, { missing, extra }]) => [
      `${locale}:`,
      ...missing.map(file => `  missing ${file}`),
      ...extra.map(file => `  extra   ${file}`)
    ])
    .join('\n');
}

function main() {
  const { values } = parseArgs({
    options: {
      'english-repo': { type: 'string' },
      from: { type: 'string' },
      to: { type: 'string' },
      'i18n-repo': { type: 'string' },
      'summary-file': { type: 'string' }
    }
  });
  for (const name of ['english-repo', 'from', 'to', 'i18n-repo', 'summary-file']) {
    if (!values[name]) {
      throw new Error(`Missing --${name}`);
    }
  }
  const options = {
    englishRepo: values['english-repo'],
    from: values.from,
    to: values.to,
    i18nRepo: values['i18n-repo']
  };

  const challengeCounts = syncLocales(options);
  const stringCounts = syncClientStrings({
    ...options,
    locales: listLocales(options.i18nRepo)
  });
  const summary = `${formatSummary(challengeCounts)}\n\n${formatStringsSummary(stringCounts)}`;
  console.log(summary);

  const differences = findFileSetDifferences(options);
  if (Object.keys(differences).length > 0) {
    console.error(
      `These locales don't have the same challenge files as English:\n${formatDifferences(differences)}`
    );
    process.exitCode = 1;
    return;
  }
  fs.writeFileSync(values['summary-file'], `${summary}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
