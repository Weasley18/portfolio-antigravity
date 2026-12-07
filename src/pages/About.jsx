import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { education, personalInfo } from '../data';
import { allSkills } from '../lib/skillUsage';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import ResumeButton from '../components/ui/ResumeButton';
import PillLink from '../components/ui/PillLink';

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
    { to: '/skills', title: 'Skills', body: `${allSkills.length} skills, each linked to the projects and roles that used it.` },
];

const About = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div className="pt-2 md:pt-4">
            <motion.section {...revealOnView(reduced)} className="mb-14 grid items-start gap-10 md:mb-16 lg:grid-cols-[1fr_21rem] lg:gap-14">
                <div>
                    <p className="mb-3 font-mono text-sm text-muted">About</p>
                    <h1 className="mb-6 font-display text-4xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.1]">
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
                            On my own I&apos;ve built an LLM résumé assessor with a tested eval harness, a multiplayer AI courtroom, and a
                            DevSecOps gate that fails closed. And, out of Kolkata para nostalgia, a street football game in three.js.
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
                    <div className="mx-auto aspect-[4/5] w-48 overflow-hidden rounded-lg border border-border bg-surface sm:mx-0 sm:w-full lg:aspect-square">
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
                    <dl className="divide-y divide-border rounded-lg border border-border bg-card">
                        {FACTS.map(([k, v]) => (
                            <div key={k} className="px-4 py-3">
                                <dt className="mb-0.5 font-mono text-xs text-muted">{k}</dt>
                                <dd className="text-sm leading-snug">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </motion.section>

            <section>
                <SectionHeading kicker="More" title="The rest of the record" />
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {INDEX.map((c, i) => (
                        <motion.li key={c.to} {...revealOnView(reduced, { delay: i * 0.04 })}>
                            <Link to={c.to} className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-link/60">
                                <span className="mb-2 flex items-center justify-between font-display text-lg font-semibold tracking-tight">
                                    <span className="transition-colors group-hover:text-link">{c.title}</span>
                                    <ArrowRight size={16} aria-hidden="true" className="text-link transition-transform group-hover:translate-x-0.5" />
                                </span>
                                <span className="text-sm leading-relaxed text-muted">{c.body}</span>
                            </Link>
                        </motion.li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default About;
