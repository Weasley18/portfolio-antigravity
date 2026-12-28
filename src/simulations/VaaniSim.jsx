import { useState } from 'react';
import { SimFrame } from './SimFrame';
import LinePanel from './vaani/LinePanel';
import ModesPanel from './vaani/ModesPanel';

const tabs = [
    { id: 'line', label: 'Cut the line' },
    { id: 'modes', label: 'Write it five ways' },
];

export default function VaaniSim() {
    const [tab, setTab] = useState('line');
    return (
        <SimFrame
            title="Talk through a bad connection"
            label="SCRIPTED SPEECH · REAL RECOVERY RULES"
            tabs={tabs}
            active={tab}
            onTab={setTab}
            footer={
                <>
                    Nothing is recorded here. The speech in the first tab is scripted, and the recovery follows the rules in the design notes. The sentences in the second tab are what the speech model really wrote. To use your own voice,
                    try{' '}
                    <a href="https://vaani.harshringsia.me" target="_blank" rel="noreferrer" className="font-bold text-text-primary">
                        vaani.harshringsia.me
                    </a>
                    .
                </>
            }
        >
            {tab === 'line' && <LinePanel />}
            {tab === 'modes' && <ModesPanel />}
        </SimFrame>
    );
}
