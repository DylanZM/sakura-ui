import { mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import puppeteer from 'puppeteer-core'

const [, , url = 'http://127.0.0.1:5173/', out = 'qa/shot.png', width = '1440', height = '900', click = '', delay = '220'] = process.argv

await mkdir(dirname(out), { recursive: true })

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})

try {
  const page = await browser.newPage()
  await page.setViewport({
    width: Number(width),
    height: Number(height),
    deviceScaleFactor: 2,
  })
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30_000 })

  if (click) {
    await page.click(click)
    await new Promise((resolve) => setTimeout(resolve, Number(delay)))
  }

  await page.screenshot({ path: out, fullPage: !click })
  console.log(`saved ${out}`)
} finally {
  await browser.close()
}
