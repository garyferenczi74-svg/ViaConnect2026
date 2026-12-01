// Brief 74 landing cards. Copy is section 3, pasted verbatim.
// Chips are literal strings and are not derived from marker counts.

import type { LucideIcon } from 'lucide-react'
import { Activity, Apple, Dna, FlaskConical, Layers, Leaf } from 'lucide-react'

export type GenomicsPanel = {
    slug: string
    name: string
    icon: LucideIcon
    accent: string
    image: string
    objectPosition: string
    hook: string
    body: string
    bullets: readonly [string, string, string, string]
    bestFor: string
    metaChip: string
}

export const GENOMICS_PANELS: readonly GenomicsPanel[] = [
    {
        slug: 'genex-m',
        name: 'GeneXM',
        icon: Dna,
        accent: '#2DA5A0',
        image: '/images/genomics/genex-m.webp',
        objectPosition: '68% 50%',
        hook: 'Your methylation and detox blueprint, decoded.',
        body: 'GeneXM looks at 20 genetic variants across your methylation, detox, neurotransmitter and nutrient transport pathways. These pathways shape how your body makes methyl donors, recycles homocysteine, clears toxins and absorbs key B vitamins. Your results help match active, methylated nutrient forms to your genetics.',
        bullets: [
            'Methylation genes covered: MTHFR, MTR, MTRR, BHMT, SHMT1, AHCY',
            'Mood and stress chemistry genes covered: COMT, MAOA, VDR, NOS3, DAO',
            'Detox, antioxidant and B12 / folate transport genes covered: CBS, GST, SOD2, SUOX, NAT2, TCN2, RFC1',
            'A marker by marker report that feeds into your Via Cura protocol',
        ],
        bestFor: 'Everyone. This is the foundational panel.',
        metaChip: '20 SNPs · At home saliva kit',
    },
    {
        slug: 'nutrigen-dx',
        name: 'NutrigenDX',
        icon: Apple,
        accent: '#7BA85B',
        image: '/images/genomics/nutrigen-dx.webp',
        objectPosition: '70% 50%',
        hook: 'Eat and supplement in agreement with your DNA.',
        body: 'NutrigenDX looks at 27 nutrition related markers linked to how the body absorbs and uses vitamins, minerals, fats and carbohydrates. It covers areas where needs can run higher than average, how fats and carbs are handled, and common food sensitivities. The result is a nutrition and supplement plan shaped by your biology, not generic guidelines.',
        bullets: [
            'Vitamin and mineral areas covered: B12 transport, vitamin D, vitamin C, zinc and omega 3 conversion',
            'Fat and carbohydrate handling, including FTO and TCF7L2',
            'Food sensitivity areas: lactose, gluten related HLA types and histamine',
            'Antioxidant tendencies, plus a nutrition report with an action plan',
        ],
        bestFor: 'Anyone who wants food and supplement choices matched to how their body uses nutrients.',
        metaChip: '27 nutrition markers · At home saliva kit',
    },
    {
        slug: 'hormone-iq',
        name: 'HormoneIQ',
        icon: Activity,
        accent: '#B75E18',
        image: '/images/genomics/hormone-iq.webp',
        objectPosition: '70% 45%',
        hook: 'See not just your hormone levels, but how you make and clear them.',
        body: 'HormoneIQ uses an at home dried urine collection taken at four points across one day, so it shows your hormones across the day, not one moment. It maps your adrenal rhythm, sex hormones, estrogen clearance, melatonin and neurotransmitter metabolites. Five hormone metabolism genes add context to your pattern.',
        bullets: [
            'Stress rhythm: free cortisol and cortisone across the day, cortisol awakening response, DHEA',
            'Sex hormones: estrogens, progesterone metabolites, testosterone, DHT and androgen metabolites',
            'Estrogen clearance routes and melatonin, plus dopamine, adrenaline and serotonin metabolites',
            'Hormone metabolism genes: COMT, CYP1A1, CYP1B1, CYP19A1, SRD5A2',
        ],
        bestFor: 'Men and women who want to understand the patterns behind energy, sleep, mood and hormone balance.',
        metaChip: '25 markers + optional add on',
    },
    {
        slug: 'epigen-hq',
        name: 'EpigenHQ',
        icon: Layers,
        accent: '#8B5CF6',
        image: '/images/genomics/epigen-hq.webp',
        objectPosition: '68% 50%',
        hook: 'Your genes are fixed. How they are read is not.',
        body: 'EpigenHQ reads DNA methylation, the chemical marks that lifestyle, nutrition, stress and environment leave on your genome. It estimates your biological age and pace of aging. Because these marks can change, this is the panel you retest to see progress.',
        bullets: [
            'Your biological age and pace of aging',
            'Methylation linked to inflammation, immune cells, metabolism and glucose regulation',
            'Lifestyle signatures linked to smoke exposure, alcohol and stress',
            'Global methylation status and a baseline you can retest against',
        ],
        bestFor: 'Anyone who wants a measurable starting point and a real before and after.',
        metaChip: '12 epigenetic markers · At home kit',
    },
    {
        slug: 'peptide-iq',
        name: 'PeptideIQ',
        icon: FlaskConical,
        accent: '#06B6D4',
        image: '/images/genomics/peptide-iq.webp',
        objectPosition: '70% 50%',
        hook: 'Understand the pathways behind recovery and repair.',
        body: 'PeptideIQ is an educational genetic panel covering the growth hormone and IGF axis, tissue repair and recovery. It helps you and a qualified practitioner understand how your genetics may shape recovery and connective tissue resilience. Via Cura does not sell peptides.',
        bullets: [
            'Growth hormone and IGF axis genes covered: GHRHR, IGF1, IGFBP3',
            'Secretagogue signaling gene covered: GHSR',
            'Connective tissue genes covered: COL1A1, MMP3',
            'An educational report built for practitioner guided review',
        ],
        bestFor: 'Active adults working with a practitioner on recovery.',
        metaChip: 'Repair and recovery genetics · At home saliva kit',
    },
    {
        slug: 'cannabis-iq',
        name: 'CannabisIQ',
        icon: Leaf,
        accent: '#22C55E',
        image: '/images/genomics/cannabis-iq.webp',
        objectPosition: '70% 50%',
        hook: 'Know how your body reads cannabinoids before you make choices.',
        body: 'CannabisIQ is an educational panel covering your endocannabinoid system and cannabinoid metabolism genes. It covers receptor and breakdown pathways, how quickly cannabinoids are cleared, and markers tied to mood and cognitive sensitivity. It is informational only, not medical advice.',
        bullets: [
            'Receptor genes covered: CNR1 (CB1) and CNR2 (CB2)',
            'Endocannabinoid breakdown genes covered: FAAH, MGLL',
            'Metabolism and clearance genes covered: CYP2C9, CYP3A4',
            'Risk awareness genes covered: COMT, AKT1, DRD2',
        ],
        bestFor: 'Adults who want informed, individual choices. Legal status varies by region.',
        metaChip: 'Cannabinoid response genetics · At home saliva kit',
    },
]
