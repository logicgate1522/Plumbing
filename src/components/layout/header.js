import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { mainLinks, segmentLinks, serviceGroups, telHref } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Brand } from "./brand";
import { MegaMenu } from "./mega-menu";
import { MobileDrawer } from "./mobile-drawer";
import { NavLink } from "./nav-link";

export function InfoStrip() {
  const { contact, region, features } = site;

  return (
    <aside aria-label="Contact information" className="bg-primary text-sm text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 md:justify-between">
        <div className="hidden items-center gap-6 md:flex">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden className="size-4" /> {region.areaName}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden className="size-4" /> {contact.hours[0].days}, {contact.hours[0].time}
          </span>
          <a href={`mailto:${contact.email}`} className="hidden items-center gap-2 hover:underline xl:inline-flex">
            <Mail aria-hidden className="size-4" /> {contact.email}
          </a>
        </div>
        {features.emergencyBanner && contact.emergencyPhone ? (
          <a href={telHref(contact.emergencyPhone)} className="inline-flex items-center gap-2 font-bold hover:underline">
            <Phone aria-hidden className="size-4" /> Emergency? Call {contact.emergencyPhone}
          </a>
        ) : (
          <a href={telHref(contact.phone)} className="inline-flex items-center gap-2 font-bold hover:underline">
            <Phone aria-hidden className="size-4" /> {contact.phone}
          </a>
        )}
      </div>
    </aside>
  );
}

export function Navbar() {
  const linkClass =
    "inline-flex h-20 items-center border-b-2 border-transparent font-semibold hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary";

  return (
    <header className="sticky top-0 z-40 border-b border-primary-line bg-surface">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm lg:flex xl:gap-8">
          {mainLinks.map((link) =>
            link.menu ? (
              <MegaMenu key={link.href} label={link.label} groups={serviceGroups} segments={segmentLinks} />
            ) : (
              <NavLink key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </NavLink>
            ),
          )}
        </nav>
        <Link href="/get-a-quote" className="btn btn-primary hidden lg:inline-flex">
          Get a Quote
        </Link>
        <MobileDrawer links={mainLinks} groups={serviceGroups} segments={segmentLinks} brandName={site.brand.name} />
      </div>
    </header>
  );
}
