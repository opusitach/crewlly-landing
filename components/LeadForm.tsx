"use client";

import { useState, type FormEvent } from "react";
import { IconAlert, IconCheck } from "./icons";
import { site } from "@/lib/site";
import { marketingEmailsOptIn } from "@/lib/legal/config";
import { getDict, type Locale } from "@/lib/i18n";

type Status = "idle" | "submitting" | "success" | "error";
type Field = "name" | "venue" | "phone" | "email";

const FIELDS: Field[] = ["name", "venue", "email", "phone"];
const OPTIONAL: Field[] = ["phone"];

function isPhone(v: string) {
  return v.replace(/[^\d]/g, "").length >= 9;
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

export function LeadForm({ locale }: { locale: Locale }) {
  const t = getDict(locale).form;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Partial<Record<Field, string>> = {};
    FIELDS.forEach((f) => {
      const v = (data[f] ?? "").trim();
      if (!v) {
        if (!OPTIONAL.includes(f)) next[f] = t.errors[f];
      } else if ((f === "phone" && !isPhone(v)) || (f === "email" && !isEmail(v))) {
        next[f] = t.errors[f];
      }
    });
    setErrors(next);
    const firstInvalid = (Object.keys(next) as Field[])[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLInputElement | null)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <span>
          <IconCheck size={28} sw={2.4} />
        </span>
        <p>{t.success}</p>
      </div>
    );
  }

  const fieldProps = (f: Field) => ({
    name: f,
    required: !OPTIONAL.includes(f),
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `${f}-error` : undefined,
    onInput: () => errors[f] && setErrors((prev) => ({ ...prev, [f]: undefined })),
  });

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      {status === "error" && (
        <div className="form-alert" role="alert">
          <IconAlert size={20} />
          <span>
            {t.failed}{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </div>
      )}

      <label className="field">
        <span>{t.name}</span>
        <input type="text" autoComplete="name" {...fieldProps("name")} />
        {errors.name && (
          <span id="name-error" className="field-error">
            {errors.name}
          </span>
        )}
      </label>
      <label className="field">
        <span>{t.venue}</span>
        <input type="text" autoComplete="organization" {...fieldProps("venue")} />
        {errors.venue && (
          <span id="venue-error" className="field-error">
            {errors.venue}
          </span>
        )}
      </label>
      <label className="field">
        <span>{t.email}</span>
        <input type="email" inputMode="email" autoComplete="email" spellCheck={false} {...fieldProps("email")} />
        {errors.email && (
          <span id="email-error" className="field-error">
            {errors.email}
          </span>
        )}
      </label>
      <label className="field">
        <span>{t.phone}</span>
        <input
          type="tel"
          inputMode="tel"
          placeholder="+420 123 456 789"
          autoComplete="tel"
          className="tnum"
          {...fieldProps("phone")}
        />
        {errors.phone && (
          <span id="phone-error" className="field-error">
            {errors.phone}
          </span>
        )}
      </label>

      <div className="field-row">
        <label className="field">
          <span>{t.role}</span>
          <select name="role" defaultValue={t.roles[0].value}>
            {t.roles.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t.teamSize}</span>
          <select name="team_size" defaultValue={t.teamSizes[0].value}>
            {t.teamSizes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Separate, optional and unticked: only when commercial e-mails are really sent (lib/legal/config.ts). */}
      {marketingEmailsOptIn && (
        <label className="cookie-option form-optin">
          <input type="checkbox" name="marketing_consent" value="yes" />
          <span>{t.marketingOptIn}</span>
        </label>
      )}

      {/* Honeypot against bots */}
      <label className="hp" aria-hidden="true">
        Web
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? t.submitting : t.submit}
      </button>
      <p className="form-legal">
        {t.legalStart}{" "}
        <a href="/privacy-policy" hrefLang={locale === "cs" ? undefined : "cs"}>
          {t.legalLink}
        </a>
        {t.legalEnd}
      </p>
    </form>
  );
}
