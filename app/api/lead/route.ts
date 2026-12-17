import { NextResponse } from "next/server";
import { notifyTelegram, telegramConfig } from "@/lib/telegram";

type Lead = {
  name?: string;
  venue?: string;
  phone?: string;
  email?: string;
  role?: string;
  team_size?: string;
  website?: string; // honeypot
  marketing_consent?: string;
  locale?: string; // language of the page the form was sent from ("cs" | "en" | "ru")
};

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Bots fill the hidden field — pretend success, store nothing.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name),
    venue: clean(body.venue),
    phone: clean(body.phone, 40),
    email: clean(body.email, 254).toLowerCase(),
    role: clean(body.role, 40),
    teamSize: clean(body.team_size, 20),
    locale: body.locale === "en" || body.locale === "ru" ? body.locale : "cs",
    // Record of the optional opt-in (Art. 7(1) GDPR): present only when the checkbox was ticked.
    ...(body.marketing_consent === "yes" ? { marketingConsentAt: new Date().toISOString() } : {}),
    createdAt: new Date().toISOString(),
  };

  if (
    !lead.name ||
    !lead.venue ||
    // Phone is optional, but if given it must look like a number.
    (lead.phone !== "" && lead.phone.replace(/\D/g, "").length < 9) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)
  ) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  // Delivery channels, each enabled by its env variables (see .env.example):
  //   Telegram bot — TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
  //   CRM / Make / Zapier / Slack — LEAD_WEBHOOK_URL
  // The lead counts as delivered if at least one configured channel accepted it; if all of them
  // fail, the visitor sees the error with the e-mail fallback instead of a false "thank you".
  const channels: Promise<boolean>[] = [];
  if (telegramConfig()) channels.push(notifyTelegram(lead));

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    channels.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      })
        // Google Apps Script answers 200 even when it refuses the lead, so also read { ok } from a JSON reply.
        .then(async (res) => {
          const reply = res.headers.get("content-type")?.includes("json") ? await res.json().catch(() => null) : null;
          const ok = res.ok && reply?.ok !== false;
          if (!ok) console.error("[lead] webhook", res.status, reply?.error ?? "");
          return ok;
        })
        .catch((err) => {
          console.error("[lead] webhook", err instanceof Error ? err.message : err);
          return false;
        }),
    );
  }

  if (!channels.length) {
    console.log("[lead] no delivery channel configured", lead);
    return NextResponse.json({ ok: true });
  }

  const delivered = (await Promise.all(channels)).some(Boolean);
  if (!delivered) {
    console.error("[lead] not delivered", lead);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
