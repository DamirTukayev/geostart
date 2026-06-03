# GeoStart 🌍

GeoStart — это современная высокопроизводительная гео-аналитическая платформа, построенная на базе монорепозитория. Платформа спроектирована для работы с картами высокого разрешения и сложными визуализациями данных.

---

## 🛠 Технологический стек

### Инфраструктура и Сборка
* **Монорепозиторий**: [pnpm workspaces](https://pnpm.io/workspaces) + [Turborepo](https://turbo.build/) для быстрой оркестрации сборки и кэширования.
* **Сборщик и сервер разработки**: [Vite](https://vitejs.dev/) — сверхбыстрый бандлер.
* **Язык**: [TypeScript](https://www.typescriptlang.org/) — строгая статическая типизация.

### Фронтенд-ядро
* **Рендеринг**: [React 19](https://react.dev/)
* **Маршрутизация**: [TanStack Router](https://tanstack.com/router) — типобезопасный роутинг.
* **Запросы и Кэширование**: [TanStack Query v5](https://tanstack.com/query) (React Query).
* **Работа с формами**: [TanStack Form](https://tanstack.com/form).
* **Валидация данных**: [Zod](https://zod.dev/) — декларативные схемы валидации.

### Управление состоянием (State Management)
* **Менеджер состояния**: [Jotai](https://jotai.org/) — минималистичное атомарное состояние для React.

### Картография и WebGL-Визуализации
* **Основа карты**: [MapLibre GL](https://maplibre.org/) — библиотека рендеринга интерактивных карт на WebGL.
* **Слои визуализации**: [Deck.gl v9](https://deck.gl/) — высокопроизводительный фреймворк визуализации больших наборов гео-данных.

### Дизайн-система и Стилизация
* **Стилизация**: [Tailwind CSS](https://tailwindcss.com/)
* **Низкоуровневые компоненты**: [Base UI](https://base-ui.com/) — доступные (a11y) компоненты без жестких стилей.
* **Иконки**: [Lucide React](https://lucide.dev/)
* **Утилиты стилей**: `clsx`, `tailwind-merge`

### Линтинг и Форматирование
* **Линтер**: [oxlint](https://github.com/oxc-project/oxc) — сверхбыстрый линтер на Rust (в 50-100 раз быстрее ESLint).
* **Форматирование**: [oxfmt](https://github.com/oxc-project/oxc) — сверхбыстрый форматировщик кода на Rust.

---

## 📂 Структура проекта

```
geostart/
├── apps/
│   ├── main/               # Главное SPA приложение (React, Vite, TanStack Router)
│   └── storybook/          # Песочница Storybook для разработки UI-компонентов
├── packages/
│   ├── api/                # Общий клиент API и Zod-схемы валидации
│   ├── map-kit/            # Пакет для работы с картами (MapLibre + Deck.gl)
│   ├── ui-kit/             # Дизайн-система и общие UI-компоненты (Base UI + Tailwind)
│   ├── icons/              # Пакет с SVG и кастомными React-иконками (Lucide)
│   ├── config-tailwind/    # Общая конфигурация Tailwind CSS
│   └── config-ts/          # Общие правила и конфигурации TypeScript (tsconfig)
├── package.json            # Корневой package.json монорепозитория
├── pnpm-workspace.yaml     # Описание воркспейсов pnpm
└── turbo.json              # Конфигурация Turborepo
```

---

## 🚀 Быстрый старт

### 1. Установка зависимостей
Для установки всех зависимостей во всех приложениях и пакетах выполните в корне:
```bash
pnpm install
```

### 2. Запуск в режиме разработки (Development)

* **Запуск главного приложения** (доступно на `http://localhost:5173`):
  ```bash
  pnpm dev:main
  ```

* **Запуск Storybook** (доступно на `http://localhost:6006`):
  ```bash
  pnpm dev:storybook
  ```

### 3. Сборка проекта (Production Build)
Сборка всех приложений и пакетов с оптимизацией ресурсов:
```bash
pnpm build
```

### 4. Проверка кода (Linting & Formatting)

* Проверить код на ошибки с помощью **oxlint**:
  ```bash
  pnpm lint
  ```

* Автоматически отформатировать весь код с помощью **oxfmt**:
  ```bash
  pnpm format
  ```

* Проверить правильность форматирования без изменения файлов:
  ```bash
  pnpm format:check
  ```
