import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedOrbs } from "@/components/motion/AnimatedOrbs";
import { getDict } from "@/lib/i18n";
import { isLocale, SITE, type Locale } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).contact;
  return buildMetadata({
    locale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;
  const t = getDict(l);
  const c = t.contact;
  const wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    t.home.finalCta.whatsappMessage,
  )}`;

  const channels = [
    {
      label: c.channels.whatsapp,
      sub: c.channels.whatsappSub,
      href: wa,
      external: true,
      value: SITE.contact.phoneDisplay,
    },
    {
      label: c.channels.call,
      sub: c.channels.callSub,
      href: `tel:${SITE.contact.phone}`,
      value: SITE.contact.phoneDisplay,
    },
    {
      label: c.channels.email,
      sub: c.channels.emailSub,
      href: `mailto:${SITE.contact.email}`,
      value: SITE.contact.email,
    },
  ];

  return (
    <>
      <Breadcrumbs
        locale={l}
        crumbs={[
          { name: l === "pt" ? "Início" : "Home", path: "" },
          { name: t.nav.contact, path: "contact" },
        ]}
      />
      <header className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
        <AnimatedOrbs variant="hero" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {c.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-9xl">
              {c.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/65">{c.sub}</p>
          </Reveal>
        </div>
      </header>
      <section className="relative isolate bg-[var(--vz-bg)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-5 md:py-28">
          <div className="md:col-span-2">
            <ul className="space-y-4">
              {channels.map((ch, i) => (
                <Reveal key={ch.label} as="li" delay={i * 0.06}>
                  <a
                    href={ch.href}
                    {...(ch.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="vz-glass-card group flex items-start justify-between rounded-2xl p-6"
                  >
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                        {ch.sub}
                      </p>
                      <p className="mt-1 font-display text-xl font-medium text-white">
                        {ch.label}
                      </p>
                      <p className="mt-1 text-sm text-white/60">{ch.value}</p>
                    </div>
                    <svg
                      className="mt-1 h-5 w-5 text-white/35 transition group-hover:translate-x-0.5 group-hover:text-[var(--vz-primary)]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <Reveal>
              <div className="vz-glass-strong rounded-3xl p-8 md:p-10">
                <h2 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                  {c.form.title}
                </h2>
                <p className="mt-2 text-sm text-white/65">{c.form.sub}</p>
                <div className="mt-6">
                  <ContactForm t={c.form} />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
