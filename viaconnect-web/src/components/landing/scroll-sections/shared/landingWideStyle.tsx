/**
 * One shared content width for every landing section on desktop and laptop.
 * It is the same width Features, Process and Genomics already use. Add the
 * `landing-wide` class to a section's inner container. Below 1200px the
 * container keeps its Tailwind max width and the section padding, so the
 * 1007px laptop, tablet and phone layouts do not change.
 */
export function LandingWideStyle() {
    return (
        <style>{`
          @media (min-width: 1200px) {
            .landing-wide {
              max-width: min(1680px, calc(100vw - 64px)) !important;
            }
          }
        `}</style>
    )
}
