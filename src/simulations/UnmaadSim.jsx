import { useState } from 'react';
import { SimFrame } from './SimFrame';
import DatePanel from './unmaad/DatePanel';
import CopilotPanel from './unmaad/CopilotPanel';
import PlanPanel from './unmaad/PlanPanel';

const tabs = [
    { id: 'date', label: 'Pick a day' },
    { id: 'ask', label: 'Ask the copilot' },
    { id: 'plan', label: 'Change the plan' },
];

export default function UnmaadSim() {
    const [tab, setTab] = useState('date');
    return (
        <SimFrame
            title="Run the season again"
            label="SAMPLE DATA · REAL ENGINE OUTPUT"
            tabs={tabs}
            active={tab}
            onTab={setTab}
            footer={
                <>
                    The season is a sample dataset with fictional outcomes, not Unmaad&rsquo;s own records, and payments are simulated. The daily numbers and the copilot&rsquo;s answers were recorded by running the project&rsquo;s code. Source:{' '}
                    <a href="https://github.com/Weasley18/unmaad-data-analysis" target="_blank" rel="noreferrer" className="font-bold text-text-primary">
                        github.com/Weasley18/unmaad-data-analysis
                    </a>
                    .
                </>
            }
        >
            {tab === 'date' && <DatePanel />}
            {tab === 'ask' && <CopilotPanel />}
            {tab === 'plan' && <PlanPanel />}
        </SimFrame>
    );
}
