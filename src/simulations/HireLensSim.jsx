import { useState } from 'react';
import { SimFrame } from './SimFrame';
import ScreenPanel from './hirelens/ScreenPanel';
import DrillsPanel from './hirelens/DrillsPanel';
import EvalPanel from './hirelens/EvalPanel';

const tabs = [
    { id: 'screen', label: 'Screen a resume' },
    { id: 'drills', label: 'Break the pipeline' },
    { id: 'evals', label: 'Run the evals' },
];

export default function HireLensSim() {
    const [tab, setTab] = useState('screen');
    return (
        <SimFrame
            title="HireLens, step by step"
            label="My result is real. The other three are made up."
            tabs={tabs}
            active={tab}
            onTab={setTab}
            footer={
                <>
                    My result is the real one from the video above, word for word. It read another version of my resume, so one question mentions a fine-tune that this one lists only as a skill. The other three candidates, and their results, were written for this page to the real schema and scoring rubric. The line
                    numbers and the keyword count are this page’s own. The pipeline, failure handling and eval numbers come from the HireLens repo. Try the real thing at{' '}
                    <a href="https://thehirelens.netlify.app" target="_blank" rel="noreferrer" className="font-bold text-text-primary">
                        thehirelens.netlify.app
                    </a>
                    .
                </>
            }
        >
            {tab === 'screen' && <ScreenPanel />}
            {tab === 'drills' && <DrillsPanel />}
            {tab === 'evals' && <EvalPanel />}
        </SimFrame>
    );
}
