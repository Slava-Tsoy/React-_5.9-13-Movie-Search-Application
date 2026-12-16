# Movie Search App 🎬

Веб-приложение для поиска и просмотра информации о фильмах на базе [The Movie Database (TMDB) API](https://themoviedb.org).

## 🛠 Стек технологий

- **Фреймворк:** Next.js (App Router)
- **Язык:** TypeScript
- **Стилизация и UI:** Tailwind CSS, Ant Design
- **Работа с данными:** TMDB REST API

## ✨ Основной функционал

- Поиск фильмов по названию в реальном времени / по запросу.
- Отображение карточек фильмов с постерами, рейтингом, датой релиза и кратким описанием.
- Адаптивная верстка для десктопных и мобильных устройств.
- Обработка состояний загрузки и ошибок при запросах к API.

## 🚀 Запуск проекта локально

### 1. Клонируйте репозиторий

```bash
git clone <https://github.com/Slava-Tsoy/React-_5.9-13-Movie-Search-Application.git>
cd <movie-search-app>
```

### 2. Установите зависимости

```bash
npm install
```

### 3. Настройте переменные окружения

Создайте файл `.env.local` в корне проекта (на основе шаблона `.env.example`):

```bash
cp .env.example .env.local
```

Откройте `.env.local` и вставьте ваш API-ключ от TMDB:

```env
TMDB_API_KEY=ваш_ключ_от_tmdb
```

_(Если вы используете клиентские запросы, проверьте, не требуется ли префикс `NEXT_PUBLIC_`, указанный в `.env.example`)._

### 4. Запустите сервер разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере, чтобы увидеть результат.

## 📁 Структура проекта

```text
├── app/                                  # Маршрутизация Next.js App Router
│   ├── api/                              # Серверные HTTP-эндпоинты
│   │   ├── genres/
│   │   │   └── route.ts                  # GET /api/genres
│   │   ├── guest-session/
│   │   │   └── route.ts                  # GET /api/guest-session
│   │   └── rate-movie/
│   │       └── route.ts                  # POST /api/rate-movie
│   ├── error.tsx                         # Глобальный перехватчик ошибок (Alert из Antd)
│   ├── globals.css                       # Глобальные стили и настройки Tailwind CSS
│   ├── layout.tsx                        # Корневой макет (AntdRegistry, ConfigProvider, Провайдеры, OfflineBanner)
│   ├── loading.tsx                       # Индикатор загрузки для Suspense (Spin из Antd)
│   └── page.tsx                          # Главная страница (MoviesTabs, SearchInput, Suspense)
│
├── modules/                              # Бизнес-логика и UI конкретных доменов
│   └── movies/                           # Модуль работы с фильмами (TMDB API)
│       ├── api/                          # Серверные функции запросов к TMDB
│       │   ├── config.ts                 # Константы (BASE_URL, IMG_URL, API_KEY)
│       │   ├── createGuestSession.ts     # Запрос новой гостевой сессии
│       │   ├── getGenres.ts              # Запрос и объединение RU/EN жанров
│       │   └── getMovieRate.ts           # Отправка и удаление оценки фильма
│       ├── components/                   # Компоненты модуля фильмов
│       │   ├── MovieCard/                # Составная карточка фильма и её подкомпоненты
│       │   │   ├── Genres.tsx            # Бейджи жанров (читают GenresContext)
│       │   │   ├── MovieCard.tsx         # Основная разметка карточки
│       │   │   ├── Poster.tsx            # Постер с увеличением в Modal при клике
│       │   │   ├── MovieRate.tsx         # Звёздный рейтинг (Rate из Antd)
│       │   │   ├── Overview.tsx          # Описание с обрезкой текста и опцией прокрутки
│       │   │   ├── ReleaseDate.tsx       # Форматирование даты релиза (date-fns)
│       │   │   ├── Title.tsx             # Заголовок фильма в карточке
│       │   │   ├── VoteBadge.tsx         # Цветной круг среднего рейтинга
│       │   │   └── index.ts              # Реэкспорт MovieCard
│       │   ├── MovieList.tsx             # Сетка карточек фильмов
│       │   ├── MoviesData.tsx            # Серверный компонент загрузки поиска + оценок
│       │   ├── RatedMoviesData.tsx       # Серверный компонент загрузки оценённых фильмов
│       │   ├── MoviesPagination.tsx      # Серверная пагинация через URL (?page=)
│       │   ├── MoviesTabs.tsx            # Вкладки Search и Rated (?tab=)
│       │   └── SearchInput.tsx           # Поле поиска с debounce из lodash
│       └── providers/                    # Клиентские React-провайдеры контекста
│           ├── GenresProvider.tsx        # Контекст словаря жанров
│           └── GuestSessionProvider.tsx  # Контекст и инициализация гостевой сессии
│
├── shared/                               # Переиспользуемый код, не привязанный к фильмам
│   ├── components/                       # Общие UI-компоненты
│   │   └── OfflineBanner.tsx             # Клиентский индикатор потери сети
│   └── utils/                            # Вспомогательные чистые функции
│       ├── toCleanSlug.ts                # Формирование чистого URL-слага из строки
│       └── truncateText.ts               # Обрезка текста без разрыва слов
│
├── public/                               # Статические файлы
│   └── no-poster.jpg                     # Локальная заглушка для фильмов без обложки
│
├── .env.local                            # Секретные переменные окружения (API_KEY)
└── next.config.ts                        # Конфигурация Next.js
```
