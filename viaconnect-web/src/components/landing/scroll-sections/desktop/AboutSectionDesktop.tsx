'use client'
import { motion } from 'framer-motion'
import { AboutDesktopStyle } from '../shared/aboutDesktopStyle'
import { AboutTeamCard } from '../shared/AboutTeamCard'
import { ABOUT_TEAM } from '../shared/aboutTeam'
import { SectionAnchor } from '../shared/SectionAnchor'
import { SECTION_IDS, TAGLINES } from '../shared/sectionConstants'

export function AboutSectionDesktop() {
    return (
        <SectionAnchor
            id={SECTION_IDS.about}
            ariaLabel="About ViaConnect"
            className="pt-20 pb-12 px-5 md:pt-32 md:pb-16 md:px-12"
        >
            <AboutDesktopStyle />
            <div className="about-stack landing-wide max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="about-intro mb-10 md:mb-16"
                >
                    <p className="about-eyebrow text-[#2DA5A0] uppercase tracking-[0.2em] text-xs md:text-sm mb-3 md:mb-4 font-medium">
                        Who Is Behind This
                    </p>
                    <h2 className="about-heading text-white text-3xl md:text-5xl font-light leading-tight mb-6 md:mb-8 max-w-4xl">
                        Built by clinicians, engineers, and operators who refused to settle for generic
                    </h2>
                    <p className="about-lead text-white/80 text-lg leading-relaxed max-w-4xl">
                        FarmCeutica Wellness LLC was founded by Gary Ferenczi, an entrepreneur with 30+ years of experience in construction and GMP facility development. After seeing his own family struggle with generic supplement protocols that ignored individual biology, Gary built ViaConnect to put precision biology into everyday wellness.
                    </p>
                </motion.div>

                <div className="about-team grid grid-cols-1 min-[1000px]:grid-cols-3 gap-6 mb-12 items-start">
                    {ABOUT_TEAM.map((member, i) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <AboutTeamCard member={member} />
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="about-leadership bg-white/5 border border-white/10 rounded-2xl p-8 mb-16"
                >
                    <p className="text-white/70 text-sm leading-relaxed">
                        Beyond our named scientific leadership, ViaConnect is supported by a broader leadership group spanning compliance and regulatory oversight, financial stewardship, and day-to-day operations. Each function is led by senior practitioners with multi-decade track records in their respective fields, working alongside the science team to keep the platform private and secure, financially disciplined, and operationally accountable to the people we serve.
                    </p>
                </motion.div>

                <motion.blockquote
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="about-quote border-l-2 border-[#B75E18] pl-8"
                >
                    <p className="about-quote-text text-white/90 text-lg md:text-2xl font-light leading-relaxed italic mb-3 whitespace-normal xl:whitespace-nowrap">
                        &ldquo;{TAGLINES.philosophy}&rdquo;
                    </p>
                    <p className="about-quote-source text-white/50 text-sm uppercase tracking-wider">FarmCeutica Wellness LLC</p>
                </motion.blockquote>
            </div>
        </SectionAnchor>
    )
}
