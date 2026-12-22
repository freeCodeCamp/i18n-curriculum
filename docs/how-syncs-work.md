# How syncs work

For maintainers. The [README](../README.md) covers when to run a sync.

Two repositories are involved:

- **freeCodeCamp** holds the original English.
- **i18n-curriculum**, this repository, holds the locale files: the translations, plus the English that is not translated yet.

The sync copies English changes from freeCodeCamp to i18n-curriculum. It does not translate anything.

```mermaid
sequenceDiagram
    participant L as freeCodeCamp<br/>at the last sync
    participant F as freeCodeCamp<br/>now
    participant I as i18n-curriculum<br/>(locale files)

    Note over L,F: 1. Compare the English<br/>in these two versions
    F->>I: 2. Apply the differences<br/>to every locale
    Note over I: 3. Open and merge<br/>the sync PR
    opt If the update PR<br/>box is checked
        I->>F: 4. Open an update PR
    end
```

## How a sync decides what to change

The [sync workflow](../.github/workflows/sync-curriculum-with-fcc-main.yml) compares two commits of freeCodeCamp `main`: the one that the last sync copied, and the latest one. It applies the differences to every locale in i18n-curriculum. It does not check when a lesson or string was translated.

Each sync writes the freeCodeCamp commit it copied in its own commit message in i18n-curriculum, as `English main commit: <sha>`. The next sync starts from that commit.

| English in freeCodeCamp since the last sync | Lesson in every locale in i18n-curriculum | Client string in every locale in i18n-curriculum |
| --- | --- | --- |
| Not changed | Keeps its translation | Keeps its translation |
| Added | Added in English | Added in English |
| Edited | The whole lesson is replaced with English, even if only its code changed | Only that string is replaced with English |
| Only renumbered or moved | Keeps its translation, with the new number | Does not apply |
| Only the lesson title reworded | Keeps its translation, with the new title in English | Does not apply |
| Removed | Removed | Removed |

For example:

1. December 1: a sync copies the English from freeCodeCamp to i18n-curriculum.
2. December 10: a translation of a lesson, made from the December 1 English, is merged into i18n-curriculum.
3. December 15: the next sync compares the December 1 English in freeCodeCamp with the December 15 English in freeCodeCamp. The date of the translation does not matter.

| English of the lesson in freeCodeCamp | Lesson in i18n-curriculum after the December 15 sync |
| --- | --- |
| Not edited after December 1 | Keeps the translation |
| Edited on December 5, before the translation | Replaced with the new English, because the translation was made from the December 1 English |
| Edited on December 12, after the translation | Replaced with the new English |
