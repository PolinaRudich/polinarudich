<template>
    <div class="TheHeader">
        <div class="left">
            <template v-if="title">
                <div class="text-h1">{{ title }}</div>
                <p class="subtitle text-h2" v-if="subtitle">{{ subtitle }}</p>
            </template>

            <button
                v-if="button"
                class="header-btn"
                @click="emitClick({ name: button.name, icon: button.icon })"
            >
                <VIcon :name="button.icon" class="btn-icon" />
                <span class="text-h1">{{ button.text }}</span>
            </button>
        </div>

        <div v-if="actions?.length" class="actions">
            <VIcon
                class="action-icon"
                v-for="action in actions"
                :key="action.name"
                :name="action.icon"
                @click="emitClick(action)"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
    import VIcon from './ui/VIcon.vue';
    import { HeaderAction, TheHeaderProps } from '@/assets/types/header';

    withDefaults(defineProps<TheHeaderProps>(), {
        title: '',
        subtitle: '',
        button: null,
        actions: null,
    });

    const emit = defineEmits<{
        (e: 'changePage', action: HeaderAction): void;
    }>();

    const emitClick = (action: HeaderAction) => {
        emit('changePage', action);
    };
</script>

<style scoped lang="scss">
    .TheHeader {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .actions {
        display: flex;
        gap: var(--spacing-module-module-2);
    }

    .action-icon,
    .btn-icon {
        cursor: pointer;
        user-select: none;
        width: var(--spacing-module-module-4);
        height: var(--spacing-module-module-4);
    }

    .header-btn {
        display: flex;
        align-items: center;
        gap: var(--spacing-module-module-2);
        background: none;
        user-select: none;
        border: none;
        cursor: pointer;
    }
</style>
