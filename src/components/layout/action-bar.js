import { FileText, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { telHref, whatsappHref } from "@/lib/navigation";
import { site } from "@/lib/site";

/** Mobile Call and Quote bar, plus the optional WhatsApp button. */
export function ActionBar() {
  const { contact, features } = site;

  return (
    <aside aria-label="Quick contact">
      {features.whatsapp && contact.whatsapp && (
        <a
          href={whatsappHref(contact.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on WhatsApp"
          className="fixed bottom-24 right-4 z-30 inline-flex size-12 items-center justify-center rounded-full bg-[#15803d] text-white shadow-xl transition hover:scale-105 lg:bottom-6 lg:right-6 lg:size-14"
        >
          <MessageCircle aria-hidden className="size-7" />
        </a>
      )}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-primary-line bg-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <a href={telHref(contact.phone)} className="btn btn-outline">
          <Phone aria-hidden className="size-4" /> Call
        </a>
        <Link href="/get-a-quote" className="btn btn-primary">
          <FileText aria-hidden className="size-4" /> Quote
        </Link>
      </div>
    </aside>
  );
}
