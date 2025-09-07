import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useSubsStore } from '@/entities/subscription/model/store';

// Моковые данные для тестов
const mockSubscriptions = [
  {
    site: 'Test Service 1',
    description: 'Test description 1',
    image: '/images/image-1.webp',
    subscribed: true,
  },
  {
    site: 'Test Service 2',
    description: 'Test description 2',
    image: '/images/image-2.webp',
    subscribed: false,
  },
];

describe('Subscriptions Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());

    // Мокаем fetch для тестов
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockSubscriptions),
    });
  });

  it('should load and toggle subscriptions', async () => {
    const store = useSubsStore();
    await store.load();

    expect(store.items.length).toBeGreaterThan(0);

    const firstItem = store.items[0];
    const initialSubscribed = firstItem.subscribed;
    store.toggle(firstItem.site);

    expect(store.items[0].subscribed).toBe(!initialSubscribed);
  });

  it('should unsubscribe from all subscriptions', async () => {
    const store = useSubsStore();
    await store.load();

    // Убедимся, что есть подписки
    expect(store.items.length).toBeGreaterThan(0);

    store.unsubscribeAll();

    // Проверим, что все подписки отключены
    expect(store.items.every(sub => !sub.subscribed)).toBe(true);
  });
});
