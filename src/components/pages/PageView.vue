<template>
    <div class="PageView">
        <Transition name="page-fade" mode="out-in">
            <component
                :is="currentComponent"
                :key="page"
                :currentCity="currentLocation"
                :searched="searchList"
                :cards="cities"
                @on-load-new-city="onLoadNewCity"
                @on-update-cities="updateCities"
                @on-update-cards="onUpdateCards"
                @on-remove-card="onRemoveCard"
            />
        </Transition>
    </div>
</template>

<script setup lang="ts">
    import { computed, defineAsyncComponent } from 'vue';
    import { Pages } from '@/assets/enums/pages';
    import { WeatherResponse } from '@/assets/types/responses';
    import type { PageViewProps } from '@/assets/types/components';

    /**
     * Props for dynamic page host.
     *
     * @property page            - Currently selected page enum.
     * @property currentLocation - Weather data for currently selected city.
     * @property searchList      - List of cities found by search.
     * @property cities          - Saved cities list from widget state.
     */
    const props = withDefaults(defineProps<PageViewProps>(), {
        page: Pages.MainPage,
        currentLocation: null,
        searchList: () => [] as WeatherResponse[],
        cities: () => [] as WeatherResponse[],
    });

    const emit = defineEmits<{
        'on-load-new-city': [string];
        'on-update-cities': [WeatherResponse];
        'on-update-cards': [WeatherResponse[]];
        'on-remove-card': [string | number];
        'on-toggle-theme': [];
    }>();

    // Ленивая загрузка страниц по требованию
    const pageComponents = {
        [Pages.MainPage]: defineAsyncComponent(() => import('./MainPage.vue')),
        [Pages.SettingsPage]: defineAsyncComponent(() => import('./SettingsPage.vue')),
        [Pages.DetailsPage]: defineAsyncComponent(() => import('./DetailsPage.vue')),
        [Pages.LoadingPage]: defineAsyncComponent(() => import('./LoadingPage.vue')),
        [Pages.LocationsPage]: defineAsyncComponent(() => import('./LocationsPage.vue')),
    };

    /**
     * Emit search request for a new city name.
     *
     * @param city - City name typed by user.
     */
    const onLoadNewCity = (city: string) => {
        emit('on-load-new-city', city);
    };

    /**
     * Emit event that new city should be added to the list.
     *
     * @param city - Weather response for selected city.
     */
    const updateCities = (city: WeatherResponse) => {
        emit('on-update-cities', city);
    };

    /**
     * Emit updated order of cities after drag‑and‑drop.
     *
     * @param cards - New ordered list of weather responses.
     */
    const onUpdateCards = (cards: WeatherResponse[]) => {
        emit('on-update-cards', cards);
    };

    /**
     * Emit request to remove city by id.
     *
     * @param id - City identifier to remove.
     */
    const onRemoveCard = (id: string | number) => {
        emit('on-remove-card', id);
    };

    const onToggleTheme = () => {
        emit('on-toggle-theme');
    };

    const currentComponent = computed(() => {
        return pageComponents[props.page as Pages] ?? null;
    });
</script>

<style scoped lang="scss">
    .PageView {
        min-height: var(--spacing-layout-min-height);
        margin-top: var(--spacing-module-module-5);
    }
</style>
