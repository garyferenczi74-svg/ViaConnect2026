'use client';

import { useId, useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import {
  buildBosExplainLines,
  shouldShowBosExplainChip,
  type BosBandLabel,
} from '@/lib/dashboard/morning-card/glance';
import { CONSUMER_SOURCE_PILL } from '@/lib/ui/consumerChrome';

export type BosExplainChipVariant = 'panel' | 'toggle';

const EXPLAIN_PILL_CLASS = `${CONSUMER_SOURCE_PILL.replace(
  /\btext-white\/90\b/,
  'text-white',
)} gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DA5A0]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent`;

export function BosExplainChip({
  score,
  chips,
  band = null,
  topDriverChip = null,
  variant = 'panel',
  defaultOpen = false,
}: {
  score: number | null;
  chips: readonly string[];
  band?: BosBandLabel | null;
  topDriverChip?: string | null;
  variant?: BosExplainChipVariant;
  defaultOpen?: boolean;
}) {
  if (!shouldShowBosExplainChip(score, chips)) return null;
  const lines = buildBosExplainLines({ score, chips, band, topDriverChip });
  if (lines.length === 0) return null;

  if (variant === 'toggle') {
    return <BosExplainToggle lines={lines} defaultOpen={defaultOpen} />;
  }

  return (
    <aside
      data-bos-explain-chip="true"
      aria-label="Explain Bio Optimization Score"
      className="flex w-full max-w-full min-w-0 flex-col items-start gap-1 rounded-xl border border-white/[0.08] bg-[rgba(255,255,255,0.06)] p-3 text-left text-sm text-white/90"
    >
      <span className="inline-flex items-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
        <span className="text-sm font-medium text-white/90">Explain</span>
      </span>
      {lines.map((line) => (
        <p key={line} className="min-w-0 break-words text-sm leading-relaxed text-white/90">
          {line}
        </p>
      ))}
    </aside>
  );
}

function BosExplainToggle({
  lines,
  defaultOpen,
}: {
  lines: readonly string[];
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="contents" data-bos-explain-chip="true" data-bos-explain-variant="toggle">
      <button
        type="button"
        className={EXPLAIN_PILL_CLASS}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label="Explain Bio Optimization Score"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
      >
        <span>Explain</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform motion-reduce:transition-none ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.5}
          aria-hidden
        />
      </button>
      {open ? (
        <aside
          id={panelId}
          data-bos-explain-panel="true"
          className="flex w-full min-w-0 basis-full justify-center"
        >
          <div className="flex w-fit max-w-[min(100%,36rem)] flex-col items-center gap-1 rounded-2xl border border-white/[0.08] bg-[rgba(255,255,255,0.06)] px-4 py-2 text-center text-sm text-white">
            {lines.map((line) => (
              <p key={line} className="min-w-0 max-w-full break-words text-sm leading-relaxed text-white">
                {line}
              </p>
            ))}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
