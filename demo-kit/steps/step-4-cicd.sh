#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────
# STEP 4 — Snap in the GitHub Actions workflows (CI + Storybook Pages)
#
# What the audience sees:
#   1. Three workflow files dropped into .github/workflows/
#   2. A PR is opened → CI runs all suites; Storybook deploys to
#      https://<owner>.github.io/<repo>/pr-<N>/ and the bot comments
#      the preview link on the PR
# ─────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/../.."

echo "▶ Snapping in GitHub Actions workflows…"
mkdir -p .github/workflows
cp demo-kit/workflows/ci.yml \
   demo-kit/workflows/storybook-pages.yml \
   demo-kit/workflows/storybook-cleanup.yml \
   .github/workflows/

echo "✅ Step 4 complete. Next (live, narrated):"
echo "   git checkout -b feature/add-priority-badge"
echo "   <make a small change>"
echo "   git add -A && git commit -m 'feat: ...' && git push -u origin HEAD"
echo "   → open the PR, watch CI + the Storybook preview comment appear."
echo ""
echo "   One-time repo setup: Settings → Pages → deploy from gh-pages branch."
