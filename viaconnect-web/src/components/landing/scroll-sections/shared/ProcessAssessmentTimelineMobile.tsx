'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ProcessAssessmentPhase } from '@/components/landing/scroll-sections/shared/ProcessAssessmentSteps'
import { tierIndexForStep } from '@/components/landing/scroll-sections/shared/processTierCards'

const TIER_ACCENT = [
    { hex: '#5ca300' },
    { hex: '#2DA5A0' },
    { hex: '#E27A2C' },
] as const

function stepAriaLabel(phase: ProcessAssessmentPhase): string {
    return phase.optional ? `${phase.label}, optional` : phase.label
}

export function ProcessAssessmentTimelineMobile({
    phases,
    activeIndex,
    onSelect,
}: {
    phases: readonly ProcessAssessmentPhase[]
    activeIndex: number | null
    onSelect: (index: number) => void
}) {
    const reduceMotion = useReducedMotion() ?? false

    return (
        <ol
            data-testid="process-timeline"
            aria-label="Assessment steps"
            className="process-mobile-timeline relative md:hidden"
        >
            <div
                aria-hidden="true"
                className="process-mobile-timeline-line pointer-events-none absolute"
            />
            {phases.map((phase, index) => {
                const Icon = phase.icon
                const tier = tierIndexForStep(index)
                const accent = TIER_ACCENT[tier] ?? TIER_ACCENT[0]
                const active = activeIndex === index
                return (
                    <motion.li
                        key={phase.label}
                        data-testid={`process-timeline-step-${index}`}
                        className="process-mobile-timeline-step relative z-10"
                        initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={
                            reduceMotion
                                ? { duration: 0 }
                                : { duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }
                        }
                    >
                        <button
                            type="button"
                            aria-label={stepAriaLabel(phase)}
                            aria-current={active ? 'step' : undefined}
                            data-active={active ? 'true' : 'false'}
                            className="process-mobile-timeline-button flex h-full w-full min-w-0 items-center gap-2 py-1 text-left"
                            onClick={() => onSelect(index)}
                        >
                            <div className="relative shrink-0">
                                <span
                                    className="process-mobile-step-num absolute -left-1 -top-1 z-10 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-semibold leading-none text-[#0d1225]"
                                    style={{ backgroundColor: accent.hex }}
                                    aria-hidden="true"
                                >
                                    {index + 1}
                                </span>
                                <div
                                    data-icon-active={active ? 'true' : 'false'}
                                    data-tier={tier}
                                    className={cn(
                                        'process-icon flex h-8 w-8 items-center justify-center rounded-full border bg-[#0d1225] transition-[border-color,box-shadow,background-color,transform,color] duration-300 ease-out motion-reduce:transition-none',
                                        active ? 'scale-[1.08]' : 'scale-100',
                                    )}
                                >
                                    <Icon
                                        strokeWidth={1.5}
                                        className="process-icon-glyph h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                </div>
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="process-mobile-timeline-label text-[13px] font-medium leading-snug text-white">
                                    {phase.label}
                                </p>
                                {phase.optional ? (
                                    <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-wider text-[#B75E18]">
                                        Optional
                                    </span>
                                ) : null}
                            </div>
                        </button>
                    </motion.li>
                )
            })}
        </ol>
    )
}
