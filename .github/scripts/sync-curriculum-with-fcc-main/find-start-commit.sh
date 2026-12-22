#!/usr/bin/env bash
# Finds the English main commit the locales last matched and writes it to the
# step output `sha`. It is the marker line in camperbot's commit on the last
# merged sync pull request. Fails unless the commit is on English main at or
# before TARGET.
#
# Env: TARGET, ENGLISH_DIR, MARKER, SYNC_BRANCH, ENGLISH_REPO,
# GITHUB_REPOSITORY, GH_TOKEN.
set -euo pipefail

fail() {
  echo "::error::$1"
  exit 1
}

pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "$SYNC_BRANCH" \
  --author camperbot --state merged --limit 100 \
  --json number,mergedAt --jq 'sort_by(.mergedAt) | last | .number // empty')
if [ -z "$pr" ]; then
  fail "No merged sync pull request found."
fi
# Read camperbot's commit, not the pull request description, which is editable.
start=$(gh api "repos/$GITHUB_REPOSITORY/pulls/$pr/commits?per_page=100" \
  --jq '[.[] | select(.author.login == "camperbot")] | last | .commit.message // ""' \
  | sed -nE "s/^$MARKER ([0-9a-f]{40})$/\1/p" | tail -n 1)
if [ -z "$start" ]; then
  fail "Pull request #$pr has no camperbot commit with a \"$MARKER <sha>\" line."
fi
if ! git -C "$ENGLISH_DIR" merge-base --is-ancestor "$start" "$TARGET" 2>/dev/null; then
  fail "$start is not a commit on $ENGLISH_REPO main."
fi

echo "Syncing English changes from $start to $TARGET."
echo "sha=$start" >> "$GITHUB_OUTPUT"
