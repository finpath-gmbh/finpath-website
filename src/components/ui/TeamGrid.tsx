import Image from "next/image";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/content/types";
import { Reveal } from "./Reveal";

export function TeamGrid({ members, small = false }: { members: TeamMember[]; small?: boolean }) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", small ? "lg:grid-cols-3" : "lg:grid-cols-5")}>
      {members.map((member, i) => (
        <Reveal key={member.name} delay={i * 0.05}>
          <div className="card-s card-s-hover h-full p-6 text-center">
            <Image
              src={member.image.src}
              width={96}
              height={96}
              alt={member.name}
              className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-brand-gold-soft"
            />
            <h3 className="mt-4 font-semibold">{member.name}</h3>
            <p className="text-xs font-semibold tracking-wider text-brand-gold uppercase">{member.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink/65">{member.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
