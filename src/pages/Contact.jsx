import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo, projects, caseStudies } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import ResumeButton from '../components/ui/ResumeButton';
import KeyCap from '../components/ui/KeyCap';
import { keyStyle, projectKey } from '../data/keys';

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
                <KeyCap className="mb-6 h-14 px-7 text-2xl">Enter</KeyCap>
                <h1 className="mb-5 font-display text-6xl font-black leading-[0.88] md:text-7xl lg:text-8xl">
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
                                className="cap cap-lg group grid grid-cols-[auto_1fr_auto] items-center gap-5 px-5 py-5 md:px-7"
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
                <h2 id="start-here" className="mb-6 font-display text-5xl font-black leading-[0.92] md:text-6xl">
                    Not ready to write? Press one of these.
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {projects
                        .filter((p) => p.isFlagship)
                        .map((p) => (
                            <li key={p.slug}>
                                <Link to={`/work/${p.slug}`} style={keyStyle(projectKey(p.slug))} className="cap cap-key group flex h-[calc(100%-5px)] items-center gap-4 !rounded-2xl p-5">
                                    <span className="min-w-0 flex-1">
                                        <span className="glow block font-display text-4xl font-black leading-[0.9]">{caseStudies[p.slug]?.short ?? p.title}</span>
                                        <span className="mt-1.5 block leading-snug">{caseStudies[p.slug]?.tagline || p.summary}</span>
                                    </span>
                                    <ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                                </Link>
                            </li>
                        ))}
                </ul>
            </motion.section>
        </div>
    );
};

export default Contact;
