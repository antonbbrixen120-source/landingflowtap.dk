"use client";

import { useRef } from "react";
import type { ComponentType } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CreditCard, Sticker, Store, BadgeCheck, Star } from "lucide-react";

type Item = {
  title: string;
  desc: string;
  icon: ComponentType<{ className?: string }>;
  tags: string[];
  group: "Produkter" | "Review";
  image?: string;
};

const items: Item[] = [
  {
    title: "NFC Business Card",
    desc: "Del kontakt, links og kalender med ét tap. Opdater indhold uden at genudskrive.",
    image: "/products/nfc-businesscard.png.webp",
    icon: CreditCard,
    tags: ["Profil", "Kontakt", "Deling"],
    group: "Produkter",
  },
  {
    title: "NFC Review Card",
    desc: "Få flere Google-anmeldelser med ét tap. Send kunder direkte til review-flowet efter køb.",
    image: "/products/nfc-review-card.png.webp",
    icon: Star,
    tags: ["Google", "Reviews", "Konvertering"],
    group: "Review",
  },
  {
    title: "NFC Stickers",
    desc: "Sæt på produkter, emballage eller maskiner. Send kunder til manual, garanti eller support.",
    image: "/products/nfc-sticker.png.webp",
    icon: Sticker,
    tags: ["Support", "Manual", "QR/NFC"],
    group: "Produkter",
  },
  {
    title: "NFC Skilte",
    desc: "I showroom eller butik: guiding, kampagner og produktinfo — med tracking på hvert touchpoint.",
    image: "/products/nfc-sign.png.png", // ✅ rettet (fjernede .png.png)
    icon: Store,
    tags: ["Showroom", "Tracking", "Info"],
    group: "Produkter",
  },
  {
    title: "Premium Tag Setup",
    desc: "Vi designer landingssiden og sætter flows op, så hver scanning kan blive til en lead.",
    image: "/products/premium-setup.png.png", // ✅ tilføjet (service/mockup)
    icon: BadgeCheck,
    tags: ["Design", "Opsætning", "B2B"],
    group: "Produkter",
  },
];

export default function ProductShowcase() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);
  const railOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [0.9, 1, 1]);
  const railScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

  return (
    <section id="produkt" ref={sectionRef} className="relative">
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden border-y border-black/10 bg-white">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-6">
          <div className="mb-8">
            <p className="text-xs tracking-wide text-black/50">Produkter</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Scroll for at se sortimentet.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-black/60 md:text-base">
              En enkel, premium serie af NFC-løsninger til B2B — designet til at
              føles som hardware og performe som software.
            </p>

            <p className="mt-4 text-xs text-black/45">
              Underkategori:{" "}
              <span className="font-medium text-black/70">Review</span> (Google
              reviews via tap)
            </p>
          </div>

          <motion.div style={{ opacity: railOpacity, scale: railScale }}>
            <motion.div
              style={{ x }}
              className="flex w-[220%] gap-4 pr-10 md:w-[200%]"
            >
              {items.map((it) => {
                const Icon = it.icon;

                return (
                  <div
                    key={it.title}
                    className="w-[320px] shrink-0 overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] md:w-[420px]"
                  >
                    <div className="p-6 md:p-8">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs text-black/40">
                          NFC • {it.group}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-semibold tracking-tight md:text-2xl">
                        {it.title}
                      </h3>

                      <p className="mt-3 text-sm text-black/60 md:text-base">
                        {it.desc}
                      </p>

                      {it.image && (
                        <div className="mt-6 rounded-2xl border border-black/10 bg-black/[0.02] p-4">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                            <img
                              src={it.image}
                              alt={it.title}
                              className="h-full w-full object-contain"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      )}

                      <div className="mt-6 flex flex-wrap gap-2">
                        {it.tags.map((t) => (
                          <span
                            key={t}
                            className="inline-flex h-7 items-center rounded-full border border-black/10 bg-black/[0.03] px-3 text-xs text-black/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 rounded-2xl border border-black/10 bg-gradient-to-b from-black/[0.03] to-transparent p-4">
                        <p className="text-xs text-black/50">Typisk flow</p>
                        <p className="mt-2 text-sm font-medium">
                          Tap → landingpage → handling
                        </p>
                        <p className="mt-1 text-xs text-black/50">
                          {it.group === "Review"
                            ? "Google review • rating • social proof"
                            : "Kontakt • booking • manual • leadform"}
                        </p>
                      </div>
                    </div>

                    <div className="h-10 bg-gradient-to-r from-black/[0.03] via-black/[0.01] to-black/[0.03]" />
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="h-[160vh]" />
    </section>
  );
}
