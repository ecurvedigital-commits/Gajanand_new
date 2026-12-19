// Runs the SSG build. On Windows, antivirus/indexers sometimes lock the temp folder
// (EBUSY) AFTER every page was already written; treat that one case as success.
import { spawnSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'

const seo = spawnSync('node', ['scripts/seo-assets.mjs'], { stdio: 'inherit' })
if (seo.status) process.exit(seo.status)

const r = spawnSync('npx', ['vite-react-ssg', 'build'], { stdio: ['inherit', 'inherit', 'pipe'], shell: true, encoding: 'utf8' })
process.stderr.write(r.stderr || '')
const onlyCleanupFailed = /EBUSY[\s\S]*\.vite-react-ssg-temp/.test(r.stderr || '') && existsSync('dist/index.html')
for (let i = 0; i < 5; i++) {
  try { rmSync('.vite-react-ssg-temp', { recursive: true, force: true }); break } catch { /* retry */ }
}
if (r.status && !onlyCleanupFailed) process.exit(r.status)
console.log('\nBuild OK -> dist/')
