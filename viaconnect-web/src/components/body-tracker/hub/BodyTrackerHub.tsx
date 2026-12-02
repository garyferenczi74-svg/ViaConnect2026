'use client';

// Prompt 180 (2026-06-08): My Biology Hub composer.
//
// Renders, top to bottom:
//   1. Header (eyebrow + h1 + subhead + HannahAIGuidedByChip).
//   2. GuidanceStrip (Getting Started / Refresh placeholder).
//   3. The six surface bento grid mapped from SURFACES.
//   4. ConnectionsStrip (apps and wearables data layer).
//
// Grid layout (Prompt 221C):
//   Mobile: single column, source order.
//   Tablet (md): two columns; Dashboard spans both; remaining cards
//     take one (Weight / Milestones / Metabolic / Hormones = 2x2).
//   Laptop/desktop (xl, 1280+): twelve columns, three explicit rows
//     minmax(260px, 1fr) / minmax(260px, 1fr) / minmax(240px, auto),
//     with the same gap token as the outer stack (gap-4 md:gap-5).
//     Dashboard featured at col span 8 / row span 2; Body Composition
//     + Progress stack on the right at col span 4; Weight + Milestones
//     + Metabolic + Hormones form an equal four-card row at col span 3 each.
//     12-col starts at xl, not lg: the consumer sidebar opens at lg (1024),
//     leaving about 764px of main area, which squeezed the four-card row
//     to ~164px. xl leaves about 1020px of main area, the intended budget.

import Link from 'next/link';
import { FlaskConical, ArrowRight } from 'lucide-react';
import { SURFACES } from './hubConfig';
import { BentoCard } from './BentoCard';
import { GuidanceStrip } from './GuidanceStrip';
import { ConnectionsStrip } from './ConnectionsStrip';
import { AssessmentRetakeCard } from './AssessmentRetakeCard';
import { useHubMetrics } from './useHubMetrics';
import { HannahAIGuidedByChip } from '@/components/hannah/HannahAIGuidedByChip';
import {
  CONSUMER_EYEBROW_TEAL,
  CONSUMER_HUB_H1,
  CONSUMER_HUB_SUBLINE,
} from '@/lib/ui/consumerChrome';

export function BodyTrackerHub() {
  const { metrics } = useHubMetrics();

  return (
    <div className="font-[Instrument_Sans] flex flex-col gap-4 md:gap-5">
      {/* Header */}
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={CONSUMER_EYEBROW_TEAL}>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#2DA5A0]"
            />
            My Biology
          </p>
          <h1 className={CONSUMER_HUB_H1}>
            Your biology at a glance
          </h1>
          <p className={CONSUMER_HUB_SUBLINE}>
            Your biology surfaces in one hub. Tap any tile to dive in.
          </p>
        </div>
        <HannahAIGuidedByChip />
      </header>

      {/* Getting Started strip (placeholder per Section 11). */}
      <GuidanceStrip />

      {/* Surface bento grid (221C: four-card bottom row on 12-col desktop). */}
      <div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-12 xl:grid-rows-[minmax(260px,1fr)_minmax(260px,1fr)_minmax(240px,auto)] xl:gap-5"
        aria-label="Body Tracker surfaces"
      >
        {SURFACES.map((surface) => (
          <BentoCard
            key={surface.id}
            surface={surface}
            metricValue={(metrics as Record<string, string | undefined>)[surface.metricKey]}
          />
        ))}
      </div>

      {/* Lab Results entry (Prompt 204c). A slim link below the bento, so the
          validated six-card grid above is untouched. */}
      <Link
        href="/lab-results"
        className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#1E3054]/60 px-4 py-3 no-underline transition-colors hover:border-white/20"
      >
        <span className="flex items-center gap-2.5">
          <FlaskConical className="h-5 w-5 flex-none text-[#2DA5A0]" strokeWidth={1.5} />
          <span>
            <span className="block text-sm font-semibold text-white">Lab Results</span>
            <span className="block text-[12px] text-white/55">
              Your biomarkers with genetic optimal ranges and trends
            </span>
          </span>
        </span>
        <ArrowRight className="h-4 w-4 flex-none text-white/40" strokeWidth={1.5} />
      </Link>

      {/* Connections strip (foundation layer). */}
      <ConnectionsStrip />

      {/* Update Your Assessment card (mirrors the My Supplements design). */}
      <AssessmentRetakeCard />
    </div>
  );
}

export default BodyTrackerHub;
