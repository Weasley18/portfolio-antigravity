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
                <div className="flex flex-wrap items-stretch gap-x-3 gap-y-3 border-t-2 border-border pt-8">
                    {SOCIAL.map(({ href, label, Icon }) => (
                        <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="cap inline-flex h-12 items-center gap-2.5 px-4 font-bold">
                            <Icon size={18} aria-hidden="true" /> {label}
                        </a>
                    ))}
                    {pathname !== '/fit' && (
                        <Link to="/fit" className="cap order-first inline-flex h-12 basis-full items-center justify-center px-6 font-bold md:order-none md:flex-1 md:basis-auto">
                            Do I fit your role?
                        </Link>
                    )}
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
