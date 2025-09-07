<template>
  <section class="content" role="region" aria-label="Управление подписками">
    <header class="content__header">
      <div class="content__text">
        <h1 class="content__title">Ok, let's change your preferences.</h1>
        <p class="content__subtitle">
          To unsubscribe, please uncheck the appropriate box(es).
        </p>
      </div>

      <div class="content__action">
        <UnsubscribeAll :fun="fun" @unsubscribe-all="handleUnsubscribeAll" />
      </div>
    </header>

    <div class="content__grid" role="list" aria-label="Список подписок">
      <div
        v-if="items.length === 0"
        class="content__empty"
        role="status"
        aria-label="Загрузка"
      >
        <div class="content__empty-spinner" aria-hidden="true"></div>
        <p>Загрузка карточек...</p>
      </div>
      <SubscriptionItem
        v-for="subscription in items"
        :key="subscription.site"
        :item="subscription"
        role="listitem"
        @toggle="handleToggle"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useSubsStore, SubscriptionItem } from '@/entities/subscription';
import { UnsubscribeAll } from '@/features/unsubscribe-all';

/**
 * Подключение к store подписок
 */
const store = useSubsStore();
const { items, fun } = storeToRefs(store);

/**
 * Обработчик массовой отписки от всех сервисов
 *
 * @description Вызывает метод store для отписки от всех подписок
 * и обновления состояния приложения.
 */
const handleUnsubscribeAll = () => {
  store.unsubscribeAll();
};

/**
 * Обработчик переключения статуса подписки
 *
 * @description Переключает статус подписки для конкретного сайта
 * через store и обновляет UI.
 *
 * @param {string} site - Название сайта для переключения подписки
 */
const handleToggle = (site: string) => {
  store.toggle(site);
};
</script>

<style scoped lang="scss">
.content {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fff;
  min-height: 100vh;

  &__header {
    margin-bottom: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__text {
    flex: 1;
  }

  &__title {
    font-size: 20px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 6px 0;
    line-height: 1.2;
  }

  &__subtitle {
    font-size: 13px;
    color: #64748b;
    margin: 0;
    line-height: 1.4;
  }

  &__action {
    flex-shrink: 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 40px 20px;
    color: #64748b;
    font-size: 14px;
    gap: 12px;
  }

  &__empty-spinner {
    width: 32px;
    height: 32px;
    border: 3px solid #e2e8f0;
    border-top: 3px solid #3b82f6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
}

/* Small mobile devices - 2 columns if screen is wide enough */
@media (min-width: 480px) and (max-width: 767px) {
  .content {
    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
  }
}

/* Tablet and up */
@media (min-width: 768px) {
  .content {
    padding: 24px;
    gap: 20px;

    &__header {
      flex-direction: row;
      align-items: flex-start;
      gap: 24px;
      margin-bottom: 32px;
    }

    &__title {
      font-size: 28px;
    }

    &__subtitle {
      font-size: 15px;
      padding-top: 16px;
    }

    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .content {
    padding: 32px;
    gap: 24px;

    &__title {
      font-size: 32px;
    }

    &__subtitle {
      font-size: 16px;
      padding-top: 24px;
    }

    &__grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
    }
  }
}

/* Large Desktop */
@media (min-width: 1440px) {
  .content {
    padding: 40px;

    &__grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 32px;
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
