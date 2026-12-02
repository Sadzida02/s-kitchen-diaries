import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/fredoka/index.css";
import "@fontsource-variable/dynapuff/index.css";
import "@fontsource-variable/nunito/index.css";
import "@fontsource/capriola/400.css";
import "@fontsource/schoolbell/400.css";
import "@fontsource/patrick-hand/latin-ext-400.css";
import "@fontsource/patrick-hand/latin-400.css";
import "@fontsource-variable/playfair-display/index.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ClickSound from "@/components/ClickSound";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/dictionaries";
import { LOCALES, isLocale } from "@/lib/i18n";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";

// one copy of the whole site per language
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    // the live address, so link previews (WhatsApp, Instagram, Google) find the images
    metadataBase: new URL(SITE_URL),
    title: { default: t.site.name, template: `%s · ${t.site.name}` },
    description: t.site.description,
    // tells Google which address is the real one for each page (the www address, never the old vercel.app one)
    alternates: { canonical: "./" },
    // the short name under the icon on an iPhone home screen
    appleWebApp: { title: "Sweet & Salty" },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      {/* browser add-ons (like Grammarly) add attributes to <body> before React loads; that is harmless */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          {t.nav.skip}
        </a>
        <SiteHeader lang={lang} />
        <main id="main">{children}</main>
        <SiteFooter lang={lang} />
        <ClickSound />
        <ScrollReveal />
        {/* Vercel Web Analytics: counts visits and visitors without cookies (only on the live site) */}
        <Analytics />
      </body>
    </html>
  );
}
