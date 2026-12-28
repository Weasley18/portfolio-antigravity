import PageHeader from '../components/ui/PageHeader';
import PenaltyCard from '../components/game/PenaltyCard';

const Play = () => (
    <div className="pt-2 md:pt-4">
        <PageHeader eyebrow="Break time" title="Take a penalty." lede="A small spin-off of Para Football, the street football game I built in five hours." className="!mb-8" />
        <div className="max-w-3xl">
            <PenaltyCard />
        </div>
    </div>
);

export default Play;
