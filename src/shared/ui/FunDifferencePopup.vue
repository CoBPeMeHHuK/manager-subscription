<template>
  <Transition name="popup">
    <div
      v-if="visible"
      class="fun-popup"
      :class="[`fun-popup--${type}`, { 'fun-popup--visible': visible }]"
      role="alert"
      :aria-live="type === 'positive' ? 'polite' : 'assertive'"
    >
      <div class="fun-popup__content">
        <div class="fun-popup__text">
          <div class="fun-popup__label">FUN YOU GET</div>
          <div class="fun-popup__value">
            {{ formattedDifference }}
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';

/**
 * Props для компонента попапа с разницей FUN
 */
interface Props {
  /** Разница в процентах FUN (может быть положительной или отрицательной) */
  difference: number;
  /** Видимость попапа */
  visible: boolean;
  /** Автоматически скрывать через указанное время (в миллисекундах) */
  autoHide?: number;
}

const props = withDefaults(defineProps<Props>(), {
  autoHide: 3000,
});

/**
 * Эмиты для управления состоянием попапа
 */
const emit = defineEmits<{
  /** Событие скрытия попапа */
  hide: [];
}>();

/**
 * Тип попапа на основе разницы
 */
const type = computed(() => (props.difference > 0 ? 'positive' : 'negative'));

/**
 * Форматированное значение разницы с знаком
 */
const formattedDifference = computed(() => {
  const sign = props.difference > 0 ? '+' : '';
  return `${sign}${props.difference}%`;
});

/**
 * Автоматическое скрытие попапа
 */
watch(
  () => props.visible,
  isVisible => {
    if (isVisible && props.autoHide > 0) {
      setTimeout(() => {
        emit('hide');
      }, props.autoHide);
    }
  }
);
</script>

<style scoped lang="scss">
.fun-popup {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 10000;
  max-width: 280px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(8px);
  overflow: hidden;

  &--positive {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    border: 1px solid rgba(16, 185, 129, 0.2);
  }

  &--negative {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    border: 1px solid rgba(239, 68, 68, 0.2);
  }

  &__content {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    color: white;
  }

  &__icon {
    font-size: 20px;
    line-height: 1;
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
    min-width: 0;
  }

  &__label {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    opacity: 0.9;
    margin-bottom: 2px;
  }

  &__value {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
  }
}

/* Анимации появления и исчезновения */
.popup-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.popup-leave-active {
  transition: all 0.25s ease-in;
}

.popup-enter-from {
  transform: translateX(100%) scale(0.8);
  opacity: 0;
}

.popup-leave-to {
  transform: translateX(100%) scale(0.9);
  opacity: 0;
}

.popup-enter-to,
.popup-leave-from {
  transform: translateX(0) scale(1);
  opacity: 1;
}

/* Адаптивность для мобильных устройств */
@media (max-width: 480px) {
  .fun-popup {
    top: 16px;
    right: 16px;
    left: 16px;
    max-width: none;

    &__content {
      padding: 14px 16px;
      gap: 10px;
    }

    &__icon {
      font-size: 18px;
    }

    &__value {
      font-size: 16px;
    }
  }
}

/* Темная тема (если понадобится в будущем) */
@media (prefers-color-scheme: dark) {
  .fun-popup {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }
}
</style>
