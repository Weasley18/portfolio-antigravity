import { Github, Linkedin, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { personalInfo } from '../../data/personalInfo';
import DeployProof from './DeployProof';

const SOCIAL = [
    { href: personalInfo.github, label: 'GitHub', Icon: Github },
    { href: personalInfo.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${personalInfo.email}`, label: 'Email', Icon: Mail },
];

const Footer = () => {
    const { pathname } = useLocation();
    return (
        <footer className="relative z-10 mt-16 md:mt-20">
            <div className="mx-auto max-w-[82rem] px-4 pb-8 sm:px-6 md:px-10">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t-2 border-border pt-8">
                    {pathname !== '/fit' && (
                        <Link to="/fit" className="mr-auto basis-full font-display text-2xl font-extrabold tracking-[-0.02em] underline decoration-[3px] underline-offset-[6px] hover:text-link md:basis-auto">
                            Do I fit your role?
                        </Link>
                    )}
                    {SOCIAL.map(({ href, label, Icon }) => (
                        <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="inline-flex min-h-[44px] items-center gap-2 font-bold underline-offset-4 hover:underline">
                            <Icon size={18} aria-hidden="true" /> {label}
                        </a>
                    ))}
                </div>
                <p className="mt-6 text-base text-muted">
                    © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Harsh Ringsia · Bengaluru, India
                </p>
            </div>
            <DeployProof />
        </footer>
    );
};

export default Footer;
