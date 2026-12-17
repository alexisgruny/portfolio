"use client";

import { useActionState } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { sendContactEmail } from "./actions";
import type { ActionState } from "./actions";

import { buttonPrimary } from "./ui";

// text-base (16px) avoids the automatic zoom on iOS when focusing a field.
const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "text-sm font-medium text-zinc-700";

export function ContactForm({
  lang,
  t,
}: {
  lang: Locale;
  t: Dictionary["form"];
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(
    sendContactEmail,
    null
  );

  if (state && "success" in state) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 py-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-xl text-accent"
        >
          ✓
        </div>
        <p className="font-semibold text-zinc-900">{t.successTitle}</p>
        <p className="text-zinc-600">{t.successText}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className="flex w-full flex-col gap-5"
    >
      <input type="hidden" name="lang" value={lang} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            {t.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={t.namePlaceholder}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            {t.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={t.emailPlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          {t.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={t.messagePlaceholder}
          className={`${inputClass} resize-none`}
        />
      </div>

      {state && "error" in state && (
        <p role="alert" className="text-sm text-red-700">
          {t.errors[state.error]}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={`${buttonPrimary} self-start disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
