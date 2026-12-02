import { OLIVE_GREEN, ORANGE, TEAL } from '@/components/landing/HeroPillars'

const TIER_ACCENTS = [OLIVE_GREEN, TEAL, ORANGE] as const

/** Hover glow copied from the hero pillar card, keyed to the active step. */
function tierGlowCss(): string {
    const groups = [
        { tier: 0, steps: [0, 1, 2], border: '0.45', numeral: '0.40' },
        { tier: 1, steps: [3, 4], border: '0.40', numeral: '0.34' },
        { tier: 2, steps: [5, 6], border: '0.45', numeral: '0.40' },
    ]
    return groups.map(({ tier, steps, border, numeral }) => {
        const accent = TIER_ACCENTS[tier]
        if (!accent) return ''
        // #457a00 on #0d1225 is 3.57:1, but a softer rest opacity falls under 3:1.
        // #5ca300 keeps that olive hue (86°) and stays at 3.48:1 at 70% on the circle.
        const stroke = tier === 0 ? '#5ca300' : accent.primary
        const strokeRgb = tier === 0 ? '92, 163, 0' : accent.rgb
        const card = `.process-tiers .process-tier:nth-child(${tier + 1})`
        const inner = steps.map((step) => `#process:has([data-testid="process-steps"][data-active-index="${step}"]) ${card} .pillar-inner`).join(',\n')
        const numeralSel = steps.map((step) => `#process:has([data-testid="process-steps"][data-active-index="${step}"]) ${card} .pillar-numeral`).join(',\n')
        const line = steps.map((step) => `#process:has([data-testid="process-steps"][data-active-index="${step}"]) ${card} .pillar-inner > div.h-px`).join(',\n')
        return `
          ${inner} {
            border-color: rgba(${accent.rgb}, ${border});
            box-shadow:
              0 16px 36px -14px rgba(${accent.rgb}, 0.26),
              0 4px 12px -6px rgba(26, 39, 68, 0.45);
          }
          ${numeralSel} {
            -webkit-text-stroke-color: rgba(${accent.rgb}, ${numeral}) !important;
            transform: translate(-3px, 3px);
          }
          ${line} {
            opacity: 1;
          }
          #process .process-icon[data-tier="${tier}"] {
            border-color: rgba(${accent.rgb}, 0.7);
          }
          #process .process-icon[data-tier="${tier}"] .process-icon-glyph {
            color: rgba(${strokeRgb}, 0.7);
          }
          #process .process-icon[data-icon-active="true"][data-tier="${tier}"] {
            transform: scale(1.08);
            border-color: ${accent.primary};
            background-color: rgba(${accent.rgb}, 0.15);
            box-shadow: 0 0 18px rgba(${accent.rgb}, 0.55);
          }
          #process .process-icon[data-icon-active="true"][data-tier="${tier}"] .process-icon-glyph {
            color: ${stroke};
          }
          #process .process-step-button:focus-visible .process-icon[data-tier="${tier}"] {
            outline: 2px solid ${accent.primary};
            outline-offset: 2px;
          }
        `
    }).join('\n')
}

/**
 * Centers the onboarding questionnaire in the viewport below the sticky nav.
 * Scoped to #process so the hero and Features section stay as they are.
 * When the block is taller than the screen, equal padding keeps the eyebrow
 * clear of the nav and of the Features cards above.
 */
