<template>
  <span :class="badgeClass">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
    size?: 'small' | 'medium' | 'large';
  }>(),
  {
    variant: 'primary',
    size: 'medium',
  }
);

const badgeClass = computed(() => {
  return `badge badge--${props.variant} badge--${props.size}`;
});
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-weight: 500;
  white-space: nowrap;
}

/* Variants */
.badge--primary {
  background: #dbeafe;
  color: #1e40af;
}

.badge--secondary {
  background: #f3f4f6;
  color: #374151;
}

.badge--success {
  background: #d1fae5;
  color: #065f46;
}

.badge--warning {
  background: #fef3c7;
  color: #92400e;
}

.badge--danger {
  background: #fee2e2;
  color: #991b1b;
}

/* Sizes */
.badge--small {
  padding: 2px 6px;
  font-size: 10px;
  border-radius: 4px;
}

.badge--medium {
  padding: 4px 8px;
  font-size: 12px;
}

.badge--large {
  padding: 6px 12px;
  font-size: 14px;
  border-radius: 8px;
}
</style>
