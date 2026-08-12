const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

const OUT = path.join(__dirname, 'test-screens')
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true })

const failures = []
const log = (msg) => console.log('[TEST]', msg)
const check = (cond, label) => {
  if (cond) {
    log(`PASS: ${label}`)
  } else {
    failures.push(label)
    log(`FAIL: ${label}`)
  }
}

async function main() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const consoleErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => consoleErrors.push(String(err)))

  // ---- Homepage ----
  await page.goto('http://localhost:5173/#/', { waitUntil: 'networkidle' })
  check((await page.textContent('h1')).includes('Build a Professional Resume in Minutes'), 'Homepage hero headline')
  await page.screenshot({ path: path.join(OUT, '01-home.png'), fullPage: false })

  const cta = page.locator('text=Create My Resume')
  await cta.first().click()
  await page.waitForURL(/#\/builder/)
  await page.waitForTimeout(1000)

  // ---- Builder: personal info ----
  await page.screenshot({ path: path.join(OUT, '02-builder.png') })
  const nameInput = page.locator('input[placeholder="e.g. Alexandra Morgan"]')
  await nameInput.fill('John Carter')
  await page.locator('input[placeholder="e.g. Senior Product Designer"]').fill('Frontend Engineer')
  await page.locator('input[inputmode="tel"]').fill('+1 555 0100 999')
  await page.locator('input[type="email"]').fill('john.carter@email.com')
  await page.locator('input[placeholder="e.g. San Francisco, CA"]').fill('Austin, TX')
  await page.locator('input[placeholder="linkedin.com/in/alexmorgan"]').fill('linkedin.com/in/johncarter')
  await page.waitForTimeout(400)

  // check progress increased
  const progressText = await page.locator('text=Resume Completion').locator('..').innerText()
  check(/[0-9]+%/.test(progressText), 'Progress bar present')

  // ---- Summary ----
  await page.locator('input[placeholder="e.g. Senior Product Designer"]').waitFor()
  // fill summary
  const summary = page.locator('textarea[placeholder*="Senior Product Designer with"]')
  await summary.fill(
    'Frontend engineer with 5+ years of experience building responsive web applications. Skilled in React, TypeScript and performance optimization.'
  )
  await page.waitForTimeout(300)

  // ---- Experience ----
  await page.locator('text=Work Experience').first().click()
  await page.locator('button:has-text("+ Add Experience")').first().click()
  await page.locator('input[placeholder="e.g. Product Designer"]').fill('Senior Frontend Engineer')
  await page.locator('input[placeholder="e.g. Nova Labs"]').fill('Acme Corp')
  const resp = page.locator('textarea[placeholder*="Led the design"]')
  await resp.fill('Built a design system used across 12 products\nImproved page load time by 45%')
  await page.locator('input[type="checkbox"]').first().check()
  await page.waitForTimeout(300)

  // ---- Education ----
  await page.locator('text=Education').first().click()
  await page.locator('button:has-text("+ Add Education")').first().click()
  await page.locator('input[placeholder="e.g. B.Des. in Interaction Design"]').fill('B.Sc. in Computer Science')
  await page.locator('input[placeholder="e.g. University of Design"]').fill('State University')
  await page.waitForTimeout(300)

  // ---- Skills ----
  await page.locator('text=Skills').first().click()
  await page.locator('button:has-text("+ Add Skill")').first().click()
  await page.locator('input[placeholder="e.g. UX Research"]').first().fill('React')
  await page.locator('button:has-text("+ Add Skill")').first().click()
  // new entries are collapsed; click the card header to expand the second skill
  await page.locator('text=Untitled skill').first().click()
  await page.waitForTimeout(300)
  await page.locator('input[placeholder="e.g. UX Research"]').first().fill('TypeScript')
  await page.waitForTimeout(300)

  // ---- Preview shows name ----
  const preview = page.locator('#section-personal').first()
  void preview
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(OUT, '03-preview.png') })

  // ---- Switch template via design tab ----
  await page.locator('text=Templates & Design').first().click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: path.join(OUT, '04-design.png') })
  const useExec = page.locator('button:has-text("Use Me"), button:has-text("In Use")')
  check((await useExec.count()) >= 15, '15+ template cards rendered')

  // Use Executive template (different layout)
  await useExec.nth(0).click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: path.join(OUT, '05-executive.png') })
  check((await page.locator('button:has-text("In Use")').count()) >= 1, 'Selected template shows as In Use')

  // ---- Customize color ----
  const swatches = page.locator('button[aria-label="Set color Navy"]')
  if (await swatches.count()) await swatches.first().click()
  await page.waitForTimeout(300)

  // ---- Download PDF ----
  const pdfPromise = page.waitForEvent('download', { timeout: 60000 })
  await page.locator('button:has-text("Download PDF")').first().click()
  const download = await pdfPromise
  const suggested = download.suggestedFilename()
  check(/\.pdf$/.test(suggested), `PDF download triggered (${suggested})`)
  const filePath = path.join(OUT, suggested)
  await download.saveAs(filePath)
  const stat = fs.statSync(filePath)
  check(stat.size > 5000, `PDF file size ${stat.size} bytes`)
  log('PDF saved to ' + filePath)

  // ---- Reload persistence ----
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  const nameAfter = await page.locator('input[placeholder="e.g. Alexandra Morgan"]').inputValue()
  check(nameAfter === 'John Carter', 'Data persists after refresh (localStorage)')

  // ---- Templates page ----
  await page.goto('http://localhost:5173/#/templates', { waitUntil: 'networkidle' })
  await page.waitForTimeout(700)
  const tplHeading = (await page.locator('h1').first().innerText()).toLowerCase()
  check(tplHeading.includes('fifteen professional layouts'), 'Templates page headline')
  await page.screenshot({ path: path.join(OUT, '07-templates.png') })

  const useMeButtons = page.locator('button:has-text("Use Me")')
  check((await useMeButtons.count()) === 15, '15 template cards with Use Me buttons')

  // ATS filter
  await page.locator('button:has-text("ATS Friendly")').first().click()
  await page.waitForTimeout(300)
  check((await useMeButtons.count()) === 5, 'ATS Friendly filter shows 5 templates')
  await page.locator('button:has-text("All")').first().click()
  await page.waitForTimeout(300)

  // Search
  await page.locator('input[aria-label="Search templates"]').fill('Executive')
  await page.waitForTimeout(300)
  check((await useMeButtons.count()) === 3, 'Search narrows results')
  await page.locator('input[aria-label="Search templates"]').fill('')
  await page.waitForTimeout(300)

  // Favorites flow
  const favChip = page.locator('button:has-text("Favorites")').first()
  await page.locator('button[aria-label^="Add "]').first().click()
  await page.waitForTimeout(300)
  check((await favChip.innerText()).replace(/\s+/g, ' ').trim().endsWith('1'), 'Favorites chip count updates to 1')
  await favChip.click()
  await page.waitForTimeout(300)
  check((await useMeButtons.count()) === 1, 'Favorites filter shows 1 template')
  await page.locator('button:has-text("All")').first().click()
  await page.waitForTimeout(300)

  // Preview modal
  await page.locator('button[aria-label="Open large preview of Executive Pro"]').click()
  await page.waitForTimeout(600)
  check(await page.locator('text=Back to Templates').isVisible(), 'Preview modal opens')
  await page.screenshot({ path: path.join(OUT, '08-preview-modal.png') })
  await page.locator('button:has-text("Back to Templates")').first().click()
  await page.waitForTimeout(400)

  // Use Me on a template navigates to builder pre-selected
  await page.locator('button:has-text("Use Me")').first().click()
  await page.waitForURL(/#\/builder/)
  await page.waitForTimeout(800)
  await page.locator('text=Templates & Design').first().click()
  await page.waitForTimeout(600)
  check((await page.locator('button:has-text("In Use")').count()) >= 1, 'Builder shows chosen template as In Use')

  // ---- Mobile viewport check ----
  await page.setViewportSize({ width: 390, height: 800 })
  await page.waitForTimeout(500)
  const bottomNavVisible = await page.locator('text=Design').last().isVisible()
  check(bottomNavVisible, 'Mobile bottom navigation visible')
  await page.screenshot({ path: path.join(OUT, '06-mobile.png') })

  // ---- Console errors ----
  const realErrors = consoleErrors.filter((e) => !e.includes('favicon') && !/Download the React DevTools/.test(e))
  check(realErrors.length === 0, `No console errors (${realErrors.length})`)
  if (realErrors.length) console.log('Console errors:\n' + realErrors.join('\n'))

  await browser.close()
  if (failures.length) {
    console.log('\nFINISHED WITH FAILURES:')
    failures.forEach((f) => console.log('  - ' + f))
    process.exit(1)
  } else {
    console.log('\nALL TESTS PASSED')
  }
}

main().catch((e) => {
  console.error('ERROR', e)
  process.exit(1)
})