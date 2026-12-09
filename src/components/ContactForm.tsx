"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n";

export function ContactForm({ t }: { t: Dict["contact"]["form"] }) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="vz-glass-card rounded-2xl p-6 text-sm text-white/80">
        {t.success}
      </p>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder-white/40 outline-none backdrop-blur-md transition focus:border-[var(--vz-primary)]/60 focus:bg-white/[0.06]";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="flex flex-col gap-2 text-sm font-medium text-white/80">
        {t.name}
        <input required type="text" name="name" className={inputClass} />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-white/80">
        {t.email}
        <input required type="email" name="email" className={inputClass} />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-white/80">
        {t.trade}
        <input type="text" name="trade" className={inputClass} />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-white/80">
        {t.message}
        <textarea required name="message" rows={5} className={inputClass} />
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--vz-primary)] px-6 py-3 text-sm font-semibold text-white shadow-[0_15px_40px_-15px_rgba(228,46,255,0.6)] transition hover:bg-white hover:text-neutral-900"
      >
        {t.submit}
      </button>
    </form>
  );
}
