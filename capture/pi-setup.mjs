// Takes the pictures of a Raspberry Pi's setup page (images/pi-setup-*.png) for
// install/install-on-raspberry-pi.md. The page is pi/setup.mjs in the
// Undergrowth repository, run here on this computer with made-up Wi-Fi
// networks and a made-up name, address, setup code and one-time pass:
//   node pi-setup.mjs ../../undergrowth/pi/setup.mjs
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const source = process.argv[2]
if (!source) { console.error('usage: node pi-setup.mjs <path to undergrowth/pi/setup.mjs>'); process.exit(1) }
const images = new URL('../images/', import.meta.url)

// The page, with the Pi's own parts (hotspot, Wi-Fi, logs) left out.
let t = readFileSync(source, 'utf8').replace(/\r/g, '')
const swap = (a, b) => { if (!t.includes(a)) throw new Error(`setup.mjs changed: no "${a}"`); t = t.replace(a, b) }
swap("const ADDRESS = '10.42.0.1'", "const ADDRESS = '127.0.0.1:8401'")
swap("import { hostname } from 'node:os'", "const hostname = () => 'mossy-otter'")
swap("const setupCode = () =>", "const setupCode = () => 'k7m2xq9p'; const setupCode_real = () =>")
swap("async function join(", "async function join_real(")
swap("let pass = '', passAskedAt = 0, passUntil = 0", "let pass = 'made-up-pass', passAskedAt = 0, passUntil = Date.now() + 600_000")
swap("if (!/^(::ffff:)?10", "if (false && /^(::ffff:)?10")
swap("main().catch(", "false && main().catch(")
t = t.replace(/const log = line => \{[^\n]*/, 'const log = line => {}')
t += `
networks = [{ssid:'Barn',signal:78,channel:1,security:'WPA2'},{ssid:'Farmhouse',signal:52,channel:6,security:'WPA2'},{ssid:'Library guest',signal:22,channel:11,security:''}]
server.listen(PORT, '127.0.0.1')
async function join({ ssid: name }) {
  Object.assign(state, { phase: 'joining', ssid: name, error: '', moving: false })
  await sleep(4000)
  Object.assign(state, { phase: 'joined', address: '192.168.1.50' }); offAt = Date.now() + 600_000
}
`
const preview = join(mkdtempSync(join(tmpdir(), 'ug-pi-setup-')), 'preview.mjs')
writeFileSync(preview, t)
const server = spawn(process.execPath, [preview], { stdio: 'inherit' })
await new Promise(r => setTimeout(r, 800))

const browser = await chromium.launch({ channel: 'msedge', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 360 }, deviceScaleFactor: 2 })
  const shot = name => page.screenshot({ path: new URL(name, images).pathname.replace(/^\/(\w:)/, '$1'), fullPage: true })
  await page.goto('http://127.0.0.1:8401/')
  await page.getByText('Barn').waitFor()
  await shot('pi-setup-wifi.png')
  await page.getByText('Barn').click()
  await page.getByLabel(/Password/).fill('correct horse')
  await shot('pi-setup-password.png')
  await page.getByRole('button', { name: 'Join' }).click()
  await page.getByRole('link', { name: 'Open mossy-otter' }).waitFor({ timeout: 15000 })
  await shot('pi-setup-joined.png')
  console.log('took images/pi-setup-wifi.png, pi-setup-password.png, pi-setup-joined.png')
} finally {
  await browser.close()
  server.kill()
}
