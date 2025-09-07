<template>
  <!-- Блок: modal - модальное окно -->
  <div v-show="open" class="modal" @click="onBackdrop">
    <!-- Элемент: overlay - фон модального окна -->
    <div class="modal__overlay" @click.stop>
      <!-- Элемент: dialog - само модальное окно -->
      <div class="modal__dialog" role="dialog" aria-modal="true">
        <!-- Элемент: header - заголовок модального окна -->
        <header class="modal__header">
          <h2 class="modal__title">{{ title }}</h2>
          <button
            class="modal__close"
            aria-label="Close"
            @click="$emit('close')"
          >
            ✕
          </button>
        </header>

        <!-- Элемент: content - содержимое модального окна -->
        <div class="modal__content">
          <slot />
        </div>

        <!-- Элемент: footer - футер модального окна -->
        <footer class="modal__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { open, title } = defineProps<{ open: boolean; title?: string }>();
const emit = defineEmits<{ (e: 'close'): void }>();
const onBackdrop = () => emit('close');
</script>

<style lang="scss" scoped>
// Блок: modal - модальное окно
.modal {
  position: fixed;
  inset: 0; // растягиваем на весь экран
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  z-index: 1000;

  &__overlay {
    width: 100%;
    max-width: 400px;
  }

  &__dialog {
    background: white;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }

  &__header {
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__title {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0;
  }

  &__close {
    background: none;
    border: none;
    font-size: 18px;
    color: #64748b;
    cursor: pointer;
    padding: 0;
    margin: 0;
    line-height: 1;
    font-family: inherit;
    outline: none;

    &:hover {
      color: #374151;
    }

    &:focus {
      outline: none;
    }
  }

  &__content {
    margin-bottom: 20px;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
}

/* Tablet and up */
@media (min-width: 768px) {
  .modal {
    padding: 20px;

    &__overlay {
      max-width: 480px;
    }

    &__dialog {
      border-radius: 12px;
      padding: 24px;
    }

    &__header {
      margin-bottom: 16px;
    }

    &__title {
      font-size: 18px;
    }

    &__close {
      font-size: 18px;
    }

    &__content {
      margin-bottom: 24px;
    }
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .modal {
    &__overlay {
      max-width: 512px;
    }
  }
}
</style>
