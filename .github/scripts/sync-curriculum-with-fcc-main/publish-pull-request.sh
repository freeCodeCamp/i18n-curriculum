#!/usr/bin/env bash
# Commits the locale changes as camperbot with the marker line the next run
# starts from, force-pushes the sync branch, then opens or updates the sync
# pull request and squash-merges it. Sets the step output `merged` to false
# when every locale already matched English.
#
# Env: START, TARGET, SUMMARY_FILE, MARKER, SYNC_BRANCH, ENGLISH_REPO,
# CAMPERBOT_EMAIL, GH_TOKEN (camperbot's token), and the GITHUB_* defaults.
set -euo pipefail

if [ -z "$(git status --porcelain -- curriculum/challenges client)" ]; then
  echo "Every locale already matches English at $TARGET."
  echo "merged=false" >> "$GITHUB_OUTPUT"
  exit 0
fi

title='chore(i18n): sync English curriculum and client string changes'

git config user.name camperbot
git config user.email "$CAMPERBOT_EMAIL"
git add --all -- curriculum/challenges client
git commit --quiet --file - <<EOF
$title

$MARKER $TARGET
Previous English main commit: $START
EOF
git push --quiet --force \
  "https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY.git" \
  "HEAD:refs/heads/$SYNC_BRANCH"

body="$RUNNER_TEMP/body.md"
cat > "$body" <<EOF
Applies English challenge and client string changes from $ENGLISH_REPO main to every locale.

- English main commit: $ENGLISH_REPO@$TARGET
- Previous English main commit: $ENGLISH_REPO@$START
- English changes: https://github.com/$ENGLISH_REPO/compare/$START...$TARGET

$(cat "$SUMMARY_FILE")

Opened by the [$GITHUB_WORKFLOW workflow]($GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID).
EOF

pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "$SYNC_BRANCH" \
  --state open --json url --jq '.[0].url // empty')
if [ -n "$pr" ]; then
  gh pr edit "$pr" --repo "$GITHUB_REPOSITORY" --title "$title" --body-file "$body"
else
  pr=$(gh pr create --repo "$GITHUB_REPOSITORY" --base main \
    --head "$SYNC_BRANCH" --title "$title" --body-file "$body")
fi
gh pr merge "$pr" --repo "$GITHUB_REPOSITORY" --squash

printf 'Merged %s.\n\n%s\n' "$pr" "$(cat "$SUMMARY_FILE")" >> "$GITHUB_STEP_SUMMARY"
echo "merged=true" >> "$GITHUB_OUTPUT"
