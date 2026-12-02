'use client';

import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Droplet,
  Dumbbell,
  Footprints,
  Gauge,
  HeartPulse,
  Moon,
} from 'lucide-react';
import type { MorningChipKey } from '@/lib/dashboard/morning-card/keys';
import type { MorningChipView } from '@/lib/dashboard/morning-card/contributors';
import { MORNING_CARD_CONTRIBUTORS_LABEL } from '@/lib/dashboard/morning-card/copy';
import { CONSUMER_BOS_CHIP, CONSUMER_EYEBROW } from '@/lib/ui/consumerChrome';

const TODAYS_SCORE_LABEL_CLASS = CONSUMER_EYEBROW.replace(/\btext-xs\b/, 'text-sm').replace(
  /\btext-white\/80\b/,
  'text-white/90',
);
const TODAYS_SCORE_CHIP_CLASS = CONSUMER_BOS_CHIP.replace(/\btext-xs\b/, 'text-sm');

const CHIP_ICONS: Record<MorningChipKey, LucideIcon> = {
  hrv: HeartPulse,
  sleep: Moon,
  resting_hr: Gauge,
  recovery: Activity,
  workouts: Dumbbell,
  body_composition: Droplet,
  steps: Footprints,
};

export interface MorningChipGridProps {
  chips: readonly MorningChipView[];
  selectedKey: MorningChipKey | null;
  onSelect: (key: MorningChipKey) => void;
}

export function MorningChipGrid({
  chips,
  selectedKey,
  onSelect,
}: MorningChipGridProps) {
  return (
    <div
      data-morning-contributors="inline"
      data-morning-chip-slot="honesty"
      className="flex w-full flex-col items-center gap-3"
    >
      <p className={`text-center ${TODAYS_SCORE_LABEL_CLASS}`}>
        {MORNING_CARD_CONTRIBUTORS_LABEL}
      </p>
      <ul
        role="list"
        aria-label="Bio Optimization contributors"
        className="flex flex-wrap justify-center gap-x-1 gap-y-0.5"
      >
        {chips.map((chip) => {
          const Icon = CHIP_ICONS[chip.key];
          const selected = selectedKey === chip.key;
          return (
            <li key={chip.key} className="min-w-0">
              <Link
                href={chip.href}
                data-chip={chip.key}
                data-source-status={chip.sourceStatus}
                data-display-value={chip.displayValue}
                aria-pressed={selected}
                aria-expanded={selected}
                aria-label={`${chip.label}, sources ${chip.sourceStatus}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(chip.key);
                }}
                className={`${TODAYS_SCORE_CHIP_CLASS} transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DA5A0]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  selected
                    ? 'text-[#2DA5A0] underline decoration-[#2DA5A0]/70 underline-offset-4'
                    : 'text-white/95 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#2DA5A0]" strokeWidth={1.5} aria-hidden="true" />
                <span className="whitespace-nowrap">{chip.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
