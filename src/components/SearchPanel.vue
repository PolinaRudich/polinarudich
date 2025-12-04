<template>
    <div class="SearchPanel" ref="root">
        <input
            class="search text-p5"
            v-model="search"
            @input="handleInput"
            placeholder="Add city name"
        />
        <transition name="dropdown">
            <div class="list" v-if="isOpen && cities.length && search">
                <div
                    class="item _space-between text-p5"
                    v-for="city in cities"
                    :key="city.id"
                    :class="{ _disabled: isDisabled(city) }"
                    @click="onClickCity(city)"
                >
                    <span>{{ city.name }}</span>
                </div>
            </div>
        </transition>
    </div>
</template>

<script setup lang="ts">
    import { ref, inject, onMounted, onBeforeUnmount } from 'vue';
    import type { WeatherResponse } from '@/assets/types/responses';
    import type { SearchPanelProps, WidgetActions } from '@/assets/types/components';

    /**
     * Props for city search panel.
     * @property cities - List of candidate cities returned by search.
     * @property selectedIds - Ids of cities that are already saved.
     */
    const props = withDefaults(defineProps<SearchPanelProps>(), {
        cities: () => [] as WeatherResponse[],
        selectedIds: () => [] as (string | number)[],
    });

    /**
     * Widget-level actions provided by root component.
     */
    const actions = inject<WidgetActions>('widgetActions');

    /**
     * User input for city search.
     */
    const search = ref('');

    /** Root element of search panel, used to detect outside clicks. */
    const root = ref<HTMLElement | null>(null);

    /** Whether dropdown with results is visible. */
    const isOpen = ref(false);

    /**
     * Check whether given city is already selected and should be disabled in the list.
     *
     * @param city - Candidate city from search results.
     */
    const isDisabled = (city: WeatherResponse): boolean =>
        props.selectedIds?.some((id) => id === city.id) ?? false;

    /**
     * Handle click on a city from search results:
     * - skip if disabled,
     * - delegate to global updateCities action,
     * - clear search query.
     *
     * @param city - Selected city to add.
     */
    const onClickCity = (city: WeatherResponse) => {
        if (isDisabled(city)) return;
        save(city);
        search.value = '';
        isOpen.value = false;
    };

    /**
     * Add city via widget actions context.
     *
     * @param city - Selected city to add.
     */
    function save(city: WeatherResponse) {
        actions?.updateCities(city);
    }

    /**
     * Emit search query to widget actions to load new cities.
     */
    const handleInput = () => {
        const value = search.value.trim();
        isOpen.value = !!value;
        actions?.loadNewCity(value);
    };

    /**
     * Close dropdown when user clicks outside of the search panel.
     */
    const handleClickOutside = (event: MouseEvent) => {
        const el = root.value;
        if (!el) return;
        if (!el.contains(event.target as Node)) {
            isOpen.value = false;
        }
    };

    onMounted(() => {
        document.addEventListener('click', handleClickOutside);
    });

    onBeforeUnmount(() => {
        document.removeEventListener('click', handleClickOutside);
    });
</script>

<style scoped lang="scss">
    .SearchPanel {
        position: relative;
    }

    .list {
        position: absolute;
        top: var(--spacing-module-module-7);
        left: 0;
        right: 0;
        padding: var(--spacing-module-module-3);
        border: 1px solid var(--ww-border-strong);
        z-index: 1;
        background-color: var(--ww-surface);
        border-radius: var(--border-radius-small);
        transform-origin: top;
    }

    .item {
        display: flex;
        cursor: pointer;
        user-select: none;
    }
    .item._disabled {
        opacity: 0.4;
        cursor: default;
        pointer-events: none;
    }

    .search {
        width: 100%;
        height: var(--spacing-module-module-6);
        padding: var(--spacing-module-module-2);
        margin-bottom: var(--spacing-module-module-3);
        border: 1px solid var(--ww-text-muted);
        border-radius: var(--border-radius-small);
    }

    .icon {
        width: 1rem;
        height: 1rem;
    }

    .dropdown-enter-active,
    .dropdown-leave-active {
        transition:
            opacity 0.16s ease,
            transform 0.16s ease;
    }

    .dropdown-enter-from,
    .dropdown-leave-to {
        opacity: 0;
        transform: translateY(-4px);
    }
</style>
