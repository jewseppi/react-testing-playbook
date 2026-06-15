#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────
# RESET — put the repo back into its "pre-demo" state.
#
# Removes everything the step scripts install/snap in, while keeping:
#   • the app, the mock API, and ALL pre-written tests & stories
#   • demo-kit/ itself (the source of truth for configs & workflows)
#
# After running this, the live demo starts from step-0 again.
# ─────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/.."

echo "▶ Removing snapped-in config files…"
rm -f vitest.config.ts playwright.config.ts
rm -rf .storybook .github/workflows

echo "▶ Removing generated artifacts…"
rm -rf .features-gen test-results playwright-report coverage storybook-static dist

echo "▶ Removing tooling devDependencies…"
npm uninstall \
  vitest @vitest/coverage-v8 jsdom \
  @testing-library/react @testing-library/user-event @testing-library/jest-dom \
  @playwright/test playwright-bdd \
  storybook @storybook/react-vite @storybook/addon-a11y msw-storybook-addon \
  2>/dev/null || true

echo "▶ Removing npm scripts…"
for s in test test:unit test:coverage test:e2e test:e2e:ui storybook build-storybook; do
  npm pkg delete "scripts.$s" 2>/dev/null || true
done

echo ""
echo "✅ Reset complete. The repo is in pre-demo state:"
echo "   • app + mock API + all tests/stories still present (they just can't run yet)"
echo "   • run demo-kit/steps/step-0-corporate-setup.sh to begin"
