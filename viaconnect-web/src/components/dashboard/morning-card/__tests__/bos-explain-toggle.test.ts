import { createElement } from 'react';
import { readFileSync } from 'fs';
import { join } from 'path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BosExplainChip } from '../BosExplainChip';
import { HANNAH_APP_INTENT_VOICE } from '@/lib/hannah/app-intent-voice';

const root = process.cwd();

function src(rel: string): string {
  return readFileSync(join(root, rel), 'utf8');
}

const CHIP = 'src/components/dashboard/morning-card/BosExplainChip.tsx';
const CARD = 'src/components/dashboard/morning-card/MorningCard.tsx';

const TOGGLE_PROPS = {
  variant: 'toggle' as const,
  score: 71,
  chips: ['from CAQ'] as const,
};

describe('BOS Explain toggle', () => {
  it('is omitted when the explain chip should stay hidden', () => {
    const hidden = renderToStaticMarkup(
      createElement(BosExplainChip, { variant: 'toggle', score: null, chips: ['from CAQ'] }),
    );
    expect(hidden).toBe('');

    const empty = renderToStaticMarkup(
      createElement(BosExplainChip, { variant: 'toggle', score: 72, chips: [] }),
    );
    expect(empty).toBe('');
  });

  it('is collapsed by default, then expands to show the existing explanation lines', () => {
    const closed = renderToStaticMarkup(createElement(BosExplainChip, TOGGLE_PROPS));
    expect(closed).toContain('data-bos-explain-chip="true"');
    expect(closed).toContain('data-bos-explain-variant="toggle"');
    expect(closed).toContain('aria-expanded="false"');
    expect(closed).toContain('aria-label="Explain Bio Optimization Score"');
    expect(closed).toContain('Explain');
    expect(closed).toContain('stroke-width="1.5"');
    expect(closed).not.toContain('aria-expanded="true"');
    expect(closed).not.toContain('data-bos-explain-panel');
    expect(closed).not.toContain('rotate-180');
    expect(closed).not.toContain(HANNAH_APP_INTENT_VOICE.explainDefault);
    expect(closed).not.toContain('Right now the strongest real piece is from CAQ.');

    const open = renderToStaticMarkup(
      createElement(BosExplainChip, { ...TOGGLE_PROPS, defaultOpen: true }),
    );
    expect(open).toContain('aria-expanded="true"');
    expect(open).toContain('data-bos-explain-panel="true"');
    expect(open).toContain('rotate-180');
    expect(open).toContain(HANNAH_APP_INTENT_VOICE.explainDefault);
    expect(open).toContain('Right now the strongest real piece is from CAQ.');
    expect(open).toContain('justify-center');
    expect(open).toContain('gap-3');
    expect(open).toContain('w-fit');
    expect(open).toContain('max-w-[min(100%,36rem)]');
    expect(open).toContain('rounded-2xl');
    expect(open).toContain('px-4');
    expect(open).toContain('py-2');
    expect(open).toContain('text-center');
    expect(open).not.toContain('text-left');
    expect(open).not.toContain('basis-full');
    expect(open).not.toContain('aria-expanded="false"');
    expect(open).not.toContain("You're in");
    expect(open).not.toContain('Vitality');
  });

  it('toggles open state from the pill button click and sits on the source-pill row', () => {
    const chip = src(CHIP);
    const card = src(CARD);
    const buttonOpen = chip.indexOf('<button');
    const buttonClose = chip.indexOf('</button>', buttonOpen);
    const button = chip.slice(buttonOpen, buttonClose);

    expect(chip).toContain('useState(defaultOpen)');
    expect(chip).toContain('setOpen((prev) => !prev)');
    expect(button).toContain('aria-expanded={open}');
    expect(button).toContain('onClick');
    expect(button).toContain('ChevronDown');
    expect(button).toContain('strokeWidth={1.5}');
    expect(chip).toContain('CONSUMER_SOURCE_PILL');

    const pillsOpen = card.indexOf('hannahBos.result.chips.length');
    const list = card.indexOf('<MorningContributorList');
    const row = card.slice(pillsOpen, list);
    const explain = row.indexOf('<BosExplainChip');
    const firstChipSpan = row.indexOf('SOURCE_PILL_CLASS');
    expect(explain).toBeGreaterThan(-1);
    expect(firstChipSpan).toBeGreaterThan(explain);
    expect(row).toContain('variant="toggle"');
    expect(chip).toContain('flex flex-wrap justify-center gap-1.5');
    expect(chip).toContain('flex w-full min-w-0 flex-col items-center gap-3');
    expect(card).not.toContain('HabitSleepPair');
  });
});
