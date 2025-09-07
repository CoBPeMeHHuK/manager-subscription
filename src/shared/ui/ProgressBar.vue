<template>
  <div class="progress-bar">
    <div class="progress-bar__label">
      <span class="progress-bar__text">{{ label }}</span>
      <span class="progress-bar__value">{{ value }}%</span>
    </div>
    <div class="progress-bar__track">
      <div class="progress-bar__fill" :style="{ width: `${value}%` }"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  value: number;
  label?: string;
}>();
</script>

<style scoped>
.progress-bar {
  width: 100%;
}

.progress-bar__label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.progress-bar__text {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.progress-bar__value {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}

.progress-bar__track {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar__fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #1d4ed8);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* Variants */
.progress-bar--success .progress-bar__fill {
  background: linear-gradient(90deg, #10b981, #059669);
}

.progress-bar--warning .progress-bar__fill {
  background: linear-gradient(90deg, #f59e0b, #d97706);
}

.progress-bar--danger .progress-bar__fill {
  background: linear-gradient(90deg, #ef4444, #dc2626);
}

/* Sizes */
.progress-bar--small .progress-bar__track {
  height: 4px;
}

.progress-bar--large .progress-bar__track {
  height: 12px;
}
</style>
