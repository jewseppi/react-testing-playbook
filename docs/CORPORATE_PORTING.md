# Porting this demo to the corporate repo

This repo is the public, self-contained version. The work repo needs a
handful of substitutions — every one is marked in-code with a comment
containing `vstx` or "corporate".

## 1. Private UI libraries (`vstx install`)

Touch points, in order:

| Where | What to do |
|---|---|
| `demo-kit/steps/step-0-corporate-setup.sh` | Uncomment `vstx install` (runs before `npm install`). |
| `.github/workflows/*.yml` (×3) | Uncomment the `# - run: vstx install` step in every job. Add whatever registry auth secret `vstx` needs (e.g. `NPM_TOKEN` / `.npmrc` write) as a preceding step. |
| `src/components/` | `Button`, `Checkbox`, `TextInput` are stand-ins with deliberately conventional props. Replace their imports with the private library equivalents, or keep them as thin wrappers (recommended for the session — wrappers make the "swap the design system" story a one-file diff). |
| `docs/DEMO_RUNBOOK.md` rehearsal step | Add `vstx install` before `npm install`. |

Open question to backfill: whether `vstx install` must run before or
after `npm ci` in CI, and whether it needs a setup action of its own.

## 2. Storybook PR deploys → internal process

The public version implements: **one `gh-pages` branch, one folder per
deployment (`main/`, `pr-<N>/`), a generated root index, a sticky PR
comment, cleanup on close** (see `.github/workflows/storybook-pages.yml`
and `scripts/generate-pages-index.mjs`).

You said the internal process "packages everything into a subfolder or
indexed folder" on a shared GitHub Page — this is exactly that model,
so porting is likely a swap of the deploy step:

- If internal Pages also deploys from a branch: keep everything, maybe
  rename the branch and adjust the base URL in the PR comment.
- If internal uses a deploy action/service instead of a branch push:
  replace the "Deploy to gh-pages" run-block; keep the folder naming,
  index generation, comment, and cleanup logic.
- Check whether internal Pages is org-restricted (visibility) and
  whether PR numbers are globally unique enough or need the repo name
  in the folder (`<repo>-pr-<N>`) on a shared site.

## 3. Version pins

`@playwright/test` is pinned at 1.56 (matched to the build environment
this repo was authored in). At work, bump to the latest and re-run —
nothing here depends on a specific Playwright version. Same for
Storybook (10.x) and Vitest (4.x).

## 4. Known gaps to backfill (intentionally out of scope here)

- [ ] ESLint/Prettier config to the corporate standard (+ a CI lint job)
- [ ] Coverage thresholds (`vitest.config.ts → test.coverage.thresholds`)
      once the standards doc settles on numbers
- [ ] Branch protection rules: which CI jobs are required checks
- [ ] CODEOWNERS / PR template per corporate policy
- [ ] Real API base URL strategy (the `/api` + MSW setup is also the
      recommended *local* setup at work; document the env-var switch
      for real backends)
- [ ] Secrets for `vstx` registry auth in Actions
- [ ] Visual regression (Chromatic or Storybook test-runner) if the
      standard adopts it — stories are already structured for it
