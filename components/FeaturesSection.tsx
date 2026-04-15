// components/FeaturesSection.tsx
"use client";

import { motion } from "framer-motion";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

function RoastIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 4C16 4 12 8 12 13C12 15.2 13.8 17 16 17C18.2 17 20 15.2 20 13C20 8 16 4 16 4Z"
        stroke="#c8922a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 19C10 19 7 21.5 7 25C7 27.2 9.3 29 12 29H20C22.7 29 25 27.2 25 25C25 21.5 22 19 22 19"
        stroke="#c8922a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="16"
        y1="17"
        x2="16"
        y2="21"
        stroke="#c8922a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="16" r="12" stroke="#c8922a" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="5" ry="12" stroke="#c8922a" strokeWidth="1.5" />
      <line x1="4" y1="16" x2="28" y2="16" stroke="#c8922a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="10" x2="26" y2="10" stroke="#c8922a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="22" x2="26" y2="22" stroke="#c8922a" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BaristaStar() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="10" r="5" stroke="#c8922a" strokeWidth="1.5" />
      <path
        d="M8 28C8 23.6 11.6 20 16 20C20.4 20 24 23.6 24 28"
        stroke="#c8922a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M22 14L23.5 11L25 8"
        stroke="#c8922a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="25" cy="7" r="2" stroke="#c8922a" strokeWidth="1.5" />
    </svg>
  );
}

const FEATURES: Feature[] = [
  {
    title: "Torrefaction maison",
    description:
      "Nous torrefions nos grains chaque matin avant l'ouverture. Fraicheur garantie, aromes au sommet de leur expression.",
    icon: <RoastIcon />,
  },
  {
    title: "Origines selectionnees",
    description:
      "Ethiopie, Colombie, Yemen, Guatemala — douze terroirs soigneusement selectionnes directement aupres des producteurs.",
    icon: <GlobeIcon />,
  },
  {
    title: "Baristas passionnes",
    description:
      "Notre equipe est formee aux meilleures techniques d'extraction : espresso, filtre, cold brew, latte art.",
    icon: <BaristaStar />,
  },
];

export default function FeaturesSection() {
  return (
    <section
      className="py-24 md:py-32 px-6 bg-[#1a1209]"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#c8922a] mb-4">
            Ce qui nous distingue
          </p>
          <h2
            id="features-heading"
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            L&apos;experience Brulerie Noire
          </h2>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.12 }}
              className="flex flex-col gap-5 p-8 rounded-2xl border border-[#c8922a]/15 bg-[#0a0705]/50 hover:border-[#c8922a]/40 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-xl border border-[#c8922a]/25 bg-[#c8922a]/8 flex items-center justify-center">
                {feature.icon}
              </div>
              <h3
                className="text-xl font-semibold text-[#f5f0e8]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {feature.title}
              </h3>
              <p className="text-[#9e8e7a] leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
