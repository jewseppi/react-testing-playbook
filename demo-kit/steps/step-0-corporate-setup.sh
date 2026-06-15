#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────
# STEP 0 — Corporate prerequisites (placeholder for the work repo)
#
# In the corporate repo this is where we authenticate to the private
# registry and pull the internal UI libraries before anything else:
#
#     vstx install
#
# This public demo repo has no private dependencies, so this step only
# verifies the toolchain and warms the npm cache.
# ─────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/../.."

echo "▶ Node $(node --version) / npm $(npm --version)"

# vstx install   # ← uncomment in the corporate repo

npm install
echo "✅ Step 0 complete — base app dependencies installed."
echo "   Try it: npm run dev  →  http://localhost:5173"
