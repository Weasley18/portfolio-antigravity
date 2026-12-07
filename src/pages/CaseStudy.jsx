import { lazy, Suspense } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { caseStudies, projects } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import CaseStudyHero from '../components/case-study/CaseStudyHero';
import CaseStudySection from '../components/case-study/CaseStudySection';
import ResultsGrid from '../components/case-study/ResultsGrid';
import CaseStudyNav from '../components/case-study/CaseStudyNav';
import AnnotationText from '../components/ui/AnnotationText';
import StickerTag from '../components/ui/StickerTag';
import ProjectVideo from '../components/ui/ProjectVideo';
import ArchitectureDiagram from '../components/illustrations/ArchitectureDiagram';
import CodeWindow from '../components/illustrations/CodeWindow';
import TerminalWindow from '../components/illustrations/TerminalWindow';
import DBSchemaDiagram from '../components/illustrations/DBSchemaDiagram';
import APICard from '../components/illustrations/APICard';
import PhoneFrame, { ChatBubble } from '../components/illustrations/PhoneFrame';
import PlayCard from '../components/illustrations/PlayCard';
import LayerStack from '../components/illustrations/LayerStack';

// Interactive simulations, each loaded only on its own page
const SIMS = {
    hirelens: lazy(() => import('../simulations/HireLensSim')),
    docket: lazy(() => import('../simulations/DocketSim')),
    secpipe: lazy(() => import('../simulations/SecPipeSim')),
    parafootball: lazy(() => import('../simulations/ParaFootballSim')),
};

// Stretch the last step so the hairline grid never ends on an empty cell
const lastSpan = (n) =>
    [n % 2 === 1 ? 'sm:col-span-2' : '', n % 3 === 1 ? 'lg:col-span-3' : n % 3 === 2 ? 'lg:col-span-2' : 'lg:col-span-1'].join(' ');

// Every project that has a case study, in the order projects.js lists them
const caseStudySlugs = projects.map((p) => p.slug).filter((slug) => slug && caseStudies[slug]);

const renderHero = (hero) => {
    if (!hero) return null;
    switch (hero.type) {
        case 'architecture':
            return <ArchitectureDiagram rows={hero.rows} />;
        case 'phone':
            return (
                <PhoneFrame>
                    {hero.messages.map((message, i) => (
                        <ChatBubble key={i} {...message} />
                    ))}
                </PhoneFrame>
            );
        case 'terminal':
            return <TerminalWindow title={hero.title} lines={hero.lines} />;
        case 'play':
            return <PlayCard url={hero.url} />;
        default:
            return null;
    }
};

