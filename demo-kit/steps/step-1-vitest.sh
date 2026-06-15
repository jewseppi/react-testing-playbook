#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────
# STEP 1 — Install Vitest, snap in the config, run the pre-wired tests
#
# What the audience sees:
#   1. Install the unit-test toolchain
#   2. Drop in one config file (demo-kit/configs/vitest.config.ts)
#   3. 33 pre-written tests light up green:
#      slices, RTK Query cache behaviour, components, edge cases
# ─────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/../.."

echo "▶ Installing Vitest + Testing Library…"
# Versions pinned to what this repo was validated with — no surprise
# majors on stage. Bump deliberately, then re-run all suites.
npm install -D vitest@4.1.8 @vitest/coverage-v8@4.1.8 jsdom@29.1.1 \
  @testing-library/react@16.3.2 @testing-library/user-event@14.6.1 @testing-library/jest-dom@6.9.1

echo "▶ Snapping in vitest.config.ts…"
cp demo-kit/configs/vitest.config.ts .

echo "▶ Adding npm scripts…"
npm pkg set scripts.test="vitest" \
  scripts.test:unit="vitest run" \
  scripts.test:coverage="vitest run --coverage"

echo "▶ Running the pre-wired unit & component tests…"
npx vitest run

echo "✅ Step 1 complete."
echo "   Talking points: store tests → src/features/**/**.test.ts(x)"
echo "   Watch mode for the demo: npm test"
