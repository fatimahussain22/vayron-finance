// Makes deliverables/Vayron-Modules.html: ONE file with everything inside. It opens by double-click, with no internet.
// The tour and its voice are left out, so the file stays small. It also makes a zip of it. Usage: npm run offline
import { execFileSync, execSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'deliverables')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vayron-offline-'))
execSync(`npx vite build --outDir "${tmp}" --emptyOutDir --logLevel warn`, { cwd: root, stdio: 'inherit', env: { ...process.env, VITE_OFFLINE: '1' } })

const inside = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`
const files = {}, logo = path.join(root, 'public/vayron-logo.png')
if (fs.existsSync(logo)) files['vayron-logo.png'] = inside(logo, 'image/png')
else console.log('No public/vayron-logo.png, so the name is written in letters.')

let html = fs.readFileSync(path.join(tmp, 'index.html'), 'utf8')
const cssTag = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/), jsTag = html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/)
let css = fs.readFileSync(path.join(tmp, cssTag[1]), 'utf8')
css = css.replace(/,\s*url\([^)]+\.woff\)\s*format\(["']woff["']\)/g, '') // one kind of font file is enough
css = css.replace(/url\(([^)]+\.woff2)\)/g, (_, u) => `url(${inside(path.join(tmp, u.replace(/^\.?\//, '')), 'font/woff2')})`)
const js = fs.readFileSync(path.join(tmp, jsTag[1]), 'utf8').replace(/<\/script/gi, '<\\/script')
const outside = (css + js).match(/["'(]\/assets\/[^"')]+/g)
if (outside) throw new Error('Still loaded from outside: ' + outside.join(', '))
if (/Play full tour|narration\//.test(js)) throw new Error('The tour is still inside the file')

html = html.replace(cssTag[0], () => `<style>${css}</style>`).replace(jsTag[0], () => `<script>window.__offline=${JSON.stringify(files)}</script>\n<script type="module">${js}</script>`)
fs.mkdirSync(out, { recursive: true })
const file = path.join(out, 'Vayron-Modules.html'), zip = path.join(out, 'Vayron-Modules.zip')
fs.writeFileSync(file, html)
fs.rmSync(tmp, { recursive: true, force: true })
fs.rmSync(zip, { force: true })
if (process.platform === 'win32') execFileSync(path.join(process.env.SystemRoot, 'System32/tar.exe'), ['-a', '-c', '-f', zip, '-C', out, 'Vayron-Modules.html'])
else execFileSync('zip', ['-j', '-q', zip, file])
for (const f of [file, zip]) console.log(`${f}  ${Math.round(fs.statSync(f).size / 1024)} KB`)
