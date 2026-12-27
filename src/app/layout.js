import { ActionBar } from "@/components/layout/action-bar";
import { Footer } from "@/components/layout/footer";
import { InfoStrip, Navbar } from "@/components/layout/header";
import { JsonLd } from "@/components/seo/json-ld";
import { DemoToolbar } from "@/components/theme/demo-toolbar";
import { InlineScript } from "@/components/theme/inline-script";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";
import { business } from "@/lib/structured-data";
import { themeScript } from "@/lib/theme";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(site.seo.siteUrl),
  title: { default: site.brand.name, template: `%s | ${site.brand.name}` },
  description: site.brand.description,
  robots: site.seo.allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({ children }) {
  const { demoToolbar } = site.features;

  return (
    <html
      lang={site.region.locale}
      data-color={site.theme.color}
      data-font={site.theme.font}
      data-scroll-behavior="smooth"
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col pb-20 font-sans lg:pb-0">
        <JsonLd data={business()} />
        {demoToolbar && <InlineScript html={themeScript} />}
        <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
          Skip to content
        </a>
        {demoToolbar && <DemoToolbar defaults={site.theme} />}
        <InfoStrip />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        <ActionBar />
      </body>
    </html>
  );
}
