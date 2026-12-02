// My Biology hub bento spacing: source as text contract for the shared
// gap token, explicit lg row tracks, card min-height that no longer
// overflows those tracks, and a reserved 2-line description height so
// 4-up titles share a baseline.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const HUB = path.resolve(__dirname, '..', 'BodyTrackerHub.tsx');
const CARD = path.resolve(__dirname, '..', 'BentoCard.tsx');

describe('My Biology bento spacing', () => {
  const hub = readFileSync(HUB, 'utf-8');
  const card = readFileSync(CARD, 'utf-8');

  it('BodyTrackerHub matches the outer stack gap and uses minmax row tracks at xl', () => {
    expect(hub).toContain(
      'className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-12 xl:grid-rows-[minmax(260px,1fr)_minmax(260px,1fr)_minmax(240px,auto)] xl:gap-5"',
    );
    expect(hub).toContain('flex flex-col gap-4 md:gap-5');
    expect(hub).not.toContain('lg:auto-rows-[180px]');
    expect(hub).not.toContain('lg:gap-[14px]');
    expect(hub).not.toContain('auto rows ~180px');
  });

  it('BentoCard uses a stacked min-height and stretches to the xl track instead of overflowing it', () => {
    expect(card).toContain(
      'className={`min-h-[240px] xl:min-h-0 xl:h-full ${surface.gridClass}`}',
    );
    expect(card).not.toContain('min-h-[200px]');
  });

  it('non-featured descriptions keep line-clamp-2 and reserve a 2-line height', () => {
    expect(card).toContain("line-clamp-2 min-h-[2.875rem]");
  });
});
