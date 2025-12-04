<template>
    <div id="widget" ref="root" class="weather-widget root" :data-theme="theme">
        <TheHeader
            :title="headerData.title"
            :subtitle="headerData.subtitle"
            :button="headerData.button"
            :actions="headerData.actions"
            @change-page="onChangePage"
        />
        <PageView
            :page="currentPage"
            :current-location="currentLocation"
            :search-list="founded"
            :cities="cities"
        />
    </div>
</template>

<script setup lang="ts">
    // vue
    import { computed, onMounted, reactive, ref, toRefs, provide } from 'vue';
    // components
    import TheHeader from '@/components/TheHeader.vue';
    import PageView from '@/components/pages/PageView.vue';
    // api
    import { getWeatherByCityName } from '@/api/openWeather';
    import { requestGeolocationWeather } from '@/api/geolocation';
    // enums, const
    import { Pages } from '@/assets/enums/pages';
    import {
        DARK_THEME_NAME,
        HEADER_CONFIG,
        LIGHT_THEME_NAME,
        STORAGE_KEY,
        THEME_STORAGE_KEY,
    } from '@/assets/constants';
    // utils
    import { WeatherResponse } from '@/assets/types/responses';
    import { getEnumKeyByValue } from '@/assets/utils/helpers';
    import type { TheHeaderProps, HeaderAction } from '@/assets/types/header';
    import type { WidgetActions } from '@/assets/types/components';
    import type { ThemeModel } from '@/assets/types/theme';

    const apiKey = (import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined) ?? '';

    /**
     * Weather widget root props.
     *
     * @property theme - Initial visual theme for the widget.
     */
    const props = withDefaults(
        defineProps<{
            theme?: ThemeModel;
        }>(),
        {
            theme: 'light' as ThemeModel,
        },
    );

    /**
     * Reactive current theme of the widget.
     * По умолчанию берём проп, а затем в onMounted переопределяем сохранённым значением.
     */
    const theme = ref<ThemeModel>(props.theme);

    /**
     * Toggle widget theme between 'light' and 'dark' and persist it.
     */
    const toggleTheme = () => {
        theme.value = theme.value === LIGHT_THEME_NAME ? DARK_THEME_NAME : LIGHT_THEME_NAME;
        console.log(theme.value);
        localStorage.setItem(THEME_STORAGE_KEY, theme.value);
    };

    provide('theme', theme);
    provide('toggleTheme', toggleTheme);

    /**
     * Global widget state stored on the root component.
     *
     * @property cities         - Saved list of weather responses for cities.
     * @property founded        - Last search results for cities.
     * @property settingsOpen   - Whether settings panel is open (reserved for future use).
     * @property currentPage    - Currently active page of the widget.
     * @property currentLocation - Weather data for the currently selected city.
     */
    const state = reactive<{
        cities: WeatherResponse[];
        founded: WeatherResponse[];
        settingsOpen: boolean;
        currentPage: Pages;
        currentLocation: WeatherResponse | null;
    }>({
        cities: [],
        founded: [],
        settingsOpen: false,
        currentPage: Pages.LoadingPage,
        currentLocation: null,
    });

    // Expose state as refs for template bindings
    const { cities, founded, currentPage, currentLocation } = toRefs(state);

    /**
     * Compute header config based on the current page.
     * Fills dynamic title from current location when required.
     */
    const headerData = computed<TheHeaderProps>(() => {
        const config = HEADER_CONFIG[currentPage.value] as Partial<TheHeaderProps> & {
            title?: boolean;
        };

        if (config.title) {
            const { ...rest } = config;
            return {
                ...rest,
                title: currentLocation.value?.name ?? '',
            };
        }

        return config as TheHeaderProps;
    });

    /**
     * Load widget state from localStorage.
     */
    const handleLoad = () => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) state.cities = JSON.parse(raw);
    };

    /**
     * Persist widget state to localStorage.
     */
    const handleSave = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cities));
    };

    /**
     * Change current page based on header action.
     *
     * @param action - Clicked header action describing the target page.
     */
    function onChangePage(action: HeaderAction) {
        const enumKey = getEnumKeyByValue<typeof Pages>(Pages, action.name);
        if (!enumKey) {
            return;
        }
        state.currentPage = Pages[enumKey];
    }

    /**
     * Add a new city to the saved list and persist it.
     *
     * @param city - Weather response returned from OpenWeather API.
     */
    function onUpdateCities(city: WeatherResponse) {
        state.cities = [...state.cities, city];
        handleSave();
        state.founded = [];
        state.settingsOpen = false;
    }

    /**
     * Update saved cities order after drag-and-drop and persist it.
     *
     * @param cards - New ordered list of weather responses.
     */
    function onReorderCities(cards: WeatherResponse[]) {
        state.cities = cards;
        handleSave();
    }

    /**
     * Remove city from saved list by its id and persist the change.
     *
     * @param id - City identifier (string or number).
     */
    function onRemoveCity(id: string | number) {
        const numericId = typeof id === 'string' ? Number(id) : id;
        state.cities = state.cities.filter((c) => c.id !== numericId);
        handleSave();
    }

    /**
     * Navigate to details page and set current location city by id.
     *
     * @param id - City identifier to open in details view.
     */
    function openDetails(id: string | number) {
        const numericId = typeof id === 'string' ? Number(id) : id;
        const city = state.cities.find((c) => c.id === numericId);
        if (!city) return;
        currentLocation.value = city;
        currentPage.value = Pages.DetailsPage;
    }

    /**
     * Load weather by city name and fill search results.
     *
     * @param city - City name to search in OpenWeather API.
     */
    async function onLoadNewCity(city: string) {
        if (!apiKey) return;
        try {
            const res = await getWeatherByCityName(city, apiKey);

            if (Array.isArray(res)) {
                founded.value = res;
            } else if (res) {
                founded.value = [res];
            } else {
                founded.value = [];
            }
        } catch (err) {
            console.warn('onLoadNewCity error', err);
            founded.value = [];
        }
    }

    /**
     * Provide global widget actions to nested components via inject.
     */
    provide<WidgetActions>('widgetActions', {
        loadNewCity: onLoadNewCity,
        updateCities: onUpdateCities,
        removeCity: onRemoveCity,
        updateCards: onReorderCities,
        openDetails,
    });

    /**
     * Handle successful geolocation weather response:
     * - update currentLocation
     * - prepend city to saved list if it is not present yet
     * - persist state
     */
    function handleGeolocationSuccess(data: WeatherResponse) {
        // use enriched data for UI if you start enriching here later
        currentLocation.value = data ?? null;

        const name = data?.name?.toLowerCase?.() ?? '';
        if (!name) return;

        const alreadyExists = cities.value.some((c) => c.name.toLowerCase() === name);
        if (alreadyExists) return;

        // Save exactly what came from getWeatherByCoords
        cities.value.unshift(data);
        handleSave();
    }

    /**
     * Handle final geolocation error after all retries.
     *
     * @param error - Error object from geolocation pipeline.
     */
    function handleGeolocationError(error: unknown) {
        console.warn('Final geolocation error:', error);
    }

    onMounted(() => {
        // 1. подтягиваем сохранённую тему
        const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeModel | null;
        if (saved === LIGHT_THEME_NAME || saved === DARK_THEME_NAME) {
            theme.value = saved;
        }
        // 2. синхронизируем хранилище с актуальной темой
        localStorage.setItem(THEME_STORAGE_KEY, theme.value);

        handleLoad();

        requestGeolocationWeather(apiKey, handleGeolocationSuccess, handleGeolocationError);

        currentPage.value = Pages.MainPage;
    });
</script>

<style scoped lang="scss">
    @font-face {
        font-family: 'Ubuntu Condensed';
        src: url('../assets/font/UbuntuCondensed-Regular.ttf') format('truetype');
    }

    .root {
        width: 34rem;
        border-radius: var(--spacing-module-module-4);
        box-shadow: var(--base-shadow);
        background: var(--ww-surface);
        color: var(--ww-text);
        font-family: 'Ubuntu Condensed', sans-serif;
        padding: var(--spacing-module-module-5);
        margin: auto;
    }
    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .cards {
        margin-top: var(--spacing-module-module-2);
    }
    .empty {
        color: var(--ww-text-muted);
        padding: var(--spacing-module-module-3);
        text-align: center;
    }
    button {
        cursor: pointer;
        user-select: none;
    }
</style>
