import Image from "next/image";
import { CalendarCheck } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { contactChannels, contactForm, contactHero, contactMeta } from "@/content/contact";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(contactMeta, "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHero {...contactHero} mascot={<Pfaedi pose="wave" prop="phone" mood="happy" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp grid gap-8 pb-24 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          <SmartLink
            href={contactChannels.booking.href}
            className="flex items-center gap-4 rounded-3xl bg-brand-purple p-6 text-white transition hover:-translate-y-0.5"
          >
            <CalendarCheck className="h-8 w-8 text-brand-gold" aria-hidden="true" />
            <span>
              <span className="block font-semibold">{contactChannels.booking.title}</span>
              <span className="block text-sm text-white/70">{contactChannels.booking.text}</span>
            </span>
          </SmartLink>
          <ul className="space-y-4">
            {contactChannels.list.map((channel) => (
              <li key={channel.label}>
                <SmartLink href={channel.href} className="glass-card flex items-center gap-4 p-5 transition hover:-translate-y-0.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple">
                    <Icon name={channel.icon} />
                  </span>
                  <span className="font-medium">{channel.label}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
          <figure className="relative h-56 overflow-hidden rounded-3xl">
            <Image src={photos.office.src} alt={contactChannels.officeAlt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-purple">
              {contactChannels.officeCaption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm texts={contactForm} />
        </Reveal>
      </section>
    </>
  );
}
