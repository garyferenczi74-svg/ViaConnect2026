import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { GENOMICS_PANELS } from '../genomicsPanels'

const root = process.cwd()

function src(rel: string): string {
  return readFileSync(join(root, rel), 'utf8')
}

describe('mobile GeneX360 science cards carousel', () => {
  const carousel = src(
    'src/components/landing/scroll-sections/shared/GenomicsPanelsMobileCarousel.tsx',
  )
  const desktop = src(
    'src/components/landing/scroll-sections/desktop/GenomicsSectionDesktop.tsx',
  )
  const card = src(
    'src/components/landing/scroll-sections/shared/GenomicsPanelCard.tsx',
  )

  it('renders a scroll-snap carousel with all six panels and no pagination dots', () => {
    expect(GENOMICS_PANELS).toHaveLength(6)
    expect(carousel).toMatch(/scroll-snap-type:\s*x\s+mandatory/)
    expect(carousel).toMatch(/scroll-snap-align:\s*center/)
    expect(carousel).toMatch(/85vw/)
    expect(carousel).toContain('GENOMICS_PANELS.map')
    expect(carousel).not.toContain('data-testid="genomics-mobile-dots"')
    expect(carousel).not.toContain('genomics-mobile-dot')
    expect(carousel).toContain('data-testid="genomics-mobile-status"')
    expect(carousel).toContain('aria-live="polite"')
    expect(carousel).toMatch(/\$\{active \+ 1\} of \$\{PANEL_COUNT\}/)
    expect(carousel).toMatch(/\$\{slide\.realIndex \+ 1\} of \$\{PANEL_COUNT\}/)
  })

  it('is keyboard and aria accessible', () => {
    expect(carousel).toContain('role="region"')
    expect(carousel).toContain('aria-roledescription="carousel"')
    expect(carousel).toContain('aria-roledescription={isClone ? undefined : \'slide\'}')
    expect(carousel).toContain('ArrowRight')
    expect(carousel).toContain('ArrowLeft')
  })

  it('auto-advances clockwise with a seamless clone loop and pause rules', () => {
    expect(carousel).toMatch(/GENOMICS_CAROUSEL_DWELL_MS = 4000/)
    expect(carousel).toMatch(/GENOMICS_CAROUSEL_RESUME_MS = 5000/)
    expect(carousel).toContain("kind: 'clone-start'")
    expect(carousel).toContain("kind: 'clone-end'")
    expect(carousel).toContain('jumpToDomIndex')
    expect(carousel).toContain('settleClones')
    expect(carousel).toContain('IntersectionObserver')
    expect(carousel).toContain('visibilitychange')
    expect(carousel).toContain('prefers-reduced-motion')
    expect(carousel).toContain('onPointerDown')
    expect(carousel).toContain('userScrolling')
    expect(carousel).toContain('goNext')
    expect(carousel).toMatch(/nextDom = Math\.min\(currentDom \+ 1/)
  })

  it('loads carousel images eagerly so off-screen slides are not blank', () => {
    expect(carousel).toContain('imageLoading="eager"')
    expect(card).toContain("loading = 'lazy'")
    expect(card).toContain('imageLoading?:')
  })

  it('is mobile-only and leaves the tablet and desktop grid in place', () => {
    expect(desktop).toContain('GenomicsPanelsMobileCarousel')
    expect(desktop).toContain('hidden sm:grid grid-cols-1 sm:grid-cols-2 min-[1000px]:grid-cols-3')
    expect(carousel).toContain('sm:hidden')
    expect(desktop).not.toContain('setInterval')
  })

  it('does not change panel copy', () => {
    expect(GENOMICS_PANELS[0]?.name).toBe('GeneXM')
    expect(GENOMICS_PANELS[0]?.hook).toBe('Your methylation and detox blueprint, decoded.')
    expect(GENOMICS_PANELS[0]?.metaChip).toBe('20 SNPs · At home saliva kit')
    expect(carousel).not.toMatch(/Your methylation and detox blueprint/)
  })
})
