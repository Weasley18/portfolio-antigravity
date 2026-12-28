import { useState } from 'react';
import { SimFrame } from './SimFrame';
import SmsPanel from './finsaathi/SmsPanel';
import AnomalyPanel from './finsaathi/AnomalyPanel';
import AskPanel from './finsaathi/AskPanel';

const tabs = [
    { id: 'sms', label: 'Read an SMS' },
    { id: 'odd', label: 'Spot the odd one' },
    { id: 'ask', label: 'Ask a question' },
];

export default function FinSaathiSim() {
    const [tab, setTab] = useState('sms');
    return (
        <SimFrame
            title="Ask about your money"
            label="MADE-UP MONEY · REAL RULES AND RESULTS"
            tabs={tabs}
            active={tab}
            onTab={setTab}
            footer={
                <>
                    The banks, shops and amounts are made up. The SMS rules are ported from the FinSaathi repo, and the anomaly results were recorded by running its Python service on this list. The chat reply is
                    scripted. Source:{' '}
                    <a href="https://github.com/Weasley18/Finsaathi" target="_blank" rel="noreferrer" className="font-bold text-text-primary">
                        github.com/Weasley18/Finsaathi
                    </a>
                    .
                </>
            }
        >
            {tab === 'sms' && <SmsPanel />}
            {tab === 'odd' && <AnomalyPanel />}
            {tab === 'ask' && <AskPanel />}
        </SimFrame>
    );
}
