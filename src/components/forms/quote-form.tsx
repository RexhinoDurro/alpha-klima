"use client";

import { useActionState, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitQuote, type QuoteState } from "@/app/actions";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const initial: QuoteState = { status: "idle" };

const input =
  "mt-2 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 py-3.5 text-base text-ink transition-colors focus:border-ink aria-[invalid=true]:border-danger";

export function QuoteForm({ locale, dict, source }: { locale: Locale; dict: Dictionary; source: string }) {
  const t = dict.form;
  const [state, action, pending] = useActionState(submitQuote, initial);
  const [draft, setDraft] = useState({ name: "", need: t.needs[0], city: "", message: "" });

  if (state.status === "success") {
    return (
      <p role="status" className="type-h3 py-8">
        {t.success}
      </p>
    );
  }

  const v = state.values;
  const waText = [dict.cta.whatsappText, draft.need, draft.city, draft.message, draft.name].filter(Boolean).join("\n");

  return (
    <form action={action} noValidate className="grid gap-5">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={source} />
      <div aria-hidden="true" className="hidden">
        <label>
          Website <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">
          {t.name}
          <input
            name="name"
            autoComplete="name"
            required
            defaultValue={v?.name}
            aria-invalid={state.errors?.name ? true : undefined}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            className={input}
          />
        </label>
        <label className="block font-semibold">
          {t.phone}
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            defaultValue={v?.phone}
            aria-invalid={state.errors?.phone ? true : undefined}
            className={input}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-need" className="block font-semibold">{t.need}</label>
          <select
            id="quote-need"
            name="need"
            defaultValue={v?.need ?? t.needs[0]}
            onChange={(e) => setDraft((d) => ({ ...d, need: e.target.value }))}
            className={input}
          >
            {t.needs.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <label className="block font-semibold">
          {t.city} <span className="font-normal text-muted">({t.optional})</span>
          <input
            name="city"
            autoComplete="address-level2"
            defaultValue={v?.city}
            onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value }))}
            className={input}
          />
        </label>
      </div>

      <label className="block font-semibold">
        {t.message} <span className="font-normal text-muted">({t.optional})</span>
        <textarea
          name="message"
          rows={3}
          defaultValue={v?.message}
          onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
          className={`${input} resize-y`}
        />
      </label>

      {state.status === "error" && (
        <p role="alert" className="font-semibold text-danger">
          {state.reason === "invalid" ? t.errorInvalid : t.errorFailed}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className="btn btn-dark disabled:opacity-60">
          {pending ? t.sending : t.submit}
        </button>
        <a href={whatsappLink(waText)} className="btn btn-line">
          <WhatsAppIcon className="size-5" />
          {t.orWhatsapp}
        </a>
      </div>
      <p className="type-small text-muted">{t.privacy}</p>
    </form>
  );
}
