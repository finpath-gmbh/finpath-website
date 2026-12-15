"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, X } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import { links } from "@/content/company";
import { brand } from "@/content/images";
import { audienceHome, audienceOf, headerCta, mainNav } from "@/content/navigation";
import { AudienceSwitch } from "./AudienceSwitch";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function isActive(href: string, pathname: string) {
  const path = href.split("#")[0];
  return path !== "/" && (pathname === path || pathname.startsWith(`${path}/`));
}

export function SiteHeader() {
  const pathname = usePathname();
  const audience = audienceOf(pathname);
  const nav = mainNav[audience];
  const cta = headerCta[audience];
  const menuId = useId();

  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 12, () => false);
  // The menu stays open only on the page where it was opened, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const closeMenu = () => setOpenOn(null);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition",
        (scrolled || open) && "bg-brand-paper/85 shadow-[0_1px_0_rgba(81,45,109,0.08)] backdrop-blur-xl",
      )}
    >
      <div className="container-fp flex h-20 items-center gap-4">
        <Link href={audienceHome[audience]} className="shrink-0" aria-label="Finpath – zur Startseite">
          <Image {...brand.logoPurple} alt="Finpath" loading="eager" className="h-8 w-auto sm:h-9" />
        </Link>
        <div className="hidden md:block">
          <AudienceSwitch pillId="audience-pill-header" />
        </div>
        <nav className="ml-auto hidden items-center gap-0.5 xl:flex" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href, pathname) ? "page" : undefined}
              className={cn(
                "rounded-full px-2 py-2 text-sm font-medium whitespace-nowrap transition hover:text-brand-purple",
                isActive(item.href, pathname) ? "text-brand-purple" : "text-brand-ink/70",
              )}
            >
              {item.label}
            </Link>
          ))}
          {audience === "kunden" && (
            <SmartLink
              href={links.referral}
              className="flex items-center gap-1.5 rounded-full bg-brand-gold-soft px-3 py-2 text-sm font-semibold whitespace-nowrap text-brand-purple transition hover:bg-brand-gold/40"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Empfehlen
            </SmartLink>
          )}
        </nav>
        <div className="hidden whitespace-nowrap xl:ml-2 xl:block">
          <SmartLink href={cta.href} className="btn-primary px-5! py-2.5!">
            {cta.label}
          </SmartLink>
        </div>
        <div className="ml-auto md:hidden">
          <AudienceSwitch pillId="audience-pill-header-short" short />
        </div>
        <button
          type="button"
          className="rounded-full p-2 text-brand-purple md:ml-auto xl:ml-0 xl:hidden"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Menü schliessen" : "Menü öffnen"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="container-fp xl:hidden"
          >
            <nav aria-label="Menü" className="glass-card mb-4 space-y-2 p-5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="block w-full rounded-2xl px-4 py-3 text-left font-medium hover:bg-brand-purple-soft"
                >
                  {item.label}
                </Link>
              ))}
              {audience === "kunden" && (
                <SmartLink
                  href={links.referral}
                  className="flex w-full items-center gap-2 rounded-2xl bg-brand-gold-soft px-4 py-3 font-semibold text-brand-purple"
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  Finpath weiterempfehlen
                </SmartLink>
              )}
              <div className="pt-2">
                <SmartLink href={cta.href} className="btn-primary w-full">
                  {cta.label}
                </SmartLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
