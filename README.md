# freeCodeCamp curriculum translations

This repository holds the translations of the freeCodeCamp curriculum. The [freeCodeCamp repository](https://github.com/freeCodeCamp/freeCodeCamp) uses it as the `curriculum/i18n-curriculum` submodule.

## GHA workflows

### Sync i18n with English curriculum

The [Sync curriculum with freeCodeCamp main](https://github.com/freeCodeCamp/i18n-curriculum/actions/workflows/sync-curriculum-with-fcc-main.yml) workflow copies English challenge and client string (UI text and course intros) changes from freeCodeCamp `main` into every locale. It then opens and merges a pull request in this repository, and runs the Update i18n-curriculum submodule workflow.

Run it manually when an English challenge change on freeCodeCamp `main` needs to reach the locales, such as adding, removing, or reordering steps, or when client strings change.

Each sync brings in only the English that changed since the last one. [How syncs work](docs/how-syncs-work.md) explains which translations it keeps.

Uncheck "Open an update PR against the freeCodeCamp repo" when a translation comes immediately next, so the English changes and the translations reach freeCodeCamp in one pull request. The steps are in [Translation workflow](#translation-workflow).

### Submodule update in freeCodeCamp

The [Update i18n-curriculum submodule](https://github.com/freeCodeCamp/i18n-curriculum/actions/workflows/update-submodule.yml) workflow opens a pull request in freeCodeCamp that updates the `curriculum/i18n-curriculum` submodule to the latest commit in this repository.

The sync workflow runs it automatically after each sync, unless "Open an update PR against the freeCodeCamp repo" is unchecked. The pull request links to the changes it brings in from this repository. You can also run it manually whenever you want to bring the latest changes in this repository into freeCodeCamp, such as after merging a translation pull request.

## Translation workflow

A translation pass uses two repositories:

- i18n-curriculum, this repository, holds the translations.
- freeCodeCamp holds the original English, and receives the finished translations.

Run the commands from the root of your local copy of i18n-curriculum. They need Node.js.

1. Run the [sync workflow](https://github.com/freeCodeCamp/i18n-curriculum/actions/workflows/sync-curriculum-with-fcc-main.yml) with "Open an update PR against the freeCodeCamp repo" unchecked. It copies the latest English from freeCodeCamp into the `main` branch of i18n-curriculum.

2. When the workflow finishes, create a branch from the `main` branch of i18n-curriculum:

   ```sh
   git fetch https://github.com/freeCodeCamp/i18n-curriculum.git main
   git switch --create <branch> FETCH_HEAD
   ```

3. See how many lessons and strings are still in English in each locale. The count includes names that stay in English, such as `CSS Grid`. It leaves out translated lessons with only the title in English.

   ```sh
   node .github/scripts/translation/list-work.mjs
   ```

   To save a list of the exact lessons and strings for one locale, such as `espanol`:

   ```sh
   node .github/scripts/translation/list-work.mjs espanol
   ```

4. Translate the lessons and strings.

5. Open a pull request to the `main` branch of i18n-curriculum.

6. After that pull request is merged, run the [submodule update workflow](https://github.com/freeCodeCamp/i18n-curriculum/actions/workflows/update-submodule.yml). It opens a pull request in freeCodeCamp with the new English and the translations. Merge that pull request too.

> [!NOTE]
> If a sync runs while you are translating, merge the `main` branch of i18n-curriculum into your branch, then repeat step 3:
>
> ```sh
> git pull --no-rebase https://github.com/freeCodeCamp/i18n-curriculum.git main
> ```
>
> A merge conflict means the English changed after you translated it. Keep the new English, and translate it again.
