#!/bin/bash
set -e

# Resolve the repo root from this script's own location, so it works on any machine.
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Ensure brew-installed tools (vercel, etc.) are on PATH, when brew exists
if [ -x /home/linuxbrew/.linuxbrew/bin/brew ]; then
  eval "$(/home/linuxbrew/.linuxbrew/bin/brew shellenv bash)"
fi

cd "$REPO"

echo "==> Staging all changes..."
git add -A

if git diff --cached --quiet; then
  echo "==> Nothing to commit, skipping."
else
  TIMESTAMP=$(date '+%Y-%m-%d %H:%M')
  git commit -m "chore: update site ($TIMESTAMP)"
fi

echo "==> Pushing..."
git push

echo "==> Vercel preview deploy..."
vercel

echo "==> Vercel production deploy..."
vercel --prod

echo "==> Done!"
