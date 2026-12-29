import { experience, education } from '../data';
import SectionHeading from '../components/ui/SectionHeading';
import { shapes } from '../lib/swarm/shapes';
import PageHeader from '../components/ui/PageHeader';
import Timeline from '../components/ui/Timeline';
import ResumeButton from '../components/ui/ResumeButton';
import CareerTabs from '../components/ui/CareerTabs';

const Experience = () => {
    return (
        <div>
            <PageHeader
                shape={shapes.graph}
                title="From graph research at IIT Roorkee to production APIs at Firedesk."
                lede="Three roles, newest first, with what each one shipped. Education is at the bottom."
                className="!mb-0"
            >
                <CareerTabs />
            </PageHeader>

            {/* The tab row's rule doubles as the ledger's top rule */}
            <Timeline items={experience} topRule={false} />

            <section id="education" className="scroll-mt-10 pt-14 md:pt-16">
                <SectionHeading title="Where I studied" />
                <ul className="border-t border-border">
                    {education.map((edu) => (
                        <li key={edu.institution} className="grid gap-2 border-b border-border py-6 md:grid-cols-[13rem_1fr] md:gap-10">
                            <p className="text-base text-muted tnum">{edu.year}</p>
                            <div>
                                <h3 className="title-item">{edu.institution}</h3>
                                <p className="text-muted">
                                    {edu.degree} · {edu.location}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <div className="pt-8">
                <ResumeButton variant="solid" />
            </div>
        </div>
    );
};

export default Experience;
