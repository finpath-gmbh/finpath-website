import Image from "next/image";
import { cacheLife } from "next/cache";
import { SmartLink } from "@/components/ui/SmartLink";
import { company } from "@/content/company";
import { brand, pfaediArt } from "@/content/images";
import { footer } from "@/content/navigation";
import { AudienceSwitch } from "./AudienceSwitch";

/** The year is cached for a day, so prerendered pages stay static and still show the current year. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="relative bg-brand-ink pt-16 text-white">
      <Image
        {...pfaediArt.lookUp}
        alt=""
        sizes="96px"
        className="pointer-events-none absolute -top-[5.5rem] right-6 h-24 w-auto sm:right-16"
      />
      <div className="container-fp grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Image {...brand.logoWhite} alt="Finpath" className="h-9 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-white/60">{footer.text}</p>
          <div className="mt-6 max-w-xs">
            <AudienceSwitch pillId="audience-pill-footer" fullWidth />
          </div>
        </div>
        {footer.columns.map((column) => (
          <div key={column.title}>
            <h2 className="mb-4 text-sm font-semibold text-white">{column.title}</h2>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className="text-white/60 hover:text-white">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-fp flex flex-wrap items-center justify-between gap-3 py-6 text-xs text-white/45">
          <span>
            © <CurrentYear /> {company.legalName}
          </span>
          <nav aria-label="Rechtliches" className="flex gap-5">
            {footer.legal.map((link) => (
              <SmartLink key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </SmartLink>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
