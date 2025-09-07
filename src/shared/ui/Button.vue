<template>
  <button :class="buttonClass" :disabled="disabled" @click="$emit('click')">
    {{ text }}
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    text?: string;
  }>(),
  {
    variant: 'primary',
    size: 'medium',
    disabled: false,
    text: 'Button',
  }
);

defineEmits<{
  click: [];
}>();

const buttonClass = computed(() => {
  return `button button--${props.variant} button--${props.size}`;
});
</script>

<style scoped>
.button {
  appearance: none;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.button:active {
  transform: translateY(1px);
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button:disabled:active {
  transform: none;
}

/* Variants */
.button--primary {
  background: #3b82f6;
  color: white;
  padding: 8px 16px;
  font-size: 14px;
}

.button--primary:hover:not(:disabled) {
  background: #2563eb;
}

.button--secondary {
  background: #f3f4f6;
  color: #374151;
  border: 1px solid #d1d5db;
  padding: 8px 16px;
  font-size: 14px;
}

.button--secondary:hover:not(:disabled) {
  background: #e5e7eb;
  border-color: #9ca3af;
}

.button--danger {
  background: #ef4444;
  color: white;
  padding: 8px 16px;
  font-size: 14px;
}

.button--danger:hover:not(:disabled) {
  background: #dc2626;
}

.button--ghost {
  background: transparent;
  color: #3b82f6;
  border: 1px solid #b0b0b0;
  padding: 8px 16px;
  font-size: 14px;
}

.button--ghost:hover:not(:disabled) {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

/* Sizes */
.button--small {
  padding: 6px 12px;
  font-size: 12px;
  border-radius: 6px;
}

.button--large {
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 10px;
}
</style>
