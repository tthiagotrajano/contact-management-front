<template>
  <button
    class="app-button"
    :style="{ backgroundColor: color, color: textColor }"
    :disabled="disabled"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Button'
  },
  color: {
    type: String,
    default: '#4f46e5'
  },
  textColor: {
    type: String,
    default: 'white'
  },
  disabled: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped lang="scss">
.app-button {
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background-color 0.2s;

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}
</style>
