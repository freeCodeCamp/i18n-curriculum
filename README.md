# freeCodeCamp curriculum translations

This repository holds the translations of the freeCodeCamp curriculum. The [freeCodeCamp repository](https://github.com/freeCodeCamp/freeCodeCamp) uses it as the `curriculum/i18n-curriculum` submodule.

## GHA workflows

### Sync i18n with English curriculum

The [Sync curriculum with freeCodeCamp main](https://github.com/freeCodeCamp/i18n-curriculum/actions/workflows/sync-curriculum-with-fcc-main.yml) workflow copies English challenge and client string (UI text and course intros) changes from freeCodeCamp `main` into every locale. It then opens and merges a pull request in this repository, and runs the Update i18n-curriculum submodule workflow.

Run it manually when an English challenge change on freeCodeCamp `main` needs to reach the locales, such as adding, removing, or reordering steps, or when client strings change.

Client strings are synced one by one. A string that is new or reworded in English appears in English in every locale until it is translated. A string removed from English is removed from every locale. All other translations stay.

By default, the workflow starts from the last checkpoint: the freeCodeCamp `main` commit in the camperbot commit message of the last merged sync pull request.

To start from a different `main` commit, enter its full 40-character SHA in the `english_start_commit` input. Use this when English changes were synced by hand after the last camperbot sync. In that case, the checkpoint in the camperbot commit message is older than the locales.

### Submodule update in freeCodeCamp

The [Update i18n-curriculum submodule](https://github.com/freeCodeCamp/i18n-curriculum/actions/workflows/update-submodule.yml) workflow opens a pull request in freeCodeCamp that updates the `curriculum/i18n-curriculum` submodule to the latest commit in this repository.

The sync workflow runs it automatically after each sync. You can also run it manually whenever you want to bring the latest changes in this repository into freeCodeCamp, such as after merging a translation pull request.
