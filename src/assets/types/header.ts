export interface HeaderButton {
    text: string;
    name: string;
    icon: string;
}

export interface HeaderAction {
    name: string;
    icon: string;
}

export interface TheHeaderProps {
    title?: string;
    subtitle?: string;

    /** Used on pages with back button */
    button?: HeaderButton | null;

    /** Actions on the right side */
    actions?: HeaderAction[] | null;
}
