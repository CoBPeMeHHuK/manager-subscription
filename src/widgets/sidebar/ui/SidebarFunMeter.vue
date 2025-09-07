<template>
  <div class="sidebar-meter">
    <!-- Заголовок -->
    <div class="sidebar-meter__label">FUN YOU GET</div>

    <!-- Прогресс + процент -->
    <div class="sidebar-meter__row">
      <div
        class="sidebar-meter__bar"
        role="progressbar"
        :aria-valuenow="value"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="FUN you get"
      >
        <div class="sidebar-meter__fill" :style="{ width: value + '%' }"></div>
      </div>
      <div class="sidebar-meter__value">{{ value }}%</div>
    </div>

    <!-- Счётчик включённых / всего -->
    <div class="sidebar-meter__counts">
      <span class="sidebar-meter__count-on">{{ enabled }}</span>
      <span class="sidebar-meter__slash">/</span>
      <span class="sidebar-meter__count-total">{{ total }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    value: number; // процент FUN 0..100
    enabled?: number;
    total?: number;
  }>(),
  { enabled: 0, total: 0 }
);
</script>

<style scoped lang="scss">
/* соответствие фигме */
.sidebar-meter {
  display: grid;
  gap: 10px;
  max-width: 360px;

  &__label {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.6px;
    color: #9ca3af; /* серый из UI */
    text-transform: uppercase;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 12px;
  }

  /* Тёмный трек, скругления как в макете */
  &__bar {
    height: 18px;
    background: #3a3a3a;
    border-radius: 999px;
    overflow: hidden;
  }

  /* Жёлто-оранжевый градиент */
  &__fill {
    height: 100%;
    background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%);
    width: 0;
    transition: width 0.35s ease;
  }

  /* Процент справа — жёлтый */
  &__value {
    min-width: 48px;
    text-align: right;
    font-weight: 700;
    color: #f59e0b;
  }

  /* Счётчик on/total */
  &__counts {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
  }
  &__count-on {
    color: #3b82f6;
  }
  &__slash {
    color: #9ca3af;
    margin: 0 4px;
  }
  &__count-total {
    color: #6b7280;
  }
}

@media (max-width: 480px) {
  .sidebar-meter__bar {
    height: 16px;
  }
}
</style>