const CaseStudy = () => {
    const { slug } = useParams();
    const reduced = usePrefersReducedMotion();
    const study = caseStudies[slug];

    if (!study) {
        return <Navigate to="/work" replace />;
    }

    const currentIndex = caseStudySlugs.indexOf(slug);
    const count = caseStudySlugs.length;
    const prev = projects.find((p) => p.slug === caseStudySlugs[(currentIndex - 1 + count) % count]);
    const next = projects.find((p) => p.slug === caseStudySlugs[(currentIndex + 1) % count]);

    const heroIsDiagram = study.hero.type === 'architecture';
    const diagramRows = study.architecture?.rows || (heroIsDiagram && !study.exploded ? study.hero.rows : null);
    const hasArchitecture = Boolean(study.exploded || diagramRows || study.architecture?.bullets || study.schema || study.apiCard);
    const Sim = study.simulation ? SIMS[study.simulation] : null;

    // Sections present on this page, numbered in order, for the jump bar
    const sections = [
        { id: 'overview', label: 'Overview' },
        { id: 'how', label: 'How it works' },
        hasArchitecture && { id: 'architecture', label: 'Architecture' },
        Sim && { id: 'try', label: 'Try it' },
        (study.incidents?.length > 0 || study.runTable) && { id: 'broke', label: study.incidents?.length ? 'What broke' : 'The numbers' },
        { id: 'lessons', label: 'Lessons' },
    ]
        .filter(Boolean)
        .map((sec, i) => ({ ...sec, n: String(i + 1).padStart(2, '0') }));
    const num = (id) => sections.find((sec) => sec.id === id)?.n;

    return (
        <div className="pt-4 md:pt-8">
            <CaseStudyHero
                title={study.title}
                tagline={study.tagline}
                role={study.role}
                timeline={study.timeline}
                tags={study.tags}
                links={study.links}
                illustration={renderHero(study.hero)}
            />

            {/* Jump bar */}
            <nav aria-label="On this page" className="sticky top-16 z-20 -mx-4 mb-2 flex gap-1 overflow-x-auto border-y border-border bg-bg/90 px-4 py-2 backdrop-blur-md sm:-mx-6 sm:px-6 md:-mx-10 md:px-10">
                {sections.map((sec) => (
                    <button
                        key={sec.id}
                        type="button"
                        onClick={() => document.getElementById(sec.id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })}
                        className="shrink-0 rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                        <span className="mr-1.5 font-mono text-xs text-accent tnum">{sec.n}</span>
                        {sec.label}
                    </button>
                ))}
            </nav>

            {/* Overview: problem + stats, video beside it */}
            <CaseStudySection id="overview" index={num('overview')} title="Overview">
                <div className={`grid gap-6 lg:gap-10 ${study.video ? 'lg:grid-cols-2' : ''} items-start`}>
                    <div>
                        {study.villain && (
                            <p className="mb-5 border-l-2 border-accent pl-4 font-display text-xl font-medium leading-snug tracking-tight md:text-2xl">
                                <span className="sr-only">The problem: </span>
                                {study.villain}
                            </p>
                        )}
                        <p className="mb-8 max-w-prose leading-relaxed text-muted">{study.problem}</p>
                        <ResultsGrid results={study.results} compact />
                    </div>
                    {study.video && (
                        <div id="watch" className="scroll-mt-32 lg:sticky lg:top-32">
                            <ProjectVideo video={study.video} title={study.title} />
                        </div>
                    )}
                </div>
            </CaseStudySection>

            <CaseStudySection id="how" index={num('how')} title="How it works">
                <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
                    {study.approach.map((beat, i) => (
                        <li key={i} className={`bg-card p-6 ${i === study.approach.length - 1 ? lastSpan(study.approach.length) : ''}`}>
                            <p className="mb-3 font-mono text-xs text-accent tnum">{String(i + 1).padStart(2, '0')}</p>
                            <h3 className="mb-2 font-display text-lg font-semibold leading-snug tracking-tight">{beat.heading}</h3>
                            <p className="text-sm leading-relaxed text-muted">{beat.body}</p>
                        </li>
                    ))}
                </ol>
            </CaseStudySection>

            {hasArchitecture && (
                <CaseStudySection id="architecture" index={num('architecture')} title="Architecture" aside={study.exploded ? 'Each row is one tier. Colour marks the role: blue for services, rose for the edge and stores, amber for queues.' : null}>
                    {(() => {
                        const diagram = study.exploded ? (
                            <LayerStack parts={study.exploded.parts} caption={study.exploded.caption} />
                        ) : (
                            diagramRows && <ArchitectureDiagram rows={diagramRows} />
                        );
                        const bullets = study.architecture?.bullets;
                        const extras = [
                            study.schema && <DBSchemaDiagram key="schema" tables={study.schema.tables} />,
                            study.apiCard && <APICard key="api" {...study.apiCard} />,
                            study.codeSnippet && <CodeWindow key="code" {...study.codeSnippet} />,
                        ].filter(Boolean);
                        return (
                            <>
                                {(diagram || bullets) && (
                                    <div className={`grid items-start gap-8 ${diagram && bullets ? 'lg:grid-cols-[1.25fr_1fr] lg:gap-10' : ''}`}>
                                        {diagram}
                                        {bullets && (
                                            <ul className="space-y-3">
                                                {bullets.map((bullet, i) => (
                                                    <li key={i} className="flex items-start gap-3 leading-relaxed text-muted">
                                                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                                                        {bullet}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                                {extras.length > 0 && (
                                    <div className={`mt-6 grid items-start gap-6 ${extras.length > 1 ? 'md:grid-cols-2' : ''}`}>{extras}</div>
                                )}
                            </>
                        );
                    })()}
                </CaseStudySection>
            )}

            {Sim && (
                <CaseStudySection id="try" index={num('try')} title="Try it yourself" aside={study.simIntro}>
                    <div className="@container">
                        <Suspense fallback={<div className="panel h-96" aria-busy="true" aria-label="Loading simulation" />}>
                            <Sim mission={{ links: { live: study.links.demo } }} />
                        </Suspense>
                    </div>
                </CaseStudySection>
            )}

            {(study.incidents?.length > 0 || study.runTable) && (
                <CaseStudySection id="broke" index={num('broke')} title={study.incidents?.length ? 'What broke' : 'The numbers'}>
                    <div className={`grid gap-6 ${study.incidents?.length && study.runTable ? 'lg:grid-cols-2' : study.incidents?.length > 1 ? 'md:grid-cols-2' : ''} items-start`}>
                        {study.incidents?.length > 0 && (
                            <div className={`grid gap-4 ${!study.runTable && study.incidents.length > 1 ? 'md:col-span-2 md:grid-cols-2' : ''}`}>
                                {study.incidents.map((inc) => (
                                    <div key={inc.title} className="rounded-lg border border-border bg-card p-6">
                                        <div className="mb-2 flex items-start gap-3">
                                            <AlertTriangle size={17} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" />
                                            <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">{inc.title}</h3>
                                        </div>
                                        <p className="text-sm leading-relaxed text-muted">{inc.body}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {study.runTable && (
                            <div className="overflow-hidden rounded-lg border border-border bg-card">
                                <p className="border-b border-border bg-surface px-5 py-3 font-mono text-xs text-muted">{study.runTable.title}</p>
                                <dl className="divide-y divide-border">
                                    {study.runTable.rows.map(([k, v]) => (
                                        <div key={k} className="px-5 py-3">
                                            <dt className="mb-0.5 text-sm font-medium">{k}</dt>
                                            <dd className="text-sm text-text-secondary leading-relaxed">{v}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )}
                    </div>
                </CaseStudySection>
            )}

            <CaseStudySection id="lessons" index={num('lessons')} title="Lessons">
                <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
                    {study.lessons ? (
                        <ol className="space-y-4">
                            {study.lessons.map((l, i) => (
                                <li key={i} className="flex gap-4">
                                    <span className="w-6 shrink-0 pt-0.5 font-mono text-sm text-accent tnum">{String(i + 1).padStart(2, '0')}</span>
                                    <p className="leading-relaxed">{l}</p>
                                </li>
                            ))}
                        </ol>
                    ) : (
                        study.annotation && <AnnotationText>{study.annotation.text}</AnnotationText>
                    )}
                    {study.stack && (
                        <div className="rounded-lg border border-border bg-card p-5">
                            <p className="mb-3 font-mono text-xs text-muted">Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {study.stack.map((tech) => (
                                    <StickerTag key={tech} tone="ink">
                                        {tech}
                                    </StickerTag>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </CaseStudySection>

            <CaseStudyNav prev={prev} next={next} />
        </div>
    );
};

export default CaseStudy;
