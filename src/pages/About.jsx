import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { education, personalInfo } from '../data';
import { provenSkills } from '../lib/skillUsage';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import ResumeButton from '../components/ui/ResumeButton';
import PillLink from '../components/ui/PillLink';
import Glasses from '../components/ui/Glasses';

const FACTS = [
    ['Based in', personalInfo.location],
    ['Studying', `${education[0].degree}, ${education[0].institution} (${education[0].year})`],
    ['Focus', 'Backend systems, LLM tooling, application security'],
    ['Looking for', 'Internships on backend or AI platform teams'],
];

const INDEX = [
    { to: '/experience', title: 'Experience', body: 'Firedesk, IIT Roorkee and freelance work, with what each role shipped.' },
    { to: '/achievements', title: 'Achievements', body: 'Two first places, LeetCode and CodeChef ratings, 10+ hackathons, certifications.' },
    { to: '/extracurricular', title: 'Extracurricular', body: 'The Maverick 2025 pitch, workshops for 200+ students, MUNSoc organising.' },
    { to: '/skills', title: 'Skills', body: `${provenSkills.length} skills, each linked to the work that proves it.` },
];

const About = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div>
            <motion.section {...revealOnView(reduced)} className="mb-14 grid items-start gap-10 md:mb-16 lg:grid-cols-[1fr_21rem] lg:gap-14">
                <div>
                    <Glasses className="mb-7 h-20 w-auto md:h-24" />
                    <h1 className="mb-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-6xl md:leading-none">
                        I like systems that explain themselves when they fail.
                    </h1>
                    <div className="space-y-4 text-lg leading-relaxed text-muted">
                        <p>
                            I&apos;m a final-year Computer Science (Cyber Security) student at RNSIT, Bengaluru, and I mostly build
                            backend systems and AI tools. At Firedesk I shipped 10+ REST APIs with JWT and role-based access, owned
                            PostgreSQL schemas for 10+ modules (cutting query latency by 40%), and built the shared component library
                            that halved feature build time.
                        </p>
                        <p>
                            On my own I&apos;ve built an LLM résumé assessor with a tested eval harness, a live transcriber for mixed Hindi and
                            English, a multiplayer AI courtroom, and a DevSecOps gate that fails closed. And, out of Kolkata para nostalgia, a street football game in three.js.
                        </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <PillLink to="/contact" variant="solid">
                            Get in touch
                        </PillLink>
                        <ResumeButton variant="outline" />
                    </div>
                </div>

                <aside className="grid gap-5 sm:grid-cols-[10rem_1fr] lg:grid-cols-1">
                    <div className="mx-auto aspect-[4/5] w-48 overflow-hidden rounded-2xl sm:mx-0 sm:w-full lg:aspect-square">
                        <img
                            src={personalInfo.image}
                            alt="Portrait of Harsh Ringsia"
                            width="675"
                            height="1200"
                            loading="eager"
                            decoding="async"
                            className="h-full w-full object-cover object-[50%_33%]"
                        />
                    </div>
                    <dl className="divide-y divide-border rounded-xl bg-card">
                        {FACTS.map(([k, v]) => (
                            <div key={k} className="px-4 py-3">
                                <dt className="mb-0.5 text-[15px] text-muted">{k}</dt>
                                <dd className="text-sm leading-snug">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </motion.section>

            <section>
                <SectionHeading title="The rest of the record" />
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {INDEX.map((c, i) => (
                        <motion.li key={c.to} {...revealOnView(reduced, { delay: i * 0.04 })}>
                            <Link to={c.to} className="press press-lg group flex h-full flex-col p-6 pb-8">
                                <span className="mb-3 flex items-center justify-between gap-3 font-display text-[1.7rem] font-extrabold leading-tight tracking-[-0.02em]">
                                    {c.title}
                                    <ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                                </span>
                                <span className="leading-snug">{c.body}</span>
                            </Link>
                        </motion.li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default About;
