import { ref, type Ref } from 'vue';

export function useFunPopup() {
  /** Видимость попапа */
  const popupVisible: Ref<boolean> = ref(false);

  /** Разница FUN для отображения */
  const popupDifference: Ref<number> = ref(0);

  /**
   * Показывает попап с разницей FUN
   *
   * @param {number} difference - Разница в процентах FUN
   * @param {number} duration - Время показа в миллисекундах (по умолчанию 3000)
   */
  const showFunDifference = (difference: number, duration = 3000) => {
    popupDifference.value = difference;
    popupVisible.value = true;

    // Автоматически скрываем попап через указанное время
    if (duration > 0) {
      setTimeout(() => {
        hidePopup();
      }, duration);
    }
  };

  /**
   * Скрывает попап
   */
  const hidePopup = () => {
    popupVisible.value = false;
  };

  return {
    popupVisible,
    popupDifference,
    showFunDifference,
    hidePopup,
  };
}
