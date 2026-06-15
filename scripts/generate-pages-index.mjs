#!/usr/bin/env node
/**
 * Regenerates the root index.html of the gh-pages branch.
 *
 * The Pages site hosts one Storybook build per deployment target:
 *   /main/   — Storybook for the main branch
 *   /pr-12/  — Storybook for PR #12, etc.
 *
 * Usage: node generate-pages-index.mjs <gh-pages-checkout-dir>
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.argv[2] ?? '.'

const dirs = readdirSync(root)
  .filter((name) => {
    if (name.startsWith('.')) return false
    try {
      return statSync(join(root, name)).isDirectory()
    } catch {
      return false
    }
  })
  .sort((a, b) => {
    // main first, then PRs newest-first
    if (a === 'main') return -1
    if (b === 'main') return 1
    return b.localeCompare(a, undefined, { numeric: true })
  })

const rows = dirs
  .map((dir) => {
    const label = dir === 'main' ? 'main branch' : dir.replace('pr-', 'PR #')
    return `      <li><a href="./${dir}/">${label}</a></li>`
  })
  .join('\n')

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Storybook deployments</title>
    <style>
      body { font-family: system-ui, sans-serif; max-width: 640px; margin: 3rem auto; padding: 0 1rem; color: #1f2933; }
      h1 { font-size: 1.5rem; }
      li { margin: 0.4rem 0; }
      a { color: #4f46e5; }
      .updated { color: #6b7280; font-size: 0.85rem; }
    </style>
  </head>
  <body>
    <h1>📚 Storybook deployments</h1>
    <p>One Storybook build per branch / pull request.</p>
    <ul>
${rows || '      <li>No deployments yet.</li>'}
    </ul>
    <p class="updated">Last updated: ${new Date().toISOString()}</p>
  </body>
</html>
`

writeFileSync(join(root, 'index.html'), html)
console.log(`Wrote index.html with ${dirs.length} deployment(s): ${dirs.join(', ')}`)
