/**
 * Hormones tab: fill-width + see-through glass (source locks).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(process.cwd());

function src(rel: string): string {
  return readFileSync(join(root, rel), 'utf8');
}

const GLASS =
  'rounded-2xl border border-white/[0.08] bg-[#1E3054]/50 backdrop-blur-md p-4';
const OLD_GLASS =
  'rounded-xl border border-white/15 bg-[rgba(30,48,84,0.92)] p-4';

describe('Hormones glass and width', () => {
  const page = src('src/app/(app)/(consumer)/body-tracker/hormones/page.tsx');
  const card = src('src/components/labs/RythmHealthLabCard.tsx');
  const layout = src('src/app/(app)/(consumer)/body-tracker/layout.tsx');

  it('drops the max-w-3xl clamp on md+ without touching the shared layout width', () => {
    expect(page).toContain(
      'relative w-full px-4 pb-24 pt-4 text-white md:max-w-none md:px-0',
    );
    expect(page).not.toContain('max-w-3xl');
    expect(page).not.toContain('from-[#0D1520]/45');
    expect(page).not.toContain('bg-gradient-to-b');
    expect(layout).toContain('mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8');
    expect(layout).not.toContain('bg-[#1E3054]/50');
    expect(layout).not.toContain('from-[#0D1520]/45');
  });

  it('drops the hero overlay and local scrim on Hormones only', () => {
    expect(layout).toContain("pathname === '/body-tracker/hormones'");
    expect(layout).toContain('overlayGradient={!isHormones}');
    expect(layout).toContain('overlayOpacity={0.55}');
    expect(page).not.toContain('from-[#0D1520]/45');
    expect(page).not.toContain('via-[#0D1520]/30');
  });

  it('uses see-through glass on Hormones cards and Rythm Health', () => {
    expect(page).not.toContain(OLD_GLASS);
    expect(card).not.toContain(OLD_GLASS);
    expect(page).not.toContain('bg-[rgba(30,48,84,0.92)]');
    expect(card).not.toContain('bg-[rgba(30,48,84,0.92)]');
    expect(page).not.toContain('bg-[#1E3054]/45');
    expect(card).not.toContain('bg-[#1E3054]/45');
    expect(page).not.toContain('backdrop-blur-xl');
    expect(card).not.toContain('backdrop-blur-xl');
    expect(page.split(GLASS).length - 1).toBe(9);
    expect(card.split(GLASS).length - 1).toBe(3);
    expect(page).toContain(
      'rounded-2xl border border-[#B75E18]/40 bg-[#1E3054]/50 backdrop-blur-md p-4',
    );
  });

  it('keeps the overview and cycle note full width and grids the six sections at xl', () => {
    const gridAt = page.indexOf(
      'grid grid-cols-1 gap-4 xl:grid-cols-2 xl:items-start',
    );
    expect(gridAt).toBeGreaterThan(-1);
    const overviewAt = page.indexOf('{track === "male" ? "Male" : "Female"} Hormone Report');
    const cycleAt = page.indexOf('report.cycle_phase_note &&');
    const labsAt = page.indexOf('Your labs, mapped');
    expect(overviewAt).toBeGreaterThan(-1);
    expect(cycleAt).toBeGreaterThan(overviewAt);
    expect(gridAt).toBeGreaterThan(cycleAt);
    expect(labsAt).toBeGreaterThan(gridAt);
  });

  it('keeps all card copy at text-white, including xs disclaimers', () => {
    const cardCopy = (file: string) =>
      file
        .replace(
          /<p className="mt-2 text-sm text-white\/70">\s*Educational Hormone Report[\s\S]*?<\/p>/,
          '',
        )
        .replace(
          /<div className="flex min-h-\[120px\] items-center justify-center gap-2 text-white\/70">/,
          '',
        );
    expect(cardCopy(page)).not.toMatch(/text-white\/(40|45|50|55|60|65|70|80)\b/);
    expect(card).not.toMatch(/text-white\/(40|45|50|55|60|65|70|80)\b/);
  });

  it('uses consumer-safe empty copy on the Education track card', () => {
    expect(page).toContain('Hormone education articles are on the way. Check back soon.');
    expect(page).not.toContain('Marshall consumer_safe review');
    expect(page).not.toContain('flagship drafts remain blocked on consumer surfaces');
  });

});
