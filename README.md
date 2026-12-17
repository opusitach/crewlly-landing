# Crewlly – landing page (CZ)

Next.js (App Router) версия лендинга из Claude Design.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Docker

Сайт и API (`/api/lead`) — одно Next.js-приложение, поэтому это один контейнер (`output: "standalone"`).

```bash
cp .env.example .env            # TELEGRAM_*, LEAD_WEBHOOK_URL и т.д.
docker compose up -d --build    # http://127.0.0.1:3100
```

- Секреты в образ не попадают (`.dockerignore`), их передаёт `env_file: .env` при запуске
- Пока в юр. текстах есть плейсхолдеры, сборка падает: для превью `ALLOW_LEGAL_PLACEHOLDERS=1` в `.env`
- Порт открыт только на `127.0.0.1` (меняется через `WEB_PORT`): наружу сайт отдаёт Caddy на VPS, `reverse_proxy landing:3000` (контейнер в общей Docker-сети `app_net`)

## Структура

- `app/page.tsx` — главная, собрана из секций в `components/`
- `app/globals.css` — все стили (токены цветов в `:root`)
- `lib/site.ts` — e-mail, реквизиты, срок триала, цена (сейчас плейсхолдеры `[...]` из макета)
- `app/api/lead/route.ts` — приём заявок из формы. Если задать `LEAD_WEBHOOK_URL` в `.env.local`,
  заявка уйдёт POST-запросом туда (CRM, Make/Zapier, Slack); иначе пишется в лог сервера
- `content/legal/` — тексты «Zásady ochrany osobních údajů» (`/privacy-policy`) и «Zásady používání cookies» (`/cookies`), таблица cookies
- `lib/legal/config.ts` — какие необязательные cookies используются; пусто → баннера нет. `components/CookieBanner.tsx` + `components/ConsentGate.tsx` включаются автоматически, когда категории появятся
- `LEGAL-TODO.md` — что заполнить; `next build` падает, пока в юр. текстах есть `[ПЛЕЙСХОЛДЕРЫ]` (`ALLOW_LEGAL_PLACEHOLDERS=1` для превью)
- `components/MobileCtaBar.tsx` — нижняя панель «Vyzkoušet zdarma» на телефонах после первого экрана
- `/ochrana-osobnich-udaju` → 308-редирект на `/privacy-policy` (`next.config.ts`)

## TODO по контенту

- Реквизиты и юр. тексты — см. `LEGAL-TODO.md`
- Скриншоты приложения в секции «Funkce»: положить в `public/screens/` и указать `image` в `components/FeatureShowcase.tsx` (они листаются в закреплённом телефоне `components/ui/container-scroll-animation.tsx`)
