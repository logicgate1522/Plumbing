import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `The terms for using the ${site.brand.name} website and sending enquiries.`,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
