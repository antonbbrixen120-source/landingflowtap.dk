"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Zap, BarChart3, Sparkles } from "lucide-react";

const items = [
  {
    title: "Sikker styring",
    desc: "Opdater links og indhold uden at skifte fysiske tags. Klar governance til teams.",
    icon: Shield,
  },
  {
    title: "Hurtig opsætning",
    desc: "Fra idé til aktivt touchpoint på få minutter — uden app og uden friktion.",
    icon: Zap,
  },
  {
    title: "Målbar effekt",
    desc: "Se hvad der bliver scannet, hvor og hvornår — og optimér løbende.",
    icon: BarChart3,
  },
  {
    title: "Premium oplevelse",
    desc: "Design der føles som hardware: rent, hurtigt og konsistent på tværs af usecases.",
    icon: Sparkles,
  },
];

export default function Benefits() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Scroll progress for this section only
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Side-to-side drift (meget subtil)
const xLeft = useTransform(scrollYProgress, [0, 1], ["-36px", "36px"]);
const xRight = useTransform(scrollYProgress, [0, 1], ["36px", "-36px"]);



  return (
    <section
      id="fordele"
      ref={sectionRef}
      className="relative border-y border-black/10 bg-[rgba(245,245,245,0.6)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-28">
        <p className="text-xs tracking-wide text-black/50">Fordele</p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Bygget til B2B. Designet til at konvertere.
        </h2>

        <p className="mt-3 max-w-2xl text-sm text-black/60 md:text-base">
          En enkel stack: NFC + landingpage + tracking. Du får en løsning der kan
          skaleres, uden at det bliver rodet.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((it, idx) => {
            const Icon = it.icon;
            const x = idx % 2 === 0 ? xLeft : xRight;

            return (
              <motion.div
                key={it.title}
                style={{ x }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 1.2,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.05,
                }}
                className="rounded-3xl border border-black/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-md md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight md:text-xl">
                      {it.title}
                    </h3>
                    <p className="mt-2 text-sm text-black/60 md:text-base">
                      {it.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
