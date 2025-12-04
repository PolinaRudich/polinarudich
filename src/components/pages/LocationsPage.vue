<template>
    <div class="LocationsPage">
        <SearchPanel
            :cities="searchResults"
            :selected-ids="selectedIds"
        />
        <CityList
            :cards="cities"
            @on-update-cards="onReorderCards"
        />
    </div>
</template>

<script setup lang="ts">
    import { computed, ref, watch, inject } from 'vue';
    import SearchPanel from '../SearchPanel.vue';
    import CityList from '../CityList.vue';
    import type { CityCardShortModel } from '@/assets/types/CityCardShortModel';
    import type { WeatherResponse } from '@/assets/types/responses';
    import { WeatherIconURL } from '@/assets/types/WeatherDisplayed';
    import type { LocationsPageProps, WidgetActions } from '@/assets/types/components';

    /**
     * Props for LocationsPage.
     *
     * @property cards    - Root list of saved cities.
     * @property searched - Current search results.
     */
    const props = withDefaults(defineProps<LocationsPageProps>(), {
        cards: () => [],
        searched: () => [],
    });

    /**
     * Widget-level actions from root component.
     */
    const actions = inject<WidgetActions>('widgetActions');

    /**
     * Local copy of root cities used for reorder and remove operations.
     */
    const localCards = ref<WeatherResponse[]>([]);

    /**
     * Sync local state whenever root cards change.
     */
    watch(
        () => props.cards,
        (value) => {
            localCards.value = Array.isArray(value) ? [...(value as WeatherResponse[])] : [];
        },
        { immediate: true },
    );

    /**
     * Compute search results excluding already added cities.
     */
    const searchResults = computed<WeatherResponse[]>(() => {
        return props.searched.filter((city) => !localCards.value.some((c) => c.id === city.id));
    });

    /**
     * Ids of selected cities; used to disable duplicates in search list.
     */
    const selectedIds = computed<(string | number)[]>(() =>
        localCards.value.map((c) => c.id),
    );

    /**
     * Map API responses to city card view models.
     */
    const cities = computed<CityCardShortModel[]>(() => {
        return localCards.value.map((city: WeatherResponse) => ({
            id: city.id,
            name: city.name,
            image: WeatherIconURL(city.weather?.[0]?.icon ?? ''),
            description: city.weather?.[0]?.description ?? '',
            temp: `${city.main?.temp} &deg;C`,
        }));
    });

    /**
     * Handle drag‑and‑drop reorder and pass new order to root widget.
     *
     * @param newOrder - New ordered collection of city card view models.
     */
    function onReorderCards(newOrder: CityCardShortModel[]) {
        const ordered = newOrder
            .map((vm) => localCards.value.find((c) => c.id === vm.id))
            .filter((c): c is WeatherResponse => Boolean(c));

        localCards.value = ordered;
        actions?.updateCards([...ordered]);
    }

    /**
     * Handle city removal from list and notify root widget.
     *
     * @param id - Identifier of city to remove.
     */
    function onRemoveCard(id: string | number) {
        localCards.value = localCards.value.filter((c) => c.id !== id);
        actions?.updateCards([...localCards.value]);
    }
</script>

<style scoped lang="scss">
    .LocationsPage {
        padding: 2rem 0 0;
    }
</style>
