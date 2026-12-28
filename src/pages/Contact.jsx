import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo, projects, caseStudies } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import ResumeButton from '../components/ui/ResumeButton';
import Glasses from '../components/ui/Glasses';
import { looks, lookStyle } from '../data/looks';

const CHANNELS = [
    { Icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, note: 'Best for anything hiring-related' },
    { Icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/harshringsia', href: personalInfo.linkedin },
    { Icon: Github, label: 'GitHub', value: 'github.com/Weasley18', href: personalInfo.github },
    { Icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}` },
];

const Contact = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div className="grid items-start gap-10  lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <motion.header {...revealOnView(reduced)} className="lg:sticky lg:top-8">
                <Glasses lens={['^', '^']} className="mb-7 h-20 w-auto md:h-24" />
                <h1 className="mb-5 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-6xl md:leading-none">
                    Hiring for a backend or AI role? Email is fastest.
                </h1>
                <p className="mb-7 text-lg leading-relaxed text-muted">
                    I&apos;m in {personalInfo.location} and open to internships on backend and AI teams.
                </p>
                <ResumeButton variant="outline" />
            </motion.header>

            <motion.ul {...revealOnView(reduced, { delay: 0.05 })} className="grid gap-4">
                {CHANNELS.map(({ Icon, label, value, href, note }) => {
                    const external = href.startsWith('http');
                    return (
                        <li key={label}>
                            <a
                                href={href}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}
                                className="press press-lg group grid grid-cols-[auto_1fr_auto] items-center gap-5 px-5 py-5 md:px-7"
                            >
                                <Icon size={24} aria-hidden="true" />
                                <span className="min-w-0">
                                    <span className="block leading-tight">{label}</span>
                                    <span className="block break-all text-xl font-extrabold leading-snug tracking-[-0.015em] md:text-2xl">{value}</span>
                                    {note && <span className="block text-muted">{note}</span>}
                                </span>
                                <ArrowUpRight size={22} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                        </li>
                    );
                })}
            </motion.ul>

            <motion.section {...revealOnView(reduced, { delay: 0.1 })} aria-labelledby="start-here" className="pt-10 lg:col-span-2">
                <h2 id="start-here" className="mb-6 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] md:text-5xl">
                    Not ready to write? Look around first.
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {projects
                        .filter((p) => p.isFlagship)
                        .map((p) => (
                            <li key={p.slug}>
                                <Link to={`/work/${p.slug}`} style={lookStyle(p.slug)} className="tinted press press-lg group flex h-full items-center gap-5 !border-look p-5 pb-6">
                                    <Glasses lens={looks[p.slug].lens} style={{ '--frame': 'var(--look)' }} className="h-auto w-24 shrink-0" />
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-look font-display text-[1.7rem] font-extrabold leading-tight tracking-[-0.02em]">{caseStudies[p.slug]?.short ?? p.title}</span>
                                        <span className="mt-1.5 block leading-snug">{caseStudies[p.slug]?.tagline || p.summary}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                </ul>
            </motion.section>
        </div>
    );
};

export default Contact;
