# Talking track — "Testing standards, live"

Target length: **60 minutes** (45 content + 15 buffer/Q&A).
Format: live coding from a reset repo, one `demo-kit` step at a time.
Everything you run is scripted; everything you say is below. Adjust
freely — the *key messages* in each section are the part to keep.

---

## 0. Opening (5 min)

> "This is a hello-world app: a greeting, a counter, and a todo list.
> It's deliberately tiny — but it has every ingredient our real apps
> have: UI components, a Redux store, RTK Query talking to an API,
> loading states, error states, and user input that can go wrong.
>
> Here's the twist: **all the tests are already written. None of the
> test tooling is installed.** In the next 45 minutes we'll install
> Vitest, Storybook, and Playwright from scratch, snap in one config
> file per tool, and watch three layers of tests light up. At the end
> we'll open a real PR and watch CI and the Storybook preview deploy
> run."

Run `npm run dev`, click around for 60 seconds: type a name, bump the
counter, add a todo, toggle a checkbox, show the filters.

**Key messages**
- The mock API (MSW) is the same in dev, tests, and Storybook. One
  source of truth for "what the server does", including its error
  responses. No backend needed, no flaky wifi risk.
- "If your app is hard to test, it's usually the app's fault, not the
  test's. This app was *designed* to be testable — that's the standard."

