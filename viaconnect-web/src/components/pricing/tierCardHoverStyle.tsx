/**
 * Lift / glow for membership TierCards on hover, keyboard focus, and press.
 * Shared by the landing Pricing section and /pricing. Hover is gated so
 * touch devices do not get a sticky hover state after a tap.
 */
export function TierCardHoverStyle() {
  return (
    <style>{`
      .pricing-tier-card {
        transform: translateY(0) scale(1);
        transition:
          transform 220ms ease-out,
          box-shadow 220ms ease-out,
          border-color 220ms ease-out;
        -webkit-tap-highlight-color: transparent;
        cursor: pointer;
      }
      .pricing-tier-card:focus-within,
      .pricing-tier-card:active {
        z-index: 2;
        border-color: rgba(45, 165, 160, 0.7);
        box-shadow:
          0 18px 40px rgba(0, 0, 0, 0.45),
          0 0 28px rgba(45, 165, 160, 0.28);
        transform: translateY(-8px) scale(1.03);
      }
      .pricing-tier-card--recommended:focus-within,
      .pricing-tier-card--recommended:active {
        border-color: rgba(45, 165, 160, 0.95);
        box-shadow:
          0 18px 44px rgba(0, 0, 0, 0.4),
          0 0 32px rgba(45, 165, 160, 0.4);
      }
      @media (hover: hover) and (pointer: fine) {
        .pricing-tier-card:hover {
          z-index: 2;
          border-color: rgba(45, 165, 160, 0.7);
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.45),
            0 0 28px rgba(45, 165, 160, 0.28);
          transform: translateY(-8px) scale(1.03);
        }
        .pricing-tier-card--recommended:hover {
          border-color: rgba(45, 165, 160, 0.95);
          box-shadow:
            0 18px 44px rgba(0, 0, 0, 0.4),
            0 0 32px rgba(45, 165, 160, 0.4);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .pricing-tier-card,
        .pricing-tier-card:hover,
        .pricing-tier-card:focus-within,
        .pricing-tier-card:active,
        .pricing-tier-card--recommended:hover,
        .pricing-tier-card--recommended:focus-within,
        .pricing-tier-card--recommended:active {
          transition: box-shadow 220ms ease-out, border-color 220ms ease-out;
          transform: none;
        }
      }
    `}</style>
  );
}
