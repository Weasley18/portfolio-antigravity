import { Link } from 'react-router-dom';
import { ExternalLink, Github, PlayCircle } from 'lucide-react';
import { keyStyle, projectKey } from '../../data/keys';
import { buttonClass } from '../../lib/buttonClass';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import StickerTag from '../ui/StickerTag';
import KeyCap from '../ui/KeyCap';

/** The project's key, seen up close: one large plate in its colour. */
const CaseStudyHero = ({ slug, title, tagline, role, timeline, tags = [], links = {}, illustration }) => {
    const reduced = usePrefersReducedMotion();
    const key = projectKey(slug);
    return (
        <header className="pb-6">
            <Link to="/" className="group mb-5 inline-flex min-h-[44px] items-center gap-3 font-bold">
                <span aria-hidden="true" className="cap cap-mod inline-grid h-8 place-items-center px-2.5 text-[15px] leading-none">
                    esc
                </span>
                <span className="decoration-2 underline-offset-4 group-hover:underline">Back to the keyboard</span>
            </Link>

            <div style={keyStyle(key)} className="plate grid items-end gap-10 rounded-3xl p-6 md:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
                <div className="min-w-0">
                    <div className="mb-8 flex items-start gap-4">
                        {key.letter && (
                            <KeyCap colour={key} className="plate-key h-16 w-16 text-3xl md:h-20 md:w-20 md:text-4xl">
                                {key.letter}
                            </KeyCap>
                        )}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                            {tags.map((tag) => (
                                <StickerTag key={tag}>{tag}</StickerTag>
                            ))}
                        </div>
                    </div>
                    <h1 data-morph style={{ viewTransitionName: 'project-title' }} className="glow mb-5 w-fit font-display text-7xl font-black leading-[0.82] tracking-[-0.015em] sm:text-8xl lg:text-9xl">
                        {title}
                    </h1>
                    <p className="mb-7 max-w-xl text-xl leading-snug md:text-2xl md:leading-snug">{tagline}</p>

                    <dl className="mb-8 grid max-w-xl gap-x-8 gap-y-4 border-t-2 rule pt-5 sm:grid-cols-[1.6fr_1fr]">
                        <div>
                            <dt className="font-extrabold">Role</dt>
                            <dd className="leading-snug">{role}</dd>
                        </div>
                        <div>
                            <dt className="font-extrabold">When</dt>
                            <dd className="leading-snug tnum">{timeline}</dd>
                        </div>
                    </dl>

                    {(links.github || links.demo || links.video) && (
                        <div className="flex flex-wrap gap-3">
                            {links.demo && (
                                <a href={links.demo} target="_blank" rel="noreferrer" className={buttonClass('solid')}>
                                    <ExternalLink size={17} aria-hidden="true" />
                                    Live demo
                                </a>
                            )}
                            {links.video && (
                                <button
                                    type="button"
                                    onClick={() => document.getElementById('watch')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })}
                                    className={buttonClass(links.demo ? 'outline' : 'solid')}
                                >
                                    <PlayCircle size={17} aria-hidden="true" />
                                    Watch the demo
                                </button>
                            )}
                            {links.github && (
                                <a href={links.github} target="_blank" rel="noreferrer" className={buttonClass('outline')}>
                                    <Github size={17} aria-hidden="true" />
                                    Source
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <div className="w-full min-w-0">{illustration}</div>
            </div>
        </header>
    );
};

export default CaseStudyHero;
