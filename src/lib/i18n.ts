import type { Locale } from "./site";

type Dict = typeof en;

export const SERVICE_SLUGS = [
  "content",
  "branding",
  "growth",
  "automation",
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const en = {
  meta: {
    titleSuffix: "Vizzo — Content, Brand & Growth Studio",
    defaultDescription:
      "Content, branding, growth and AI automation for brands that want to be followed — and operators that want to be booked.",
  },
  nav: {
    services: "Services",
    work: "Work",
    about: "Studio",
    contact: "Contact",
    languageLabel: "Language",
    cta: "Start a project",
  },
  footer: {
    tagline: "A content & creative studio for brands worth following.",
    sections: {
      explore: "Explore",
      services: "Services",
      legal: "Legal",
      follow: "Follow",
    },
    legal: {
      privacy: "Privacy",
      terms: "Terms",
    },
    rights: (year: number) =>
      `© ${year} Vizzo Digital. All rights reserved.`,
    presence: "Sydney · Melbourne · São Paulo",
  },
  home: {
    metaTitle: "Vizzo — Content, Brand & Growth Studio for Australia",
    metaDescription:
      "Content, video, social media, branding and paid growth for ambitious brands and operators. Premium creative studio across Australia and Brazil.",
    hero: {
      eyebrow: "Content · Brand · Growth",
      h1Lines: ["Brands worth", "following."],
      sub: "We build content systems, brand identities and growth engines for trades, operators and ambitious brands — under one roof, shipped at studio quality.",
      ctaPrimary: "Start a project",
      ctaSecondary: "See the work",
      ticker: [
        "Content strategy",
        "Scripts & storyboards",
        "Video capture & edit",
        "Photography",
        "Social management",
        "Brand identity",
        "Paid acquisition",
        "AI automation",
      ],
    },
    icpStrip: {
      title:
        "Built for trades, operators and lifestyle brands who refuse to look like everyone else.",
      cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Gold Coast", "São Paulo"],
    },
    valueProps: [
      {
        kicker: "Studio quality",
        title: "Made to be seen.",
        body: "Scripts, shoots, edits, posts. We run the whole content engine — from idea to publish — at a quality your competitors can't match on a phone in the ute.",
      },
      {
        kicker: "One brand, every surface",
        title: "Made to be remembered.",
        body: "Identity, voice and visual system applied across feed, site, livery and uniforms. Coherent, distinct, premium — wherever a customer meets you.",
      },
      {
        kicker: "Predictable pipeline",
        title: "Made to be booked.",
        body: "Paid ads, local SEO, reviews and AI follow-up wired together so the calendar fills itself — and you spend less time chasing.",
      },
    ],
    services: {
      eyebrow: "Everything under one roof",
      title: "Four disciplines. One studio. One invoice.",
      sub: "Stop juggling a videographer, a designer, an ads manager and an automations contractor. We run all four — in sync, at studio pace.",
      ctaAll: "See all services",
    },
    packages: {
      eyebrow: "Packages",
      title: "Pick a starting point. We tailor the rest.",
      sub: "Fixed scope, named outcomes, transparent timelines. Pricing on request — every brand is different.",
      cta: "Get a tailored quote",
      items: [
        {
          name: "Brand Kit",
          scope: "Identity",
          desc: "Positioning, identity system, livery, uniforms, social and print templates. The whole signal — rebuilt.",
          for: "Brands rebranding or starting fresh.",
          bullets: [
            "Strategic positioning workshop",
            "Logo system + brand guidelines",
            "Vehicle livery + uniforms",
            "Social + print templates",
          ],
        },
        {
          name: "Content Engine",
          scope: "Content · Video · Social",
          desc: "Monthly content plan, on-location shoots, post-produced video, photography and a managed feed across every channel.",
          for: "Brands ready to be followed weekly.",
          bullets: [
            "Quarterly content strategy",
            "Monthly shoots (video + photo)",
            "Edits for feed, reels, TikTok, ads",
            "Social calendar + community management",
          ],
        },
        {
          name: "Full Stack",
          scope: "Everything + Growth + AI",
          desc: "Brand Kit + Content Engine + website, paid acquisition, local SEO and AI automation for follow-up and scheduling.",
          for: "Operators scaling past the owner-operator stage.",
          bullets: [
            "Everything in Brand Kit + Content Engine",
            "High-converting website",
            "Google & Meta Ads + local SEO",
            "WhatsApp/email AI automations",
          ],
        },
      ],
    },
    process: {
      eyebrow: "How it works",
      title: "From kickoff to live in four weeks.",
      steps: [
        {
          n: "01",
          title: "Discover",
          body: "We sit with you and learn the business — voice, audience, where attention dies and where it converts.",
        },
        {
          n: "02",
          title: "Design",
          body: "Strategy, identity, content plan and growth setup — in parallel. You approve in one round.",
        },
        {
          n: "03",
          title: "Deploy",
          body: "Shoot day. Site live. Ads on. AI listening. Everything switched on in the same week.",
        },
        {
          n: "04",
          title: "Drive",
          body: "Weekly content, monthly reporting, quarterly strategy. We stay accountable to the number.",
        },
      ],
    },
    cases: {
      eyebrow: "Selected work",
      title: "Numbers first. Stories second.",
      cta: "See all work",
    },
    partners: {
      title: "Trusted by operators across services, retail and SaaS.",
    },
    finalCta: {
      eyebrow: "Let's build",
      title: "Ready to be the brand worth following?",
      sub: "Book a 20-minute intro. We'll walk through your goals and send a tailored proposal within 24 business hours.",
      primary: "Message on WhatsApp",
      secondary: "Call us",
      whatsappMessage: "Hi Vizzo, I want to talk about a project.",
    },
  },
  servicesIndex: {
    metaTitle: "Services — Content, Brand, Growth & AI",
    metaDescription:
      "Vizzo's full-service offering: content & video production, brand identity, web & paid growth, and AI automation. One studio, four disciplines.",
    eyebrow: "Services",
    h1: "Four disciplines. One studio.",
    sub: "Pick a package or assemble à la carte. Everything ships at studio pace.",
  },
  services: {
    content: {
      slug: "content",
      cardEyebrow: "01",
      glyph: "▶",
      cardTitle: "Content & Video",
      cardDesc: "Strategy, scripts, shoots, edits, social. The whole content engine.",
      metaTitle: "Content & Video Production for Brands — Vizzo",
      metaDescription:
        "Content strategy, scripts, on-location shoots, video editing, photography and social media management. Studio-grade content for ambitious brands.",
      h1: "Content the algorithm rewards. Content humans remember.",
      intro:
        "Most brands post inconsistently and wonder why nothing lands. We run a managed content engine — quarterly strategy, monthly shoots, weekly publishing — built for feed, reels, ads and the longer-form stories that move trust. You stay in the work. We run the camera, the calendar and the comments.",
      sections: [
        {
          h2: "Strategy & scripts",
          body: "A quarterly content plan tied to business goals — not vanity metrics. Editorial pillars, distribution windows, content/ad balance, scripts ready to film. We hand you the shot list, not just the deck.",
        },
        {
          h2: "Video capture & edit",
          body: "On-location shoots with a director, camera op and audio. Multi-format edits — vertical for reels and TikTok, horizontal for site and YouTube, square for ads. Colour, sound design, captions, motion graphics. Delivered on a weekly rhythm.",
        },
        {
          h2: "Photography",
          body: "Editorial lifestyle shoots that match the video direction — product, team, behind-the-scenes, hero stills. One look across every surface, no stock fillers ever.",
        },
        {
          h2: "Social media management",
          body: "Calendar, captions, hashtags, community management, weekly performance review. Strategy you can read in a dashboard, execution you don't have to babysit.",
        },
      ],
      faqs: [
        {
          q: "How many shoot days per month?",
          a: "Most retainers include 1-2 shoot days/month, which produces 20-30 finished assets across feed, reels and ads. We'll right-size based on your channel mix.",
        },
        {
          q: "Do I need to be on camera?",
          a: "Not always — we shape strategy around what works for you. If founder-led content is right, we coach. If product or behind-the-scenes is the angle, we run it without you.",
        },
        {
          q: "Where do you shoot?",
          a: "On location in Sydney, Melbourne, Brisbane and the Gold Coast. We bring lighting, audio and the full kit. Studio bookings available on request.",
        },
        {
          q: "Who owns the footage?",
          a: "You. Raw files, edits, photos — yours on handover. We keep a backup for re-edits.",
        },
      ],
    },
    branding: {
      slug: "branding",
      cardEyebrow: "02",
      glyph: "◆",
      cardTitle: "Brand & Identity",
      cardDesc: "Positioning, identity, livery, brandbook. The signal, rebuilt.",
      metaTitle: "Brand Identity & Strategy — Vizzo",
      metaDescription:
        "Strategic brand identity, vehicle livery, uniforms and full brand systems for trades, operators and lifestyle brands.",
      h1: "Brand systems that earn the premium.",
      intro:
        "A premium brand changes the customer who calls you. Higher intent. Less price-shopping. More referrals to people who'll also pay properly. We rebuild the signal end-to-end — strategy first, identity system second, real-world applications third.",
      sections: [
        {
          h2: "Positioning & voice",
          body: "Strategic workshop that nails the audience, the promise, the proof and the voice. We come out with a single-sentence positioning statement that everything else inherits from.",
        },
        {
          h2: "Identity system",
          body: "Logo, palette, type, iconography, photography direction. Designed as a system, not a one-off mark — so every future asset stays on-brand without us in the room.",
        },
        {
          h2: "Applications",
          body: "Vehicle livery, uniforms, signage, social templates, quote document, invoice, business cards. The brand shows up in the real world, not just on the moodboard.",
        },
        {
          h2: "Guidelines",
          body: "A 60+ page brandbook that any future designer, agency or hire can pick up and run with. We hand you the source files, the print specs, the web exports.",
        },
      ],
      faqs: [
        {
          q: "How long does a brand project take?",
          a: "Two to three weeks for the identity system and core assets. Add a week if you want vehicle wraps physically printed and applied.",
        },
        {
          q: "Do you redesign existing logos or start fresh?",
          a: "Both. We run focused refresh sprints if the equity in your current mark is worth preserving — otherwise full rebrand.",
        },
        {
          q: "Can you handle vehicle wrap install?",
          a: "Yes — trusted wrap installers in Sydney, Melbourne, Brisbane and Perth, or we work with your supplier from our print-ready files.",
        },
        {
          q: "Do I own the files?",
          a: "Fully. Source files, web exports, print specs and a brand guidelines PDF on handover.",
        },
      ],
    },
    growth: {
      slug: "growth",
      cardEyebrow: "03",
      glyph: "↗",
      cardTitle: "Web & Growth",
      cardDesc: "Sites that convert, ads that perform, SEO that compounds.",
      metaTitle: "Web Design, Paid Ads & SEO for Growth — Vizzo",
      metaDescription:
        "High-converting websites, Google & Meta Ads, local SEO and reviews engines. Performance growth for trades, operators and brands.",
      h1: "Be the first one they call. Be the only one they remember.",
      intro:
        "Growth is its own discipline — and it doesn't work if the brand and content aren't pulling in the same direction. We run the full performance stack: a website built to convert, paid acquisition tuned for cost-per-quote, local SEO that compounds and a reviews engine that runs itself.",
      sections: [
        {
          h2: "Websites that convert",
          body: "Built on modern stacks (Next.js, Vercel) for sub-2-second loads, schema-marked for rich results, instrumented for analytics from day one. Architecture, copy, design, build — handled.",
        },
        {
          h2: "Paid acquisition",
          body: "Google Ads and Meta Ads tuned to your jobs and service area. Tight match types, refined negatives, landing pages tuned per ad group. Reporting in cost-per-quote, not impressions.",
        },
        {
          h2: "Local SEO & GBP",
          body: "Google Business Profile rebuilt end-to-end. Suburb landing pages, schema-marked LocalBusiness data, citation cleanup across AU directories that actually move the map pack.",
        },
        {
          h2: "Reviews engine",
          body: "Automated review requests via SMS and email the day a job completes. Most clients add 5-12 fresh Google reviews a month within the first 90 days.",
        },
      ],
      faqs: [
        {
          q: "What does a website cost?",
          a: "Most projects sit between AUD $4k and $12k depending on scope. Send a brief, we'll come back with a fixed quote in 24 hours.",
        },
        {
          q: "What's a realistic Google Ads budget?",
          a: "AUD $1,500-$5,000/month in spend is typical for trades and local services, on top of our management fee.",
        },
        {
          q: "How long until I see leads?",
          a: "Google Ads: week one. Local SEO: 60-90 days for movement, 6+ months for compounding. Reviews: from the first job after go-live.",
        },
        {
          q: "Do you handle hosting and maintenance?",
          a: "Yes. Hosting on Vercel or Cloudflare, monthly updates under a small care plan, SSL and uptime monitoring included.",
        },
      ],
    },
    automation: {
      slug: "automation",
      cardEyebrow: "04",
      glyph: "◌",
      cardTitle: "AI Automation",
      cardDesc: "WhatsApp bots, quote follow-up, smart scheduling. Less admin, more billable hours.",
      metaTitle: "AI Automation — WhatsApp Bots & Quote Flows — Vizzo",
      metaDescription:
        "AI-powered WhatsApp assistants, quote follow-up, smart scheduling and customer reactivation flows for ambitious operators.",
      h1: "Less admin. More billable hours.",
      intro:
        "Most operators lose more revenue to slow follow-up than to lost jobs. AI automation closes those gaps without you hiring a receptionist. We build assistants that quote, qualify, follow up and book — on WhatsApp, SMS and email — while you stay in the work.",
      sections: [
        {
          h2: "WhatsApp & SMS assistants",
          body: "An AI assistant that answers the first message in seconds, qualifies the job, books a site visit and pings you only when there's a real decision to make. Trained on your services, pricing brackets and tone.",
        },
        {
          h2: "Quote follow-up flows",
          body: "Every quote sent gets a 3-touch follow-up sequence — value-add, social proof, soft urgency — across the channels the customer prefers. Most clients recover 20-30% of quotes that would've otherwise gone cold.",
        },
        {
          h2: "Smart scheduling & reactivation",
          body: "Calendar integrations that prevent double-booking, auto-reminders that cut no-shows, and reactivation campaigns to past customers that drop straight into the calendar.",
        },
      ],
      faqs: [
        {
          q: "Will customers know they're talking to a bot?",
          a: "We're transparent — the assistant identifies itself when asked, hands off to you for anything emotional or complex, and you can take over the conversation any time.",
        },
        {
          q: "What tools do you build on?",
          a: "n8n, Make, OpenAI/Anthropic APIs and the WhatsApp Business API. Everything you own, nothing locked to us.",
        },
        {
          q: "What's the ROI?",
          a: "Conservative case: 5-10 hours/week of admin saved + 20% more quotes converted. For most operators, the system pays for itself inside the first month.",
        },
        {
          q: "Does it integrate with my job management software?",
          a: "ServiceM8, Tradify, AroFlo, simPRO — yes. Custom systems get a custom connector.",
        },
      ],
    },
  },
  workIndex: {
    metaTitle: "Work — Selected Case Studies",
    metaDescription:
      "Selected case studies from Vizzo across content, branding, growth and AI automation. Real numbers, real outcomes.",
    eyebrow: "Selected work",
    h1: "Numbers first. Stories second.",
    sub: "A few of the projects we're proud of. The brief changes, the bar doesn't.",
  },
  about: {
    metaTitle: "Studio — About Vizzo",
    metaDescription:
      "Vizzo is a bicultural content & creative studio operating across Australia and Brazil. We build brands worth following and operations worth booking.",
    eyebrow: "Studio",
    h1: "A small senior studio.",
    intro:
      "No account managers playing telephone. No juniors learning on your project. You talk to the people doing the work — strategist, director, designer, ops lead. We operate across Sydney, Melbourne and São Paulo. Bicultural, bilingual, biased toward shipping.",
    sections: [
      {
        h2: "Why we exist",
        body: "Most brands are over-agencied and under-served. Five vendors all charging a retainer, none of them accountable to the same number. We bundle the disciplines that should never have been separated — content, brand, growth, ops — under one team.",
      },
      {
        h2: "How we work",
        body: "Small, senior, embedded. One project lead, one weekly call, one Slack channel. Shoot days when they need to happen. Asynchronous when they don't. Deliverables shipped on schedule, never on excuses.",
      },
      {
        h2: "What we believe",
        body: "Premium isn't a price point — it's a signal. Get the signal right and the price follows. That's the work.",
      },
    ],
  },
  contact: {
    metaTitle: "Contact — Vizzo",
    metaDescription:
      "Get in touch with Vizzo. WhatsApp, call or email. Proposals back within 24 business hours.",
    eyebrow: "Contact",
    h1: "Let's talk.",
    sub: "WhatsApp is fastest. We answer within business hours, AEST.",
    channels: {
      whatsapp: "WhatsApp",
      whatsappSub: "Fastest reply",
      call: "Call",
      callSub: "Mon-Fri, 9-6 AEST",
      email: "Email",
      emailSub: "For briefs and proposals",
    },
    form: {
      title: "Send a brief",
      sub: "Tell us about your business and what you're trying to solve. We'll come back with a proposal in 24 business hours.",
      name: "Your name",
      email: "Email",
      trade: "What's your business?",
      message: "What are you trying to solve?",
      submit: "Send brief",
      success: "Thanks — we'll be in touch within 24 business hours.",
    },
  },
  programmatic: {
    metaTitle: (tradePlural: string, city: string) =>
      `Marketing for ${tradePlural} in ${city} — Vizzo`,
    metaDescription: (tradePlural: string, city: string) =>
      `Content, branding, websites, Google Ads and AI automation for ${tradePlural} in ${city}. Built to win local search and book premium jobs.`,
    eyebrow: (city: string) => `${city} · Australia`,
    h1: (tradePlural: string, city: string) =>
      `Marketing for ${tradePlural} in ${city}.`,
    intro: (tradePlural: string, city: string) =>
      `${city} is one of the most competitive trade markets in Australia. Customers Google before they call, scroll before they Google, and pay premium for the operator that shows up looking sharp on every surface. We help ${tradePlural} win that customer — with a content engine that earns attention, a brand built to charge premium, a website built to convert, and a lead engine tuned for ${city} postcodes.`,
    sections: {
      whyLocal: (city: string) => `Why local matters in ${city}`,
      whyLocalBody: (tradeSingular: string, city: string) =>
        `Generic national agencies don't get ${city}. They miss the suburb-level intent (a Bondi customer searches differently from a Parramatta one), they ignore the local directories that move the map pack, and they ship the same boilerplate to a ${tradeSingular} in Brisbane as one in ${city}. We build campaigns at the postcode level and content at the suburb level — which is the only way to outrank the operator down the road.`,
      whatWeDo: "What we do for operators like yours",
      whatWeDoBullets: [
        "Monthly content shoots — video, photo, social",
        "Local SEO: GBP optimisation, suburb landing pages, citation cleanup",
        "Google Ads tuned to your service area and quote economics",
        "Reviews engine compounding 5-12 fresh reviews a month",
        "Website built to convert your specific job types",
        "Brand identity, livery and uniforms that telegraph quality",
      ],
      cta: (city: string) => `Talk to us about your ${city} business`,
    },
    related: (city: string) => `Also serving operators in and around ${city}`,
  },
  notFound: {
    metaTitle: "Page not found — Vizzo",
    h1: "We couldn't find that page.",
    sub: "It may have moved or never existed. Try one of these instead.",
    links: [
      { label: "Home", href: "" },
      { label: "Services", href: "services" },
      { label: "Work", href: "work" },
      { label: "Contact", href: "contact" },
    ],
  },
};

export const pt: Dict = {
  meta: {
    titleSuffix: "Vizzo — Estúdio de Conteúdo, Marca e Crescimento",
    defaultDescription:
      "Conteúdo, branding, crescimento e automação com IA para marcas que merecem ser seguidas — e operações que merecem ser contratadas.",
  },
  nav: {
    services: "Serviços",
    work: "Cases",
    about: "Estúdio",
    contact: "Contato",
    languageLabel: "Idioma",
    cta: "Começar um projeto",
  },
  footer: {
    tagline: "Um estúdio de conteúdo e criação para marcas que valem a pena seguir.",
    sections: {
      explore: "Explorar",
      services: "Serviços",
      legal: "Jurídico",
      follow: "Siga",
    },
    legal: {
      privacy: "Privacidade",
      terms: "Termos",
    },
    rights: (year: number) =>
      `© ${year} Vizzo Digital. Todos os direitos reservados.`,
    presence: "Sydney · Melbourne · São Paulo",
  },
  home: {
    metaTitle: "Vizzo — Estúdio de Conteúdo, Marca e Crescimento",
    metaDescription:
      "Conteúdo, vídeo, redes sociais, branding e crescimento para marcas e operações ambiciosas. Estúdio premium entre Austrália e Brasil.",
    hero: {
      eyebrow: "Conteúdo · Marca · Crescimento",
      h1Lines: ["Marcas que", "merecem seguir."],
      sub: "Construímos sistemas de conteúdo, identidade de marca e motores de crescimento para operadores e marcas ambiciosas — sob o mesmo teto, no padrão de estúdio.",
      ctaPrimary: "Começar um projeto",
      ctaSecondary: "Ver os cases",
      ticker: [
        "Estratégia de conteúdo",
        "Roteiros e storyboards",
        "Captação e edição de vídeo",
        "Fotografia",
        "Gestão de redes sociais",
        "Identidade de marca",
        "Aquisição paga",
        "Automação com IA",
      ],
    },
    icpStrip: {
      title:
        "Feito pra operadores, prestadores e marcas que se recusam a parecer com todos os outros.",
      cities: ["São Paulo", "Florianópolis", "Sydney", "Melbourne", "Curitiba", "Rio"],
    },
    valueProps: [
      {
        kicker: "Qualidade de estúdio",
        title: "Feito pra ser visto.",
        body: "Roteiros, shoots, edição, posts. A gente roda o motor de conteúdo inteiro — da ideia à publicação — num padrão que concorrente não bate com celular na obra.",
      },
      {
        kicker: "Uma marca, todas as superfícies",
        title: "Feito pra ser lembrado.",
        body: "Identidade, voz e sistema visual aplicados no feed, site, frota, uniforme. Coerente, distinta, premium — onde quer que o cliente te encontre.",
      },
      {
        kicker: "Pipeline previsível",
        title: "Feito pra ser contratado.",
        body: "Mídia paga, SEO local, reviews e follow-up com IA conectados pra agenda lotar sozinha — e você gastar menos tempo perseguindo.",
      },
    ],
    services: {
      eyebrow: "Tudo sob o mesmo teto",
      title: "Quatro disciplinas. Um estúdio. Uma fatura.",
      sub: "Pare de gerenciar videomaker, designer, gestor de tráfego e contratado de automação. Aqui todos rodam — em sincronia, no ritmo de estúdio.",
      ctaAll: "Ver todos os serviços",
    },
    packages: {
      eyebrow: "Pacotes",
      title: "Escolha um ponto de partida. A gente customiza o resto.",
      sub: "Escopo fixo, entregas nomeadas, prazos transparentes. Preço sob consulta — cada marca é diferente.",
      cta: "Pedir proposta personalizada",
      items: [
        {
          name: "Brand Kit",
          scope: "Identidade",
          desc: "Posicionamento, sistema visual, frota, uniforme, templates sociais e impressos. O sinal todo, reconstruído.",
          for: "Marcas em rebranding ou começando do zero.",
          bullets: [
            "Workshop estratégico de posicionamento",
            "Sistema de marca + brandbook",
            "Plotagem veicular + uniformes",
            "Templates sociais e impressos",
          ],
        },
        {
          name: "Content Engine",
          scope: "Conteúdo · Vídeo · Social",
          desc: "Plano mensal de conteúdo, shoots presenciais, vídeo pós-produzido, fotografia e gestão de feed em todos os canais.",
          for: "Marcas prontas pra serem seguidas toda semana.",
          bullets: [
            "Estratégia trimestral de conteúdo",
            "Shoots mensais (vídeo + foto)",
            "Edição para feed, reels, TikTok, ads",
            "Calendário social + community management",
          ],
        },
        {
          name: "Full Stack",
          scope: "Tudo + Crescimento + IA",
          desc: "Brand Kit + Content Engine + site, mídia paga, SEO local e automação com IA pra follow-up e agendamento.",
          for: "Operações escalando além do dono operando.",
          bullets: [
            "Tudo de Brand Kit + Content Engine",
            "Site de alta conversão",
            "Google e Meta Ads + SEO local",
            "Automações WhatsApp/e-mail com IA",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Como funciona",
      title: "Do kickoff ao ar em quatro semanas.",
      steps: [
        {
          n: "01",
          title: "Descobrir",
          body: "Sentamos com você e entendemos o negócio — voz, público, onde a atenção morre e onde converte.",
        },
        {
          n: "02",
          title: "Desenhar",
          body: "Estratégia, identidade, plano de conteúdo e setup de crescimento — em paralelo. Aprovação em uma rodada.",
        },
        {
          n: "03",
          title: "Lançar",
          body: "Dia de shoot. Site no ar. Ads ligados. IA escutando. Tudo na mesma semana.",
        },
        {
          n: "04",
          title: "Crescer",
          body: "Conteúdo semanal, relatório mensal, estratégia trimestral. A gente fica responsável pelo número.",
        },
      ],
    },
    cases: {
      eyebrow: "Trabalhos selecionados",
      title: "Números primeiro. Histórias depois.",
      cta: "Ver todos os cases",
    },
    partners: {
      title: "Operadores que confiam na Vizzo, de serviços a varejo e SaaS.",
    },
    finalCta: {
      eyebrow: "Vamos construir",
      title: "Pronto pra ser a marca que merecem seguir?",
      sub: "Agende uma call de 20 minutos. Entendemos seus objetivos e mandamos uma proposta em até 24h úteis.",
      primary: "Falar no WhatsApp",
      secondary: "Ligar agora",
      whatsappMessage: "Olá Vizzo, quero conversar sobre um projeto.",
    },
  },
  servicesIndex: {
    metaTitle: "Serviços — Conteúdo, Marca, Crescimento e IA",
    metaDescription:
      "Oferta completa da Vizzo: produção de conteúdo e vídeo, identidade de marca, web e crescimento, automação com IA. Um estúdio, quatro disciplinas.",
    eyebrow: "Serviços",
    h1: "Quatro disciplinas. Um estúdio.",
    sub: "Escolha um pacote ou monte à la carte. Tudo entrega no ritmo de estúdio.",
  },
  services: {
    content: {
      slug: "content",
      cardEyebrow: "01",
      glyph: "▶",
      cardTitle: "Conteúdo e Vídeo",
      cardDesc: "Estratégia, roteiro, captação, edição, social. O motor de conteúdo inteiro.",
      metaTitle: "Produção de Conteúdo e Vídeo para Marcas — Vizzo",
      metaDescription:
        "Estratégia de conteúdo, roteiros, captação, edição de vídeo, fotografia e gestão de redes sociais. Conteúdo de estúdio para marcas ambiciosas.",
      h1: "Conteúdo que o algoritmo recompensa. Conteúdo que humano lembra.",
      intro:
        "Maioria das marcas posta de qualquer jeito e se pergunta por que nada engaja. Rodamos motor de conteúdo gerenciado — estratégia trimestral, shoots mensais, publicação semanal — feito pra feed, reels, ads e formatos longos que constroem confiança. Você fica no que importa. A gente cuida da câmera, do calendário e dos comentários.",
      sections: [
        {
          h2: "Estratégia e roteiro",
          body: "Plano de conteúdo trimestral amarrado em metas de negócio — não métrica de vaidade. Pilares editoriais, janelas de distribuição, equilíbrio conteúdo/ad, roteiros prontos pra filmar. Entregamos shot list, não só deck.",
        },
        {
          h2: "Captação e edição de vídeo",
          body: "Shoots presenciais com diretor, operador de câmera e som. Edição multi-formato — vertical pra reels e TikTok, horizontal pra site e YouTube, quadrado pra ads. Cor, sound design, legendas, motion. Entregue em ritmo semanal.",
        },
        {
          h2: "Fotografia",
          body: "Shoots editoriais de lifestyle alinhados com a direção do vídeo — produto, time, bastidor, still hero. Uma cara em toda superfície, zero foto de banco.",
        },
        {
          h2: "Gestão de redes sociais",
          body: "Calendário, legenda, hashtag, community management, revisão semanal de performance. Estratégia que cabe num dashboard, execução que você não precisa monitorar.",
        },
      ],
      faqs: [
        {
          q: "Quantos dias de shoot por mês?",
          a: "Os retainers normalmente incluem 1-2 dias de shoot/mês, gerando 20-30 ativos finalizados pra feed, reels e ads. A gente dimensiona conforme o mix de canais.",
        },
        {
          q: "Preciso aparecer na câmera?",
          a: "Nem sempre — adaptamos a estratégia. Se conteúdo do fundador é o caminho, treinamos. Se é produto ou bastidor, rodamos sem você.",
        },
        {
          q: "Onde vocês captam?",
          a: "Locação em Sydney, Melbourne, Brisbane, Gold Coast, SP, Floripa. Levamos iluminação, áudio e kit completo. Estúdio sob demanda.",
        },
        {
          q: "Quem é dono das gravações?",
          a: "Você. Raw, edições, fotos — seus na entrega. Mantemos backup pra re-edições.",
        },
      ],
    },
    branding: {
      slug: "branding",
      cardEyebrow: "02",
      glyph: "◆",
      cardTitle: "Marca e Identidade",
      cardDesc: "Posicionamento, identidade, aplicações, brandbook. O sinal, reconstruído.",
      metaTitle: "Identidade de Marca e Estratégia — Vizzo",
      metaDescription:
        "Identidade estratégica de marca, plotagem veicular, uniformes e sistemas completos para operadores e marcas lifestyle.",
      h1: "Sistemas de marca que justificam o premium.",
      intro:
        "Marca premium muda o cliente que te chama. Mais intenção, menos negociação, mais indicação. Reconstruímos o sinal de ponta a ponta — estratégia primeiro, sistema de identidade depois, aplicações reais por último.",
      sections: [
        {
          h2: "Posicionamento e voz",
          body: "Workshop estratégico que define público, promessa, prova e tom. Saímos com posicionamento de uma frase que tudo herda.",
        },
        {
          h2: "Sistema de identidade",
          body: "Logo, paleta, tipografia, iconografia, direção fotográfica. Desenhado como sistema, não logo solto — pra todo ativo futuro ficar no padrão sem a gente na sala.",
        },
        {
          h2: "Aplicações",
          body: "Plotagem, uniforme, sinalização, templates sociais, orçamento, nota fiscal, cartão. A marca aparece no mundo real, não só no moodboard.",
        },
        {
          h2: "Brandbook",
          body: "Brandbook de 60+ páginas que qualquer designer, agência ou hire futuro pega e roda. Entregamos fontes, specs de impressão, exports web.",
        },
      ],
      faqs: [
        {
          q: "Quanto tempo leva?",
          a: "Duas a três semanas pra identidade e materiais. Mais uma semana se quiser plotagem física aplicada.",
        },
        {
          q: "Redesenham logo existente ou começam do zero?",
          a: "Ambos. Refresh quando o equity vale preservar, rebrand completo quando não.",
        },
        {
          q: "Vocês cuidam da plotagem?",
          a: "Sim — parceiros em SP, Floripa, Sydney, Melbourne, ou trabalhamos com seu fornecedor a partir dos nossos arquivos.",
        },
        {
          q: "Os arquivos são meus?",
          a: "Completamente. Fontes, exports, specs, brandbook em PDF.",
        },
      ],
    },
    growth: {
      slug: "growth",
      cardEyebrow: "03",
      glyph: "↗",
      cardTitle: "Web e Crescimento",
      cardDesc: "Sites que convertem, ads que performam, SEO que compõe.",
      metaTitle: "Web, Mídia Paga e SEO para Crescimento — Vizzo",
      metaDescription:
        "Sites de alta conversão, Google e Meta Ads, SEO local e motor de reviews. Crescimento de performance para operadores e marcas.",
      h1: "Seja o primeiro a quem ligam. Seja o único que lembram.",
      intro:
        "Crescimento é disciplina própria — e não funciona se marca e conteúdo não puxam pro mesmo lado. Rodamos a stack de performance inteira: site que converte, mídia paga afiada em custo por orçamento, SEO local que compõe e motor de reviews que roda sozinho.",
      sections: [
        {
          h2: "Sites que convertem",
          body: "Stack moderna (Next.js, Vercel) pra carregar em menos de 2s, marcado em schema pra rich results, instrumentado pra analytics desde o dia um. Arquitetura, copy, design, build — tudo aqui.",
        },
        {
          h2: "Aquisição paga",
          body: "Google e Meta Ads afinados pros seus jobs e área de atendimento. Match types apertados, negativas refinadas, landing pages por ad group. Relatório em custo por orçamento, não impressão.",
        },
        {
          h2: "SEO local e GBP",
          body: "Google Business Profile reconstruído ponta a ponta. Landing pages por bairro, schema LocalBusiness, limpeza de citação nos diretórios que mexem no map pack.",
        },
        {
          h2: "Motor de reviews",
          body: "Pedidos automáticos via SMS e e-mail no dia que o job termina. Maior parte dos clientes adiciona 5-12 avaliações novas no Google por mês nos primeiros 90 dias.",
        },
      ],
      faqs: [
        {
          q: "Quanto custa um site?",
          a: "Entre R$ 8k e R$ 30k dependendo do escopo. Manda o briefing, voltamos com proposta fixa em 24h.",
        },
        {
          q: "Qual orçamento realista pra Google Ads?",
          a: "R$ 3k-R$ 15k/mês em spend é típico pra serviços e local, fora da gestão.",
        },
        {
          q: "Quanto tempo até ver lead?",
          a: "Google Ads: semana um. SEO local: 60-90 dias pra movimento, 6+ meses pra composição. Reviews: do primeiro job pós-lançamento.",
        },
        {
          q: "Vocês cuidam de hosting e manutenção?",
          a: "Sim. Vercel ou Cloudflare, atualização mensal num plano leve de manutenção, SSL e uptime monitorados.",
        },
      ],
    },
    automation: {
      slug: "automation",
      cardEyebrow: "04",
      glyph: "◌",
      cardTitle: "Automação com IA",
      cardDesc: "Bots de WhatsApp, follow-up de orçamento, agendamento. Menos admin, mais horas faturáveis.",
      metaTitle: "Automação com IA — Bots WhatsApp e Fluxos de Orçamento — Vizzo",
      metaDescription:
        "Assistentes WhatsApp com IA, follow-up de orçamento, agendamento inteligente e fluxos de reativação para operadores ambiciosos.",
      h1: "Menos burocracia. Mais horas faturáveis.",
      intro:
        "Maioria das operações perde mais por follow-up lento do que por job perdido. Automação com IA fecha esse gap sem contratar recepcionista. Construímos assistentes que orçam, qualificam, dão follow-up e agendam — no WhatsApp, SMS, e-mail — enquanto você fica na operação.",
      sections: [
        {
          h2: "Assistentes WhatsApp e SMS",
          body: "Assistente que responde a primeira mensagem em segundos, qualifica o job, agenda visita e te chama só quando tem decisão real. Treinado nos seus serviços, faixas de preço e tom.",
        },
        {
          h2: "Fluxos de follow-up",
          body: "Todo orçamento recebe sequência de 3 toques — valor agregado, prova social, urgência leve — nos canais que o cliente prefere. Maior parte recupera 20-30% dos orçamentos que esfriariam.",
        },
        {
          h2: "Agendamento e reativação",
          body: "Calendário que previne conflito, lembretes que cortam no-show, reativação de clientes antigos caindo direto na agenda.",
        },
      ],
      faqs: [
        {
          q: "O cliente vai saber que é bot?",
          a: "Transparência total — o assistente se identifica se perguntado, transfere pra você em algo emocional ou complexo, e você assume a conversa a qualquer hora.",
        },
        {
          q: "Em que ferramentas constroem?",
          a: "n8n, Make, APIs OpenAI/Anthropic e WhatsApp Business API. Tudo seu, nada amarrado.",
        },
        {
          q: "Qual o ROI?",
          a: "Conservador: 5-10 horas/semana de admin salvas + 20% mais orçamentos convertidos. Pra maioria, paga o sistema no primeiro mês.",
        },
        {
          q: "Integra com meu sistema de gestão?",
          a: "ServiceM8, Tradify, AroFlo, simPRO, Pipedrive, RD Station — sim. Custom recebe conector custom.",
        },
      ],
    },
  },
  workIndex: {
    metaTitle: "Cases — Trabalhos Selecionados",
    metaDescription:
      "Cases selecionados da Vizzo em conteúdo, branding, crescimento e automação com IA. Números reais, resultados reais.",
    eyebrow: "Trabalhos selecionados",
    h1: "Números primeiro. Histórias depois.",
    sub: "Alguns projetos que temos orgulho. O briefing muda, o padrão não.",
  },
  about: {
    metaTitle: "Estúdio — Sobre a Vizzo",
    metaDescription:
      "Vizzo é um estúdio bicultural de conteúdo e criação operando entre Austrália e Brasil. Construímos marcas que merecem ser seguidas e operações que merecem ser contratadas.",
    eyebrow: "Estúdio",
    h1: "Um estúdio pequeno e sênior.",
    intro:
      "Sem account manager fazendo telefone sem fio. Sem júnior aprendendo no seu projeto. Você fala com quem está fazendo — estrategista, diretor, designer, lead de operações. Operamos entre Sydney, Melbourne e São Paulo. Bicultural, bilíngue, viesados a entregar.",
    sections: [
      {
        h2: "Por que existimos",
        body: "Maioria das marcas é over-agency e under-served. Cinco fornecedores cobrando retainer, nenhum responsável pelo mesmo número. A gente une disciplinas que nunca deveriam ter sido separadas — conteúdo, marca, crescimento, ops — num time só.",
      },
      {
        h2: "Como trabalhamos",
        body: "Pequeno, sênior, embedded. Um lead de projeto, uma call semanal, um canal de Slack. Dia de shoot quando precisa. Assíncrono quando não precisa. Entregas no prazo, nunca em desculpa.",
      },
      {
        h2: "No que acreditamos",
        body: "Premium não é faixa de preço — é sinal. Acerta o sinal e o preço vem junto. Esse é o trabalho.",
      },
    ],
  },
  contact: {
    metaTitle: "Contato — Vizzo",
    metaDescription:
      "Fale com a Vizzo. WhatsApp, telefone ou e-mail. Proposta em 24 horas úteis.",
    eyebrow: "Contato",
    h1: "Vamos conversar.",
    sub: "WhatsApp é o mais rápido. Respondemos em horário comercial, BRT.",
    channels: {
      whatsapp: "WhatsApp",
      whatsappSub: "Resposta mais rápida",
      call: "Telefone",
      callSub: "Seg-sex, 9-18",
      email: "E-mail",
      emailSub: "Pra briefings e propostas",
    },
    form: {
      title: "Mande um briefing",
      sub: "Conte sobre o negócio e o que está tentando resolver. Voltamos com proposta em 24h úteis.",
      name: "Seu nome",
      email: "E-mail",
      trade: "Qual o negócio?",
      message: "O que você quer resolver?",
      submit: "Enviar briefing",
      success: "Valeu — falamos em até 24 horas úteis.",
    },
  },
  programmatic: {
    metaTitle: (tradePlural: string, city: string) =>
      `Marketing para ${tradePlural} em ${city} — Vizzo`,
    metaDescription: (tradePlural: string, city: string) =>
      `Conteúdo, branding, sites, Google Ads e automação com IA para ${tradePlural} em ${city}. Construído pra ganhar busca local e fechar trabalhos premium.`,
    eyebrow: (city: string) => `${city} · Brasil`,
    h1: (tradePlural: string, city: string) =>
      `Marketing para ${tradePlural} em ${city}.`,
    intro: (tradePlural: string, city: string) =>
      `${city} é um dos mercados mais competitivos pra serviços. Cliente googla antes de ligar, scrolla antes de googlar e paga premium pra quem aparece bem montado em toda superfície. A gente ajuda ${tradePlural} a ganhar esse cliente — com motor de conteúdo que ganha atenção, marca pra cobrar premium, site pra converter e lead engine afiado pra CEPs de ${city}.`,
    sections: {
      whyLocal: (city: string) => `Por que local importa em ${city}`,
      whyLocalBody: (tradeSingular: string, city: string) =>
        `Agência nacional não pega ${city}. Perde intenção em nível de bairro, ignora os diretórios que movem o map pack e ship o mesmo padrão pra ${tradeSingular} em qualquer canto do país. A gente monta campanha em nível de CEP e conteúdo em nível de bairro — única forma de superar o concorrente da esquina.`,
      whatWeDo: "O que fazemos pra operadores como você",
      whatWeDoBullets: [
        "Shoots mensais de conteúdo — vídeo, foto, social",
        "SEO local: GBP, landing pages por bairro, limpeza de citação",
        "Google Ads tunado pra área e economia de orçamento",
        "Motor de reviews compondo 5-12 avaliações novas por mês",
        "Site construído pra converter seus tipos de job",
        "Identidade, plotagem e uniformes que comunicam qualidade",
      ],
      cta: (city: string) => `Falar sobre seu negócio em ${city}`,
    },
    related: (city: string) => `Também atendemos em e ao redor de ${city}`,
  },
  notFound: {
    metaTitle: "Página não encontrada — Vizzo",
    h1: "Não encontramos essa página.",
    sub: "Talvez tenha mudado de lugar ou nunca existiu. Tenta uma dessas.",
    links: [
      { label: "Início", href: "" },
      { label: "Serviços", href: "services" },
      { label: "Cases", href: "work" },
      { label: "Contato", href: "contact" },
    ],
  },
};

const dicts = { en, pt } satisfies Record<Locale, Dict>;

export function getDict(locale: Locale): Dict {
  return dicts[locale];
}

export type { Dict };
