import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { telHref } from "@/lib/navigation";
import { site } from "@/lib/site";

/** Layered hero: photo, brand-tinted shade for legible text, then content. */
export function Hero({ title, text, image, eyebrow, crumbs, tall = false, actions, children }) {
  return (
    <div className="band">
      {/* On wide screens the photo keeps to the right, so less of it is cropped away. */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[62%]">
        <Image src={image.src} alt={image.alt} fill preload fetchPriority="high" quality={60} sizes="(min-width: 48rem) 62vw, 100vw" className="hero-photo object-cover object-[70%_18%]" />
      </div>
      <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
      <div className={`container-page flex flex-col justify-center gap-6 py-14 ${tall ? "lg:min-h-[clamp(40rem,36vw,52rem)]" : "lg:min-h-[clamp(32rem,28vw,42rem)]"}`}>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="max-w-xl space-y-5 xl:max-w-2xl 2xl:max-w-3xl">
          {eyebrow && <p className="text-sm font-bold uppercase tracking-widest">{eyebrow}</p>}
          <h1 className={tall ? "text-4xl sm:text-6xl 2xl:text-7xl" : "text-4xl sm:text-5xl 2xl:text-6xl"}>{title}</h1>
          <p className="text-lg text-slate-100">{text}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {actions ?? (
              <>
                <Link href="/get-a-quote" className="btn btn-light">Request a Quote</Link>
                <a href={telHref(site.contact.phone)} className="btn border-white/70 text-white hover:bg-white/10">
                  <Phone aria-hidden className="size-4" /> Call Now
                </a>
              </>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
