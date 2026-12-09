import { notFound } from "next/navigation";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, localBusinessSchema, websiteSchema } from "@/lib/seo";
import { SITE, isLocale, type Locale } from "@/lib/site";

export function generateStaticParams() {
  return SITE.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  return (
    <>
      <Topbar locale={typedLocale} />
      <main id="main">{children}</main>
      <Footer locale={typedLocale} />
      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema(),
          websiteSchema(typedLocale),
        ]}
      />
    </>
  );
}
