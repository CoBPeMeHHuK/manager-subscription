export interface SiteSubscription {
  /** Название сайта или сервиса */
  site: string;

  /** Описание сервиса (опционально) */
  description?: string;

  /** URL изображения логотипа (опционально) */
  image?: string;

  /** Статус подписки - активна ли подписка */
  subscribed: boolean;
}
