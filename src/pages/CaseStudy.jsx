import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { caseStudies, projects } from '../data';
import { failures } from '../data/failures';
import { depthStore } from '../lib/stores';
import { shortForm } from '../lib/shortForm';
import useHydrated from '../lib/useHydrated';
import useCaseStudyKeys from '../lib/useCaseStudyKeys';
import NotFound from './NotFound';
import DepthControl from '../components/case-study/DepthControl';
import PillLink from '../components/ui/PillLink';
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
    finsaathi: lazy(() => import('../simulations/FinSaathiSim')),
    vaani: lazy(() => import('../simulations/VaaniSim')),
    unmaad: lazy(() => import('../simulations/UnmaadSim')),
};

// One suggestion at the end of a case study, picked to follow from it
const NEXT_STEP = {
    hirelens: { text: 'HireLens checks a résumé against a job. You can check me against yours.', to: '/fit', label: 'Do I fit your role?' },
    'the-docket': { text: 'I put myself on trial in the same format. You are the jury.', to: '/trial', label: 'Open the court' },
};

// Which reading depth a section first appears at: 30s, 5min or full
const RANK = { '30s': 0, '5min': 1, full: 2 };
const MIN = { overview: '30s', 'how-it-works': '5min', architecture: '5min', 'try-it': '5min', 'what-broke': '5min', lessons: '30s' };

/** A paragraph that shows only its first sentence at the 5-minute depth. */
const Brief = ({ text }) => {
    const [first, rest] = shortForm(text);
    return (
        <>
            {first}
            {rest && <span data-min="full"> {rest}</span>}
        </>
    );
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
    const study = caseStudies[slug];
    // An unknown project gets the ordinary 404 page. `key` resets the diagram
    // and simulation when moving from one case study to the next.
    return study ? <Study key={slug} slug={slug} study={study} /> : <NotFound />;
};

