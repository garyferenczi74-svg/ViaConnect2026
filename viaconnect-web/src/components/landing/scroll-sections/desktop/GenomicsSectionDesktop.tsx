'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionAnchor } from '../shared/SectionAnchor'
import { SECTION_IDS, TAGLINES } from '../shared/sectionConstants'
import { GenomicsFoldStyle } from '../shared/genomicsFoldStyle'
import { GenomicsPanelCard, pointerIsFine } from '../shared/GenomicsPanelCard'
import { GENOMICS_PANELS } from '../shared/genomicsPanels'
import { GenomicsPanelsMobileCarousel } from '../shared/GenomicsPanelsMobileCarousel'

export function GenomicsSectionDesktop() {
    const [openName, setOpenName] = useState<string | null>(null)

    return (
        <SectionAnchor
            id={SECTION_IDS.genomics}
            ariaLabel="ViaConnect Genomics"
            className="min-h-screen py-20 px-5 md:py-32 md:px-12"
        >
            <GenomicsFoldStyle />
            <div className="genomics-stack max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="genomics-intro mb-12 md:mb-20"
                >
                    <p className="genomics-eyebrow text-[#2DA5A0] uppercase tracking-[0.2em] text-xs md:text-sm mb-3 md:mb-4 font-medium">
                        The Science
                    </p>
                    <h2
                        data-testid="genomics-heading"
                        className="genomics-heading text-white text-4xl md:text-7xl font-light leading-tight mb-2 md:mb-3"
                    >
                        {TAGLINES.master}
                    </h2>
                    <p className="genomics-subline text-[#2DA5A0] text-lg md:text-2xl font-light tracking-wide mb-4 md:mb-6">
                        {TAGLINES.snpSubLine}
                    </p>
                    <p className="genomics-body text-white/70 text-base md:text-xl max-w-3xl leading-relaxed">
                        GeneX360 reads variants across six clinical panels Your genetics drive your protocol Not generic averages Not population means You
                    </p>
                </motion.div>

                <GenomicsPanelsMobileCarousel />

                <div
                    data-testid="genomics-panels"
                    className="genomics-panels hidden sm:grid grid-cols-1 sm:grid-cols-2 min-[1000px]:grid-cols-3 gap-4 md:gap-6 mb-8"
                >
                    {GENOMICS_PANELS.map((panel, i) => (
                        <motion.div
                            key={panel.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            className="genomics-panel-slot relative flex flex-col overflow-visible"
                            style={{ zIndex: openName === panel.name ? 30 : 0 }}
                            onMouseEnter={() => {
                                if (pointerIsFine()) setOpenName(panel.name)
                            }}
                            onMouseLeave={() => {
                                if (pointerIsFine()) setOpenName((current) => (current === panel.name ? null : current))
                            }}
                        >
                            <GenomicsPanelCard
                                panel={panel}
                                open={openName === panel.name}
                                onOpen={() => setOpenName(panel.name)}
                                onClose={() => setOpenName((current) => (current === panel.name ? null : current))}
                            />
                        </motion.div>
                    ))}
                </div>

                <div className="genomics-actions flex w-full flex-col items-stretch gap-4 min-[1000px]:flex-row min-[1000px]:flex-nowrap min-[1000px]:items-center min-[1000px]:justify-center">
                    <Link
                        href="/shop/genex360"
                        className="genomics-cta genomics-cta-choose inline-flex max-w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 text-center text-base font-semibold text-white shadow-[0_0_20px_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.28)] min-[1000px]:whitespace-nowrap"
                    >
                        Choose your test
                        <ArrowRight strokeWidth={1.5} className="ml-2 h-5 w-5 shrink-0" />
                    </Link>
                    <Link
                        href="/shop?category=methylation"
                        className="genomics-cta genomics-cta-order inline-flex max-w-full items-center justify-center rounded-full border border-[#b75e18]/40 bg-[#b75e18]/30 px-8 py-4 text-center text-base font-semibold text-white shadow-[0_0_20px_rgba(183,94,24,0.4)] backdrop-blur-xl transition-all duration-300 hover:border-[#b75e18]/60 hover:bg-[#b75e18]/50 hover:shadow-[0_0_30px_rgba(183,94,24,0.6)] min-[1000px]:whitespace-nowrap"
                    >
                        Order GeneX360 full testing protocol
                        <ArrowRight strokeWidth={1.5} className="ml-2 h-5 w-5 shrink-0" />
                    </Link>
                    <Link
                        href="/genetics/upload"
                        className="genomics-cta genomics-cta-upload inline-flex max-w-full items-center justify-center rounded-full border border-[#2DA5A0]/40 bg-[#2DA5A0]/30 px-8 py-4 text-center text-base font-semibold text-white shadow-[0_0_20px_rgba(45,165,160,0.4)] backdrop-blur-xl transition-all duration-300 hover:border-[#2DA5A0]/60 hover:bg-[#2DA5A0]/50 hover:shadow-[0_0_30px_rgba(45,165,160,0.6)] min-[1000px]:whitespace-nowrap"
                    >
                        Already tested elsewhere? Upload your raw data
                        <ArrowRight strokeWidth={1.5} className="ml-2 h-5 w-5 shrink-0" />
                    </Link>
                </div>
            </div>
        </SectionAnchor>
    )
}
