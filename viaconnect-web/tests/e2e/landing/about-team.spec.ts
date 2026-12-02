// About team: three people with photo, name, title and a drop-down bio.
// The bio opens in normal flow. Heading, lead and cards share one left edge
// and every landing section uses the same container on desktop and laptop.

import { expect, test } from '@playwright/test'

const NAMES = ['Gary Ferenczi', 'Thomas Rosengren', 'Dr. Fadi Dagher']

async function openAbout(page: import('@playwright/test').Page) {
  await page.goto('/')
  await page.getByTestId('hero-headline').waitFor({ state: 'visible' })
  await page.locator('#about .about-team').scrollIntoViewIfNeeded()
  await expect.poll(async () => {
    return page.locator('#about h3').first().evaluate((el) => Number(getComputedStyle(el.closest('.about-team > div') as Element).opacity))
  }).toBeGreaterThan(0.99)
}

test.describe('about team', () => {
  for (const width of [390, 1007, 1440, 1920]) {
    test(`${width}px shows three people and a drop-down bio that pushes the page down`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 1000 ? 844 : 900 })
      await openAbout(page)

      await expect(page.locator('#about h3')).toHaveText(NAMES)
      await expect(page.locator('#about .about-photo img')).toHaveCount(3)

      const toggle = page.locator('#about .about-toggle').first()
      const bio = page.locator('#about .about-bio').first()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(bio).toBeHidden()

      // Below md the leadership card is hidden, so measure the quote instead.
      const below = page.locator(width < 768 ? '#about .about-quote' : '#about .about-leadership')
      const before = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(bio).toBeVisible()
      await expect(bio).toContainText('Gary began his career in finance')
      await page.waitForTimeout(500)
      const after = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
      expect(after, `${width} content below moves down`).toBeGreaterThan(before + 40)

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(1)

      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(bio).toBeHidden()
    })
  }

  for (const width of [1007, 1280, 1440, 1920]) {
    test(`${width}px sections share one left edge and width`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await openAbout(page)
      const m = await page.evaluate(() => {
        const box = (el: Element | null) => {
          const r = (el as HTMLElement).getBoundingClientRect()
          return { left: Math.round(r.left), right: Math.round(r.right) }
        }
        const sections: Record<string, { left: number; right: number }> = {}
        for (const id of ['features', 'process', 'genomics', 'about', 'pricing', 'final-cta']) {
          const section = document.getElementById(id) as HTMLElement
          const inner = section.querySelector('.features-fold, .process-stack, .genomics-stack, .landing-wide') as HTMLElement
          sections[id] = box(inner)
        }
        const about = document.getElementById('about') as HTMLElement
        return {
          sections,
          heading: box(about.querySelector('h2')),
          team: box(about.querySelector('.about-team')),
          leadership: box(about.querySelector('.about-leadership')),
        }
      })
      const ref = m.sections.genomics
      for (const [id, edge] of Object.entries(m.sections)) {
        expect(edge.left, `${id} left`).toBe(ref.left)
        expect(edge.right, `${id} right`).toBe(ref.right)
      }
      expect(m.heading.left).toBe(ref.left)
      expect(m.team.left).toBe(ref.left)
      expect(m.team.right).toBe(ref.right)
      expect(m.leadership.left).toBe(ref.left)
    })
  }
})
