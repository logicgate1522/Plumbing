import { pageMetadata } from "@/lib/seo";
import { Clock, Mail, MapPin, MessageCircle, Phone, Siren } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { telHref, whatsappHref } from "@/lib/navigation";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Call, email or send a message to ${site.brand.name}.`,
  path: "/contact",
  image: "/images/company/contact-enquiry.png",
});

function Detail({ icon: Icon, title, children }) {
  return (
    <div className="card flex gap-4">
      <span className="icon-tile shrink-0"><Icon aria-hidden /></span>
      <div className="min-w-0 wrap-break-word">
        <h2 className="text-lg">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default function ContactPage() {
  const { contact, features, social } = site;
  const link = "font-bold text-primary hover:underline";

  return (
    <>
      <Hero
        crumbs={[{ label: "Contact" }]}
        title="Contact us"
        text="Call for anything urgent, or send a message and we will get back to you."
        image={{ src: "/images/company/contact-enquiry.png", alt: "Team member taking an enquiry by telephone at a desk" }}
      />

      <div className="section">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Detail icon={Phone} title="Phone">
            <a href={telHref(contact.phone)} className={link}>{contact.phone}</a>
          </Detail>
          {contact.emergencyPhone && (
            <Detail icon={Siren} title="Emergencies">
              <a href={telHref(contact.emergencyPhone)} className={link}>{contact.emergencyPhone}</a>
              <p className="text-sm text-muted">{contact.emergencyAvailability ?? "Call to check current availability."}</p>
            </Detail>
          )}
          <Detail icon={Mail} title="Email">
            <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
          </Detail>
          {contact.address && (
            <Detail icon={MapPin} title="Address">
              <address className="not-italic text-muted">
                {contact.address.street}<br />{contact.address.city} {contact.address.postcode}
              </address>
            </Detail>
          )}
          <Detail icon={Clock} title="Working hours">
            <dl className="text-sm text-muted">
              {contact.hours.map((row) => (
                <div key={row.days}>
                  <dt className="inline font-semibold">{row.days}: </dt>
                  <dd className="inline">{row.time}</dd>
                </div>
              ))}
            </dl>
          </Detail>
          {features.whatsapp && contact.whatsapp && (
            <Detail icon={MessageCircle} title="WhatsApp">
              <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className={link}>
                Send a message
              </a>
            </Detail>
          )}
        </div>
      </div>

      <div className="bg-primary-soft">
        <div className="container-page section grid items-start gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="Message us" title="Send an enquiry" text="Tell us what you need. For anything urgent, please call instead." />
            {social.length > 0 && (
              <ul className="flex flex-wrap gap-4">
                {social.map((item) => (
                  <li key={item.url}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className={link}>{item.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-3xl bg-surface p-6 shadow-xl sm:p-10">
            <EnquiryForm variant="contact" demo={site.mode === "demo"} phone={contact.phone} />
          </div>
        </div>
      </div>

      {contact.mapEmbedUrl && (
        <iframe title={`Map showing ${site.brand.name}`} src={contact.mapEmbedUrl} loading="lazy" className="block h-96 w-full border-0" />
      )}
    </>
  );
}
