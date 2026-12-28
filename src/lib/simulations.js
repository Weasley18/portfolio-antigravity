import { projects } from '../data/projects';
import { caseStudies } from '../data/caseStudies';

const flagships = projects.filter((p) => p.isFlagship);
const withSim = flagships.filter((p) => caseStudies[p.slug]?.simulation).length;
const WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];

// Counted from the data, so the Home and Work pages can't disagree
export const simulationSummary = withSim === flagships.length ? 'Each one has a simulation you can run in the page.' : `${WORDS[withSim]} include a simulation you can run in the page.`;
