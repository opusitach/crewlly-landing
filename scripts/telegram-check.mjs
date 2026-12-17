// npm run telegram:check — reads TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID from .env.local.
//  • no TELEGRAM_CHAT_ID yet: lists the chats that recently wrote to the bot, with their ids;
//  • TELEGRAM_CHAT_ID set: sends a test message to each id.

const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatIds = (process.env.TELEGRAM_CHAT_ID ?? "").split(",").map((s) => s.trim()).filter(Boolean);

if (!token) {
  console.error("TELEGRAM_BOT_TOKEN is empty. Put it into .env.local (see .env.example).");
  process.exit(1);
}

const api = async (method, body) => {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body ?? {}),
  });
  return res.json();
};

const me = await api("getMe");
if (!me.ok) {
  console.error("Token rejected by Telegram:", me.description);
  process.exit(1);
}
console.log(`Bot: @${me.result.username}`);

if (!chatIds.length) {
  const upd = await api("getUpdates");
  const chats = new Map();
  for (const u of upd.result ?? []) {
    const chat = (u.message ?? u.channel_post ?? u.my_chat_member)?.chat;
    if (chat) chats.set(chat.id, chat.title || [chat.first_name, chat.last_name].filter(Boolean).join(" ") || chat.username);
  }
  if (!chats.size) {
    console.log(`No messages yet. Open https://t.me/${me.result.username}, press Start, then run this again.`);
  } else {
    console.log("Chats that wrote to the bot — put the id you need into TELEGRAM_CHAT_ID:");
    for (const [id, name] of chats) console.log(`  ${id}\t${name}`);
  }
  process.exit(0);
}

let failed = false;
for (const chatId of chatIds) {
  const r = await api("sendMessage", { chat_id: chatId, text: "✅ Crewlly: тестовое уведомление. Заявки с сайта будут приходить сюда." });
  console.log(r.ok ? `Sent to ${chatId}` : `Failed for ${chatId}: ${r.description}`);
  failed ||= !r.ok;
}
process.exit(failed ? 1 : 0);
