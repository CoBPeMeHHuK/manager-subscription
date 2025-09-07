<template>
  <article
    class="subscription-item"
    role="article"
    :aria-label="`Подписка на ${item.site}`"
  >
    <Card
      :title="item.site"
      :description="item.description"
      :image="item.image || '/images/image-1.webp'"
    >
      <template #actions>
        <Button
          v-if="item.subscribed"
          variant="primary"
          size="small"
          text="✓ Subscribed"
          :aria-label="`Отписаться от ${item.site}`"
          @click="onToggle"
        />
        <Button
          v-else
          variant="secondary"
          size="small"
          text="Subscribe"
          :aria-label="`Подписаться на ${item.site}`"
          @click="onToggle"
        />
      </template>
    </Card>
  </article>
</template>

<script setup lang="ts">
import type { SiteSubscription } from '@/entities/subscription';
import { Button, Card } from '@/shared/ui';

/**
 * Props компонента карточки подписки
 */
const props = defineProps<{
  /** Данные подписки для отображения */
  item: SiteSubscription;
}>();

/**
 * События, которые компонент может эмитить
 */
const emit = defineEmits<{
  /** Событие переключения статуса подписки */
  toggle: [site: string];
}>();

/**
 * Обработчик клика по кнопке подписки
 *
 * @description Отправляет событие toggle с названием сайта наверх,
 * чтобы родительский компонент мог обработать изменение статуса подписки.
 */
function onToggle() {
  emit('toggle', props.item.site);
}
</script>
