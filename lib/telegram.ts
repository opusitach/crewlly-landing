// Lead notifications to a Telegram bot.
// Configure in .env.local (locally) and in the hosting's environment variables (production):
//   TELEGRAM_BOT_TOKEN — token from @BotFather, e.g. 123456789:AA...
//   TELEGRAM_CHAT_ID   — where to send: your chat id, a group id (negative, e.g. -1001234567890),
//                        or several ids separated by commas.
// `npm run telegram:check` finds your chat id and sends a test message (see scripts/telegram-check.mjs).

export type LeadNotification = {
  name: string;
  venue: string;
  phone: string;
  email: string;
  role: string;
  teamSize: string;
  locale: string;
  marketingConsentAt?: string;
  createdAt: string;
};

const LOCALE_LABEL: Record<string, string> = { cs: "CS", en: "EN", ru: "RU" };

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function telegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatIds = (process.env.TELEGRAM_CHAT_ID ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return token && chatIds.length ? { token, chatIds } : null;
}

function formatLead(lead: LeadNotification): string {
  const time = new Date(lead.createdAt).toLocaleString("ru-RU", { timeZone: "Europe/Prague" });
  const tel = lead.phone.replace(/[^\d+]/g, "");
  const rows = [
    "<b>Новая заявка с сайта</b>",
    "",
    `- <b>Имя:</b> ${escapeHtml(lead.name)}`,
    `- <b>Заведение:</b> ${escapeHtml(lead.venue)}`,
    `- <b>E-mail:</b> ${escapeHtml(lead.email)}`,
    // Plain text: Telegram makes phone numbers tappable itself (it rejects tel: links in HTML).
    tel && `- <b>Телефон:</b> ${escapeHtml(tel)}`,
    lead.role && `- <b>Роль:</b> ${escapeHtml(lead.role)}`,
    lead.teamSize && `- <b>Сотрудников:</b> ${escapeHtml(lead.teamSize)}`,
    `- <b>Язык сайта:</b> ${LOCALE_LABEL[lead.locale] ?? escapeHtml(lead.locale)}`,
    lead.marketingConsentAt && "- <b>Согласие на маркетинговые письма:</b> да",
    "",
    `- <b>Время:</b> ${time} (Praha)`,
  ];
  // Optional rows are `false`/`undefined` when empty; "" rows are intentional blank lines.
  return rows.filter((r): r is string => typeof r === "string").join("\n");
}

/** Sends the lead to every configured chat. Resolves true if at least one chat received it. */
export async function notifyTelegram(lead: LeadNotification): Promise<boolean> {
  const cfg = telegramConfig();
  if (!cfg) return false;

  const text = formatLead(lead);
  const results = await Promise.all(
    cfg.chatIds.map(async (chatId) => {
      try {
        const res = await fetch(`https://api.telegram.org/bot${cfg.token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
            link_preview_options: { is_disabled: true },
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) {
          // Log Telegram's description (e.g. "chat not found"), never the token.
          const info = await res.json().catch(() => null);
          console.error("[lead] telegram", chatId, res.status, info?.description ?? "");
        }
        return res.ok;
      } catch (err) {
        console.error("[lead] telegram", chatId, err instanceof Error ? err.message : err);
        return false;
      }
    }),
  );
  return results.some(Boolean);
}
