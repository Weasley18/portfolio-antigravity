import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import DeployProof from './DeployProof';

const SOCIAL = [
    { href: personalInfo.github, label: 'GitHub', Icon: Github },
    { href: personalInfo.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${personalInfo.email}`, label: 'Email', Icon: Mail },
];

const Footer = () => (
    <footer className="relative z-10 mt-16 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-10">
            <p>
                © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Harsh Ringsia · Bengaluru, India
            </p>
            <ul className="flex items-center gap-1">
                {SOCIAL.map(({ href, label, Icon }) => (
                    <li key={label}>
                        <a
                            href={href}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel={href.startsWith('http') ? 'noreferrer' : undefined}
                            aria-label={label}
                            className="grid h-9 w-9 place-items-center rounded-md transition-colors hover:bg-surface hover:text-ink"
                        >
                            <Icon size={17} />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
        <DeployProof />
    </footer>
);

export default Footer;
