#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────
# STEP 3 — Install Playwright (+ BDD), snap in the config, run e2e tests
#
# What the audience sees:
#   1. Install @playwright/test + playwright-bdd and the Chromium browser
#   2. Drop in playwright.config.ts (two projects: e2e + bdd)
#   3. 23 pre-wired tests run against the real app in a real browser:
#      regular specs AND Gherkin .feature files
# ─────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/../.."

echo "▶ Installing Playwright + playwright-bdd…"
# Versions pinned to what this repo was validated with.
npm install -D @playwright/test@1.56.1 playwright-bdd@9.0.0

echo "▶ Installing the Chromium browser…"
# --with-deps needs sudo/apt; fall back to browser-only on locked-down machines.
npx playwright install chromium --with-deps || npx playwright install chromium

echo "▶ Snapping in playwright.config.ts…"
cp demo-kit/configs/playwright.config.ts .

echo "▶ Adding npm scripts…"
npm pkg set scripts.test:e2e="bddgen && playwright test" \
  scripts.test:e2e:ui="bddgen && playwright test --ui"

echo "▶ Generating BDD specs from the .feature files and running everything…"
npm run test:e2e

echo "✅ Step 3 complete."
echo "   Show off: npm run test:e2e:ui   (Playwright UI mode)"
echo "   BDD sources: e2e/features/*.feature + e2e/features/steps/"
