#!/bin/sh
# Real Git operations against a disposable local remote only.
set -eu
script=$(cd "$(dirname "$0")/../scripts" && pwd)/website-sync.sh
base=$(mktemp -d)
trap 'rm -rf "$base"' EXIT
cd "$base"
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null
export GIT_AUTHOR_NAME=Test GIT_AUTHOR_EMAIL=test@example.invalid
export GIT_COMMITTER_NAME=Test GIT_COMMITTER_EMAIL=test@example.invalid
reject() {
  expected=$1; shift
  if "$@" >"$base/log" 2>&1; then echo "Unexpected success: $*"; exit 1; fi
  grep -F "$expected" "$base/log" >/dev/null || { cat "$base/log"; exit 1; }
}
git init -q --bare -b main remote
git init -q -b main home
cd home
git remote add origin "$base/remote"
git commit -q --allow-empty -m initial
git push -q -u origin main
echo existing > .git/hooks/pre-commit
reject 'Existing pre-commit preserved' sh "$script" install
grep -q existing .git/hooks/pre-commit
mv .git/hooks/pre-commit "$base/example"
sh "$script" install
sh "$script" install
git site-check
echo draft > note
reject 'Local work is present' git site-check
git add note
git commit -qm normal
reject 'differs from GitHub' git site-check
git push -q origin main
git site-check
git worktree add -q --detach ../other HEAD
git -C ../other commit -qm separate --allow-empty
reject 'Use main in the primary' git -C ../other push origin HEAD:main
reject 'Use main in the primary' git -C ../other site-check
reject 'Deletion' git push origin :main
git clone -q "$base/remote" ../second
git -C ../second commit -qm upstream --allow-empty
git -C ../second push -q origin main
reject 'stale or diverged' git commit --allow-empty -m stale
reject 'differs from GitHub' git site-check
git pull -q --ff-only
git site-check
git commit -qm local --allow-empty
git -C ../second commit -qm second --allow-empty
git -C ../second push -q origin main
git fetch -q origin
reject 'stale or diverged' git commit --allow-empty -m diverged
reject 'histories diverged' git push --force origin main
git remote set-url origin "$base/absent"
reject 'Cannot verify' git commit --allow-empty -m offline
echo 'Website sync tests passed'
