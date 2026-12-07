import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo, projects, caseStudies } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import ResumeButton from '../components/ui/ResumeButton';

const CHANNELS = [
    { Icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, note: 'Best for anything hiring-related' },
    { Icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/harshringsia', href: personalInfo.linkedin },
    { Icon: Github, label: 'GitHub', value: 'github.com/Weasley18', href: personalInfo.github },
    { Icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}` },
];

const Contact = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div className="grid items-start gap-10 pt-2 md:pt-4 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <motion.header {...revealOnView(reduced)} className="lg:sticky lg:top-24">
                <p className="mb-3 font-mono text-sm text-muted">Contact</p>
                <h1 className="mb-5 font-display text-4xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.1]">
                    Hiring for a backend or AI role? Email is fastest.
                </h1>
                <p className="mb-7 text-lg leading-relaxed text-muted">
                    I&apos;m in {personalInfo.location} and open to internships on backend and AI teams.
                </p>
                <ResumeButton variant="outline" />
            </motion.header>

            <motion.ul {...revealOnView(reduced, { delay: 0.05 })} className="border-t border-border">
                {CHANNELS.map(({ Icon, label, value, href, note }) => {
                    const external = href.startsWith('http');
                    return (
                        <li key={label} className="border-b border-border">
                            <a
                                href={href}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}
                                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5"
                            >
                                <span className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted transition-colors group-hover:border-link group-hover:text-link">
                                    <Icon size={18} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block font-mono text-xs text-muted">{label}</span>
                                    <span className="block break-all font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-link md:text-xl">
                                        {value}
                                    </span>
                                    {note && <span className="block text-sm text-muted">{note}</span>}
                                </span>
                                <ArrowUpRight size={18} aria-hidden="true" className="text-muted transition-colors group-hover:text-link" />
                            </a>
                        </li>
                    );
                })}
            </motion.ul>

            <motion.section {...revealOnView(reduced, { delay: 0.1 })} aria-labelledby="start-here" className="border-t border-border pt-8 lg:col-span-2">
                <h2 id="start-here" className="mb-4 font-mono text-sm text-muted">
                    Not ready to write? Start with a case study
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {projects
                        .filter((p) => p.isFlagship)
                        .map((p) => (
                            <li key={p.slug}>
                                <Link to={`/work/${p.slug}`} className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-link/60">
                                    <span className="mb-1.5 flex items-center justify-between font-display text-lg font-semibold tracking-tight">
                                        <span className="transition-colors group-hover:text-link">{p.title}</span>
                                        <ArrowRight size={16} aria-hidden="true" className="text-link transition-transform group-hover:translate-x-0.5" />
                                    </span>
                                    <span className="text-sm leading-relaxed text-muted">{caseStudies[p.slug]?.tagline || p.summary}</span>
                                </Link>
                            </li>
                        ))}
                </ul>
            </motion.section>
        </div>
    );
};

export default Contact;
