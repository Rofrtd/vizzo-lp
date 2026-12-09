// All copy for the home page lives here so it can be edited in one place.

export const NAV = [
  { label: "What we build", href: "#services" },
  { label: "Examples", href: "#work" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
] as const;

export const HERO = {
  eyebrow: "Software · AI · Automation — Sydney",
  h1: ["Software that does", "the busywork."],
  sub: "Custom apps, AI agents and automations for Australian businesses. You deal directly with the engineer who builds it, and you see working software in weeks, not quarters.",
  ctaPrimary: "Book a free 30-min call",
  ctaSecondary: "See examples",
  ticker: [
    "Internal tools",
    "Client portals",
    "AI agents",
    "Document automation",
    "CRM & API integrations",
    "Dashboards & reporting",
    "Workflow automation",
    "Data clean-up",
  ],
};

export const PROBLEM = {
  eyebrow: "Sound familiar?",
  title: "If your team does it every week, software can probably do it for them.",
  pains: [
    "Copying the same data between your CRM, spreadsheets and inbox.",
    "Rebuilding the same document, report or quote by hand.",
    "Chasing follow-ups that slip when the week gets busy.",
    "Paying for three tools that almost do what you need.",
  ],
  closer: "That’s software waiting to be written.",
  runLog: {
    label: "What it looks like",
    title: "Monday, 8:02 am",
    steps: [
      "New enquiries read and sorted by priority",
      "CRM updated, no copy-paste",
      "Follow-up emails drafted for review",
      "Weekly report built and sent to the team",
    ],
    footer: "Your team’s job: check, approve, get on with the day.",
  },
};

export const SERVICES = {
  eyebrow: "What we build",
  title: "Three ways to get your week back.",
  sub: "Most projects mix all three. We start with the problem, not the technology.",
  items: [
    {
      key: "software",
      title: "Custom software",
      body: "Portals, internal tools and dashboards shaped around how your team actually works, not the other way round.",
      bullets: [
        "Client and staff portals",
        "Internal tools and admin panels",
        "Dashboards and reporting",
        "Web apps that work on any device",
      ],
    },
    {
      key: "ai",
      title: "AI agents",
      body: "Assistants that read, draft, sort and answer, using your documents and your rules, with a person signing off on anything that matters.",
      bullets: [
        "Email and document triage",
        "Drafting quotes, reports and replies",
        "Answers from your own data",
        "Human approval built in",
      ],
    },
    {
      key: "automation",
      title: "Automations & integrations",
      body: "Connect the tools you already pay for so data moves on its own: CRM, email, spreadsheets, accounting and anything with an API.",
      bullets: [
        "CRM and spreadsheet sync",
        "Automatic document generation",
        "Scheduled reports and alerts",
        "API and webhook integrations",
      ],
    },
  ],
} as const;

export const WORK = {
  eyebrow: "Recent work",
  title: "Real problems, solved in software.",
  sub: "Client names stay private. We’re happy to walk you through either one on a call.",
  items: [
    {
      sector: "Finance · Mortgage broking",
      title: "A daily call list for a mortgage-broking team",
      body: "A web app that turns the team’s client book into a prioritised daily call list, so brokers know who to call today and nobody falls through the cracks.",
      tags: ["Custom software", "Prioritisation", "Team access"],
    },
    {
      sector: "Property · Real estate office",
      title: "Appraisal-pack automation for a real estate office",
      body: "A private portal where agents enter a property address and get a branded appraisal pack back in minutes, not hours.",
      tags: ["Portal", "Document automation", "AI"],
    },
  ],
  next: {
    title: "Your busywork could be next.",
    cta: "Tell us about it",
  },
};

export const PROCESS = {
  eyebrow: "How it works",
  title: "Start with a pilot, not a big project.",
  sub: "You see working software on your own data before you commit to more. If it earns its keep, we roll it out. If it doesn’t, you’ve spent weeks, not a year.",
  steps: [
    {
      n: "01",
      title: "Free 30-minute call",
      body: "Tell us what eats your team’s week. We’ll tell you honestly whether software is the answer, and what a first version could look like.",
    },
    {
      n: "02",
      title: "Fixed-price pilot",
      body: "We build a small, working version on your real data, for a price agreed upfront. Your team tests it in their actual week, not on a slide.",
    },
    {
      n: "03",
      title: "Roll out and support",
      body: "Once it’s earning its keep, we roll it out to the whole team, add what’s missing, and stay on for support if you want us to.",
    },
  ],
};

export const WHY = {
  eyebrow: "Why Vizzo",
  title: "No account managers. No lock-in.",
  items: [
    {
      title: "Direct with the builder",
      body: "You talk to the engineer who designs and writes your software. Nothing gets lost in a hand-off.",
    },
    {
      title: "You own it",
      body: "Your code, your data, your accounts. If we ever part ways, everything stays with you.",
    },
    {
      title: "Your data stays yours",
      body: "We use AI services on business terms that don’t train on your data, and we document where everything is stored.",
    },
    {
      title: "Fixed price per stage",
      body: "Every stage is quoted upfront, so there are no open-ended hourly bills.",
    },
  ],
};

export const FAQS = {
  eyebrow: "FAQ",
  title: "Questions we usually get.",
  items: [
    {
      q: "How much does it cost?",
      a: "It depends on the problem, so we quote each stage at a fixed price before we start. The pilot is deliberately small, so you can test the idea without a big commitment.",
    },
    {
      q: "How long does it take?",
      a: "A pilot is scoped to be working in weeks, not months. You’ll see progress along the way, not just at the end.",
    },
    {
      q: "Who owns the code and the data?",
      a: "You do. The code, the data and the accounts it runs on are yours. We can host and maintain it for you, or hand it over to your team.",
    },
    {
      q: "Is it safe to use AI with our data?",
      a: "We use AI services on business terms that don’t train on your data, give each tool only the access it needs, and keep a person in the loop for anything that goes out to a client.",
    },
    {
      q: "Will it work with the tools we already use?",
      a: "Usually, yes. If a tool has an API, an export or even a shared inbox, we can work with it. We’d rather build on what you already pay for than make you switch.",
    },
    {
      q: "Do you only work with real estate and finance?",
      a: "No. Those are recent examples. If your team repeats the same work every week, we’d like to hear about it.",
    },
  ],
};

export const FINAL_CTA = {
  eyebrow: "Let’s talk",
  title: "Tell us what’s eating your team’s week.",
  sub: "Book a free 30-minute call. No slides and no hard sell, just an honest look at what could be automated.",
  emailLabel: "Email us",
  phoneLabel: "Call",
};

export const CLIENTS = {
  title: "Clients and partners we’ve worked with",
  // w/h are the trimmed image sizes; the strip uses them to give every logo
  // roughly the same visual weight.
  logos: [
    { name: "Loan Market", src: "/clients/loan-market.svg", w: 131, h: 65 },
    { name: "Norv", src: "/clients/norv.png", w: 509, h: 144 },
    { name: "Roam Access", src: "/clients/roam-access.png", w: 800, h: 107 },
    { name: "Infynia", src: "/clients/infynia.png", w: 800, h: 125 },
    { name: "Conecta Tijucas", src: "/clients/conecta-tijucas.png", w: 800, h: 265 },
    { name: "OrbisNet", src: "/clients/orbisnet.png", w: 658, h: 400 },
    { name: "Buchele Automação", src: "/clients/buchele-automacao.png", w: 800, h: 250 },
    { name: "Lexmaile", src: "/clients/lexmaile.png", w: 282, h: 94 },
    { name: "New Seed Painting", src: "/clients/new-seed-painting.png", w: 724, h: 400 },
    { name: "Buchele Materiais Elétricos", src: "/clients/buchele-materiais-eletricos.png", w: 800, h: 201 },
    { name: "Casa Connect", src: "/clients/casa-connect.png", w: 800, h: 317 },
    { name: "Rock Bar", src: "/clients/rock-bar.png", w: 594, h: 400 },
  ],
};
