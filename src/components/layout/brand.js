import { Droplets } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Brand({ className = "" }) {
  const { name, logo } = site.brand;

  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 whitespace-nowrap text-base font-extrabold sm:text-lg ${className}`}>
      {logo ? (
        <Image src={logo.src} alt={logo.alt} width={160} height={40} className="h-10 w-auto" />
      ) : (
        <>
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary text-white">
            <Droplets aria-hidden className="size-5" />
          </span>
          {name}
        </>
      )}
    </Link>
  );
}
