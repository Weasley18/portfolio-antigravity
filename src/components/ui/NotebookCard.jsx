/** The base card surface. An interactive one is a keycap, so it goes down when pressed. */
const NotebookCard = ({ children, className = "", interactive = false, as: Component = "div", ...rest }) => (
    <Component
        className={`group relative ${interactive ? "cap cap-lg" : "rounded-2xl bg-card"} ${className}`}
        {...rest}
    >
        {children}
    </Component>
);

export default NotebookCard;
