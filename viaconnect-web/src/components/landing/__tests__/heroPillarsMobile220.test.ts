/**
 * Prompt 220 (revised): auto-rotating mobile journey carousel.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HERO_PILLAR_DWELL_MS } from '../HeroPillarsMobileMarquee';

const root = process.cwd();

describe('Prompt 220 HeroPillars mobile carousel', () => {
  it('exports 6s dwell constant', () => {
    expect(HERO_PILLAR_DWELL_MS).toBe(6000);
  });

  it('uses scroll-snap track with auto-rotate interval, not CSS marquee', () => {
    const src = readFileSync(
      join(root, 'src/components/landing/HeroPillarsMobileMarquee.tsx'),
      'utf8',
    );
    expect(src).toMatch(/scroll-snap-type:\s*x\s+mandatory/);
    expect(src).toMatch(/scroll-snap-align:\s*center/);
    expect(src).toMatch(/85vw/);
    expect(src).toMatch(/overflow-x:\s*auto/);
    expect(src).toMatch(/HERO_PILLAR_DWELL_MS/);
    expect(src).toMatch(/setInterval/);
    expect(src).toMatch(/IntersectionObserver/);
    expect(src).toMatch(/visibilitychange/);
    expect(src).toMatch(/userTouching|onTouchStart/);
    expect(src).toMatch(/prefers-reduced-motion|reducedMotion/);
    expect(src).not.toMatch(/@keyframes hero-pillar-marquee/);
    expect(src).not.toMatch(/animation:\s*hero-pillar-marquee/);
  });

  it('hides pagination dots and announces slide position', () => {
    const src = readFileSync(
      join(root, 'src/components/landing/HeroPillarsMobileMarquee.tsx'),
      'utf8',
    );
    expect(src).not.toMatch(/hero-pillars-mobile-dots/);
    expect(src).not.toMatch(/hero-pillars-dot-/);
    expect(src).not.toMatch(/Go to step/);
    expect(src).toMatch(/aria-live="polite"/);
    expect(src).toMatch(/hero-pillars-mobile-status/);
    expect(src).toMatch(/\$\{active \+ 1\} of \$\{n\}/);
    expect(src).toMatch(/\$\{realIndex \+ 1\} of \$\{total\}/);
  });

  it('desktop grid remains sm:grid and mobile carousel sm:hidden (no desktop rotation)', () => {
    const pillars = readFileSync(
      join(root, 'src/components/landing/HeroPillars.tsx'),
      'utf8',
    );
    const mobile = readFileSync(
      join(root, 'src/components/landing/HeroPillarsMobileMarquee.tsx'),
      'utf8',
    );
    expect(pillars).toMatch(/hidden sm:grid/);
    expect(mobile).toMatch(/sm:hidden/);
    // Rotation interval lives only in mobile component body, not desktop grid
    expect(pillars).not.toMatch(/setInterval/);
    expect(mobile).toMatch(/setInterval/);
  });

  it('preserves journey copy tokens', () => {
    const pillars = readFileSync(
      join(root, 'src/components/landing/HeroPillars.tsx'),
      'utf8',
    );
    expect(pillars).toMatch(/Your Story/);
    expect(pillars).toMatch(/Your Biology/);
    expect(pillars).toMatch(/Your Protocol/);
  });

  it('loops advance with modulo of card count', () => {
    const src = readFileSync(
      join(root, 'src/components/landing/HeroPillarsMobileMarquee.tsx'),
      'utf8',
    );
    expect(src).toMatch(/% n/);
  });

  it('aligns the mobile eyebrow cap-height with the numeral glyph top', () => {
    const hero = readFileSync(
      join(root, 'src/components/landing/HeroSection.tsx'),
      'utf8',
    );
    const mobileStart = hero.indexOf('@media (max-width: 639px)');
    const mobileEnd = hero.indexOf('@media (min-width: 1000px)', mobileStart);
    expect(mobileStart).toBeGreaterThan(-1);
    const mobile = hero.slice(mobileStart, mobileEnd === -1 ? undefined : mobileEnd);
    expect(mobile).toMatch(/\.pillar-eyebrow[\s\S]*top:\s*calc\(3\.1cqh - 5\.03cqh - 1px\)/);
    expect(mobile).toMatch(/\.pillar-eyebrow[\s\S]*text-box-trim:\s*trim-start/);
    expect(mobile).toMatch(/\.pillar-eyebrow[\s\S]*text-box-edge:\s*cap alphabetic/);
    expect(mobile).toMatch(/\.pillar-numeral[\s\S]*text-box-trim:\s*trim-start/);
    expect(mobile).toMatch(/\.pillar-numeral[\s\S]*text-box-edge:\s*cap alphabetic/);
    expect(mobile).toMatch(/--pillar-eyebrow-block:\s*calc\(max\(0\.5625rem, min\(4\.19cqh, 3\.52cqw\)\) \* 1\.5\)/);
    expect(mobile).toMatch(/padding-top:\s*calc\(var\(--pillar-eyebrow-block\) \+ 12px\)/);
    expect(mobile).toMatch(/\.pillar-copy[\s\S]*align-self:\s*center/);
    // Desktop / tablet rules keep the pre-align numeral top and do not trim.
    const desktop = hero.slice(0, mobileStart) + hero.slice(mobileEnd === -1 ? hero.length : mobileEnd);
    expect(desktop).not.toMatch(/text-box-trim/);
    expect(desktop).not.toMatch(/3\.1cqh - 5\.03cqh/);
  });
});
