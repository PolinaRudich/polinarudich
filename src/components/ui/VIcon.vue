<template>
  <div class="v-icon">
    <component :is="iconComponent" v-if="iconComponent" />
  </div>
</template>

<script setup lang="ts">
import { shallowRef, watch, onMounted, defineAsyncComponent } from 'vue';
import type { Component } from 'vue';

const props = defineProps<{ name: string }>();
const iconComponent = shallowRef<Component | null>(null);

async function loadIcon() {
  try {
    const module = await import(`../../components/icons/${props.name}.vue`) as {
      default: Component;
    };
    iconComponent.value = module.default;
  } catch (e) {
    console.error(`Icon '${props.name}' not found`, e)
  }
}

onMounted(loadIcon)
watch(() => props.name, loadIcon)
</script>

<style lang="scss" scoped>
.v-icon {
  position: relative;
  svg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
  }
}
</style>
