<template>
    <article class="CityCard">
        <div class="CityCard__handle" aria-hidden="true">
            <VIcon class="icon" :name="IconName.Draggable" />
        </div>
        <div class="left" @click="onOpenDetails">
            <div class="name text-h2">{{ city.name }}</div>
            <div class="temp text-caption" v-html="city?.temp" />
            <div class="description text-caption">{{ city.description }}</div>
        </div>
        <div class="right">
            <div class="img">
                <img :src="city?.image" alt="weather" />
            </div>
            <button class="remove text-p5" type="button" @mousedown.stop @click.stop="onRemove">
                Remove
            </button>
        </div>
    </article>
</template>

<script setup lang="ts">
    import { inject } from 'vue';
    import { IconName } from '@/assets/enums/icon';
    import VIcon from '@/components/ui/VIcon.vue';
    import type { CityCardProps, WidgetActions } from '@/assets/types/components';

    /**
     * Props for a single city card in list.
     * @property city - Preformatted view model for city card.
     */
    const props = withDefaults(defineProps<CityCardProps>(), {
        city: undefined,
    });

    /**
     * Widget-level actions (remove city and open details view).
     */
    const actions = inject<WidgetActions>('widgetActions');

    /**
     * Remove this city from saved list.
     */
    const onRemove = () => {
        if (props.city?.id != null) {
            actions?.removeCity(props.city.id);
        }
    };

    /**
     * Open details page for this city.
     */
    const onOpenDetails = () => {
        if (props.city?.id != null) {
            actions?.openDetails(props.city.id);
        }
    };
</script>

<style scoped lang="scss">
    .CityCard {
        display: flex;
        justify-content: space-between;
    }

    .left {
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: var(--spacing-module-module-1);
        margin: var(--spacing-module-module-0) auto var(--spacing-module-module-0) 1rem;
        cursor: pointer;
        user-select: none;
    }

    .CityCard__handle {
        cursor: grab;
        user-select: none;
        line-height: 1;
        margin: auto var(--spacing-module-module-0);
    }

    .img {
        width: 5rem;
        height: 5rem;
    }

    .right {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--spacing-module-module-1);
    }

    .remove {
        border: none;
        background: transparent;
        color: var(--ww-accent);
        cursor: pointer;
        padding: var(--spacing-module-module-0);
        z-index: 5;
    }
</style>