const Study = ({ slug, study }) => {
    const { hash } = useLocation();
    const hydrated = useHydrated();
    const depth = useSyncExternalStore(depthStore.subscribe, depthStore.get, depthStore.getServer);

    // A link to a section that this depth hides opens the depth that shows it
    useEffect(() => {
        const min = MIN[hash.slice(1)];
        if (min && RANK[min] > RANK[depthStore.get()]) {
            depthStore.set(min);
            requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
        }
    }, [hash]);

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
        { id: 'how-it-works', label: 'How it works' },
        hasArchitecture && { id: 'architecture', label: 'Architecture' },
        Sim && { id: 'try-it', label: 'Try it' },
        (study.incidents?.length > 0 || study.runTable) && { id: 'what-broke', label: study.incidents?.length ? 'What broke' : 'The numbers' },
        { id: 'lessons', label: 'Lessons' },
    ]
        .filter((sec) => sec && RANK[MIN[sec.id]] <= RANK[depth])
        .map((sec, i) => ({ ...sec, n: String(i + 1) }));
    const num = (id) => sections.find((sec) => sec.id === id)?.n;
    useCaseStudyKeys({ sections, prev, next });

    return (
        <div className="pt-4 md:pt-8">
            <CaseStudyHero
                slug={slug}
                title={study.title}
                tagline={study.tagline}
                role={study.role}
                timeline={study.timeline}
                tags={study.tags}
                links={study.links}
                illustration={renderHero(study.hero)}
            />

            {/* Jump bar */}
            <div className="sticky top-0 z-20 -mx-4 flex flex-col gap-x-6 gap-y-1 bg-bg px-4 py-2 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:flex-row lg:items-center lg:justify-between print:hidden">
                <nav aria-label="On this page" className="-mx-1 flex gap-1 overflow-x-auto [scrollbar-width:none]">
                    {sections.map((sec) => (
                        <a key={sec.id} href={`#${sec.id}`} className="group flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg px-1.5 font-bold">
                            <span className="cap inline-grid h-7 w-7 place-items-center !rounded-lg text-[15px] leading-none [--depth:3px]">{sec.n}</span>
                            <span className="decoration-2 underline-offset-4 group-hover:underline">{sec.label}</span>
                        </a>
                    ))}
                </nav>
                <DepthControl depth={depth} />
            </div>

            {/* Overview: problem + stats, video beside it */}
            <CaseStudySection id="overview" index={num('overview')} title="Overview">
                <div className={`grid gap-6 lg:gap-10 ${study.video ? 'lg:grid-cols-2' : ''} items-start`}>
                    <div className={study.video ? '' : 'grid gap-x-14 lg:grid-cols-[1fr_1.25fr]'}>
                        {study.villain && (
                            <p className="mb-6 text-2xl font-extrabold leading-[1.15] tracking-[-0.02em] md:text-3xl md:leading-[1.12]">
                                <span className="sr-only">The problem: </span>
                                {study.villain}
                            </p>
                        )}
                        <p data-min="5min" className="mb-8 max-w-prose leading-relaxed text-muted">
                            {study.problem}
                        </p>
                        <div className={study.video ? '' : 'lg:col-span-2'}>
                            <ResultsGrid results={study.results} compact />
                        </div>
                    </div>
                    {study.video && (
                        <div id="watch" data-min="5min" className="scroll-mt-40 lg:sticky lg:top-24 print:hidden">
                            <ProjectVideo video={study.video} title={study.title} />
                        </div>
                    )}
                </div>
            </CaseStudySection>

            <CaseStudySection id="how-it-works" min="5min" index={num('how-it-works')} title="How it works">
                <ol className="grid gap-0.5 overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-3">
                    {study.approach.map((beat, i) => (
                        <li key={i} className={`bg-card p-6 md:p-7 ${i === study.approach.length - 1 ? lastSpan(study.approach.length) : ''}`}>
                            <h3 className="mb-2 text-lg font-extrabold leading-snug tracking-[-0.015em]">{beat.heading}</h3>
                            <p className="leading-relaxed text-muted">
                                <Brief text={beat.body} />
                            </p>
                        </li>
                    ))}
                </ol>
            </CaseStudySection>

            {hasArchitecture && (
                <CaseStudySection id="architecture" min="5min" index={num('architecture')} title="Architecture" aside={study.exploded ? 'Each row is one tier. Orange faces the outside, blue does the work, yellow holds the queue, the gate or the tools.' : null}>
                    {(() => {
                        const diagram = study.exploded ? (
                            <LayerStack parts={study.exploded.parts} caption={study.exploded.caption} failures={failures[slug]} />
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
                                    <div data-min="full" className={`mt-6 grid items-start gap-6 ${extras.length > 1 ? 'md:grid-cols-2' : ''}`}>
                                        {extras}
                                    </div>
                                )}
                            </>
                        );
                    })()}
                </CaseStudySection>
            )}

            {Sim && (
                <CaseStudySection id="try-it" min="5min" index={num('try-it')} title="Try it yourself" aside={study.simIntro} className="print:hidden">
                    <div className="@container">
                        {hydrated ? (
                            <Suspense fallback={<div className="panel h-[34rem]" aria-busy="true" aria-label="Loading simulation" />}>
                                <Sim mission={{ links: { live: study.links.demo } }} />
                            </Suspense>
                        ) : (
                            <div className="panel h-[34rem] p-6">
                                <noscript>This simulation runs in your browser and needs JavaScript. Everything it shows is also described on this page.</noscript>
                            </div>
                        )}
                    </div>
                </CaseStudySection>
            )}

            {(study.incidents?.length > 0 || study.runTable) && (
                <CaseStudySection id="what-broke" min="5min" index={num('what-broke')} title={study.incidents?.length ? 'What broke' : 'The numbers'}>
                    <div className={`grid gap-6 ${study.incidents?.length && study.runTable ? 'lg:grid-cols-2' : study.incidents?.length > 1 ? 'md:grid-cols-2' : ''} items-start`}>
                        {study.incidents?.length > 0 && (
                            <div className={`grid gap-4 ${!study.runTable && study.incidents.length > 1 ? 'md:col-span-2 md:grid-cols-2' : ''}`}>
                                {study.incidents.map((inc) => (
                                    <div key={inc.title} className="rounded-xl bg-card p-6">
                                        <div className="mb-2 flex items-start gap-3">
                                            <AlertTriangle size={17} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" />
                                            <h3 className="text-lg font-extrabold leading-snug tracking-[-0.015em]">{inc.title}</h3>
                                        </div>
                                        <p className="leading-relaxed text-muted">{inc.body}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {study.runTable && (
                            <div className="overflow-hidden rounded-xl bg-card">
                                <p className="bg-surface px-5 py-3 font-extrabold">{study.runTable.title}</p>
                                <dl className="divide-y divide-border">
                                    {study.runTable.rows.map(([k, v]) => (
                                        <div key={k} className="px-5 py-3">
                                            <dt className="mb-0.5 font-extrabold">{k}</dt>
                                            <dd className="leading-relaxed text-text-secondary">{v}</dd>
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
                                <li key={i} data-min={i === 0 ? undefined : '5min'} className="flex gap-4">
                                    <span className="w-6 shrink-0 font-display text-4xl font-black leading-[0.8] text-accent tnum">{i + 1}</span>
                                    <p className="leading-relaxed">{l}</p>
                                </li>
                            ))}
                        </ol>
                    ) : (
                        study.annotation && <AnnotationText>{study.annotation.text}</AnnotationText>
                    )}
                    {study.stack && (
                        <div data-min="5min" className="rounded-xl bg-card p-5">
                            <p className="mb-3 text-[15px] text-muted">Stack</p>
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

            {NEXT_STEP[slug] && (
                <aside className="mt-12 flex flex-col items-start gap-5 rounded-2xl bg-surface p-6 md:p-8 sm:flex-row sm:items-center sm:justify-between print:hidden">
                    <p className="text-xl font-extrabold leading-snug tracking-[-0.015em]">{NEXT_STEP[slug].text}</p>
                    <PillLink to={NEXT_STEP[slug].to} variant="outline" className="shrink-0 !bg-card">
                        {NEXT_STEP[slug].label}
                    </PillLink>
                </aside>
            )}

            <CaseStudyNav prev={prev} next={next} />
        </div>
    );
};

export default CaseStudy;
