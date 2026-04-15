// components/GallerySection.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface GalleryImage {
  src: string;
  alt: string;
  colSpan: string;
  rowSpan: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=85",
    alt: "Ambiance chaleureuse du cafe Brulerie Noire",
    colSpan: "col-span-1 md:col-span-2",
    rowSpan: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=85",
    alt: "Comptoir et preparations au bar",
    colSpan: "col-span-1",
    rowSpan: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=85",
    alt: "Details et decor interieur",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=85",
    alt: "Barista en pleine extraction",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=85",
    alt: "Patisseries et douceurs du moment",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
];

function GalleryCard({ image, index }: { image: GalleryImage; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      className={`group relative overflow-hidden rounded-xl cursor-default ${image.colSpan} ${image.rowSpan}`}
      style={{ minHeight: "200px" }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
      />

      {/* Gold overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(135deg, rgba(200,146,42,0.25) 0%, rgba(232,184,75,0.1) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Bottom gradient for polish */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: "linear-gradient(to top, rgba(10,7,5,0.6), transparent)",
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

export default function GallerySection() {
  return (
    <section
      id="galerie"
      className="py-24 md:py-32 px-6 bg-[#0a0705]"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#c8922a] mb-4">
            Instants
          </p>
          <h2
            id="gallery-heading"
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            La Brulerie en images
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[240px]">
          {GALLERY_IMAGES.map((image, i) => (
            <GalleryCard key={image.alt} image={image} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
