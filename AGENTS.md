<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## FreightIQ website synchronization

Every website task starts from robbyeickhoff/freightiq-site on main. Follow the FreightIQ Engineering Playbook and its separate approval requirements for commits, pushes and deployment.

1. Before editing on the Mac, run `git site-check` in /Users/robbyeickhoff/mfi/freightiq-site. In a fresh clone, verify origin and run `sh scripts/website-sync.sh check`. Install the local safeguards with `sh scripts/website-sync.sh install` when authorized. Reinstall after script updates. Hooks are local to each clone.
2. If the check fails, inspect `git status --short --branch`, `git worktree list`, `git fetch origin main` and `git rev-list --left-right --count HEAD...origin/main`. Only fast-forward a clean, behind-only primary main with `git merge --ff-only origin/main`, then check again. Stop and report any unresolved differences or unavailable remote. Preserve local work before reconciliation. Never discard drafts, force-push or automatically stash changes.
3. Keep unfinished previews in separate branches and working folders. Publish to main only from the primary checkout after reviewing the exact approved files and testing them. Check the remote again before committing and pushing. Run `sh tests/website-sync.test.sh` for safeguard changes.
4. With GitHub-only access, record the current main commit before work and verify it again before writing. Stop if it changed. Never assume Mac hooks ran. After an approved push, verify the remote commit, run `git site-check` on the Mac when available and report any outstanding local work. Report deployment separately.
