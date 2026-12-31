import { Fragment, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { personalInfo, projects } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import ResumeButton from '../components/ui/ResumeButton';
import Dots from '../components/ui/Dots';
import Swarm from '../components/ui/Swarm';
import ProjectCard from '../components/ui/ProjectCard';
import { shapes, spell } from '../lib/swarm/shapes';

const CHANNELS = [
    { Icon: Mail, label: 'Email', shape: spell('@'), value: personalInfo.email, href: `mailto:${personalInfo.email}`, note: 'Best for anything hiring-related' },
    { Icon: Linkedin, label: 'LinkedIn', shape: spell('in'), value: 'linkedin.com/in/harshringsia', href: personalInfo.linkedin },
    { Icon: Github, label: 'GitHub', shape: spell('{ }'), value: 'github.com/Weasley18', href: personalInfo.github },
    { Icon: Phone, label: 'Phone', shape: spell('+91'), value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}` },
];

// On a very narrow screen an address may wrap, but only after its punctuation
const breakable = (text) => text.split(/(?<=[/@])/).map((part, i) => <Fragment key={i}>{i > 0 && <wbr />}{part}</Fragment>);

const Contact = () => {
    const reduced = usePrefersReducedMotion();
    const [near, setNear] = useState(null); // the channel being pointed at

    return (
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <motion.header {...revealOnView(reduced)} className="lg:sticky lg:top-24">
                <Swarm shape={near ?? shapes.envelope} className="mb-9 h-44 md:h-60">
                    <Dots shape={shapes.envelope} />
                </Swarm>
                <h1 className="mb-5 title-page">
                    Hiring for a backend or AI role? Email is fastest.
                </h1>
                <p className="mb-7 text-lg leading-relaxed text-muted">
                    I’m in {personalInfo.location} and open to internships on backend and AI teams.
                </p>
                <ResumeButton variant="outline" />
            </motion.header>

            <motion.ul {...revealOnView(reduced, { delay: 0.05 })} className="grid gap-0">
                {CHANNELS.map(({ Icon, label, shape, value, href, note }) => {
                    const external = href.startsWith('http');
                    return (
                        <li key={label}>
                            <a
                                href={href}
                                onPointerEnter={(e) => e.pointerType === 'mouse' && setNear(shape)}
                                onPointerLeave={() => setNear(null)}
                                onFocus={() => setNear(shape)}
                                onBlur={() => setNear(null)}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}
                                className="press press-lg group grid grid-cols-[auto_1fr_auto] items-center gap-5 !border-t-[3px] py-6"
                            >
                                <Icon size={24} aria-hidden="true" />
                                <span className="min-w-0">
                                    <span className="block leading-tight">{label}</span>
                                    <span className="title-item block !text-[clamp(0.85rem,3.9vw,1.5rem)] [overflow-wrap:anywhere]">{breakable(value)}</span>
                                    {note && <span className="block text-muted">{note}</span>}
                                </span>
                                <ArrowUpRight size={22} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                        </li>
                    );
                })}
            </motion.ul>

            <motion.section {...revealOnView(reduced, { delay: 0.1 })} aria-labelledby="start-here" className="pt-10 lg:col-span-2">
                <h2 id="start-here" className="mb-6 title-section">
                    Not ready to write? Look around first.
                </h2>
                <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {projects
                        .filter((p) => p.isFlagship)
                        .map((p) => (
                            <li key={p.slug}>
                                <ProjectCard project={p} small />
                            </li>
                        ))}
                </ul>
            </motion.section>
        </div>
    );
};

export default Contact;
