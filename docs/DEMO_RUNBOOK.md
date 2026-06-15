# Demo runbook

Mechanical, minute-by-minute procedure. The narrative is in
[TALKING_TRACK.md](TALKING_TRACK.md).

---

## T-1 day: dress rehearsal (do not skip)

```bash
git clone <repo> && cd <repo>
npm install
npx playwright install chromium --with-deps   # ~150 MB — never on stage wifi
npm run test:unit && npm run test:e2e && npm run build-storybook
```

All green? Now stage the demo state:

```bash
demo-kit/reset-demo.sh
git status        # review what reset removed — do NOT commit this state
```

> **Why the rehearsal matters:** running every step once warms the npm
> cache and downloads the Playwright browser, so the live `npm install`
> steps take seconds, not minutes, and survive bad conference wifi.
> The reset script does **not** delete `node_modules` or the Playwright
> browser cache — that's deliberate.

One-time repo setup for the finale:
- **Settings → Pages → Build and deployment → Deploy from a branch →
  `gh-pages` / root.** (The branch appears after the first deploy; you
  can pre-create it by pushing any commit, or do a throwaway PR the day
  before — recommended, it also verifies Actions permissions.)
- **Settings → Actions → General → Workflow permissions → Read and
  write** (needed for the gh-pages push and the PR comment).

Fallback plan: keep a `demo-complete` branch (the fully-installed
state) checked out in a second terminal/worktree. If a live step
breaks, `git checkout demo-complete` and keep talking.

---

## Live sequence

| # | Command | While it runs |
|---|---|---|
| 0 | `demo-kit/steps/step-0-corporate-setup.sh` | Mention `vstx install` placeholder. Then `npm run dev`, tour the app. |
| 1 | `demo-kit/steps/step-1-vitest.sh` | Open `vitest.config.ts`, `src/test/setup.ts`. After green: walk the 4 test files. Optionally `npm test` watch mode: break a reducer live, watch it fail, fix it. |
| 2 | `demo-kit/steps/step-2-storybook.sh` then `npm run storybook` | Tour Button → Greeting (play fn) → TodoList Empty/ServerError/SlowNetwork. |
| 3 | `demo-kit/steps/step-3-playwright.sh` | Open spec + feature file side by side. After green: `npm run test:e2e:ui`, run one test, scrub the trace. |
| 4 | `demo-kit/steps/step-4-cicd.sh` | Open the three workflow files, explain the Pages folder scheme. |

### The PR finale

```bash
git checkout -b feat/friendlier-empty-state

# Visible change + its test, same commit:
#   src/features/todos/TodoList.tsx   → change the empty-state copy
#   src/features/todos/TodoList.test.tsx → update the assertion
#   e2e/features/todos.feature        → (only if copy is asserted there)

npm run test:unit                      # prove it locally first
git add -A
git commit -m "feat: friendlier empty state for the todo list"
git push -u origin HEAD
```

Open the PR in the browser. Narrate while checks run:
1. Four CI jobs fan out (unit / e2e / build / storybook).
2. `Storybook preview deploy` pushes to `gh-pages/pr-<N>/` and the bot
   comments the preview link — click it.
3. Show the Pages root index listing `main` + the PR.
4. Merge the PR → `storybook-cleanup` removes `pr-<N>/`; refresh the
   index to show it gone. CI runs again on `main`, and the `main/`
   Storybook redeploys.

---

## Timing budget (60 min)

| Segment | Time |
|---|---|
| Opening + app tour | 5 |
| Vitest | 12 |
| Storybook | 8 |
| Playwright (incl. UI mode) | 12 |
| CI/CD + PR finale | 10 |
| Close + Q&A | 13 |

CI wait time is the riskiest segment — keep talking through the
workflow YAML while jobs run, and have yesterday's throwaway PR open
in a tab as the backup screenshot.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `npm install` slow/fails on stage | You rehearsed, so the cache is warm: `npm install --prefer-offline`. Worst case: `git checkout demo-complete`. |
| Playwright browser download fails | It's already in `~/.cache/ms-playwright` from rehearsal — the install step is a no-op. Don't clear caches before the demo. |
| Port 5173/6006 busy | `lsof -ti :5173 | xargs kill` — strictPort is on, so the error is loud, not silent. |
| Pages 404 right after deploy | First Pages deploy can take ~1 min to provision. The throwaway PR the day before provisions it. |
| PR comment didn't appear | Check Settings → Actions → Workflow permissions = Read and write. |
| e2e flaky on stage | `npm run test:e2e -- --workers=1` and blame nothing else until proven. |

## Reset between rehearsals

```bash
demo-kit/reset-demo.sh && git checkout -- package.json package-lock.json 2>/dev/null || true
git status   # should show only deletions of snapped-in files
git checkout .   # restore everything → fully-installed state again
```
