import type { SiteSubscription } from './types';

export type { SiteSubscription };

export const subscriptionsApi = {
  async getSubscriptions(): Promise<SiteSubscription[]> {
    // Имитируем задержку сети
    await new Promise(resolve => globalThis.setTimeout(resolve, 100));

    // Загружаем данные из JSON файла
    const response = await fetch('/subscribe.json');
    const data: SiteSubscription[] = await response.json();

    return data;
  },
};
