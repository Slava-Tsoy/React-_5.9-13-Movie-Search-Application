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
│   ├── genre/
│   │   └── [slug]/
│   │       └── page.tsx                  # Страница фильмов выбранного жанра (/genre/16-animation)
│   ├── movie/
│   │   └── [slug]/
│   │       └── page.tsx                  # Страница подробного описания фильма (/movie/122-...)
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
│       │   ├── getMovieDetails.ts        # Запрос деталей фильма и личной оценки (/account_states)
│       │   ├── getMovieRate.ts           # Отправка и удаление оценки фильма (бывший rateMovie.ts)
│       │   ├── getMoviesByGenre.ts       # Запрос фильмов по ID жанра (/discover/movie)
│       │   └── getRatedMoviesMap.ts      # Загрузка всех страниц оценённых фильмов в Map
│       ├── components/                   # Компоненты модуля фильмов
│       │   ├── MovieCard/                # Составная карточка фильма и её подкомпоненты
│       │   │   ├── Genres.tsx            # Бейджи жанров со ссылками на /genre/[slug]
│       │   │   ├── MovieCard.tsx         # Основная разметка карточки
│       │   │   ├── MovieRate.tsx         # Звёздный рейтинг (Rate из Antd)
│       │   │   ├── Overview.tsx          # Описание с обрезкой текста и опцией прокрутки
│       │   │   ├── Poster.tsx            # Постер с увеличением в Modal при клике
│       │   │   ├── ReleaseDate.tsx       # Форматирование даты релиза (date-fns)
│       │   │   ├── Title.tsx             # Заголовок фильма со ссылкой на /movie/[slug]
│       │   │   ├── VoteBadge.tsx         # Цветной круг среднего рейтинга
│       │   │   └── index.ts              # Реэкспорт MovieCard
│       │   ├── MovieDetails/             # Составные компоненты страницы подробного описания фильма
│       │   │   ├── DetailsGenres.tsx     # Жанры фильма на странице деталей
│       │   │   ├── DetailsHeader.tsx     # Шапка страницы фильма
│       │   │   ├── DetailsMeta.tsx       # Метаданные фильма (дата выхода, длительность, страны)
│       │   │   ├── DetailsMovieRate.tsx  # Звёздный рейтинг фильма на детальной странице
│       │   │   ├── DetailsPoster.tsx     # Крупный постер фильма на детальной странице
│       │   │   ├── DetailsVoteBadge.tsx  # Бейдж среднего рейтинга на детальной странице
│       │   │   ├── MovieDetailsContent.tsx # Основной серверный компонент деталей фильма
│       │   │   └── index.ts              # Реэкспорт MovieDetailsContent
│       │   ├── BackButton.tsx            # Кнопка возврата назад для страниц жанров и деталей фильма
│       │   ├── GenreMoviesData.tsx       # Серверный контент страницы жанра
│       │   ├── MovieList.tsx             # Сетка карточек фильмов
│       │   ├── MoviesData.tsx            # Серверный компонент загрузки поиска + оценок
│       │   ├── MoviesPagination.tsx      # Серверная пагинация через URL (?page=)
│       │   ├── MoviesTabs.tsx            # Вкладки Search и Rated (?tab=)
│       │   ├── RatedMoviesData.tsx       # Серверный компонент загрузки оценённых фильмов
│       │   └── SearchInput.tsx           # Поле поиска с debounce из lodash
│       └── providers/                    # Клиентские React-провайдеры контекста
│           ├── GenresProvider.tsx        # Контекст словаря жанров (с initialGenres с сервера)
│           └── GuestSessionProvider.tsx  # Контекст и инициализация гостевой сессии
│
├── shared/                               # Переиспользуемый код, не привязанный к фильмам
│   ├── components/                       # Общие UI-компоненты
│   │   └── OfflineBanner.tsx             # Клиентский индикатор потери сети
│   └── utils/                            # Вспомогательные чистые функции
│       ├── toCapitalize.ts               # Приведение первой буквы строки к верхнему регистру
│       ├── toCleanSlug.ts                # Формирование чистого URL-слага из строки
│       ├── toSplitSlug.ts                # Разбор URL-слага на ID и текстовую часть
│       └── truncateText.ts               # Обрезка текста без разрыва слов
│
├── public/                               # Статические файлы
│   └── no-poster.png                     # Локальная заглушка для фильмов без обложки
│
├── .env.local                            # Секретные переменные окружения (API_KEY)
└── next.config.ts                        # Конфигурация Next.js

```
