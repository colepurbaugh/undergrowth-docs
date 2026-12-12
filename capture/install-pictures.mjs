// Draws the pictures on the install pages from install-pictures.html: the phone strips for
// the Raspberry Pi and Android pages, and how PowerShell and a Linux terminal look when the
// install is done. Undergrowth does not need to be running. Close enough, not screenshots:
// the screens change too often for exact pictures to stay true.
//   cd capture
//   npm run capture-install                 (all of them)
//   node install-pictures.mjs pi-phones     (only these)
// Run pi-setup.mjs first if the Pi's setup page has changed: the Pi strip uses its pictures.

import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'

const IMAGES = fileURLToPath(new URL('../images/', import.meta.url))
const STAGE = new URL('./install-pictures.html', import.meta.url).href
const FIGURES = ['pi-phones', 'android-phones', 'windows-done', 'linux-done']
const only = process.argv.slice(2)

const browser = await chromium.launch({ channel: 'msedge', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 })
  await page.goto(STAGE)
  await page.waitForLoadState('load')
  for (const id of FIGURES.filter(f => !only.length || only.includes(f))) {
    const file = `install-${id}.png`
    await page.locator(`#${id}`).screenshot({ path: IMAGES + file, omitBackground: true })
    const { width } = await page.locator(`#${id}`).boundingBox()
    console.log(`images/${file}  (show at width="${Math.round(width)}")`)
  }
} finally {
  await browser.close()
}
