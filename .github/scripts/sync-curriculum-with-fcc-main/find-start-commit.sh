#!/usr/bin/env bash
# Finds the English main commit the locales last matched and writes it to the
# step output `sha`: INPUT_START when set, otherwise the marker line in
# camperbot's commit on the last merged sync pull request. Fails unless the
# commit is on English main at or before TARGET.
#
# Env: INPUT_START, TARGET, ENGLISH_DIR, MARKER, SYNC_BRANCH, ENGLISH_REPO,
# GITHUB_REPOSITORY, GH_TOKEN.
set -euo pipefail

fail() {
  echo "::error::$1"
  exit 1
}

if [ -n "$INPUT_START" ]; then
  start="$INPUT_START"
else
  pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "$SYNC_BRANCH" \
    --author camperbot --state merged --limit 100 \
    --json number,mergedAt --jq 'sort_by(.mergedAt) | last | .number // empty')
  if [ -z "$pr" ]; then
    fail "No merged sync pull request found. Run the workflow again with english_start_commit set."
  fi
  # Read camperbot's commit, not the pull request description or the squash
  # commit: the description is editable and squashing drops the commit body.
  start=$(gh api "repos/$GITHUB_REPOSITORY/pulls/$pr/commits?per_page=100" \
    --jq '[.[] | select(.author.login == "camperbot")] | last | .commit.message // ""' \
    | sed -nE "s/^$MARKER ([0-9a-f]{40})$/\1/p" | tail -n 1)
  if [ -z "$start" ]; then
    fail "Pull request #$pr has no camperbot commit with a \"$MARKER <sha>\" line. Run the workflow again with english_start_commit set."
  fi
fi

if ! [[ "$start" =~ ^[0-9a-f]{40}$ ]]; then
  fail "english_start_commit must be a full 40-character commit SHA."
fi
if ! git -C "$ENGLISH_DIR" merge-base --is-ancestor "$start" "$TARGET" 2>/dev/null; then
  fail "$start is not a commit on $ENGLISH_REPO main."
fi

echo "Syncing English changes from $start to $TARGET."
echo "sha=$start" >> "$GITHUB_OUTPUT"
