/**
 * Supported visual themes for the widget.
 *
 * Use `Theme.Light` / `Theme.Dark` for values and `ThemeModel` as type.
 */
export const Theme = {
    Light: 'light',
    Dark: 'dark',
} as const;

export type ThemeModel = (typeof Theme)[keyof typeof Theme];
