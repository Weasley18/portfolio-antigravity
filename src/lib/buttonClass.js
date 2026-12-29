const VARIANT_CLASSES = {
    solid: 'press press-solid justify-center',
    outline: 'press justify-center',
    text: 'text-link hover:text-accent !px-0 underline decoration-2 underline-offset-4 decoration-current/30 [@media(hover:hover)]:hover:decoration-current',
};

const SIZE_CLASSES = {
    sm: 'h-10 px-3.5 text-[15px]',
    md: 'h-12 px-5 text-[17px]',
};

// Shared by every button-shaped link on the site, so they stay one system
export const buttonClass = (variant = 'solid', size = 'md') =>
    `group inline-flex items-center gap-2 whitespace-nowrap font-semibold ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.solid}`;
