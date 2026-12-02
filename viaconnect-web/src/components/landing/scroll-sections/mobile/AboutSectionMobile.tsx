'use client'
import { motion } from 'framer-motion'
import { AboutTeamCard } from '../shared/AboutTeamCard'
import { ABOUT_TEAM } from '../shared/aboutTeam'
import { SectionAnchor } from '../shared/SectionAnchor'
import { SECTION_IDS, TAGLINES } from '../shared/sectionConstants'

export function AboutSectionMobile() {
    return (
        <SectionAnchor
            id={SECTION_IDS.about}
            ariaLabel="About ViaConnect"
            className="pt-20 pb-12 px-5"
        >
            <div className="max-w-md mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mb-10"
                >
                    <p className="text-[#2DA5A0] uppercase tracking-[0.2em] text-xs mb-3 font-medium">
                        Who Is Behind This
                    </p>
                    <h2 className="text-white text-3xl font-light leading-tight mb-0">
                        Built by clinicians, engineers, and operators who refused to settle for generic
                    </h2>
                </motion.div>

                <div className="space-y-4 mb-10">
                    {ABOUT_TEAM.map((member, i) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                        >
                            <AboutTeamCard member={member} />
                        </motion.div>
                    ))}
                </div>

                <blockquote className="border-l-2 border-[#B75E18] pl-5">
                    <p className="text-white/90 text-lg font-light leading-relaxed italic mb-2">
                        &ldquo;{TAGLINES.philosophy}&rdquo;
                    </p>
                    <p className="text-white/50 text-xs uppercase tracking-wider">FarmCeutica Wellness LLC</p>
                </blockquote>
            </div>
        </SectionAnchor>
    )
}
