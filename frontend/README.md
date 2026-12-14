# HealthyMind — Frontend

React + TypeScript + Vite.

## Вимоги

- Node.js 22.22.1 або новіший (`node -v`)

## Запуск

```bash
cd frontend
npm ci
npm run dev
```

Застосунок відкриється на http://localhost:5173.

## Скрипти

| Команда                | Що робить                            |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | сервер для розробки                  |
| `npm run build`        | перевірка типів і збирання в `dist/` |
| `npm run lint`         | перевірка ESLint                     |
| `npm run format`       | форматування всього коду Prettier    |
| `npm run format:check` | перевірка форматування без змін      |

## Git-хуки

Хуки підключаються автоматично після `npm ci`.

- **pre-commit**: ESLint і Prettier для змінених файлів. Помилки ESLint блокують коміт, форматування виправляється автоматично.
- **pre-push**: `npm run build`. Пуш блокується, якщо є помилки типів або проєкт не збирається.

## Домовленості

- Залежності встановлюємо через `npm ci`. `npm install <пакет>` — лише коли додаємо новий пакет.
- Імпорти з `src/` пишемо через аліас: `@/components/Button` замість `../../components/Button`.
