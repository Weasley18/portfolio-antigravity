/** The base card surface. An interactive one has a frame. */
const NotebookCard = ({ children, className = "", interactive = false, as: Component = "div", ...rest }) => (
    <Component
        className={`group relative ${interactive ? "press press-lg" : "rounded-2xl bg-card"} ${className}`}
        {...rest}
    >
        {children}
    </Component>
);

export default NotebookCard;
