const VARIANT_CLASSES = {
    solid: "bg-primary text-on-primary border-transparent [@media(hover:hover)]:hover:bg-[color-mix(in_srgb,var(--primary)_88%,black)]",
    outline: "bg-transparent text-ink border-border [@media(hover:hover)]:hover:border-link [@media(hover:hover)]:hover:text-link",
    text: "bg-transparent text-link border-transparent !px-0 underline-offset-4 [@media(hover:hover)]:hover:underline",
};

const SIZE_CLASSES = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-4 text-[15px]",
};

// Shared by every button-shaped link on the site, so they stay one system
export const buttonClass = (variant = "solid", size = "md") =>
    `group inline-flex items-center gap-2 rounded-md border font-medium transition-colors duration-150 ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.solid}`;
