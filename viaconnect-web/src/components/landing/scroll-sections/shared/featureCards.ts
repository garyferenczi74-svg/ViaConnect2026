import type { LucideIcon } from 'lucide-react'
import {
    Dna,
    Pill,
    ClipboardList,
    Gauge,
    FlaskConical,
    Users,
    Stethoscope,
    Watch,
    Upload,
    Beaker,
    ShoppingBag,
    Camera,
    Utensils,
    CircleOff,
    Droplets,
    BookOpen,
    ScanLine,
    ShieldAlert,
    HeartPulse,
} from 'lucide-react'
import { THREE_PORTAL_COPY } from '@/lib/practitioner/waitlist-honesty'

export interface FeatureHighlight {
    icon: LucideIcon
    text: string
}

export interface FeatureCard {
    id: string
    icon: LucideIcon
    headline: string
    teaser: string
    /** Heavier first line in the open panel. */
    hook: string
    body: string
    highlights: readonly FeatureHighlight[]
    /** Labeled still Gary can replace one-by-one. Landing coverflow only. */
    placeholderImageSrc?: string
    /** Decorative photo drawn under the card gradient. Landing coverflow only. */
    underlayImageSrc?: string
    underlayObjectPosition?: string
    /** Looping decorative clip for the landing coverflow. No audio. */
    videoMp4Src?: string
    videoWebmSrc?: string
    videoPosterSrc?: string
    videoObjectPosition?: string
    /** cover crops the frame. contain keeps every pixel on the dark card fill. */
    videoObjectFit?: 'cover' | 'contain'
    /** Portrait clip: below 640px, shrink the cover so the phone stays whole. */
    videoPhoneFrame?: boolean
}

export const COVERFLOW_FEATURE_IDS = [
    'genomic-testing',
    'ai-protocols',
    'daily-logging',
    'wellness-analytics',
    'peptide-protocols',
    'three-portal',
    'interaction-engine',
    'wearables-data',
] as const

export type CoverflowFeatureId = (typeof COVERFLOW_FEATURE_IDS)[number]

export const FEATURE_PLACEHOLDER_IMAGES: Record<CoverflowFeatureId, string> = {
    'genomic-testing': '/images/features/placeholder-precision-genomic-testing.svg',
    'ai-protocols': '/images/features/placeholder-ai-driven-supplement-protocols.svg',
    'daily-logging': '/images/features/placeholder-daily-logging.svg',
    'wellness-analytics': '/images/features/placeholder-wellness-analytics-bos.svg',
    'peptide-protocols': '/images/features/placeholder-peptide-protocols.svg',
    'three-portal': '/images/features/placeholder-three-portal-ecosystem.svg',
    'interaction-engine': '/images/features/placeholder-medical-herbal-interaction-engine.svg',
    'wearables-data': '/images/features/placeholder-helix-rewards.svg',
}

