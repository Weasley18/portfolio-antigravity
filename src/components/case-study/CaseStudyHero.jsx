import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, PlayCircle } from 'lucide-react';
import { buttonClass } from '../../lib/buttonClass';
import { shapes } from '../../lib/swarm/shapes';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import Swarm from '../ui/Swarm';
import StickerTag from '../ui/StickerTag';

/** The dots arrive with the visitor, as the project's own shape. */
const CaseStudyHero = ({ slug, title, tagline, role, timeline, tags = [], links = {}, illustration }) => {
    const reduced = usePrefersReducedMotion();
    return (
        <header className="pb-8">
            <Link to="/work" className="mb-6 inline-flex min-h-[44px] items-center gap-2 font-bold underline-offset-4 hover:underline">
                <ArrowLeft size={18} aria-hidden="true" />
                All work
            </Link>
            <Swarm shape={shapes[slug] ?? shapes.graph} className="mb-10 h-[clamp(13rem,38svh,24rem)] md:mb-12" />

            <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                <div className="min-w-0">
                    <h1 className="title-name mb-5 w-fit text-[clamp(2.6rem,1.6rem+4.4vw,5.25rem)]">
                        {title}
                    </h1>
                    <p className="mb-6 max-w-xl text-xl leading-snug md:text-2xl md:leading-snug">{tagline}</p>
                    <div className="mb-7 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <StickerTag key={tag}>{tag}</StickerTag>
                        ))}
                    </div>

                    <dl className="mb-8 grid max-w-xl gap-x-8 gap-y-4 border-t-2 border-border pt-5 sm:grid-cols-[1.6fr_1fr]">
                        <div>
                            <dt className="font-bold">Role</dt>
                            <dd className="leading-snug">{role}</dd>
                        </div>
                        <div>
                            <dt className="font-bold">When</dt>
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
