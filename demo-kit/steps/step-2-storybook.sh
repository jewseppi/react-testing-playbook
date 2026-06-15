#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────
# STEP 2 — Install Storybook, snap in the config, browse pre-wired stories
#
# What the audience sees:
#   1. Install Storybook + the a11y and MSW addons
#   2. Drop in .storybook/ (main.ts + preview.tsx)
#   3. Stories for every component appear, including Empty / Error /
#      SlowNetwork states of the TodoList that are driven by MSW
# ─────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/../.."

echo "▶ Installing Storybook…"
# Versions pinned to what this repo was validated with.
npm install -D storybook@10.4.4 @storybook/react-vite@10.4.4 @storybook/addon-a11y@10.4.4 msw-storybook-addon@2.0.7

echo "▶ Snapping in .storybook/…"
mkdir -p .storybook
cp demo-kit/configs/.storybook/main.ts demo-kit/configs/.storybook/preview.tsx .storybook/

echo "▶ Adding npm scripts…"
npm pkg set scripts.storybook="storybook dev -p 6006" \
  scripts.build-storybook="storybook build"

echo "▶ Verifying the static build…"
npm run build-storybook

echo "✅ Step 2 complete."
echo "   Live demo: npm run storybook  →  http://localhost:6006"
echo "   Show: Features/TodoList → Empty / ServerError / SlowNetwork stories"
