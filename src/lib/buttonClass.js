const VARIANT_CLASSES = {
    solid: 'cap cap-solid justify-center',
    outline: 'cap justify-center',
    text: 'text-link !px-0 underline decoration-2 underline-offset-4 decoration-current/30 [@media(hover:hover)]:hover:decoration-current',
};

const SIZE_CLASSES = {
    sm: 'h-9 px-3.5 text-[15px]',
    md: 'h-11 px-5 text-base',
};

// Shared by every button-shaped link on the site. They are all keycaps.
export const buttonClass = (variant = 'solid', size = 'md') =>
    `group inline-flex items-center gap-2 whitespace-nowrap font-bold ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.solid}`;
