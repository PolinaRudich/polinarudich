import { IconName } from './enums/icon';
import { Pages } from './enums/pages';

export const STORAGE_KEY: string = 'weather_widget_cfg_v1';
export const HEADER_CONFIG = {
    [Pages.LoadingPage]: {},

    [Pages.LocationsPage]: {
        button: {
            text: 'Select City',
            name: 'main',
            icon: IconName.ArrowBack,
        },
    },

    [Pages.SettingsPage]: {
        button: {
            text: 'Settings',
            name: 'main',
            icon: IconName.ArrowBack,
        },
    },

    [Pages.DetailsPage]: {
        button: {
            text: 'Back to list',
            name: 'location',
            icon: IconName.ArrowBack,
        },
    },

    [Pages.MainPage]: {
        title: true, // тоже dynamic title
        subtitle: 'Current location',
        actions: [
            { name: 'location', icon: IconName.Location },
            { name: 'settings', icon: IconName.Settings },
        ],
    },
};

export const FEELS_LIKE = 'Feels like';

export const LIGHT_THEME_NAME = 'light';
export const DARK_THEME_NAME = 'dark';

export const THEME_STORAGE_KEY = 'weather_widget_theme_v1';

export const DETAILS_LABELS = {
    Min: 'Min',
    Max: 'Max',
    FeelsLike: 'Feels like',
    Humidity: 'Humidity',
    Pressure: 'Pressure',
    Wind: 'Wind',
    Cloudiness: 'Cloudiness',
    Sunrise: 'Sunrise',
    Sunset: 'Sunset',
    LocalTime: 'Local time',
};

export const NO_CITY_SELECTED = 'No city selected';
