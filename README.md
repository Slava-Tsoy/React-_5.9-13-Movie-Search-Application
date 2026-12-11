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
movie-search-app/
	app/
		layout.tsx            # Общий каркас (шрифты, шапка, провайдеры)
		page.tsx              # Главная страница: читает searchParams и рендерит выдачу
		loading.tsx           # Скелетоны карточек при первичной загрузке
		error.tsx             # Обработка ошибок API
	modules/
		movies/               # Всё, что касается фильмов
			api/              # Запросы к TMDB / Кинопоиску (серверные функции + маппинг данных)
			components/       # MovieCard, MovieList, SearchBar, Pagination
			constants/        # Константы
	shared/
		components/           # OfflineBanner
		utils/                # Утилиты
```
