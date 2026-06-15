# react-testing-playbook

A deliberately small React app — a greeting card, a counter, and a todo
list — with **just enough surface area to demonstrate a complete,
corporate-grade testing setup**: Vitest, Storybook, and Playwright
(regular *and* BDD style), wired to Redux Toolkit + RTK Query and a mock
API.

Built for a live training session: the app and all tests are
pre-written; the *tooling* (configs, dependencies, CI workflows) is
installed live from [`demo-kit/`](demo-kit), one step at a time.

## The stack

| Layer | Choice | Why it's in the demo |
|---|---|---|
| App | React 19 + Vite + TypeScript | Standard SPA baseline |
| State | Redux Toolkit + RTK Query | Store tests, cache tests, optimistic updates |
| API | MSW (mock service worker) | Same mock API in dev, tests, and Storybook — no backend, no flaky wifi |
| Unit/component | Vitest + Testing Library | 33 tests: slices, cache behaviour, components, edge cases |
| Component workshop | Storybook + a11y + MSW addons | Stories incl. Empty / Error / Slow-network API states |
| E2E | Playwright + playwright-bdd | 23 tests: regular specs **and** Gherkin features |
| CI/CD | GitHub Actions | Test matrix + per-PR Storybook deploys to GitHub Pages |

## Quick start (everything already installed)

```bash
npm install
npm run dev              # app on http://localhost:5173
npm test                 # Vitest in watch mode
npm run test:unit        # Vitest, single run
npm run test:coverage    # + coverage report
npm run test:e2e         # bddgen + Playwright (e2e + bdd projects)
npm run test:e2e:ui      # Playwright UI mode — great on a projector
npm run storybook        # Storybook on http://localhost:6006
npm run build            # type-check + production build
npm run build-storybook  # static Storybook → storybook-static/
```

## Demo mode

For the live session the repo is reset to a "no tooling installed" state
and rebuilt step by step:

```bash
demo-kit/reset-demo.sh                    # strip tooling, keep app + tests
demo-kit/steps/step-0-corporate-setup.sh  # base deps (+ vstx install at work)
demo-kit/steps/step-1-vitest.sh           # unit & component tests light up
demo-kit/steps/step-2-storybook.sh        # stories light up
demo-kit/steps/step-3-playwright.sh       # e2e + BDD tests light up
demo-kit/steps/step-4-cicd.sh             # CI + Storybook Pages workflows
```

See **[docs/DEMO_RUNBOOK.md](docs/DEMO_RUNBOOK.md)** for the
minute-by-minute procedure and **[docs/TALKING_TRACK.md](docs/TALKING_TRACK.md)**
for the presenter script.

## What the tests demonstrate

- **Pure reducer tests** — `src/features/counter/counterSlice.test.ts`
  (including the "never below zero" business-rule edge case)
- **Store-level RTK Query tests** — `src/features/todos/todosApi.test.ts`:
  cache population, error states in the cache, request de-duplication,
  tag invalidation → refetch, **optimistic update + rollback**
- **Component tests with a real store + mock API** —
  `src/features/todos/TodoList.test.tsx`: loading → data, add/toggle/
  delete/filter, empty states, error state with retry recovery
- **Validation edge cases** — `src/features/todos/AddTodoForm.test.tsx`:
  empty, whitespace-only, over-length input, server rejection
- **E2E specs** — `e2e/specs/`: user journeys, optimistic UI, and
  failure modes injected via `/?scenario=server-error` & `/?scenario=flaky`
- **BDD features** — `e2e/features/*.feature` + step definitions,
  compiled to Playwright tests by `bddgen`
- **Stories** — every shared component, plus MSW-driven Empty / Error /
  SlowNetwork states and play-function interaction tests

## Storybook deploys (one Pages site, one folder per PR)

`storybook-pages.yml` builds Storybook on every PR and pushes it to the
`gh-pages` branch under `pr-<number>/` (and `main/` for the main
branch). A generated root `index.html` lists every live deployment, and
a bot comment on the PR links straight to its preview.
`storybook-cleanup.yml` removes the folder when the PR closes.

One-time setup: **Settings → Pages → Deploy from branch → `gh-pages`**.

## Project layout

```
src/
  app/            store.ts (makeStore pattern), typed hooks
  components/     Button, Checkbox, TextInput (+ stories)
  features/
    greeting/     hello-world component (+ tests, stories)
    counter/      plain Redux slice (+ tests, stories)
    todos/        RTK Query API, filter slice, UI (+ tests, stories)
  mocks/          MSW handlers + in-memory db (shared everywhere)
  test/           Vitest setup + renderWithProviders helper
e2e/
  specs/          regular Playwright tests
  features/       Gherkin .feature files + step definitions
demo-kit/         snap-in configs, workflows, step scripts, reset script
docs/             talking track, runbook, corporate porting notes
scripts/          gh-pages index generator
```

## Porting to the corporate repo

See **[docs/CORPORATE_PORTING.md](docs/CORPORATE_PORTING.md)** — where
`vstx install` slots in, swapping the shared components for the private
UI library, and mapping the Pages deploy to the internal process.
