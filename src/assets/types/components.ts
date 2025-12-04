import type { WeatherResponse } from './responses';
import type { CityCardShortModel } from './CityCardShortModel';
import type { Pages } from '../enums/pages';

/**
 * Global widget actions available via provide/inject from the root component.
 */
export interface WidgetActions {
  /**
   * Load city weather by name from OpenWeather API and update search results.
   */
  loadNewCity: (city: string) => Promise<void>;

  /**
   * Add new city to saved list and persist it.
   */
  updateCities: (city: WeatherResponse) => void;

  /**
   * Remove city by id from saved list and persist state.
   */
  removeCity: (id: string | number) => void;

  /**
   * Update saved cities order (drag-and-drop) and persist state.
   */
  updateCards: (cards: WeatherResponse[]) => void;

  /**
   * Open details page for city by its id.
   */
  openDetails: (id: string | number) => void;
}

/** Props for SearchPanel.vue */
export interface SearchPanelProps {
  cities: WeatherResponse[];
  selectedIds?: (string | number)[];
}

/** Props для CityCard.vue */
export interface CityCardProps {
  city?: CityCardShortModel;
}

/** Props для CityList.vue */
export interface CityListProps {
  cards: CityCardShortModel[];
}

/** Props для LocationsPage.vue */
export interface LocationsPageProps {
  cards: WeatherResponse[];
  searched: WeatherResponse[];
}

/** Props для PageView.vue */
export interface PageViewProps {
  page: Pages;
  currentLocation: WeatherResponse | null;
  searchList: WeatherResponse[];
  cities: WeatherResponse[];
}
