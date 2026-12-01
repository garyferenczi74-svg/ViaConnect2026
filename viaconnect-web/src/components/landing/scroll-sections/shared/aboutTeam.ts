// Names, titles and bios come word for word from the ViaConnect podcast
// brochure (page 4, "The team behind ViaConnect"). Photos are the brochure
// headshots, optimized to webp in public/images/team.
export interface AboutTeamMember {
    id: string
    name: string
    role: string
    bio: string
    image: string
    objectPosition: string
}

export const ABOUT_TEAM: readonly AboutTeamMember[] = [
    {
        id: 'gary-ferenczi',
        name: 'Gary Ferenczi',
        role: 'Founder & CEO',
        bio: 'Gary began his career in finance and went on to build over 30 years of experience in large-scale construction and GMP-compliant facility development across North America and globally. His work designing and executing advanced production and post-processing facilities brings deep operational expertise to health and wellness. As Founder and CEO, he is scaling the mission of bioavailable, science-backed wellness, from submitting Novel Foods applications and dossiers in the UK and EU to expanding global manufacturing capabilities.',
        image: '/images/team/gary-ferenczi.webp',
        objectPosition: '50% 30%',
    },
    {
        id: 'thomas-rosengren',
        name: 'Thomas Rosengren',
        role: 'Chief Technical Officer',
        bio: 'With a dual background in Chemistry and Materials Science, Thomas brings over two decades of experience in advanced manufacturing, biopharma, and regulated industries, including multimillion-dollar projects with NASA, the Department of Defense, and private-sector innovators. As founder of Masterkemist GMP Consulting, a former CTO of Alchemy 29, and CTO of Flower One, Las Vegas, he pioneered precision extraction and digital quality systems. Today he applies that expertise to next-generation delivery systems and scalable production infrastructure.',
        image: '/images/team/thomas-rosengren.webp',
        objectPosition: '50% 25%',
    },
    {
        id: 'fadi-dagher',
        name: 'Dr. Fadi Dagher',
        role: 'Chief Medical Officer',
        bio: 'Dr. Fadi Dagher is a Buffalo-based former liver transplant surgeon, entrepreneur, and real estate developer who dedicated 17 years to organ transplantation and surgical care. He now runs an anti-aging clinic. He founded Cedarland Development Group in 2015 and Cedargrowth Organic Solutions, which explores emerging therapies and natural compounds through a clinical lens. As a partner, he helps bridge medical integrity with infrastructure readiness, expanding the precision health mission through practitioner alignment and strategic development across New York State and beyond.',
        image: '/images/team/fadi-dagher.webp',
        objectPosition: '50% 25%',
    },
]
