#!/usr/bin/env bash
# Redeploy https://run.local in the background after main changes. Called by the hooks in .githooks.
# Does nothing until scripts/deploy-local has installed it once. Never fails the Git command.
repo="$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0
case "$(uname -s)" in
  Darwin)
    installed="$HOME/Library/LaunchAgents/local.quinntyne-run.mdns.plist"
    log="$HOME/Library/Logs/Quinntyne Run/deploy.log"
    ;;
  *)
    installed="${LOCALAPPDATA:-}/Quinntyne Run/wwwroot/version.txt"
    log="${LOCALAPPDATA:-}/Quinntyne Run/deploy.log"
    ;;
esac
[ -f "$installed" ] || exit 0
[ "${QUINNTYNE_RUN_NO_DEPLOY:-}" = 1 ] && exit 0
[ "$(git symbolic-ref --quiet --short HEAD)" = main ] || exit 0
git_dir="$(git rev-parse --git-dir)"
# In the middle of a rebase every commit gets here. post-rewrite deploys once at the end.
{ [ -d "$git_dir/rebase-merge" ] || [ -d "$git_dir/rebase-apply" ]; } && exit 0

mkdir -p "$(dirname "$log")"
echo "Deploying to https://run.local in the background (log: $log)"
(echo "=== $(date) $(git rev-parse --short HEAD)" && PATH="/opt/homebrew/bin:/usr/local/bin:$PATH" node "$repo/scripts/lib/deploy.mjs") >> "$log" 2>&1 < /dev/null &
disown 2>/dev/null || true
exit 0
