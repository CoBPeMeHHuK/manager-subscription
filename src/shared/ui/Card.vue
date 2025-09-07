<template>
  <div class="card" :aria-label="title">
    <!-- Изображение -->
    <div v-if="image" class="card__image">
      <img
        :src="image"
        :alt="title"
        loading="lazy"
        decoding="async"
        @error="handleImageError"
      />
    </div>

    <!-- Контент карточки -->
    <div v-if="title || description" class="card__content">
      <!-- Заголовок -->
      <h3 v-if="title" class="card__title">{{ title }}</h3>

      <!-- Описание -->
      <p v-if="description" class="card__description">
        {{ description }}
      </p>
    </div>

    <!-- Действия -->
    <div v-if="$slots.actions" class="card__action">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  description?: string;
  image?: string;
}>();

// Обработка ошибок загрузки изображений
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.src = '/images/image-1.webp'; // Fallback изображение
};
</script>

<style scoped>
.card {
  background: white;
  padding: 12px;
  gap: 10px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card__image {
  width: 100%;
  height: 80px;
  overflow: hidden;
  background: #f3f4f6;
  border: 1px solid rgb(244, 244, 244);
  border-radius: 4px;
}

.card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.card__image:hover img {
  transform: scale(1.05);
}

.card__content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card__title {
  font-size: 13px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  line-height: 1.3;
}

.card__description {
  font-size: 11px;
  min-height: auto;
  color: #6b7280;
  margin: 0;
  line-height: 1.4;
  flex: 1;
  margin-top: 2px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-clamp: 2;
}

.card__action {
  margin-top: 8px;
}

/* Responsive styles */
@media (min-width: 480px) and (max-width: 767px) {
  .card {
    padding: 10px;
    gap: 10px;
  }

  .card__image {
    height: 70px;
  }

  .card__title {
    font-size: 12px;
  }

  .card__description {
    min-height: auto;
    font-size: 10px;
    margin-top: 2px;
  }
}

@media (min-width: 768px) {
  .card {
    padding: 20px;
    gap: 20px;
    border-radius: 10px;
  }

  .card__image {
    height: 100px;
    border-radius: 8px;
  }

  .card__title {
    font-size: 15px;
  }

  .card__description {
    min-height: 40px;
    font-size: 13px;
    margin-top: 4px;
  }

  .card__action {
    margin-top: 12px;
  }
}

@media (min-width: 1024px) {
  .card {
    padding: 24px;
    gap: 24px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .card:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }

  .card__image {
    height: 120px;
  }

  .card__title {
    font-size: 16px;
  }

  .card__description {
    min-height: 40px;
    font-size: 14px;
    margin-top: 6px;
  }
}

@media (min-width: 1440px) {
  .card {
    padding: 28px;
    gap: 28px;
  }

  .card__image {
    height: 140px;
  }

  .card__title {
    font-size: 17px;
  }

  .card__description {
    min-height: 40px;
    font-size: 15px;
    margin-top: 6px;
  }
}
</style>
