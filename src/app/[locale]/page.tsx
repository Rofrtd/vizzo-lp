import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ICPStrip } from "@/components/ICPStrip";
import { PartnersStrip } from "@/components/PartnersStrip";
import { ValueProps } from "@/components/ValueProps";
import { ServicesGrid } from "@/components/ServicesGrid";
import { CasesPreview } from "@/components/CasesPreview";
import { PackagesSection } from "@/components/PackagesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FinalCTA } from "@/components/FinalCTA";
import { getDict } from "@/lib/i18n";
import { isLocale, type Locale } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).home;
  return buildMetadata({
    locale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;
  return (
    <>
      <Hero locale={l} />
      <PartnersStrip locale={l} />
      <ICPStrip locale={l} />
      <ValueProps locale={l} />
      <ServicesGrid locale={l} variant="preview" />
      <CasesPreview locale={l} />
      <PackagesSection locale={l} />
      <ProcessSection locale={l} />
      <FinalCTA locale={l} />
    </>
  );
}
