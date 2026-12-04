# Сайт скрипачки

Визитка, афиша концертов, видео, галерея и запись на уроки. Русский и английский.

- Дизайн: [`docs/prototype/index.html`](docs/prototype/index.html) — утверждённый прототип
- План и статус: [`docs/plan.md`](docs/plan.md)
- Что запросить у заказчика: [`docs/content-checklist.md`](docs/content-checklist.md)
- Таблица концертов: [`docs/concerts-sheet.md`](docs/concerts-sheet.md)

## Стек

- [Astro](https://astro.build) 7 — статическая сборка, i18n (`/` — RU, `/en/` — EN), sitemap
- Шрифты Prata и Golos Text — локально через Fontsource
- Хостинг — **GitHub Pages** (бесплатно, только статика, без серверного кода)
- Концерты — опубликованная Google Таблица: вшиваются при сборке и обновляются в браузере
- Запись на уроки — через WhatsApp и Telegram с готовым текстом, сайт данные не собирает
- Аналитика — Яндекс.Вебмастер, Google Search Console, Яндекс.Бизнес (без счётчиков на сайте)
- GitHub Actions — сборка и деплой на Pages

## Запуск

Нужен Node.js 22.23+ (см. `.nvmrc`).

```bash
npm install
npm run dev      # http://127.0.0.1:4321
npm run build    # сборка в dist/
npm run preview  # просмотр собранного сайта
```

Переменные окружения — в `.env` (образец: `.env.example`).

Сборка «как на GitHub Pages без своего домена» (с префиксом `/site/`):

```bash
SITE_URL=https://login.github.io BASE_PATH=/site npm run build
```

В Git Bash на Windows перед командой добавьте `MSYS_NO_PATHCONV=1`, иначе `/site` превратится в путь Windows.

## Структура

```
src/
  components/      блоки страницы (Hero, About, Concerts, Media, Gallery, Lessons, BookingForm, Reviews, Organizers)
  data/            содержимое сайта в JSON, поля на двух языках { "ru": …, "en": … }
  i18n/ui.ts       тексты интерфейса и помощники для языков
  layouts/         общий <head>, шапка, подвал
  lib/             концерты (загрузка и разбор CSV), галерея, видео, url.ts — префикс адреса
  pages/           маршруты: /, /en/, /privacy, /en/privacy, 404, robots.txt
  styles/          дизайн-токены и базовые стили
  assets/          исходные фото (Astro сожмёт их сам)
public/
  files/           PDF: пресс-кит, репертуар
docs/              план, чек-листы, прототип, тестовая таблица концертов
```

Все внутренние ссылки строятся через `localizePath()` / `withBase()` — так сайт работает
и по адресу `login.github.io/site/`, и на своём домене. Не пишите в коде пути вида `href="/…"` напрямую.

## Где что менять

| Что | Файл |
|---|---|
| Имя, контакты, соцсети, SEO-описание | `src/data/site.json` |
| Биография и цифры | `src/data/about.json` |
| Аудитории, цены, варианты для записи | `src/data/lessons.json` |
| Видео | `src/data/videos.json` |
| Фото галереи | `src/assets/gallery/` + `src/data/gallery.json` |
| Отзывы | `src/data/reviews.json` |
| Тексты кнопок и меню | `src/i18n/ui.ts` |
| Концерты | Google Таблица (не в коде) |
| Страница концертов: заголовок, описание, вступление | `src/data/concerts-page.json` |
| Концертные программы и репертуар | `src/data/repertoire.json` (пусто — раздел скрыт) |

## Деплой на GitHub Pages

1. Репозиторий на GitHub — **публичный** (на бесплатном тарифе Pages работает только с публичными).
2. **Settings → Pages → Source: GitHub Actions.**
3. **Settings → Secrets and variables → Actions → Variables:** `CONCERTS_CSV_URL` — ссылка на опубликованную таблицу.
4. Пуш в `main` → сборка → публикация. Сайт будет по адресу `https://<логин>.github.io/<репозиторий>/`.
   Плюс ночная пересборка (03:00 МСК) и кнопка **Actions → Build and deploy → Run workflow**.

Адрес и префикс сборка получает сама (`actions/configure-pages`), вручную ничего задавать не нужно.

### Свой домен

1. **Settings → Pages → Custom domain** — вписать домен (например, `shpagina.ru`).
2. У регистратора — DNS-записи:
   - для `shpagina.ru`: A-записи `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   - для `www.shpagina.ru`: CNAME на `<логин>.github.io`.
3. Дождаться обновления DNS, включить **Enforce HTTPS**.
4. Подтвердить домен в настройках аккаунта: **Settings → Pages → Verified domains**.
5. Пересобрать сайт (Run workflow) — ссылки станут от корня домена.

### Тестовый сайт

Чтобы посмотреть изменения до публикации, работа ведётся в отдельной ветке. Пуш в любую ветку, кроме `main`,
собирает её и выкладывает на `https://<логин>.github.io/violsite-staging/` (workflow `staging.yml`).
На тестовом сайте всегда последняя запушенная ветка; любую другую можно выложить вручную:
**Actions → Build and deploy test site → Run workflow** → выбрать ветку. Живой сайт собирается только из `main`.
Тестовая сборка закрыта от поисковиков (`noindex`, `robots.txt: Disallow: /`) и помечена красной плашкой.

Настройка (один раз):
1. Создать **публичный** репозиторий `violsite-staging` с README (чтобы в нём была хотя бы одна ветка).
2. Токен: **Settings аккаунта → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   Repository access — **Only select repositories** → `violsite-staging`; Permissions → **Contents: Read and write**.
3. В репозитории `violsite`: **Settings → Secrets and variables → Actions → New repository secret**,
   имя `STAGING_TOKEN`, значение — токен.
4. Запушить любую ветку (или Run workflow). После первой выкладки в `violsite-staging`:
   **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.

Пока секрета нет, workflow ничего не выкладывает и не падает. У токена есть срок действия — когда истечёт,
выпустить новый и обновить секрет.

### Если GitHub Pages плохо открывается в России

Сайт полностью статический: папку `dist/` можно выложить на любой хостинг (Beget, Timeweb и т.п.)
без изменений в коде. Тогда в workflow нужно заменить шаги публикации на загрузку по SFTP/rsync.
