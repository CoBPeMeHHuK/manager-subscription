<template>
  <div class="app">
    <SubscriptionsPage />

    <!-- Глобальный попап с разницей FUN -->
    <FunDifferencePopup
      :difference="popupDifference"
      :visible="popupVisible"
      @hide="hidePopup"
    />
  </div>
</template>

<script setup lang="ts">
import { SubscriptionsPage } from '@/pages/subscriptions';
import { FunDifferencePopup } from '@/shared/ui';
import { storeToRefs } from 'pinia';
import { useSubsStore } from '@/entities/subscription';

// Используем состояние попапа из store
const store = useSubsStore();
const { popupVisible, popupDifference } = storeToRefs(store);
const { hidePopup } = store;
</script>

<style scoped>
.app {
  min-height: 100vh;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
</style>
