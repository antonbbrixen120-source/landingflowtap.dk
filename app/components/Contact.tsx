"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, ChevronDown } from "lucide-react";
import { useState } from "react";

const bullets = [
  "Opsætning til din anvendelse (flow + touchpoints)",
  "Brandet landingpage + routing (ingen apps)",
  "Tracking-setup og forslag til næste step",
];

const goals = [
  "Leads",
  "Booking",
  "Google reviews",
  "Andet",
] as const;

const applications = [
  "Showroom / butik",
  "Business card / netværk",
  "Events / messer",
  "Kampagne / skilte",
  "Andet",
] as const;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="kontakt" className="relative border-y border-black/10 bg-white">
      {/* subtle ambient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(900px circle at 20% 35%, rgba(168,85,247,0.06), transparent 60%), radial-gradient(900px circle at 85% 45%, rgba(190,24,93,0.05), transparent 60%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* LEFT */}
          <div>
            <p className="text-xs tracking-wide text-black/45">Kontakt</p>

            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              Få et konkret forslag til dit setup.
            </h2>

            <p className="mt-3 text-sm md:text-base leading-relaxed text-black/60 max-w-xl">
              Beskriv kort din anvendelse — så vender vi tilbage med et forslag til flow, indhold og
              opsætning, der passer til din virksomhed.
            </p>

            <div className="mt-8 space-y-3">
              {bullets.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <div className="mt-0.5 w-6 h-6 rounded-full border border-black/12 bg-white/70 backdrop-blur flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-black/70" />
                  </div>
                  <p className="text-sm md:text-base text-black/70">{b}</p>
                </div>
              ))}
            </div>

            {/* Process card */}
            <div className="mt-10 rounded-[28px] border border-black/10 bg-white/70 backdrop-blur p-6 md:p-7 shadow-[0_18px_60px_rgba(0,0,0,0.09)]">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs text-black/45">Sådan foregår det</p>

                  <div className="mt-4 space-y-3">
                    {[
                      ["1", "Kort afklaring", "Anvendelse, mål og placeringer"],
                      ["2", "Forslag til flow", "Landingpage + handlinger + routing"],
                      ["3", "Klar plan", "Opsætning, tracking og næste step"],
                    ].map(([n, t, d]) => (
                      <div key={t} className="flex items-start gap-3">
                        <div className="mt-0.5 w-6 h-6 rounded-full border border-black/10 bg-white/75 flex items-center justify-center shrink-0">
                          <span className="text-[11px] font-semibold text-black/60">{n}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-black/75">{t}</p>
                          <p className="mt-0.5 text-xs text-black/45">{d}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-xs text-black/45">
                    Uforpligtende — du får et klart næste step, uanset om vi går videre.
                  </p>
                </div>

                {/* Only email */}
                <div className="hidden sm:flex flex-col items-end gap-2">
                  <a
                    href="mailto:kontakt@tapflow.dk"
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs text-black/60 hover:bg-white/80 transition"
                  >
                    <Mail className="w-4 h-4" />
                    <span>kontakt@tapflow.dk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35 }}
            className="relative overflow-hidden rounded-[28px] border border-black/10 bg-white/70 backdrop-blur-xl shadow-[0_22px_70px_rgba(0,0,0,0.10)]"
          >
            {/* hairline highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background:
                  "linear-gradient(to right, transparent, rgba(190,24,93,0.40), transparent)",
              }}
            />

            <div className="p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-semibold tracking-tight">Kontaktformular</h3>

              <p className="mt-2 text-sm text-black/60 leading-relaxed">
                Udfyld — så vender vi tilbage med et forslag, der matcher din anvendelse.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-black/10 bg-white/60 p-5">
                  <p className="text-sm font-medium">Tak — vi har modtaget din forespørgsel.</p>
                  <p className="mt-2 text-sm text-black/60">
                    Vi vender tilbage med et konkret forslag og næste step.
                  </p>
                </div>
              ) : (
                <form
                  className="mt-6 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Field label="Navn" placeholder="Dit navn" autoComplete="name" />
                    <Field label="Firma" placeholder="Virksomhed" autoComplete="organization" />
                  </div>

                  <Field
                    label="Email"
                    placeholder="navn@firma.dk"
                    type="email"
                    autoComplete="email"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <SelectField label="Anvendelse" options={applications} />
                    <SelectField label="Mål" options={goals} />
                  </div>

                  <Field
                    label="Besked"
                    placeholder="Kort: hvor skal tags sidde, og hvad skal der ske efter tap?"
                    textarea
                    rows={4}
                  />

                  <button
                    type="submit"
                    className="group w-full h-11 rounded-full bg-black text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition hover:opacity-90 active:scale-[0.99]"
                  >
                    Få et forslag
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-[1px]" />
                  </button>

                  <p className="text-xs text-black/45 text-center">
                    Ved at sende accepterer du, at vi må kontakte dig.
                  </p>
                </form>
              )}
            </div>

            <div className="h-10 bg-gradient-to-r from-black/[0.03] via-black/[0.012] to-black/[0.03]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea,
  rows = 5,
  autoComplete,
}: {
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  rows?: number;
  autoComplete?: string;
}) {
  const base =
    "mt-2 w-full rounded-2xl border border-black/10 bg-white/60 backdrop-blur px-4 text-sm outline-none transition focus:border-black/15 focus:ring-2 focus:ring-black/10";
  return (
    <label className="block">
      <span className="text-xs text-black/55">{label}</span>

      {textarea ? (
        <textarea rows={rows} placeholder={placeholder} className={`${base} py-3 resize-none`} />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`${base} h-11`}
        />
      )}
    </label>
  );
}

function SelectField<T extends readonly string[]>({
  label,
  options,
}: {
  label: string;
  options: T;
}) {
  const [value, setValue] = useState<string>("");

  const base =
    "mt-2 w-full h-11 rounded-2xl border border-black/10 bg-white/60 backdrop-blur pl-4 pr-10 text-sm outline-none transition focus:border-black/15 focus:ring-2 focus:ring-black/10 appearance-none";

  const isEmpty = value === "";

  return (
    <label className="block">
      <span className="text-xs text-black/55">{label}</span>

      <div className="relative">
        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={`${base} ${isEmpty ? "text-black/40" : "text-black/70"}`}
        >
          <option value="" disabled>
            Vælg…
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-black/80">
              {o}
            </option>
          ))}
        </select>

        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/35" />
      </div>
    </label>
  );
}
 