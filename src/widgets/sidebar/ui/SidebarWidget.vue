<template>
  <aside class="sidebar">
    <div class="sidebar__content">
      <div class="sidebar__brand">
        <img
          class="sidebar__logo"
          src="/logo/logo.webp"
          alt="Entertain Me More"
          loading="eager"
        />
      </div>

      <div class="sidebar__question">
        <p>
          How much fun
          <br />
          do you want in your life?
        </p>
      </div>

      <div class="sidebar__info">
        <!-- Email -->
        <div class="sidebar__email">
          <p>harry.simon@yahoo.com</p>
        </div>

        <SidebarFunMeter :value="fun" :enabled="onCount" :total="total" />

        <!-- Ссылка -->
        <div class="sidebar__upgrade">
          <a href="#" class="sidebar__link">Subscribe</a>
          <span>to all our fun sites to upgrade your fun progress.</span>
        </div>
      </div>
    </div>

    <div class="sidebar__contact">
      <div class="contact">
        <p class="contact__company">EntertainMeMore</p>
        <p class="contact__address">
          11807 Westheimer 550 PMB617
          <br />
          Houston, TX 77077
        </p>
        <p class="contact__email">contact@entertainmemore.com</p>
        <a href="#" class="contact__privacy">Privacy Policy</a>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useSubsStore } from '@/entities/subscription/model/store';
import SidebarFunMeter from '@/widgets/sidebar/ui/SidebarFunMeter.vue';

const { fun, onCount, total } = storeToRefs(useSubsStore());
</script>

<style scoped lang="scss">
.sidebar {
  background: #f1f5f9;
  padding: 16px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &__content {
    gap: 32px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__brand {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__logo {
    display: block;
    width: 100%;
    height: auto;
    max-width: 200px;
  }

  &__question p {
    font-size: 14px;
    color: #475569;
    margin: 0;
    line-height: 1.4;
  }

  &__email p {
    font-size: 12px;
    color: #64748b;
    margin: 0;
  }

  &__upgrade {
    font-size: 11px;
    color: #64748b;
    line-height: 1.4;
  }

  &__link {
    font-size: 11px;
    color: #3b82f6;
    text-decoration: none;
    line-height: 1.4;

    &:hover {
      text-decoration: underline;
    }
  }

  &__contact {
    margin-top: auto;
  }
}

.contact {
  font-size: 11px;
  color: #64748b;
  line-height: 1.4;

  &__company {
    font-weight: 600;
    color: #475569;
    margin: 0 0 4px;
  }

  &__privacy {
    color: #3b82f6;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

/* Tablet and up */
@media (min-width: 768px) {
  .sidebar {
    padding: 24px;

    &__content {
      gap: 48px;
    }

    &__info {
      gap: 16px;
    }

    &__brand {
      gap: 24px;
    }

    &__logo {
      max-width: 100%;
    }

    &__question p {
      font-size: 16px;
    }

    &__email p {
      font-size: 14px;
    }

    &__upgrade {
      font-size: 12px;
    }

    &__link {
      font-size: 12px;
    }
  }

  .contact {
    font-size: 12px;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .sidebar {
    padding: 32px;

    &__content {
      gap: 56px;
    }
  }
}

/* Large Desktop */
@media (min-width: 1440px) {
  .sidebar {
    padding: 48px;

    &__content {
      gap: 64px;
    }
  }
}
</style>
