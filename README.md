# 🚀 Инструкции по развертыванию

## Локальная разработка

### 1. Первоначальная настройка

```bash
# Клонирование репозитория
git clone <repository-url>
cd subscriptions-manager

# Установка зависимостей
npm install

# Проверка установки
npm run type-check
npm run lint
npm run test:run
```

### 2. Запуск в режиме разработки

```bash
# Запуск dev сервера
npm run dev

# Открыть в браузере
open http://localhost:5173
```

### 3. Проверка работоспособности

```bash
# Все тесты должны проходить
npm run test:run

# Линт без ошибок
npm run lint

# Сборка без ошибок
npm run build
```

## Продакшен развертывание

### 1. Подготовка к сборке

```bash
# Очистка кэша
npm run build -- --force

# Проверка размера сборки
npm run build
ls -la dist/
```