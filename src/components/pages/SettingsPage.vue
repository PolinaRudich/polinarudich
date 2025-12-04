<template>
    <div class="SettingsPage">
        <div class="row">
            <span>Dark theme</span>
            <VToggle v-model="isDark" />
        </div>
    </div>
</template>

<script setup lang="ts">
    import { inject, computed } from 'vue';
    import type { Ref } from 'vue';
    import VToggle from '@/components/ui/VToggle.vue';
    import type { ThemeModel } from '@/assets/types/theme';

    // theme is provided as Ref<ThemeModel> from WeatherWidget
    const theme = inject<Ref<ThemeModel>>('theme');
    const toggleTheme = inject<() => void>('toggleTheme');

    if (!theme) {
        throw new Error(
            'Theme context is not provided. SettingsPage must be used inside WeatherWidget.',
        );
    }

    if (!toggleTheme) {
        throw new Error(
            'toggleTheme is not provided. SettingsPage must be used inside WeatherWidget.',
        );
    }

    const isDark = computed({
        get: () => theme.value === 'dark',
        set: (val: boolean) => {
            const desired: ThemeModel = val ? 'dark' : 'light';
            // выходим, если состояние уже такое — не нужно лишний раз триггерить toggle
            if (desired === theme.value) return;
            toggleTheme();
        },
    });
</script>

<style scoped lang="scss">
    .SettingsPage {
        padding: 1rem 0;
    }
    .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
</style>
