"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links } from "@/content/company";
import { consentBanner } from "@/content/tracking";
import {
  clearTrackerCookies,
  loadTrackers,
  readConsent,
  saveConsent,
  trackersLoaded,
  trackLead,
  trackPageView,
  type ConsentChoice,
  type LeadKind,
} from "./trackers";

/** Fired by the "Cookie-Einstellungen" button in the footer. */
export const openCookieSettingsEvent = "fp:cookie-settings";

function leadKind(href: string): LeadKind | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return /bewerbung/i.test(decodeURIComponent(href)) ? null : "email";
  if (/wa\.me\/|whatsapp\.com\//.test(href)) return "whatsapp";
  if (href === links.booking || href.includes("outlook.office.com/book/") || href.includes("calendar.google.com/calendar/")) {
    return "booking";
  }
  return null;
}

/**
 * Cookie notice: Meta Pixel and Google tag load only after "Akzeptieren".
 * Also reports clicks on booking, phone, e-mail and WhatsApp links as leads (only with consent).
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = readConsent();
    // Reading localStorage is only possible after mount, so the banner opens here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved);
    if (saved === "granted") loadTrackers();
    else if (saved === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(openCookieSettingsEvent, reopen);

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      const href = anchor?.getAttribute("href");
      const kind = href ? leadKind(href) : null;
      if (kind) trackLead(kind);
    };
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      window.removeEventListener(openCookieSettingsEvent, reopen);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  const decide = (next: ConsentChoice) => {
    saveConsent(next);
    setChoice(next);
    setOpen(false);
    if (next === "granted") {
      loadTrackers();
    } else if (trackersLoaded()) {
      // Withdrawn after the tags were running: stop them by reloading without them.
      window.gtag?.("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
      window.fbq?.("consent", "revoke");
      clearTrackerCookies();
      window.location.reload();
    } else {
      clearTrackerCookies();
    }
  };

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      tabIndex={-1}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-3xl border border-brand-purple/10 bg-white p-4 text-brand-ink shadow-2xl shadow-brand-purple/20 outline-none sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <h2 id="cookie-title" className="text-base font-semibold">
        {consentBanner.title}
      </h2>
      <p id="cookie-text" className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/70 sm:mt-2 sm:text-sm">
        {consentBanner.text}{" "}
        <Link href={consentBanner.privacyHref} className="font-semibold text-brand-purple underline underline-offset-2">
          {consentBanner.privacyLabel}
        </Link>
      </p>
      {choice && (
        <p className="mt-2 text-xs text-brand-ink/55">
          Deine aktuelle Wahl: {choice === "granted" ? "zugestimmt" : "abgelehnt"}.
        </p>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4">
        <button type="button" onClick={() => decide("denied")} className="btn-secondary w-full px-4 py-2.5 sm:py-3">
          {consentBanner.reject}
        </button>
        <button type="button" onClick={() => decide("granted")} className="btn-primary w-full px-4 py-2.5 sm:py-3">
          {consentBanner.accept}
        </button>
      </div>
    </div>
  );
}

/** Sends a Meta page view after each client-side navigation (only with consent). */
export function TrackPageViews() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPageView();
  }, [pathname]);
  return null;
}

/** Footer button that reopens the cookie notice. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(openCookieSettingsEvent))}>
      {consentBanner.settingsLabel}
    </button>
  );
}
