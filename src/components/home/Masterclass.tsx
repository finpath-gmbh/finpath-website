"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Cpu } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { masterclassVisuals, type MasterclassStep } from "@/content/approach";
import type { CallToAction } from "@/content/types";

const STEP_MS = 5500;

function StepVisual({ visual }: { visual: MasterclassStep["visual"] }) {
  const images = masterclassVisuals[visual];
  if (visual === "charts") {
    const positions = [
      "absolute left-[4%] top-[6%] w-[58%] shadow-xl",
      "absolute right-[3%] top-[14%] w-[52%] shadow-xl",
      "absolute bottom-[6%] right-[10%] w-[56%] shadow-2xl",
    ];
    return (
      <div className="relative h-full w-full">
        {images.map((image, i) => (
          <Image key={image.src} src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="320px" className={`${positions[i]} rounded-2xl bg-white p-2`} />
        ))}
      </div>
    );
  }
  const [image] = images;
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      sizes="512px"
      className={visual === "app" ? "mx-auto h-full max-h-[22rem] w-auto object-contain drop-shadow-2xl" : "mx-auto w-full max-w-lg object-contain drop-shadow-2xl"}
    />
  );
}

/**
 * The four Money Masterclass steps. Rotates automatically and pauses on hover or click.
 * The section heading is passed in from the server so it stays in the page HTML.
 */
export function Masterclass({ heading, steps, cta }: { heading: ReactNode; steps: MasterclassStep[]; cta: CallToAction }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const autoplay = !paused && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearInterval(timer);
  }, [autoplay, steps.length]);

  const current = steps[active];

  return (
    <section className="container-fp py-24" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="lg:sticky lg:top-28">
          {heading}
          <Reveal>
            <div className="fp-frame relative -mt-2 overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand-purple-soft via-white to-brand-gold-soft p-6 sm:p-8">
              <div className="relative flex h-[17rem] items-center justify-center sm:h-[21rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <StepVisual visual={current.visual} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-5 flex items-start gap-3 rounded-2xl bg-white/80 p-4 backdrop-blur" aria-live="polite">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple text-white">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-brand-gold uppercase">System im Einsatz</p>
                  <p className="font-semibold">{current.system}{current.systemNote && <sup aria-hidden="true">*</sup>}</p>
                  <p className="text-sm text-brand-ink/65">{current.systemText}</p>
                  {current.systemNote && <p className="mt-1 text-xs text-brand-ink/50">* {current.systemNote}</p>}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <SmartLink href={cta.href} className="btn-primary mt-8">
              {cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
          </Reveal>
        </div>

        <ol className="space-y-4 lg:pt-28">
          {steps.map((step, i) => {
            const on = i === active;
            return (
              <li key={step.step}>
                <Reveal delay={i * 0.07}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setActive(i);
                      setPaused(true);
                    }}
                    className={`fp-block relative w-full overflow-hidden rounded-[2rem] border p-6 text-left transition ${on ? "border-brand-purple/30 bg-white shadow-xl shadow-brand-purple/10" : "border-transparent bg-white/60 hover:bg-white"}`}
                  >
                    <div className="flex gap-5">
                      <span className={`text-3xl font-bold transition ${on ? "text-brand-gold" : "text-brand-gold/50"}`}>{step.step}</span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold">{step.title}</h3>
                          <span className="rounded-full bg-brand-purple-soft px-2.5 py-0.5 text-xs font-medium text-brand-purple">{step.duration}</span>
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition ${on ? "bg-brand-purple text-white" : "bg-brand-ink/5 text-brand-ink/50"}`}>
                            {step.system}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-brand-ink/65">{step.text}</p>
                      </div>
                    </div>
                    {on && autoplay && (
                      <motion.span
                        key={`progress-${active}`}
                        className="absolute bottom-0 left-0 h-1 bg-brand-gold"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
