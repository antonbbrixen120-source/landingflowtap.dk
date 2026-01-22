"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const links = [
  { href: "#produkt", label: "Produkt" },
  { href: "#fordele", label: "Fordele" },
  { href: "#cases", label: "Cases" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const { scrollYProgress, scrollY } = useScroll();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 8);
  });

  if (!mounted) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Progress */}
      <motion.div
        className="h-[2px] bg-black origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <nav
        className={[
          "border-b border-black/10 transition-all",
          "backdrop-blur-xl",
          scrolled
            ? "bg-white/75 shadow-[0_14px_50px_rgba(0,0,0,0.10)]"
            : "bg-white/55",
        ].join(" ")}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logolilla2.png"
              alt="tapflow"
              width={240}
              height={38}
              priority
              className="select-none"
            />
          </Link>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-black/70 hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#kontakt"
              className="ml-2 inline-flex items-center rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm font-medium text-black shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:bg-white transition"
            >
              Få tilbud
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
