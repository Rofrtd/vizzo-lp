import type { Locale } from "@/lib/site";
import type { ServiceSlug } from "@/lib/i18n";

export type CaseStudy = {
  slug: string;
  logo?: string;
  metric: { en: string; pt: string };
  metricLabel: { en: string; pt: string };
  tag: { en: string; pt: string };
  title: { en: string; pt: string };
  summary: { en: string; pt: string };
  challenge: { en: string; pt: string };
  approach: { en: string; pt: string };
  result: { en: string; pt: string };
  services: ServiceSlug[];
  publishedISO: string;
};

export const CASES: CaseStudy[] = [
  {
    slug: "abandoned-cart-recovery",
    logo: "/logo-infynia.png",
    metric: { en: "+20%", pt: "+20%" },
    metricLabel: {
      en: "Carts recovered with AI on WhatsApp",
      pt: "Carrinhos recuperados com IA no WhatsApp",
    },
    tag: { en: "AI · E-commerce", pt: "IA · E-commerce" },
    title: {
      en: "Recovering 20% of abandoned carts with WhatsApp AI",
      pt: "Recuperando 20% dos carrinhos abandonados com IA no WhatsApp",
    },
    summary: {
      en: "A SaaS-style AI assistant that re-engages abandoned shopping carts via WhatsApp, with copy and cadence tuned to the brand voice.",
      pt: "Assistente de IA estilo SaaS que reengaja carrinhos abandonados via WhatsApp, com copy e cadência afinadas no tom da marca.",
    },
    challenge: {
      en: "An e-commerce operator was losing the long tail of carts that never converted — generic email blasts had stopped working, and the team didn't have the bandwidth to manually chase.",
      pt: "Um e-commerce perdia a cauda longa dos carrinhos que nunca convertiam — disparo genérico de e-mail parou de funcionar e o time não tinha mão de obra pra cobrar manualmente.",
    },
    approach: {
      en: "We built a WhatsApp-first AI workflow that detects abandonment, waits the right window, and sends a personalised, brand-voiced nudge. Smart escalation across three touches, with handoff to a human if the lead replies with anything outside the playbook.",
      pt: "Construímos um workflow de IA WhatsApp-first que detecta abandono, espera a janela certa e envia um lembrete personalizado no tom da marca. Escalada inteligente em três toques, com transferência pra humano se o lead responde algo fora do script.",
    },
    result: {
      en: "Recovered 20% of previously abandoned carts within the first 60 days — net new revenue with zero additional ad spend.",
      pt: "Recuperou 20% dos carrinhos abandonados nos primeiros 60 dias — faturamento novo sem aumentar spend de mídia.",
    },
    services: ["automation"],
    publishedISO: "2025-08-12",
  },
  {
    slug: "monthly-acquisition-targets",
    logo: "/logo-orbis.png",
    metric: { en: "100%", pt: "100%" },
    metricLabel: {
      en: "Monthly new-customer targets hit",
      pt: "Metas mensais de novos clientes batidas",
    },
    tag: { en: "Paid acquisition", pt: "Aquisição paga" },
    title: {
      en: "Hitting monthly client acquisition targets — every month",
      pt: "Batendo metas mensais de aquisição — todo mês",
    },
    summary: {
      en: "Paid media and creative ops dialled in so the operator hits its new-customer targets month after month, predictably.",
      pt: "Mídia paga e operação de criativos afinadas pra bater meta de novo cliente todo mês, previsível.",
    },
    challenge: {
      en: "An internet service provider was hitting growth months and then missing the next. Acquisition was reactive — agency would scramble, then coast.",
      pt: "Um provedor de internet batia metas em alguns meses e errava em outros. A aquisição era reativa — agência corria pra apagar incêndio e depois desacelerava.",
    },
    approach: {
      en: "We rebuilt the funnel from creative through to landing. Weekly creative rotations, ad-account hygiene, dedicated landing per offer, and a forecasting layer that lets us pre-empt slow weeks instead of reacting to them.",
      pt: "Reconstruímos o funil do criativo até a landing. Rotação semanal de criativo, higiene de conta de anúncio, landing dedicada por oferta e camada de forecasting que antecipa semanas fracas em vez de reagir.",
    },
    result: {
      en: "Monthly acquisition targets hit consistently across a full year, with cost-per-customer trending down quarter over quarter.",
      pt: "Metas de aquisição batidas consistentemente por um ano inteiro, com custo por cliente caindo trimestre após trimestre.",
    },
    services: ["growth", "content"],
    publishedISO: "2025-05-20",
  },
  {
    slug: "platform-launch-500-signups",
    logo: "/logo-conecta.png",
    metric: { en: "500", pt: "500" },
    metricLabel: {
      en: "Signups in the first 3 days",
      pt: "Cadastros nos primeiros 3 dias",
    },
    tag: { en: "GovTech · Go-to-market", pt: "GovTech · Lançamento" },
    title: {
      en: "500 signups in 3 days for a community-services launch",
      pt: "500 cadastros em 3 dias no lançamento de uma plataforma comunitária",
    },
    summary: {
      en: "End-to-end launch — brand, site, communications and acquisition — for a public-services platform that needed engagement from day one.",
      pt: "Lançamento ponta-a-ponta — marca, site, comunicação e aquisição — pra plataforma de serviços públicos que precisava de engajamento desde o dia um.",
    },
    challenge: {
      en: "A new community platform needed real signups in week one to prove the model to stakeholders. Generic launch tactics weren't going to cut it.",
      pt: "Uma nova plataforma comunitária precisava de cadastros reais na primeira semana pra provar o modelo aos stakeholders. Tática genérica de lançamento não ia funcionar.",
    },
    approach: {
      en: "Built the brand and site in two weeks. Sequenced a launch campaign across paid social, community partnerships and local press. Set up automated onboarding so every signup hit the activation flow within minutes.",
      pt: "Construímos marca e site em duas semanas. Sequenciamos campanha de lançamento entre mídia paga, parcerias comunitárias e imprensa local. Onboarding automatizado pra todo cadastro cair no fluxo de ativação em minutos.",
    },
    result: {
      en: "500 verified signups in the first 72 hours, exceeding the stakeholder target by 4x.",
      pt: "500 cadastros verificados nas primeiras 72 horas, 4x acima da meta dos stakeholders.",
    },
    services: ["branding", "growth", "content"],
    publishedISO: "2025-03-10",
  },
];

export function getCase(slug: string): CaseStudy | undefined {
  return CASES.find((c) => c.slug === slug);
}

export function caseLocalized<T extends keyof CaseStudy>(
  c: CaseStudy,
  key: T,
  locale: Locale,
): CaseStudy[T] extends { en: string; pt: string } ? string : CaseStudy[T] {
  const v = c[key];
  if (v && typeof v === "object" && "en" in v && "pt" in v) {
    return (v as Record<Locale, string>)[locale] as never;
  }
  return v as never;
}
