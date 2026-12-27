import Link from "next/link";
import { companyLinks, legalLinks, segmentLinks, serviceGroups, telHref } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Brand } from "./brand";

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-white">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="block py-1.5 hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { brand, contact, social, features } = site;

  return (
    <footer className="bg-primary-deep text-sm text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Brand className="text-white" />
          <p>{brand.description}</p>
          <address className="space-y-1 not-italic">
            <a href={telHref(contact.phone)} className="block text-lg font-bold text-white">
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="block hover:underline">
              {contact.email}
            </a>
            {contact.address && (
              <span className="block">
                {contact.address.street}, {contact.address.city} {contact.address.postcode}
              </span>
            )}
          </address>
          <dl>
            {contact.hours.map((row) => (
              <div key={row.days} className="flex justify-between gap-3">
                <dt>{row.days}</dt>
                <dd>{row.time}</dd>
              </div>
            ))}
          </dl>
          {social.length > 0 && (
            <ul className="flex gap-4">
              {social.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <LinkColumn title="Company" links={companyLinks} />
        <div className="space-y-8">
          <LinkColumn title="Specialist" links={segmentLinks} />
          <LinkColumn title="Legal" links={legalLinks} />
        </div>
        <div className="space-y-6">
          {serviceGroups.map((group) => (
            <LinkColumn key={group.name} title={group.name} links={group.links} />
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs">
          © {brand.name}. All rights reserved.
          {features.demoLabels && " Demonstration website: the business, contact details and content are fictional."}
        </p>
      </div>
    </footer>
  );
}
