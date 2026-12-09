export type Trade = {
  slug: string;
  en: { singular: string; plural: string };
  pt: { singular: string; plural: string };
};

export const TRADES: Trade[] = [
  {
    slug: "electrician",
    en: { singular: "electrician", plural: "electricians" },
    pt: { singular: "eletricista", plural: "eletricistas" },
  },
  {
    slug: "plumber",
    en: { singular: "plumber", plural: "plumbers" },
    pt: { singular: "encanador", plural: "encanadores" },
  },
  {
    slug: "builder",
    en: { singular: "builder", plural: "builders" },
    pt: { singular: "construtor", plural: "construtores" },
  },
  {
    slug: "carpenter",
    en: { singular: "carpenter", plural: "carpenters" },
    pt: { singular: "marceneiro", plural: "marceneiros" },
  },
  {
    slug: "landscaper",
    en: { singular: "landscaper", plural: "landscapers" },
    pt: { singular: "paisagista", plural: "paisagistas" },
  },
  {
    slug: "painter",
    en: { singular: "painter", plural: "painters" },
    pt: { singular: "pintor", plural: "pintores" },
  },
  {
    slug: "roofer",
    en: { singular: "roofer", plural: "roofers" },
    pt: { singular: "telhadista", plural: "telhadistas" },
  },
  {
    slug: "hvac",
    en: { singular: "HVAC technician", plural: "HVAC technicians" },
    pt: { singular: "técnico de ar-condicionado", plural: "técnicos de ar-condicionado" },
  },
];

export function getTrade(slug: string): Trade | undefined {
  return TRADES.find((t) => t.slug === slug);
}
