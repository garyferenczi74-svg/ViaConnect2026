'use client'
import { FeaturesSectionDesktop } from './FeaturesSectionDesktop'
import { ProcessSectionDesktop } from './ProcessSectionDesktop'
import { GenomicsSectionDesktop } from './GenomicsSectionDesktop'
import { AboutSectionDesktop } from './AboutSectionDesktop'
import { PricingSection } from '../PricingSection'
import { FinalCTADesktop } from './FinalCTADesktop'
import { LandingWideStyle } from '../shared/landingWideStyle'

export function LandingScrollSectionsDesktop() {
    return (
        <div className="relative z-10">
            <LandingWideStyle />
            <FeaturesSectionDesktop />
            <ProcessSectionDesktop />
            <GenomicsSectionDesktop />
            <AboutSectionDesktop />
            <PricingSection />
            <FinalCTADesktop />
        </div>
    )
}
