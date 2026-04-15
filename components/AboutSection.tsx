// components/AboutSection.tsx
"use client";

import Image from "next/image";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

interface StatBadgeProps {
  value: string;
  label: string;
  delay: number;
}

function StatBadge({ value, label, delay }: StatBadgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className="flex flex-col items-center px-6 py-4 rounded-xl border border-[#c8922a]/30 bg-[#c8922a]/5"
    >
      <span
        className="text-2xl font-bold text-[#e8b84b]"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {value}
      </span>
      <span className="text-xs tracking-wider text-[#9e8e7a] uppercase mt-1 text-center">
        {label}
      </span>
    </motion.div>
  );
}

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-6 bg-[#0a0705]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&q=85"
              alt="Barista preparant un cafe de specialite a la Brulerie Noire"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
            {/* Subtle gold tint overlay */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(200,146,42,0.08) 0%, transparent 60%)",
              }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-xs tracking-[0.3em] uppercase text-[#c8922a]"
            >
              Notre histoire
            </motion.p>

            <motion.h2
              variants={itemVariants}
              id="about-heading"
              className="text-4xl md:text-5xl font-bold text-[#f5f0e8] leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Du grain
              <br />a la tasse
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-[#9e8e7a] leading-relaxed"
            >
              Tout a commence en 2018 avec une obsession : trouver le grain
              parfait. Nous parcourons chaque annee l&apos;Ethiopie, la
              Colombie, le Yemen et le Guatemala pour selectionner nos crus
              directement aupres des producteurs.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-[#9e8e7a] leading-relaxed"
            >
              Chaque matin, nos torrefacteurs allument le bruleur avant
              l&apos;ouverture. Pas de stock de plusieurs semaines — uniquement
              du cafe frais, torrefie le jour meme, pour une extraction a son
              apogee aromatique.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-3 mt-4"
            >
              <StatBadge value="6 ans" label="d'expertise" delay={0.1} />
              <StatBadge value="12" label="origines" delay={0.2} />
              <StatBadge value="Daily" label="Torrefaction" delay={0.3} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
