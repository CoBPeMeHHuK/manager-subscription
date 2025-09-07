<template>
  <main
    class="subscriptions-page"
    role="main"
    aria-label="Управление подписками"
  >
    <div class="subscriptions-page__layout">
      <aside
        class="subscriptions-page__sidebar"
        role="complementary"
        aria-label="Боковая панель"
      >
        <SidebarWidget />
      </aside>
      <section
        class="subscriptions-page__content"
        role="region"
        aria-label="Список подписок"
      >
        <SubscriptionsContentWidget />
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useSubsStore } from '@/entities/subscription';
import { SidebarWidget } from '@/widgets/sidebar';
import { SubscriptionsContentWidget } from '@/widgets/subscriptions';

/**
 * Подключение к store и инициализация данных
 */
const store = useSubsStore();

/**
 * Загружает данные подписок при монтировании компонента
 *
 * @description Вызывается автоматически при создании компонента.
 * Загружает подписки из кэша или API и инициализирует состояние приложения.
 */
onMounted(() => {
  store.load();
});
</script>

<style scoped lang="scss">
.subscriptions-page {
  background: #f8fafc;

  &__layout {
    display: grid;
    grid-template-columns: 1fr;
  }

  &__sidebar {
    display: none;
  }

  &__content {
    width: 100%;
  }
}

/* Tablet and up */
@media (min-width: 768px) {
  .subscriptions-page {
    &__layout {
      grid-template-columns: 280px 1fr;
    }

    &__sidebar {
      display: block;
    }
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .subscriptions-page {
    &__layout {
      grid-template-columns: 320px 1fr;
    }
  }
}

/* Large Desktop */
@media (min-width: 1440px) {
  .subscriptions-page {
    &__layout {
      grid-template-columns: 360px 1fr;
    }
  }
}
</style>
