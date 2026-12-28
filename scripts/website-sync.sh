#!/bin/sh
# FreightIQ website sync guard
# Shared by all local website worktrees. Nothing here moves a branch or edits files.
set -eu
stop() { echo "FreightIQ website: $*" >&2; exit 1; }
mode=${1:-check}
common=$(git rev-parse --path-format=absolute --git-common-dir)
root=$(git rev-parse --show-toplevel)
branch=$(git symbolic-ref --quiet --short HEAD || true)
head=$(git rev-parse --verify HEAD)
primary() {
  [ "$root/.git" = "$common" ] && [ "$branch" = main ] ||
    stop "Use main in the primary checkout at ${common%/.git} for publishing."
}
# Git already supplies the live remote tip to pre-push. Reject side-door main updates.
if [ "$mode" = pre-push ]; then
  while read -r src local_tip dst remote_tip; do
    case "$dst" in
      refs/heads/archive/website-training-*) stop "The training archive stays local." ;;
      refs/heads/main)
        primary
        [ "${2:-}" = origin ] && [ "${3:-}" = "$(git remote get-url --push origin)" ] ||
          stop "Use the configured origin for main."
        [ "$src" = refs/heads/main ] && [ "$local_tip" = "$head" ] ||
          stop "Push the current main branch only. Deletion and alternate sources are blocked."
        git merge-base --is-ancestor "$remote_tip" "$local_tip" ||
          stop "GitHub changed or the histories diverged. Fetch and review before publishing."
        ;;
    esac
  done
  exit 0
fi
case "$mode" in
  install)
    primary
    [ -z "$(git config --get core.hooksPath || true)" ] || stop "Review the existing hooks path first."
    hooks="$common/hooks"
    mkdir -p "$hooks"
    for file in pre-commit pre-push website-sync; do
      if [ -e "$hooks/$file" ] || [ -L "$hooks/$file" ]; then
        grep -q '^# FreightIQ website sync guard$' "$hooks/$file" || stop "Existing $file preserved. Review before installing."
      fi
    done
    alias_cmd='!sh "$(git rev-parse --path-format=absolute --git-common-dir)/hooks/website-sync" check'
    old=$(git config --get alias.site-check || true)
    [ -z "$old" ] || [ "$old" = "$alias_cmd" ] || stop "Existing site-check alias preserved."
    install -m 755 "$0" "$hooks/website-sync"
    for hook in pre-commit pre-push; do
      printf '%s\n' '#!/bin/sh' '# FreightIQ website sync guard' 'exec sh "$(dirname "$0")/website-sync" '"$hook"' "$@"' > "$hooks/$hook"
      chmod 755 "$hooks/$hook"
    done
    git config --local alias.site-check "$alias_cmd"
    git config --local pull.ff only
    exit 0 ;;
  pre-commit)
    # Preserve the ability to save work on a local topic branch.
    [ "$branch" = main ] || exit 0
    primary ;;
  check) primary ;;
  *) stop "Expected check or install." ;;
esac
tip=$(GIT_TERMINAL_PROMPT=0 git ls-remote --exit-code origin refs/heads/main) ||
  stop "Cannot verify GitHub main. No local files were changed."
tip=${tip%%[[:space:]]*}
if [ "$mode" = pre-commit ]; then
  git merge-base --is-ancestor "$tip" "$head" 2>/dev/null ||
    stop "Local main is stale or diverged. Fetch and compare it with origin/main first."
else
  [ "$tip" = "$head" ] || stop "Local main differs from GitHub. Fetch and inspect both sides."
  [ -z "$(git status --porcelain --untracked-files=all)" ] ||
    stop "Local work is present. Review git status before editing or publishing."
  echo "FreightIQ website main is clean and matches GitHub at $head"
fi
