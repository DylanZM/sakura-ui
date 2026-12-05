import { mkdir } from 'node:fs/promises'
import puppeteer from 'puppeteer-core'

const url = process.argv[2] ?? 'http://localhost:5174/'
await mkdir('qa', { recursive: true })

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30_000 })
  await wait(600)

  await page.screenshot({ path: 'qa/gallery-hero.png' })

  for (const id of ['components', 'button', 'toggle', 'checkbox', 'input', 'tabs', 'toast']) {
    await page.evaluate((section) => {
      document.getElementById(section)?.scrollIntoView({ block: 'start' })
    }, id)
    await wait(450)
    await page.screenshot({ path: `qa/gallery-${id}.png` })
  }

  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('button')).find(
      (node) => node.textContent?.trim() === 'Success',
    )
    button?.click()
  })
  await wait(500)
  await page.screenshot({ path: 'qa/gallery-toast-live.png' })

  await page.evaluate(() => {
    document.getElementById('get-started')?.scrollIntoView({ block: 'start' })
  })
  await wait(400)
  await page.screenshot({ path: 'qa/gallery-instalacion.png' })

  await page.evaluate(() => {
    document.getElementById('tokens')?.scrollIntoView({ block: 'start' })
  })
  await wait(400)
  await page.screenshot({ path: 'qa/gallery-tokens.png' })

  await page.click('[aria-label="Dark theme"]')
  await wait(400)
  await page.evaluate(() => window.scrollTo(0, 0))
  await wait(300)
  await page.screenshot({ path: 'qa/gallery-dark.png' })

  await page.evaluate(() => localStorage.removeItem('sakura-theme'))
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  await page.reload({ waitUntil: 'networkidle0' })
  await wait(600)
  await page.screenshot({ path: 'qa/gallery-mobile-hero.png' })

  await page.evaluate(() => {
    document.getElementById('button')?.scrollIntoView({ block: 'start' })
  })
  await wait(400)
  await page.screenshot({ path: 'qa/gallery-mobile-boton.png' })

  await page.evaluate(() => {
    document.getElementById('toast')?.scrollIntoView({ block: 'start' })
  })
  await wait(400)
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('button')).find(
      (node) => node.textContent?.trim() === 'Success',
    )
    button?.click()
  })
  await wait(500)
  await page.screenshot({ path: 'qa/gallery-mobile-toast.png' })

  console.log('gallery shots saved')
} finally {
  await browser.close()
}