export function ProcessFoldStyle() {
    return (
        <style>{`
          #process {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-height: calc(100svh - var(--landing-nav-h, 78px));
            scroll-margin-top: var(--landing-nav-h, 78px);
            padding-top: clamp(56px, 9vh, 112px) !important;
            padding-bottom: clamp(56px, 9vh, 112px) !important;
          }
          #process .process-stack {
            flex: 0 1 auto;
            width: 100%;
            min-height: 0 !important;
          }
          @media (min-width: 1000px) {
            #process {
              scroll-margin-top: var(--landing-nav-h, 78px);
              /* One gap for the intro, step row, protocol banner, tier row,
                 the spaces between steps, and the spaces between tier cards. */
              --process-gap: clamp(16px, calc(2.2vh + 0.9vw), 40px);
              --process-icon: clamp(32px, 6.4vh, 64px);
              --process-line-y: calc(clamp(4px, 0.7vh, 10px) + var(--process-icon) / 2);
              /* Clear space from the scaled circle plus its 18px glow to the label. */
              --process-circle-label-gap: clamp(10px, 1.4vh, 16px);
              --process-icon-glow: 18px;
            }
            #process .process-stack {
              display: flex;
              flex-direction: column;
              min-height: 0 !important;
            }
            #process .process-gap {
              flex: 0 0 var(--process-gap);
              width: 100%;
              height: var(--process-gap);
            }
            #process .process-intro,
            #process .process-steps,
            #process .process-note {
              margin-bottom: 0 !important;
            }
            #process .process-step-row,
            #process .process-tiers {
              gap: var(--process-gap) !important;
            }
            #process .process-eyebrow {
              font-size: clamp(11px, 1.45vh, 14px) !important;
              margin-bottom: clamp(3px, 0.5vh, 8px) !important;
            }
            #process .process-heading {
              font-size: clamp(1.25rem, 3.8vh, 3rem) !important;
              line-height: 1.12 !important;
              margin-bottom: clamp(4px, 0.7vh, 12px) !important;
            }
            #process .process-subtitle {
              font-size: clamp(0.8rem, 1.85vh, 1.125rem) !important;
              line-height: 1.35 !important;
            }
            #process .process-step-button {
              padding-top: clamp(4px, 0.7vh, 10px) !important;
              padding-bottom: clamp(4px, 0.8vh, 10px) !important;
            }
            #process .process-icon {
              width: var(--process-icon) !important;
              height: var(--process-icon) !important;
              margin-bottom: calc(var(--process-circle-label-gap) + var(--process-icon-glow) + var(--process-icon) * 0.04) !important;
            }
            #process .process-icon-glyph {
              width: clamp(14px, 2.4vh, 28px) !important;
              height: clamp(14px, 2.4vh, 28px) !important;
            }
            #process .process-label {
              font-size: clamp(11px, 1.45vh, 14px) !important;
              line-height: 1.25 !important;
            }
            #process .process-optional {
              margin-top: clamp(2px, 0.4vh, 6px) !important;
              font-size: clamp(8px, 1.05vh, 11px) !important;
            }
            #process .process-note {
              padding: 0 !important;
              margin-bottom: 0 !important;
              background: transparent !important;
              border: 0 !important;
              border-radius: 0 !important;
            }
            #process .process-note p {
              font-size: clamp(11px, 1.15vh, 13px) !important;
              line-height: 1.3 !important;
              white-space: nowrap;
            }
          }
          /* Desktop gives leftover fold height to the tier cards, not to
             empty gaps. Scoped to #process so the hero cards stay as they are. */
          @media (min-width: 1200px) {
            #process {
              --process-icon: clamp(52px, 8vh, 92px);
              --process-gap: clamp(16px, 1.8vh, 32px);
            }
            #process .process-stack {
              max-width: min(1680px, calc(100vw - 64px)) !important;
            }
            #process .process-heading {
              font-size: clamp(2.85rem, 5.6vh, 4.5rem) !important;
            }
            #process .process-subtitle {
              font-size: clamp(1.15rem, 2.2vh, 1.5rem) !important;
            }
            #process .process-note p {
              font-size: clamp(14px, 1vw, 18px) !important;
            }
            #process .process-label {
              font-size: clamp(13px, 1.5vh, 16px) !important;
            }
            #process .process-tiers {
              flex: 0 0 auto;
              align-items: stretch;
              height: auto;
              max-height: none;
            }
            /* Match the tallest card. The row stays content-sized, so the
               extra space is only the difference in copy, not the viewport. */
            #process .process-tier {
              display: flex;
              height: auto;
            }
            #process .pillar-card {
              display: flex;
              flex: 1 1 auto;
              width: 100%;
              height: auto;
            }
            #process .pillar-inner {
              flex: 1 1 auto;
              width: 100%;
              height: auto;
              min-height: 100%;
              box-sizing: border-box;
              padding: clamp(22px, 1.8vw, 32px) clamp(20px, 1.5vw, 28px) !important;
            }
            #process .pillar-eyebrow {
              font-size: clamp(0.8rem, 0.9vw, 0.95rem) !important;
            }
            #process .pillar-detail {
              font-size: clamp(0.85rem, 0.95vw, 1rem) !important;
              line-height: 1.35 !important;
            }
            #process .pillar-title {
              font-size: clamp(1.35rem, 1.5vw, 1.75rem) !important;
              line-height: 1.2 !important;
            }
            #process .pillar-body {
              font-size: clamp(1.05rem, 1.15vw, 1.3rem) !important;
              line-height: 1.55 !important;
            }
            #process .pillar-numeral {
              font-size: clamp(2.75rem, 3.2vw, 4.25rem) !important;
              line-height: 1 !important;
            }
          }
          @media (max-width: 999px) {
            #process {
              --process-circle-label-gap: clamp(10px, 1.4vh, 16px);
              --process-icon-glow: 18px;
            }
            #process .process-step-row {
              scroll-snap-type: x mandatory;
              scroll-padding-inline: 0;
            }
            #process .process-step-row > li {
              scroll-snap-align: start;
            }
            #process .process-step-button {
              gap: calc(var(--process-circle-label-gap) + var(--process-icon-glow) + 48px * 0.04) !important;
            }
          }
          /* Phone-only process compose: all 7 steps as a vertical timeline
             on the left, Tier 1–3 cards on the right, aligned 3+2+2 to the
             CAQ / labs-prep / genetics+labs step groups. Tablet (768+) and
             the 1000px desktop fold stay on the existing layout. */
          @media (max-width: 767px) {
            #process .process-stack {
              display: grid;
              grid-template-columns: minmax(0, 0.45fr) minmax(0, 0.55fr);
              grid-template-areas:
                "intro intro"
                "steps tiers"
                "note  note";
              column-gap: 10px;
              row-gap: 1.25rem;
              align-items: stretch;
            }
            #process .process-intro {
              grid-area: intro;
              margin-bottom: 0 !important;
            }
            #process .process-steps {
              grid-area: steps;
              margin-bottom: 0 !important;
              min-width: 0;
              min-height: 32rem;
            }
            #process .process-tiers {
              grid-area: tiers;
              display: grid !important;
              grid-template-columns: minmax(0, 1fr) !important;
              grid-template-rows: 3fr 2fr 2fr;
              gap: 8px !important;
              height: 100%;
              min-width: 0;
              min-height: 32rem;
              align-items: stretch;
            }
            #process .process-tier {
              position: relative;
              display: flex;
              height: 100%;
              min-height: 0;
            }
            /* Tier 1: shrink to the card text and centre it in the
               steps 1–3 span. Tiers 2 and 3 keep stretching with their
               step groups. The tick stays at 50% of the card, so it
               moves with this centred height. */
            #process .process-tier:nth-child(1) {
              height: auto;
              align-self: center;
              /* The 8px tier gaps shorten the 3fr cell vs steps 1–3.
                 1.5/7 * 16px recentres the card on the node 1–3 midpoint. */
              transform: translateY(calc(16px * 1.5 / 7));
            }
            #process .process-tier:nth-child(1) .pillar-card,
            #process .process-tier:nth-child(1) .pillar-inner {
              height: auto !important;
              min-height: 0 !important;
            }
            #process .process-tier::before {
              content: "";
              position: absolute;
              left: -10px;
              top: 50%;
              width: 8px;
              height: 1px;
              transform: translateY(-50%);
              opacity: 0.55;
              pointer-events: none;
              box-shadow: 0 0 6px currentColor;
            }
            #process .process-tier:nth-child(1)::before {
              background: #5ca300;
              color: #5ca300;
            }
            #process .process-tier:nth-child(2)::before {
              background: #2DA5A0;
              color: #2DA5A0;
            }
            #process .process-tier:nth-child(3)::before {
              background: #E27A2C;
              color: #E27A2C;
            }
            #process .process-note {
              grid-area: note;
              margin-bottom: 0 !important;
            }
            #process .process-mobile-timeline {
              display: grid;
              grid-template-rows: repeat(7, minmax(0, 1fr));
              height: 100%;
              min-height: 0;
              padding-left: 2px;
            }
            #process .process-mobile-timeline-line {
              top: 1.15rem;
              bottom: 1.15rem;
              left: 17px;
              width: 2px;
              border-radius: 999px;
              background: linear-gradient(
                to bottom,
                #5ca300 0%,
                #5ca300 42.8%,
                #2DA5A0 43%,
                #2DA5A0 71.2%,
                #E27A2C 71.4%,
                #E27A2C 100%
              );
              box-shadow:
                0 0 10px rgba(45, 165, 160, 0.4),
                0 0 6px rgba(92, 163, 0, 0.28);
              opacity: 0.9;
            }
            #process .process-tiers .pillar-inner {
              min-height: 0 !important;
              padding: 8px 10px !important;
            }
            #process .process-tiers .pillar-numeral {
              font-size: 1.75rem !important;
              right: 0 !important;
              top: 0 !important;
            }
            #process .process-tiers .pillar-eyebrow {
              font-size: 10px !important;
              margin-bottom: 2px !important;
            }
            #process .process-tiers .pillar-detail {
              font-size: 11px !important;
              margin-bottom: 2px !important;
            }
            #process .process-tiers .pillar-title {
              font-size: 13px !important;
              line-height: 1.2 !important;
              margin-bottom: 4px !important;
            }
            #process .process-tiers .pillar-body {
              font-size: 12px !important;
              line-height: 1.35 !important;
            }
          }
          #process .process-icon {
            transition: border-color 300ms ease, box-shadow 300ms ease, background-color 300ms ease, transform 300ms ease;
          }
          #process .process-optional {
            visibility: hidden;
          }
          #process .process-step-button:hover .process-optional,
          #process .process-step-button:focus-visible .process-optional {
            visibility: visible;
          }
          #process .pillar-inner {
            transition: border-color 400ms ease, box-shadow 400ms ease;
          }
          ${tierGlowCss()}
          @media (prefers-reduced-motion: reduce) {
            #process .process-icon,
            #process .process-label,
            #process .process-step-row,
            #process .process-mobile-timeline,
            #process .process-mobile-timeline-step,
            #process .pillar-inner,
            #process .pillar-numeral {
              transition: none !important;
              scroll-behavior: auto !important;
            }
            #process .pillar-numeral {
              transform: none !important;
            }
          }
          /* Short desktop only. Phone portrait and landscape stay on the
             padding above. 768px would still match an 844px-wide landscape
             phone, so this starts at the 1000px process fold. */
          @media (min-width: 1000px) and (max-height: 600px) {
            #process {
              padding-top: clamp(24px, 5vh, 112px) !important;
              padding-bottom: clamp(24px, 5vh, 112px) !important;
              --process-gap: clamp(8px, 1.4vh, 16px);
              --process-icon: clamp(28px, 5vh, 40px);
            }
            #process .process-heading {
              margin-bottom: clamp(2px, 0.35vh, 6px) !important;
            }
            #process .process-eyebrow {
              margin-bottom: clamp(2px, 0.3vh, 4px) !important;
            }
          }
        `}</style>
    )
}
