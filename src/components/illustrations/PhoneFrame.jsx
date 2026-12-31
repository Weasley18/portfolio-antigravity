/** A phone screen, for the hero of a mobile project. */
const PhoneFrame = ({ title, children, className = '' }) => (
    <div className={`mx-auto w-full max-w-[21rem] border-[6px] border-ink bg-bg ${className}`}>
        {title && <p className="bg-ink px-4 pb-3 pt-1.5 font-semibold text-bg">{title}</p>}
        <div className="flex flex-col gap-3 px-3 py-4">{children}</div>
    </div>
);

/** One message in the phone. */
export const ChatBubble = ({ from = 'agent', lang, text }) => {
    const mine = from === 'user';
    return (
        <p className={`max-w-[86%] px-3 py-2 text-[15px] leading-snug ${mine ? 'self-end bg-primary text-on-primary' : 'self-start bg-surface text-ink'}`}>
            {lang && <span className="mb-0.5 block text-[13px] opacity-75">{lang}</span>}
            {text}
        </p>
    );
};

export default PhoneFrame;
