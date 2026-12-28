import { keyStyle } from '../../data/keys';

/**
 * A single key, as a label rather than a button: a project's letter beside its
 * title, or the key a page lives on.
 */
const KeyCap = ({ children, colour, className = '' }) => (
    <span aria-hidden="true" style={colour && keyStyle(colour)} className={`cap ${colour ? 'cap-key' : ''} inline-grid shrink-0 place-items-center font-extrabold leading-none ${className}`}>
        <span className={colour && 'glow'}>{children}</span>
    </span>
);

export default KeyCap;
