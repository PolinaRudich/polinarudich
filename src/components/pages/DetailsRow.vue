<template>
    <div v-if="value" class="row text-p5">
        <span>{{ label }}</span>
        <span v-html="value" />
    </div>
</template>

<script setup lang="ts">
    interface Props {
        label: string;
        value: string;
    }

    defineProps<Props>();
</script>

<style scoped lang="scss">
    .row {
        display: flex;
        justify-content: space-between;
    }
</style>
