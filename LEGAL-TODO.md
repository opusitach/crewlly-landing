# Юридические тексты: что заполнить перед запуском

Пока в текстах остаются плейсхолдеры `[ВЕРХНИЙ РЕГИСТР В СКОБКАХ]`, `next build` падает со списком
незаполненных мест (`lib/legal/placeholders.ts`). Для непубличного превью: `ALLOW_LEGAL_PLACEHOLDERS=1 npm run build`.
В `npm run dev` плейсхолдеры подсвечены на страницах.

## Реквизиты — `lib/site.ts`
- [ ] `[NÁZEV SPOLEČNOSTI]` — полное название (футер, политика, таблица cookies)
- [ ] `[IČO]`
- [ ] `[ADRESA SÍDLA]`
- [ ] `[TELEFON]` — телефон оператора для вопросов о данных
- [ ] Проверить e-mail `crewllyy@gmail.com` — он указан как контакт оператора и для реализации прав субъектов

## Даты — `lib/legal/config.ts`
- [ ] `PRIVACY_POLICY_UPDATED`, `COOKIES_POLICY_UPDATED` — `[DATUM]`

## Политика конфиденциальности — `content/legal/privacy-policy.ts`
- [ ] `[SKUTEČNĚ ZPRACOVÁVANÉ TECHNICKÉ ÚDAJE]` — какие технические данные пишет хостинг (IP-адреса в логах сервера и т.п.) и сколько хранит
- [ ] `[SPECIFIKACE OPRÁVNĚNÉHO ZÁJMU]` — например «ochraně webových stránek před zneužitím a spamem a zajištění jejich provozu»
- [ ] `[DOBA UCHOVÁVÁNÍ NEBO KRITÉRIA PRO JEJÍ URČENÍ]` — срок хранения заявок; по нему же чистить строки в Google Таблице и сообщения в Telegram. Для бизнеса лучше таблица в Google Workspace (у него есть договор об обработке данных), а не в личном Gmail
- [ ] `[SEZNAM SKUTEČNÝCH PŘÍJEMCŮ]` — хостинг, Telegram (заявки приходят в бота: имя, заведение, телефон, e-mail — `lib/telegram.ts`), Google (заявки хранятся в Google Таблице — `scripts/google-sheets/`), куда уходит `LEAD_WEBHOOK_URL` (CRM / Make / Zapier / Slack), e-mail-сервис и т.д.; ненужные категории в списке выше удалить
- [ ] Раздел 7 — передаются ли данные за пределы ЕЭЗ (часто да: Vercel, Zapier, Slack, Gmail, Google Таблицы — США; Telegram — серверы вне ЕС, у Telegram нет DPA/SCC для ботов) и на каком основании (EU-US Data Privacy Framework, SCC). Если это проблема — заявки можно слать в бота без телефона, а полные данные хранить в CRM
- [ ] Раздел 10 — автоматизированные решения/профилирование (обычно «Nedochází k automatizovanému rozhodování ani profilování.»)
- [ ] Раздел 11 — контакты DPO (pověřenec) или фраза, что он не назначен

## Cookies — `content/legal/cookies.ts`
- [ ] Строка таблицы `[NÁZEV COOKIE NASTAVOVANÉ HOSTINGEM …]` — проверить в DevTools на production-домене, ставит ли хостинг/CDN свои cookies. Если нет — удалить строку (страница сама покажет «не используем cookies»)

## Если подключаете аналитику / рекламу / пиксели
1. `lib/legal/config.ts` → `optionalCategories = ["analytics"]` (и/или `"marketing"`, `"functional"`) — появятся баннер и ссылка «Nastavení cookies» в футере.
2. Скрипт грузить только внутри `<ConsentGate category="analytics">…</ConsentGate>` (`components/ConsentGate.tsx`).
3. Его cookies / ключи localStorage добавить в `cookies` в `content/legal/cookies.ts` (имя с `*` = префикс — удаляются при отзыве согласия).
4. Увеличить `CONSENT_VERSION`, обновить даты и разделы 3/6/7 политики.

## Рассылка
Форма собирает e-mail, но только чтобы ответить на заявку — для рассылок он без согласия использоваться не может, поэтому галочка согласия не показывается.
Если начнёте слать маркетинговые письма — `marketingEmailsOptIn = true` в `lib/legal/config.ts`.
