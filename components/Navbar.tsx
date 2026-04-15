// components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import Link from "next/link";

interface NavbarProps {
  onReserve?: () => void;
}

export default function Navbar({ onReserve }: NavbarProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (y) => {
      setScrolled(y > 40);
    });
    return unsubscribe;
  }, [scrollY]);

  const navLinks = [
    { label: "Menu", href: "#menu" },
    { label: "Notre histoire", href: "#about" },
    { label: "Galerie", href: "#galerie" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(10, 7, 5, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(200, 146, 42, 0.15)" : "none",
      }}
    >
      <nav
        className="mx-auto max-w-7xl px-6 md:px-10 h-16 md:h-20 flex items-center justify-between"
        aria-label="Navigation principale"
      >
        {/* Logo */}
        <a
          href="#hero"
          className="flex flex-col leading-tight group"
          aria-label="Brulerie Noire - retour en haut"
        >
          <span
            className="text-xl md:text-2xl font-bold tracking-wide text-[#f5f0e8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Brulerie Noire
          </span>
          <span className="text-xs tracking-[0.2em] text-[#c8922a] hidden sm:block">
            Le cafe, autrement.
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-wider text-[#9e8e7a] hover:text-[#e8b84b] transition-colors duration-300 uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={onReserve}
          className="hidden md:inline-flex items-center justify-center h-10 px-6 rounded-full border border-[#c8922a] text-[#c8922a] text-sm tracking-widest uppercase hover:bg-[#c8922a] hover:text-[#0a0705] transition-all duration-300 font-medium"
          aria-label="Reserver une table"
        >
          Reserver
        </button>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 min-h-[44px] min-w-[44px] items-center justify-center"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden md:hidden bg-[#0a0705]/98 border-t border-[#c8922a]/15"
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-[#9e8e7a] hover:text-[#e8b84b] transition-colors text-sm tracking-widest uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => { setMenuOpen(false); onReserve?.(); }}
              className="inline-flex items-center justify-center h-10 px-6 rounded-full border border-[#c8922a] text-[#c8922a] text-sm tracking-widest uppercase hover:bg-[#c8922a] hover:text-[#0a0705] transition-all duration-300 font-medium mt-2"
            >
              Reserver
            </button>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  );
}
