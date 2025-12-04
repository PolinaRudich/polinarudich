<script setup lang="ts">
import { ref, computed, watch } from 'vue';

interface VImageProps {
  src?: string | null;
  alt?: string;
  contain?: boolean;
  width?: number | string;
  height?: number | string;
  loading?: 'lazy' | 'eager';
  /** Размер лоадера (px или любая CSS-строка, например '2rem') */
  loaderSize?: number | string;
}

const props = withDefaults(defineProps<VImageProps>(), {
  src: null,
  alt: '',
  contain: false,
  loading: 'lazy',
  loaderSize: 24,
});

const loaded = ref(false);

watch(
  () => props.src,
  () => {
    // при смене src снова показываем лоадер
    loaded.value = false;
  },
);

const loaderStyle = computed(() => {
  const size = props.loaderSize;
  const value = typeof size === 'number' ? `${size}px` : size;
  return {
    width: value,
    height: value,
  };
});

const handleLoad = () => {
  loaded.value = true;
};
</script>

<template>
  <div :class="[$style.VImage, { [$style._contain]: props.contain }]">
    <div v-if="props.src && !loaded" :class="$style.loader">
      <div :class="$style.spinner" :style="loaderStyle" />
    </div>

    <img
      v-if="props.src"
      :class="$style.image"
      :src="props.src"
      :alt="props.alt"
      :width="props.width || undefined"
      :height="props.height || undefined"
      :loading="props.loading"
      @load="handleLoad"
    />
  </div>
</template>

<style lang="scss" module>
.VImage {
  position: relative;

  &._contain {
    .image {
      object-fit: contain;
    }
  }
}

.image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
}

.loader {
  display: flex;
  align-items: center;
  justify-content: center;
  /* контейнер под лоадер, пока картинка не загрузилась */
}

.spinner {
  border-radius: 50%;
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-top-color: rgba(0, 0, 0, 0.5);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
