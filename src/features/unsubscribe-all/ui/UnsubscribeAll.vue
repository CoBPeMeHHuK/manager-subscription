<script setup lang="ts">
import Modal from '@/shared/ui/Modal.vue';
import Button from '@/shared/ui/Button.vue';
import ProgressBar from '@/shared/ui/ProgressBar.vue';
import { ref } from 'vue';

// Props для получения данных снаружи
const props = defineProps<{
  fun: number;
}>();

// Эмиты для отправки событий наверх
const emit = defineEmits<{
  unsubscribeAll: [];
}>();

const open = ref(false);

function confirm() {
  emit('unsubscribeAll');
  open.value = false;
}
</script>

<template>
  <div class="unsubscribe">
    <!-- Прогресс-бар для мобильной версии -->
    <div class="unsubscribe__progress-mobile">
      <ProgressBar :value="props.fun" label="Fun Progress" />
    </div>

    <Button variant="ghost" text="Unsubscribe from all" @click="open = true" />

    <Modal :open="open" title="Are you sure" @close="open = false">
      <div class="unsubscribe__content">
        <p class="unsubscribe__text">
          Please confirm that you want to unsubscribe from all and lose
          {{ props.fun }}% fun.
        </p>
      </div>

      <template #footer>
        <Button variant="primary" text="Affirmative" @click="confirm" />
      </template>
    </Modal>
  </div>
</template>

<style lang="scss" scoped>
.unsubscribe {
  &__progress-mobile {
    display: none;
    margin-bottom: 16px;
  }

  &__button {
    padding: 8px 16px;
    background: transparent;
    border: 1px solid #b0b0b0;
    border-radius: 6px;
    color: #346df1;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;

    &:hover {
      background: #346df1;
      border: 1px solid #346df1;
      color: white;
    }

    &:active {
      transform: translateY(1px);
    }
  }

  &__content {
    .unsubscribe__text {
      margin: 0;
      color: #64748b;
      line-height: 1.5;
      font-size: 14px;
      padding-right: 40px;
    }
  }

  &__confirm {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    background: #346df1;
    color: white;

    &:hover {
      background: #2563eb;
    }

    &:active {
      transform: translateY(1px);
    }
  }
}

/* Показываем прогресс-бар только на мобильных устройствах */
@media (max-width: 767px) {
  .unsubscribe {
    &__progress-mobile {
      display: block;
    }
  }
}
</style>
