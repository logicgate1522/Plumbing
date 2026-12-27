import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.brand.name} uses the information you send us.`,
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return <LegalPage slug="privacy-policy" />;
}
