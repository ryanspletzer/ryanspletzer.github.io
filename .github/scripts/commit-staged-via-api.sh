#!/usr/bin/env bash
# Commit the staged changes to a branch through the GitHub GraphQL API.
#
# Commits created through the API are signed by GitHub. A commit made with
# the git CLI in a workflow is unsigned, and the required_signatures rule on
# main rejects any pull request that contains one.
#
# Required environment:
#   GH_TOKEN           token with contents: write on the repository
#   GITHUB_REPOSITORY  owner/name
#   BRANCH             branch to commit to
#   COMMIT_MESSAGE     commit headline
# Optional environment:
#   DEFAULT_BRANCH     refuse to commit when BRANCH equals it
#   MAX_BATCH_BYTES    raw bytes of added files per commit (default 15 MB)
#
# Large changes are split over several commits so no single request grows
# past what the API accepts; each commit builds on the one before it.
set -euo pipefail

: "${GH_TOKEN:?}" "${GITHUB_REPOSITORY:?}" "${BRANCH:?}" "${COMMIT_MESSAGE:?}"
max_batch_bytes="${MAX_BATCH_BYTES:-15000000}"

if [[ -n "${DEFAULT_BRANCH:-}" && "$BRANCH" == "$DEFAULT_BRANCH" ]]; then
  echo "Refusing to commit to $DEFAULT_BRANCH: it only accepts pull requests." >&2
  echo "Run this workflow on the pull request's branch instead." >&2
  exit 1
fi

if git diff --staged --quiet; then
  echo "No staged changes to commit."
  exit 0
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

head_oid="$(git rev-parse HEAD)"
commits=0

# Send one commit holding the additions and deletions gathered so far.
commit_batch() {
  local headline="$COMMIT_MESSAGE"
  if ((commits > 0)); then
    headline="$COMMIT_MESSAGE (part $((commits + 1)))"
  fi
  # The payload is built with jq and sent via --input rather than as field
  # arguments: one argument is capped at 128 KiB on Linux, far below a
  # base64 screenshot.
  jq -n \
    --arg repo "$GITHUB_REPOSITORY" \
    --arg branch "$BRANCH" \
    --arg headline "$headline" \
    --arg oid "$head_oid" \
    --slurpfile additions "$work/additions.jsonl" \
    --slurpfile deletions "$work/deletions.jsonl" \
    '{
      query: "mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }",
      variables: {
        input: {
          branch: {repositoryNameWithOwner: $repo, branchName: $branch},
          message: {headline: $headline},
          expectedHeadOid: $oid,
          fileChanges: {additions: $additions, deletions: $deletions}
        }
      }
    }' >"$work/payload.json"
  head_oid="$(gh api graphql --input "$work/payload.json" \
    --jq '.data.createCommitOnBranch.commit.oid')"
  if [[ ! "$head_oid" =~ ^[0-9a-f]{40}$ ]]; then
    echo "The API did not return a commit id." >&2
    exit 1
  fi
  commits=$((commits + 1))
  echo "Created commit $head_oid ($headline)"
  : >"$work/additions.jsonl"
  : >"$work/deletions.jsonl"
}

: >"$work/additions.jsonl"
: >"$work/deletions.jsonl"

# Deletions carry no content, so they all ride along with the first commit.
# --no-renames reports a rename as a deletion plus an addition.
while IFS= read -r -d '' path; do
  jq -n --arg path "$path" '{path: $path}' >>"$work/deletions.jsonl"
done < <(git diff --staged --no-renames --name-only --diff-filter=D -z)

batch_bytes=0
while IFS= read -r -d '' path; do
  size="$(wc -c <"$path" | tr -d ' ')"
  if ((batch_bytes > 0 && batch_bytes + size > max_batch_bytes)); then
    commit_batch
    batch_bytes=0
  fi
  base64 <"$path" | tr -d '\n' >"$work/blob.b64"
  jq -n --arg path "$path" --rawfile contents "$work/blob.b64" \
    '{path: $path, contents: $contents}' >>"$work/additions.jsonl"
  batch_bytes=$((batch_bytes + size))
done < <(git diff --staged --no-renames --name-only --diff-filter=AM -z)

if [[ -s "$work/additions.jsonl" || -s "$work/deletions.jsonl" ]]; then
  commit_batch
fi

echo "Committed to $BRANCH in $commits commit(s)."
