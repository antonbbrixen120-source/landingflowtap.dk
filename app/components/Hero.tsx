"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, BarChart3 } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  const modules = [
    {
      title: "Touchpoint",
      desc: "NFC / QR / skilt",
      icon: Zap,
      badge: "Input",
    },
    {
      title: "Brand-side",
      desc: "Landingpage + routing",
      icon: ShieldCheck,
      badge: "Oplevelse",
    },
    {
      title: "Handling",
      desc: "Lead · booking · review",
      icon: BarChart3,
      badge: "Output",
    },
  ] as const;

  return (
    <section
      ref={ref as any}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
    >
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-16 h-[560px] w-[980px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(680px circle at 50% 18%, rgba(190,24,93,0.10), transparent 70%)",
          }}
        />
        <div
          className="absolute left-[40%] top-8 h-[460px] w-[780px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(560px circle at 50% 38%, rgba(168,85,247,0.08), transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full pt-24 pb-20">
        <motion.div style={{ y: titleY, opacity: titleOpacity }}>
          <p className="text-[13px] md:text-sm text-black/55 tracking-wide">
            NFC-tags til B2B • Hurtig opsætning • Premium finish
          </p>

          <h1 className="mt-4 text-5xl md:text-6xl font-semibold tracking-tight leading-[1.03]">
            Gør fysiske touchpoints
            <br />
            <span className="text-black/55">til målbar digital effekt.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] md:text-lg leading-relaxed text-black/65">
            En stilren NFC-løsning til visitkort, produkter, skilte og events — med kontrol,
            statistik og en oplevelse der føles premium.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#kontakt"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-black text-white px-5 h-11 text-sm font-medium transition active:scale-[0.99] hover:opacity-90"
            >
              Få et tilbud
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-[1px]" />
            </a>

            <a
              href="#produkt"
              className="inline-flex items-center justify-center rounded-full border border-black/12 bg-white/70 backdrop-blur px-5 h-11 text-sm font-medium transition hover:bg-black/5"
            >
              Se produkter
            </a>
          </div>
        </motion.div>

        <motion.div
          className="mt-14"
          style={{ scale: cardScale }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        >
          <div className="relative">
            {/* Glow bag boks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-16 rounded-[56px] blur-3xl"
              style={{
                background: `
                  radial-gradient(70% 70% at 50% 52%, rgba(190,24,93,0.15), transparent 72%),
                  radial-gradient(65% 65% at 50% 48%, rgba(168,85,247,0.13), transparent 78%)
                `,
              }}
            />

            <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-white/70 backdrop-blur-xl shadow-[0_22px_70px_rgba(0,0,0,0.10)]">
              {/* Hairline top highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(190,24,93,0.42), transparent)",
                }}
              />

              {/* Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[120%] -translate-x-1/2 rotate-2 opacity-25 blur-2xl"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(168,85,247,0.18), transparent)",
                }}
              />

              <div className="p-7 md:p-10">
                <div>
                  <p className="text-xs text-black/45">Live preview</p>
                  <p className="mt-2 text-lg font-semibold tracking-tight">
                    Fra fysisk tap til målbar handling.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-black/60 max-w-lg">
                    Ét touchpoint kan åbne en brand-side, registrere engagement og sende kunden
                    videre til næste step — uden apps og uden friktion.
                  </p>
                </div>

                {/* Touchpoint preview modules */}
                <div className="mt-8 rounded-3xl border border-black/10 bg-white/55 backdrop-blur px-5 py-5 md:px-6 md:py-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs text-black/45">Touchpoint preview</p>
                    <p className="text-xs text-black/45">Tap → side → handling</p>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {modules.map((m) => {
                      const Icon = m.icon;
                      return (
                        <div
                          key={m.title}
                          className="rounded-2xl border border-black/10 bg-white/70 px-5 py-4 shadow-[0_1px_0_rgba(0,0,0,0.03)]"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-2xl border border-black/10 bg-white flex items-center justify-center">
                                <Icon className="w-5 h-5 text-black/70" />
                              </div>
                              <div>
                                <p className="text-[13px] font-medium">{m.title}</p>
                                <p className="mt-0.5 text-sm text-black/60">{m.desc}</p>
                              </div>
                            </div>

                            <span className="text-[11px] px-2 py-0.5 rounded-full border border-black/10 bg-white/70 text-black/55">
                              {m.badge}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      ["Mindre friktion", "Kortere vej til handling"],
                      ["Mere kontrol", "Opdater indhold uden ny print"],
                      ["Mere indsigt", "Se hvad der performer"],
                    ].map(([a, b]) => (
                      <div
                        key={a}
                        className="rounded-2xl border border-black/10 bg-white/60 px-4 py-3"
                      >
                        <p className="text-xs font-medium text-black/70">{a}</p>
                        <p className="mt-1 text-xs text-black/50">{b}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex justify-center">
                  <div className="h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-black/15 to-transparent" />
                </div>

                <div className="mt-8">
                  <div className="relative mx-auto max-w-4xl">
                    <div
                      aria-hidden="true"
                      className="hidden md:block absolute left-10 right-10 top-1/2 -translate-y-1/2 h-px"
                      style={{
                        background:
                          "linear-gradient(to right, transparent, rgba(0,0,0,0.14), transparent)",
                      }}
                    />

                    <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                      {[
                        { top: "Input", title: "Tap", desc: "NFC / QR / skilt" },
                        { top: "Oplevelse", title: "Åbn side", desc: "Brandet landingpage" },
                        { top: "Output", title: "Handling", desc: "Lead · booking · review" },
                      ].map((n) => (
                        <div
                          key={n.title}
                          className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/55 backdrop-blur px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
                        >
                          <div className="relative">
                            <p className="text-[11px] text-black/45 tracking-wide">{n.top}</p>
                            <p className="mt-1 text-base font-semibold tracking-tight">
                              {n.title}
                            </p>
                            <p className="mt-1 text-sm text-black/60">{n.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-10 bg-gradient-to-r from-black/[0.03] via-black/[0.012] to-black/[0.03]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