export const featureCards: FeatureCard[] = [
    {
        id: 'genomic-testing',
        icon: Dna,
        headline: 'Precision Genomic Testing',
        teaser: 'Your DNA decoded into a clear roadmap',
        hook: 'Your DNA, in plain language',
        body: 'GeneX360 reads GeneXM, NutrigenDX, HormoneIQ, EpigenHQ, PeptideIQ, and CannabisIQ. Order a kit or upload raw data, then use those variants in your protocol. Education, not a diagnosis.',
        highlights: [
            { icon: Dna, text: 'Six clinical panels' },
            { icon: Upload, text: 'Kit or raw-data upload' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['genomic-testing'],
        underlayImageSrc: '/images/features/genex360-kit.webp',
        underlayObjectPosition: 'center center',
    },
    {
        id: 'ai-protocols',
        icon: Pill,
        headline: 'AI-Driven Supplement Protocols',
        teaser: 'Right supplement, right delivery, right for you',
        hook: 'Supplements chosen for you',
        body: 'Your assessment and genetics pick the supplements and a form you can absorb, including liposomal and micellar. You review the list, then reorder. Guidance, not a prescription.',
        highlights: [
            { icon: Beaker, text: 'Liposomal and micellar forms' },
            { icon: ShoppingBag, text: 'Review it, then reorder' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['ai-protocols'],
        videoMp4Src: '/videos/features/protocols.mp4',
        videoWebmSrc: '/videos/features/protocols.webm',
        videoPosterSrc: '/images/features/protocols-poster.webp',
        videoObjectPosition: 'center 40%',
        videoObjectFit: 'cover',
    },
    {
        id: 'daily-logging',
        icon: ClipboardList,
        headline: 'Daily Logging',
        teaser: 'Log meals and body changes in seconds',
        hook: 'Log a meal in seconds',
        body: 'Snap a photo, speak, or type what you ate. You get macros and micronutrients beside your weight, measurements, and progress photos.',
        highlights: [
            { icon: Camera, text: 'Photo, voice, or text' },
            { icon: Utensils, text: 'Macros and micronutrients' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['daily-logging'],
        videoMp4Src: '/videos/features/daily-logging.mp4',
        videoWebmSrc: '/videos/features/daily-logging.webm',
        videoPosterSrc: '/images/features/daily-logging-poster.webp',
        videoObjectPosition: 'center center',
        videoPhoneFrame: true,
    },
    {
        id: 'wellness-analytics',
        icon: Gauge,
        headline: 'Wellness Analytics and Bio Optimization Score',
        teaser: "Connect a device when it's available Coming soon stays Coming soon Missing stays UNKNOWN",
        hook: 'Only what you have today',
        body: "Eight signals count only when you have them. Missing pieces stay out, not zero. Connect a device when it's available Coming soon stays Coming soon Missing stays UNKNOWN",
        highlights: [
            { icon: Gauge, text: 'Only signals you have' },
            { icon: CircleOff, text: 'Missing stays out, not zero' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['wellness-analytics'],
        underlayImageSrc: '/images/features/wellness-analytics-bio-score.webp',
        underlayObjectPosition: 'center center',
    },
    {
        id: 'peptide-protocols',
        icon: FlaskConical,
        headline: 'Peptide Education',
        teaser: 'Personalized peptides across four delivery forms',
        hook: 'Learn it, then the form',
        body: 'Liposomal, micellar, injectable, or nasal. PeptideIQ lines the form up with your variants. Education for a clinician conversation, not a dose or a prescription.',
        highlights: [
            { icon: Droplets, text: 'Four delivery forms' },
            { icon: BookOpen, text: 'Education, not a prescription' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['peptide-protocols'],
        videoMp4Src: '/videos/features/peptide-education.mp4',
        videoWebmSrc: '/videos/features/peptide-education.webm',
        videoPosterSrc: '/images/features/peptide-education-poster.webp',
        videoObjectPosition: 'center 45%',
    },
    {
        id: 'three-portal',
        icon: Users,
        headline: 'Biology Tracking',
        teaser: THREE_PORTAL_COPY.teaser,
        hook: 'Watch your body change',
        body: 'Scan, log composition and measurements, and compare this month with the last. The consumer portal is live. Practitioner and Naturopath portals (ViaCura) open on the founding waitlist for Q1 2027.',
        highlights: [
            { icon: ScanLine, text: 'Scan, measure, compare' },
            { icon: Users, text: 'Clinician portals open Q1 2027' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['three-portal'],
        videoMp4Src: '/videos/features/biology-tracking.mp4',
        videoWebmSrc: '/videos/features/biology-tracking.webm',
        videoPosterSrc: '/images/features/biology-tracking-poster.webp',
        videoObjectPosition: 'center center',
        videoObjectFit: 'cover',
    },
    {
        id: 'interaction-engine',
        icon: Stethoscope,
        headline: 'Medical and Herbal Interaction Engine',
        teaser: 'Catches what humans miss',
        hook: 'A conflict, caught early',
        body: 'Supplements, peptides, and herbs are checked against your medications, allergies, and conditions before they join your protocol. A practitioner can override when judgment calls for it.',
        highlights: [
            { icon: ShieldAlert, text: 'Meds, allergies, conditions' },
            { icon: Stethoscope, text: 'Practitioner can override' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['interaction-engine'],
        videoMp4Src: '/videos/features/interactions.mp4',
        videoWebmSrc: '/videos/features/interactions.webm',
        videoPosterSrc: '/images/features/interactions-poster.webp',
        videoObjectPosition: 'center 31%',
        videoObjectFit: 'cover',
    },
    {
        id: 'wearables-data',
        icon: Watch,
        headline: 'Wearables Data',
        teaser: 'Your wearables, feeding your protocol',
        hook: 'Your devices, working for your protocol',
        body: 'Your devices, working for your protocol Connect Apple Health and Hume body composition today, with WHOOP and Oura as they come online, so sleep, recovery, HRV, and activity feed your Bio Optimization Score and protocol Missing data stays UNKNOWN, never guessed',
        highlights: [
            { icon: Watch, text: 'Apple Health and Hume today' },
            { icon: HeartPulse, text: 'Missing stays UNKNOWN' },
        ],
        placeholderImageSrc: FEATURE_PLACEHOLDER_IMAGES['wearables-data'],
        videoMp4Src: '/videos/features/wearables.mp4',
        videoWebmSrc: '/videos/features/wearables.webm',
        videoPosterSrc: '/images/features/wearables-poster.webp',
        videoObjectPosition: 'center 32%',
        videoObjectFit: 'cover',
    },
]

export const coverflowFeatureCards: FeatureCard[] = COVERFLOW_FEATURE_IDS.map((id) => {
    const card = featureCards.find((entry) => entry.id === id)
    if (!card) {
        throw new Error(`Coverflow feature card missing: ${id}`)
    }
    return card
})

export function toCoverFlowFeatureItem(card: FeatureCard) {
    const underlay = card.underlayImageSrc
    return {
        id: card.id,
        title: card.headline,
        description: card.body,
        hook: card.hook,
        highlights: card.highlights,
        imageSrc: underlay ?? card.placeholderImageSrc ?? '',
        imageAlt: underlay ? '' : card.headline,
        imageUnderGradient: Boolean(underlay),
        imageObjectPosition: card.underlayObjectPosition,
        videoMp4Src: card.videoMp4Src,
        videoWebmSrc: card.videoWebmSrc,
        videoPosterSrc: card.videoPosterSrc,
        videoObjectPosition: card.videoObjectPosition,
        videoObjectFit: card.videoObjectFit,
        videoPhoneFrame: card.videoPhoneFrame,
    }
}
