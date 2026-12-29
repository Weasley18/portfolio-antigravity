import { shapes } from '../lib/swarm/shapes';
import PageHeader from '../components/ui/PageHeader';
import PenaltyCard from '../components/game/PenaltyCard';

const Play = () => (
    <div>
        <PageHeader shape={shapes['para-football']} title="Take a penalty." lede="A small spin-off of Para Football, the street football game I built in five hours." className="!mb-8" />
        <div className="max-w-3xl">
            <PenaltyCard />
        </div>
    </div>
);

export default Play;
