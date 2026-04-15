// components/HeroSection.tsx
"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

interface HeroProps {
  onReserve?: () => void;
}

export default function HeroSection({ onReserve }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&q=90"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Gradient overlay — bottom-to-top dark so text is legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,7,5,0.55) 0%, rgba(10,7,5,0.75) 60%, rgba(10,7,5,0.95) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Pre-title label */}
        <motion.p
          variants={itemVariants}
          className="text-xs tracking-[0.3em] uppercase text-[#c8922a] mb-6"
        >
          Torrefaction artisanale &bull; Paris 11e
        </motion.p>

        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#f5f0e8] leading-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Le cafe,
          <br />
          <span className="text-[#e8b84b]">autrement.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="mt-6 text-base md:text-lg text-[#9e8e7a] tracking-wide max-w-md mx-auto"
        >
          Torrefaction artisanale depuis 2018&nbsp;&middot;&nbsp;Paris 11e
        </motion.p>

        {/* CTA group */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-[#c8922a] text-[#0a0705] text-sm font-semibold tracking-widest uppercase hover:bg-[#e8b84b] transition-colors duration-300 min-w-[44px]"
          >
            Decouvrir notre menu
          </a>
          <button
            onClick={onReserve}
            className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-[#f5f0e8]/30 text-[#f5f0e8] text-sm font-medium tracking-widest uppercase hover:border-[#e8b84b] hover:text-[#e8b84b] transition-all duration-300 min-w-[44px]"
          >
            Reserver une table
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#9e8e7a]">
          Defiler
        </span>
        <motion.div
          className="w-px h-10 bg-[#c8922a]"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ originY: 0 }}
        />
      </motion.div>
    </section>
  );
}
