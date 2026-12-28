import { Link } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink, PlayCircle } from "lucide-react";
import StickerTag from "../ui/StickerTag";
import { buttonClass } from "../../lib/buttonClass";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

const CaseStudyHero = ({ title, tagline, role, timeline, tags = [], links = {}, illustration }) => {
    const reduced = usePrefersReducedMotion();
    return (
        <header className="pb-10 md:pb-12">
            <Link to="/work" className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-link">
                <ArrowLeft size={16} aria-hidden="true" />
                All work
            </Link>

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                <div className="min-w-0">
                    <div className="mb-5 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <StickerTag key={tag}>{tag}</StickerTag>
                        ))}
                    </div>
                    <h1 data-morph style={{ viewTransitionName: "project-title" }} className="mb-4 w-fit font-display text-4xl font-semibold tracking-tight md:text-6xl">{title}</h1>
                    <p className="mb-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{tagline}</p>

                    <dl className="mb-6 grid max-w-md grid-cols-2 gap-6 border-t border-border pt-5">
                        <div>
                            <dt className="mb-1 font-mono text-xs text-muted">Role</dt>
                            <dd className="text-sm">{role}</dd>
                        </div>
                        <div>
                            <dt className="mb-1 font-mono text-xs text-muted">Timeline</dt>
                            <dd className="text-sm tnum">{timeline}</dd>
                        </div>
                    </dl>

                    {(links.github || links.demo || links.video) && (
                        <div className="flex flex-wrap gap-3">
                            {links.video && (
                                <button
                                    type="button"
                                    onClick={() => document.getElementById("watch")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" })}
                                    className={buttonClass("solid")}
                                >
                                    <PlayCircle size={16} aria-hidden="true" />
                                    Watch the demo
                                </button>
                            )}
                            {links.demo && (
                                <a href={links.demo} target="_blank" rel="noreferrer" className={buttonClass("outline")}>
                                    <ExternalLink size={16} aria-hidden="true" />
                                    Live demo
                                </a>
                            )}
                            {links.github && (
                                <a href={links.github} target="_blank" rel="noreferrer" className={buttonClass("outline")}>
                                    <Github size={16} aria-hidden="true" />
                                    Source
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <div className="w-full min-w-0 max-w-xl lg:ml-auto">{illustration}</div>
            </div>
        </header>
    );
};

export default CaseStudyHero;
