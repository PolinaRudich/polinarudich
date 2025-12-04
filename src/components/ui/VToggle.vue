<script setup lang="ts">
import { computed } from 'vue';

/**
 * Props for generic toggle switch component.
 *
 * @property modelValue - Boolean value controlling toggle state.
 */
const props = withDefaults(
  defineProps<{
    modelValue: boolean;
  }>(),
  {
    modelValue: false,
  },
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
}>();

/**
 * Two‑way computed wrapper around modelValue.
 * Used with v-model in parent components.
 */
const isOn = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit('update:modelValue', val),
});
</script>

<template>
  <button
    type="button"
    :class="[$style.toggle, { [$style._on]: isOn }]"
    @click="isOn = !isOn"
  >
    <span :class="$style.knob" />
  </button>
</template>

<style module lang="scss">
.toggle {
  position: relative;
  width: 36px;
  height: 20px;
  border-radius: 10px;
  background: var(--ww-border);
  border: 1px solid var(--ww-border);
  padding: 0;
  cursor: pointer;
  transition: background 0.2s ease;
}
.toggle._on {
  background: var(--ww-accent);
  border-color: var(--ww-accent);
}
.knob {
  position: absolute;
  top: 1px;
  left: 1px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--ww-surface);
  transition: transform 0.2s ease;
}
.toggle._on .knob {
  transform: translateX(16px);
}
</style>
