'use client'
import { useId, useState } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import type { AboutTeamMember } from './aboutTeam'

/**
 * One team member: photo, name, title and a drop-down bio.
 * The bio opens in normal flow, so everything below it moves down.
 * Nothing is laid over the neighbouring cards.
 */
export function AboutTeamCard({ member }: { member: AboutTeamMember }) {
    const [open, setOpen] = useState(false)
    const bioId = useId()

    return (
        <div className="about-card flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
            <div className="flex items-center gap-4 min-[1000px]:flex-col min-[1000px]:items-stretch min-[1000px]:gap-5">
                <div className="about-photo relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white/5 min-[1000px]:aspect-[4/3] min-[1000px]:h-auto min-[1000px]:w-full">
                    <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(min-width:1000px) 34vw, 192px"
                        loading="lazy"
                        className="object-cover"
                        style={{ objectPosition: member.objectPosition }}
                    />
                </div>
                <div className="min-w-0">
                    <h3 className="about-name mb-1 text-xl font-medium text-white">{member.name}</h3>
                    <p className="about-role text-sm uppercase tracking-wider text-[#2DA5A0]">{member.role}</p>
                </div>
            </div>

            <button
                type="button"
                aria-expanded={open}
                aria-controls={bioId}
                onClick={() => setOpen((v) => !v)}
                className="about-toggle mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-[#2DA5A0]/40 bg-[#2DA5A0]/15 px-4 text-sm font-medium text-white transition-colors hover:bg-[#2DA5A0]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DA5A0] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
                <span>{open ? 'Hide bio' : 'Read bio'}</span>
                <span className="sr-only"> for {member.name}</span>
                <ChevronDown
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
                />
            </button>

            <div
                id={bioId}
                className={`about-bio-region grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                    open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <p className="about-bio pt-5 text-sm leading-relaxed text-white/70">{member.bio}</p>
                </div>
            </div>
        </div>
    )
}
