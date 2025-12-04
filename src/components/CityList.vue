<template>
    <div ref="sortableContainer" class="CityList">
        <CityCard v-for="item in cards" :key="item.id" class="sortable-item" :city="item" />
    </div>
</template>

<script setup lang="ts">
    import { Sortable } from '@shopify/draggable';
    import type { SortableStopEvent } from '@shopify/draggable';
    import CityCard from './CityCard.vue';
    import { onBeforeUnmount, onMounted, ref } from 'vue';
    import type { CityCardShortModel } from '@/assets/types/CityCardShortModel';
    import type { CityListProps } from '@/assets/types/components';

    /**
     * Props for reorderable list of city cards.
     *
     * @property cards - List of city card view models.
     */
    const props = withDefaults(defineProps<CityListProps>(), {
        cards: () => [] as CityCardShortModel[],
    });

    const emit = defineEmits<{
        'on-update-cards': [CityCardShortModel[]];
    }>();

    const sortableContainer = ref<HTMLElement | null>(null);
    const sortableInstance = ref<Sortable | null>(null);

    onMounted(() => {
        handleInitSortableInstance();
    });

    /**
     * Initialize Sortable.js instance on mount and wire drag events.
     */
    const handleInitSortableInstance = () => {
        if (!sortableContainer.value) return;

        sortableInstance.value = new Sortable(sortableContainer.value, {
            draggable: '.sortable-item',
            handle: '.CityCard__handle',
            mirror: { constrainDimensions: true },
            classes: {
                'source:dragging': 'dragging',
                mirror: 'ghost',
            } as unknown as Record<string, string | string[]>,
        });

        /**
         * Handle end of drag operation and emit new order to parent.
         */
        sortableInstance.value.on('sortable:stop', (event: SortableStopEvent) => {
            const oldIndex = event.oldIndex;
            const newIndex = event.newIndex;

            if (oldIndex == null || newIndex == null) return;

            const arr = [...props.cards];
            const [moved] = arr.splice(oldIndex, 1);
            if (!moved) return;

            arr.splice(newIndex, 0, moved);

            emit('on-update-cards', arr);
        });
    };

    /**
     * Destroy Sortable.js instance on unmount to avoid memory leaks.
     */
    onBeforeUnmount(() => {
        sortableInstance.value?.destroy();
    });
</script>

<style lang="scss" scoped>
    .CityList {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .sortable-item {
        padding: var(--spacing-module-module-3);
        border: 1px solid var(--ww-border);
        margin-bottom: 6px;
        border-radius: 6px;
        background: var(--ww-surface);

        /* анимация */
        transition:
            transform 150ms ease,
            opacity 150ms ease;
    }

    .sortable-item.dragging {
        opacity: 0.3;
    }

    .ghost {
        opacity: 0.9;
        background: var(--ww-ghost-bg);
        transform: scale(1.03);
        border-radius: 6px;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
    }
</style>
