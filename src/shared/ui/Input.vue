<template>
  <div class="input-wrapper">
    <label v-if="label" :for="inputId" class="input-label">
      {{ label }}
    </label>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="inputClass"
      @input="
        $emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
      @blur="$emit('blur')"
      @focus="$emit('focus')"
    />
    <div v-if="error" class="input-error">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    error?: string;
    size?: 'small' | 'medium' | 'large';
  }>(),
  {
    type: 'text',
    size: 'medium',
  }
);

defineEmits<{
  'update:modelValue': [value: string];
  blur: [];
  focus: [];
}>();

const inputId = computed(
  () => `input-${Math.random().toString(36).substr(2, 9)}`
);

const inputClass = computed(() => {
  return `input input--${props.size} ${props.error ? 'input--error' : ''}`;
});
</script>

<style scoped>
.input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.input-label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.input {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  color: #1f2937;
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input:disabled {
  background: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.input--error {
  border-color: #ef4444;
}

.input--error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* Sizes */
.input--small {
  padding: 6px 8px;
  font-size: 12px;
}

.input--medium {
  padding: 8px 12px;
  font-size: 14px;
}

.input--large {
  padding: 12px 16px;
  font-size: 16px;
  border-radius: 8px;
}

.input-error {
  font-size: 12px;
  color: #ef4444;
  margin-top: 2px;
}
</style>