Mention (don't dwell): in the corporate repo, step 0 also runs
`vstx install` for the private UI libraries.

---

## 1. Vitest — unit & component tests (12 min)

Run: `demo-kit/steps/step-1-vitest.sh`

While npm installs, narrate what's coming:

> "Vitest is our unit-test runner — it's Vite-native, so it reuses the
> exact same build pipeline as the app. One config file, one setup
> file, no Babel, no transformer config."

Open `vitest.config.ts` (10 lines) and `src/test/setup.ts`:

> "The setup file does three things after every test: unmount React,
> reset the mock API handlers, reset the mock database. **Test
> isolation is non-negotiable** — every test starts from the same
> world."

When the run goes green (33 tests), walk the pyramid bottom-up:

1. **`counterSlice.test.ts`** — "A reducer is just a function. No DOM,
   no mocks, sub-millisecond. Note the edge case: the counter never
   goes below zero. Business rules live in slices, so that's where we
   test them."
2. **`todosApi.test.ts`** — the centerpiece. Open it and walk through:
   - cache population: "we dispatch the real thunk and assert on the
     cache, no component involved"
   - request de-duplication: "two subscribers, one network call —
     that's RTK Query's contract, and we *prove* it"
   - tag invalidation: "addTodo invalidates the list tag → refetch"
   - **optimistic update + rollback**: "we slow the mock server down,
     dispatch the toggle, and assert the cache already flipped *while
     the request is still in flight*. Then we make the server reject
     it and assert the cache rolled back. This is the test that
     catches the bug users actually see."
3. **`TodoList.test.tsx`** — "Component tests get a *real* store via
   `renderWithProviders` and a *real* (mock) API. We don't mock hooks,
   we don't mock dispatch — we test the wiring, because the wiring is
   where bugs live."
4. **`AddTodoForm.test.tsx`** — "Edge cases: empty, whitespace,
   over-length, server rejection. Note the assertion that the API was
   *not* called for invalid input."

**Key messages**
- Test behaviour through public APIs (the store, the screen) — never
  implementation details.
- `makeStore()` per test, never a shared singleton.
- MSW overrides (`server.use(...)`) are how we simulate failures.

---

## 2. Storybook — the component workshop (8 min)

Run: `demo-kit/steps/step-2-storybook.sh`, then `npm run storybook`.

> "Storybook is where components live outside the app. Two snap-in
> files: `main.ts` says where stories are; `preview.tsx` gives every
> story a fresh Redux store and the same MSW mock API."

Show, in order:
1. `Components/Button` — variants, autodocs, the a11y panel.
2. `Features/Greeting → TypeAName` — "stories can have *play
   functions*: interaction tests that run right here in the browser."
3. `Features/TodoList` — the money shot:
   > "Empty, ServerError, SlowNetwork. Try reaching these states by
   > clicking around the real app — you can't, not reliably. Here each
   > one is a permalink. Designers and QA review these states without
   > running anything."

**Key messages**
- Stories are executable specs for visual states, especially the
  unhappy paths.
- Per-PR deploys (coming in step 4) mean reviewers browse these in the
  PR, not on your machine.

---

## 3. Playwright — e2e, regular and BDD (12 min)

Run: `demo-kit/steps/step-3-playwright.sh`

While the browser downloads:

> "Playwright drives a real Chromium against the real app served by
> Vite. One config, two *projects*: 'e2e' runs regular specs, 'bdd'
> runs tests generated from Gherkin feature files."

When green (23 tests), open side by side:
- `e2e/specs/todos.spec.ts` — "regular style: locators by *role* and
  *label*, the way a user finds things. Auto-waiting assertions, no
  sleeps. Note the optimistic-UI test and the failure-mode tests —
  we inject API failures with a query param (`?scenario=flaky`)
  because the mock API runs *inside* the page."
- `e2e/features/todos.feature` + `steps/app.steps.ts` — "BDD style:
  the feature file is readable by a PO; each step is three lines of
  Playwright. `bddgen` compiles features into normal Playwright tests
  — same runner, same report, zero extra infrastructure."

> "When do we use which? Specs for engineering-driven coverage; BDD
> when acceptance criteria come from the business and we want the
> tests to *be* the criteria."

Finish with the showpiece: `npm run test:e2e:ui` — run one test in UI
mode, scrub the timeline, show the DOM snapshots.

**Key messages**
- Role/label locators = accessibility for free.
- Edge cases at e2e level: validation, server errors, retry recovery.
- BDD is a *style*, not a separate stack.

---

## 4. CI/CD + the PR finale (10 min)

Run: `demo-kit/steps/step-4-cicd.sh`

> "Three workflow files. `ci.yml` runs four parallel jobs: Vitest with
> coverage, Playwright, the production build, and the Storybook build.
> `storybook-pages.yml` is the interesting one: every PR's Storybook
> is deployed to the *same* GitHub Pages site, in its own folder —
> `/pr-12/`, `/pr-13/` — with a generated index page listing them all,
> and the workflow comments the preview link on the PR. When the PR
> closes, a cleanup workflow deletes its folder."

Then the live PR (commands in the runbook):

1. Branch, make a small visible change (e.g. add a `Badge` variant or
   change the empty-state copy *and its test* — emphasize: "the test
   changes in the same commit as the behaviour").
2. Commit, push, open the PR.
3. Watch checks appear; open the Storybook preview comment; show the
   indexed Pages root listing `main/` + `pr-1/`.
4. Merge; show the cleanup workflow removing the preview.

**Key messages**
- The pipeline is the standard: nothing merges without all four jobs.
- Storybook previews turn PR review into *visual* review.
- (Corporate note: the `vstx install` step is a one-line uncomment in
  each workflow.)

---

## Close (3 min)

> "Recap: one tiny app, three tools, three layers — slice and cache
> tests in Vitest, visual states in Storybook, user journeys in
> Playwright, regular and BDD. Each tool was one install plus one
> snap-in config, because the *app* was built testable. The configs in
> demo-kit are the proposed standard — they're meant to be copied into
> your repos nearly as-is."

Q&A. Likely questions and short answers:
- *"Why MSW instead of mocking fetch/axios?"* — One mock at the
  network boundary serves unit, component, Storybook, and e2e layers;
  mocking fetch only serves one and couples tests to implementation.
- *"Why not mock the RTK Query hooks in component tests?"* — Then
  you're testing your mocks. The wiring (cache, invalidation,
  optimistic updates) is exactly what breaks.
- *"BDD overhead?"* — playwright-bdd is codegen, not a runner; if the
  team doesn't read Gherkin, skip it — the standard is Playwright
  either way.
- *"Coverage targets?"* — point at `npm run test:coverage`, defer
  thresholds to the standards doc (backfill).
