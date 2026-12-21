#!/bin/sh

set -eu

mode="deploy"
if [ "${1:-}" = "--dry-run" ]; then
  mode="dry-run"
  shift
fi

fail() {
  printf '%s\n' "deploy: $*" >&2
  exit 1
}

[ "$mode" != "dry-run" ] || [ "$#" -eq 0 ] || fail "dry run compares the committed revision"

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" || fail "run from inside the Git repository"
cd "$repo_root"

[ "$(git branch --show-current)" = "master" ] || fail "switch to master before deploying"

git fetch --quiet origin master gh-pages
git merge-base --is-ancestor origin/master HEAD || fail "integrate origin/master before deploying"

if [ "$#" -gt 0 ]; then
  git add -- "$@"
  if ! git diff --quiet HEAD -- "$@"; then
    git commit --only -m "blog: publish selected changes" -- "$@"
  fi
fi

local_revision="$(git rev-parse HEAD)"
temporary_root="$(mktemp -d "${TMPDIR:-/tmp}/chernomord-deploy.XXXXXX")"
source_directory="$temporary_root/source"
build_directory="$temporary_root/build"
cache_directory="$temporary_root/cache"
publish_worktree="$temporary_root/gh-pages"
worktree_added=0

cleanup() {
  if [ "$worktree_added" -eq 1 ]; then
    git worktree remove --force "$publish_worktree" >/dev/null 2>&1 || true
  fi
  rm -rf "$temporary_root"
}
trap cleanup EXIT HUP INT TERM

mkdir "$source_directory"
git archive --format=tar --output="$temporary_root/source.tar" "$local_revision"
tar -xf "$temporary_root/source.tar" -C "$source_directory"

(
  cd "$source_directory"
  if [ -d "$repo_root/node_modules" ] && cmp -s package-lock.json "$repo_root/package-lock.json"; then
    ln -s "$repo_root/node_modules" node_modules
  else
    npm ci
  fi
  printf '%s\n' "Building committed revision $local_revision"
  hugo build --logLevel info --minify --cleanDestinationDir --ignoreCache --cacheDir "$cache_directory" --destination "$build_directory"
  npm run typograf -- "$build_directory"
)

git worktree add --quiet --detach "$publish_worktree" origin/gh-pages
worktree_added=1

if [ "$mode" = "dry-run" ]; then
  printf '%s\n' "Changes that would be published to gh-pages:"
  rsync -anic --delete --exclude '.git' "$build_directory/" "$publish_worktree/"
  exit 0
fi

git push origin "$local_revision:master"
rsync -ac --delete --exclude '.git' "$build_directory/" "$publish_worktree/"
git -C "$publish_worktree" add --all

if git -C "$publish_worktree" diff --cached --quiet; then
  printf '%s\n' "gh-pages already matches master at $local_revision"
  exit 0
fi

git -C "$publish_worktree" commit -m "deploy: $(git rev-parse --short "$local_revision")"
git -C "$publish_worktree" push origin HEAD:gh-pages
printf '%s\n' "Published $(git rev-parse --short "$local_revision") to gh-pages"
