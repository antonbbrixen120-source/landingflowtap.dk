"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CreditCard, Store, Package, Ticket, BarChart3, Star } from "lucide-react";

type UseCase = {
  title: string;
  desc: string;
  icon: any;
  points: string[];
  evidence: { label: string; href: string }[];
};

const useCases: UseCase[] = [
  {
    title: "Digitale visitkort (NFC cards)",
    desc: "Ét tap åbner kontakt, links og booking — designet til friktionsfri networking i B2B.",
    icon: CreditCard,
    points: ["Kontakt på 1 tap", "Altid opdateret profil", "Ingen app eller login"],
    evidence: [
      {
        label: "NXP: NFC som friktionsfri touchpoint (baggrund/brugsscenarier)",
        href: "https://www.nxp.com/company/about-nxp/smarter-world-blog/BL-DEEPER-BRAND-RELATIONSHIPS-NFC-AND-CLOUD-1",
      },
    ],
  },
  {
    title: "Showroom & skilte (smart posters)",
    desc: "NFC ved produkter, hylder eller skilte giver kunder hurtig adgang til specifikationer, video og næste step.",
    icon: Store,
    points: ["Mindre friktion i salget", "Mere selvbetjening", "Tracking pr. placering"],
    evidence: [
      {
        label: "NXP: Smart posters / signage (tap → oplevelse)",
        href: "https://www.nxp.jp/company/about-nxp/smarter-world-blog/BL-CREATIVE-USES-FOR-NFC-TECHNOLOGY",
      },
    ],
  },
  {
    title: "Produktemballage (connected packaging)",
    desc: "Manual, garanti, support og upsell samlet ét sted — ofte brugt til produkt-storytelling og efterkøb.",
    icon: Package,
    points: ["Færre supporthenvendelser", "Hurtigere onboarding", "Stærk efterkøbsoplevelse"],
    evidence: [
      {
        label: "Avery Dennison: NFC/labels der forbinder consumer ↔ brand (case PDF)",
        href: "https://label.averydennison.com/content/dam/averydennison/lpm-responsive/europe/english/documents/case-studies/product/beauty-and-personal-care/beauty-fragrance-cosmetics/cs-en-mineral-fusion.pdf",
      },
      {
        label: "Avery Dennison: atma.io connected product cloud (platform-koncept)",
        href: "https://rfid.averydennison.com/en/home/news-insights/press-releases/avery-dennison-launches-atma-io.html",
      },
    ],
  },
  {
    title: "Events & lead-opsamling",
    desc: "Brug NFC til check-in, info og opfølgning — så du kan samle leads uden papir og uden friktion.",
    icon: Ticket,
    points: ["Hurtig adgang", "Central informationsside", "Nem lead-opsamling"],
    evidence: [
      {
        label: "NXP: NFC til hurtige interaktioner (event/touchpoint-scenarier)",
        href: "https://www.nxp.com/company/about-nxp/smarter-world-blog/BL-DEEPER-BRAND-RELATIONSHIPS-NFC-AND-CLOUD-1",
      },
    ],
  },
  {
    title: "Reviews & social proof (tap → anmeldelse)",
    desc: "Gør review-flowet så nemt som muligt lige efter køb — designet til højere svarrate og bedre social proof.",
    icon: Star,
    points: ["Google reviews via tap", "Lav friktion efter køb", "Synlig social proof"],
    evidence: [
      {
        label: "NXP: NFC som friktionsfri call-to-action (tap → handling)",
        href: "https://www.nxp.jp/company/about-nxp/smarter-world-blog/BL-CREATIVE-USES-FOR-NFC-TECHNOLOGY",
      },
    ],
  },
  {
    title: "Måling & optimering (governance)",
    desc: "Få overblik over brugen af tags og iterér: hvad bliver brugt, hvor, og hvilke touchpoints performer.",
    icon: BarChart3,
    points: ["Scan-data pr. tag", "Indsigt i adfærd", "Datadrevet beslutningstagning"],
    evidence: [
      {
        label: "Avery Dennison: case om connected products + transparens (Mammut)",
        href: "https://rfid.averydennison.com/en/home/news-insights/case-studies/rfid-case-study-apparel-mammut-takes-a-brand-new-approach-to-customer-experience-and-supply-chain-transparency.html",
      },
    ],
  },
];

export default function Cases() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const baseScale = useTransform(scrollYProgress, [0, 0.7, 1], [0.78, 1, 1]);
  const baseOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0, 1, 1]);

  return (
    <section id="cases" ref={sectionRef} className="border-y border-black/10 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-28">
        <p className="text-xs tracking-wide text-black/50">Dokumenterede use cases</p>

        <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
          Sådan bruger virksomheder NFC internationalt.
        </h2>

        <p className="mt-3 text-sm md:text-base text-black/60 max-w-2xl">
          Korte, konkrete eksempler på NFC i B2B — med links til offentligt tilgængelige beskrivelser
          og cases fra markedet.
        </p>

        <div className="mt-4 text-xs text-black/45 max-w-3xl">
          *Bemærk: Eksemplerne er baseret på offentlig dokumentation/markedscases og illustrerer typiske flows.*
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((c, idx) => {
            const Icon = c.icon;
            const fromScale = 0.75 + (idx % 3) * 0.04;

            return (
              <motion.div
                key={c.title}
                style={{ scale: baseScale, opacity: baseOpacity }}
                initial={{ opacity: 0, scale: fromScale, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 1.15,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.04,
                }}
                className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl border border-black/10 bg-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg md:text-xl font-semibold tracking-tight">{c.title}</h3>
                      <span className="text-[11px] px-2 py-0.5 rounded-full border border-black/10 bg-white text-black/50">
                        Internationalt
                      </span>
                    </div>

                    <p className="mt-2 text-sm md:text-base text-black/60">{c.desc}</p>

                    <ul className="mt-4 space-y-1">
                      {c.points.map((p) => (
                        <li key={p} className="text-sm text-black/60 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-black/40" />
                          {p}
                        </li>
                      ))}
                    </ul>

                    {c.evidence?.length ? (
                      <div className="mt-5">
                        <div className="text-xs text-black/45">Kilder / eksempler:</div>
                        <ul className="mt-2 space-y-1">
                          {c.evidence.map((e) => (
                            <li key={e.href} className="text-xs">
                              <a
                                href={e.href}
                                target="_blank"
                                rel="noreferrer"
                                className="text-black/60 hover:text-black underline underline-offset-4"
                              >
                                {e.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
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
