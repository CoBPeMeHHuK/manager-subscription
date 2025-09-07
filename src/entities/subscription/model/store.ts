// Tree shaking оптимизированные импорты
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { saveLS, loadLS, useFunPopup } from '@/shared/lib';
import { subscriptionsApi, type SiteSubscription } from '../api';

// Экспортируем тип для использования в компонентах
export type { SiteSubscription };

const LS_KEY = 'subs';

/**
 * Store для управления подписками
 *
 * @description Основной store приложения, который управляет состоянием подписок,
 * загружает данные из API, кэширует в localStorage и предоставляет методы
 * для управления подписками пользователя.
 *
 */
export const useSubsStore = defineStore('subs', () => {
  /** Список всех подписок */
  const items = ref<SiteSubscription[]>([]);

  /** Флаг загрузки данных */
  const isLoading = ref(false);

  /** Сообщение об ошибке, если загрузка не удалась */
  const error = ref<string | null>(null);

  /** Composable для управления попапом FUN */
  const { showFunDifference, popupVisible, popupDifference, hidePopup } =
    useFunPopup();

  /**
   * Общее количество подписок
   * @returns {number} Количество всех подписок
   */
  const total = computed(() => items.value.length);

  /**
   * Количество активных подписок
   * @returns {number} Количество подписок со статусом subscribed: true
   */
  const onCount = computed(() => items.value.filter(i => i.subscribed).length);

  /**
   * Процент активности подписок (для "Fun Progress")
   * @returns {number} Процент от 0 до 100
   */
  const fun = computed(() =>
    Math.round((onCount.value / (total.value || 1)) * 100)
  );

  /**
   * Загружает подписки из кэша или API
   *
   * @description Сначала пытается загрузить данные из localStorage,
   * если данных нет - делает запрос к API и сохраняет результат.
   * Предотвращает множественные одновременные загрузки.
   *
   * @async
   * @returns {Promise<void>}
   *
   */
  async function load() {
    if (isLoading.value) return; // Предотвращаем множественные загрузки

    isLoading.value = true;
    error.value = null;

    try {
      // 1) пробуем из LS
      const cached = loadLS<SiteSubscription[] | null>(LS_KEY, null);
      if (cached && Array.isArray(cached) && cached.length) {
        items.value = cached;
        return;
      }

      // 2) иначе тянем через API сервис
      const subscriptions = await subscriptionsApi.getSubscriptions();
      items.value = subscriptions;
      persist();
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to load subscriptions';
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Сохраняет данные в localStorage
   *
   * @description Простое сохранение без debounce для упрощения
   *
   * @private
   */
  function persist() {
    saveLS(LS_KEY, items.value);
  }

  /**
   * Переключает статус подписки
   *
   * @description Находит подписку по названию сайта и меняет её статус
   * с subscribed на противоположный. Автоматически сохраняет изменения.
   * Выводит текущее состояние в консоль и показывает разницу FUN.
   *
   * @param {string} site - Название сайта для переключения
   *
   */
  function toggle(site: string) {
    const i = items.value.findIndex(s => s.site === site);
    if (i >= 0) {
      const oldFun = fun.value;
      items.value[i] = {
        ...items.value[i],
        subscribed: !items.value[i].subscribed,
      };
      persist();

      // Выводим текущее состояние в консоль
      console.log(
        'Current subscriptions state:',
        JSON.stringify(items.value, null, 2)
      );

      // Показываем разницу FUN
      const newFun = fun.value;
      const funDifference = newFun - oldFun;
      if (funDifference !== 0) {
        showFunDifference(funDifference);
      }
    }
  }

  /**
   * Отписывается от всех подписок
   *
   * @description Устанавливает статус subscribed: false для всех подписок
   * и сохраняет изменения в localStorage. Выводит текущее состояние в консоль
   * и показывает разницу FUN.
   *
   */
  function unsubscribeAll() {
    const oldFun = fun.value;
    items.value = items.value.map(s => ({ ...s, subscribed: false }));
    persist();

    // Выводим текущее состояние в консоль
    console.log(
      'Current subscriptions state:',
      JSON.stringify(items.value, null, 2)
    );

    // Показываем разницу FUN
    const newFun = fun.value;
    const funDifference = newFun - oldFun;
    if (funDifference !== 0) {
      showFunDifference(funDifference);
    }
  }

  return {
    items,
    total,
    onCount,
    fun,
    isLoading,
    error,
    load,
    toggle,
    unsubscribeAll,
    popupVisible,
    popupDifference,
    hidePopup,
  };
});
