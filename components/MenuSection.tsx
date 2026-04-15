// components/MenuSection.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  imageAlt: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const MENU_DATA: MenuCategory[] = [
  {
    title: "Espressos",
    items: [
      {
        name: "Espresso",
        description: "Extraction courte, intensite pure",
        price: "3€",
        image:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=85",
        imageAlt: "Tasse d'espresso",
      },
      {
        name: "Cortado",
        description: "Espresso allonge d'un nuage de lait chaud",
        price: "4€",
        image:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=85",
        imageAlt: "Cortado",
      },
      {
        name: "Flat White",
        description: "Double ristretto, lait micro-texture",
        price: "4.5€",
        image:
          "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=600&q=85",
        imageAlt: "Flat white avec latte art",
      },
      {
        name: "Latte art",
        description: "Simple espresso, lait soyeux, motif maison",
        price: "5€",
        image:
          "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=600&q=85",
        imageAlt: "Latte art elabore",
      },
    ],
  },
  {
    title: "Cafes filtre",
    items: [
      {
        name: "V60",
        description: "Infusion douce, aromes floraux degages",
        price: "4.5€",
        image:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=85",
        imageAlt: "Preparation V60",
      },
      {
        name: "Chemex",
        description: "Filtre papier epais, corps propre et limpide",
        price: "5€",
        image:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=85",
        imageAlt: "Chemex",
      },
      {
        name: "Cold Brew",
        description: "Infusion froide 18 h, doux et sans amertume",
        price: "5.5€",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=85",
        imageAlt: "Verre de cold brew",
      },
      {
        name: "Aeropress",
        description: "Pression douce, tasse riche et equilibree",
        price: "4.5€",
        image:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=85",
        imageAlt: "Aeropress",
      },
    ],
  },
  {
    title: "Douceurs",
    items: [
      {
        name: "Croissant beurre",
        description: "Feuilletage au beurre AOP, croustillant",
        price: "2.5€",
        image:
          "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=85",
        imageAlt: "Croissant au beurre",
      },
      {
        name: "Pain au chocolat",
        description: "Deux barres de chocolat noir, pate feuilletee",
        price: "2.8€",
        image:
          "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=85",
        imageAlt: "Pain au chocolat",
      },
      {
        name: "Financier",
        description: "Beurre noisette, amandes, moelleux",
        price: "2€",
        image:
          "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=85",
        imageAlt: "Financier",
      },
      {
        name: "Tarte du jour",
        description: "Creation quotidienne de notre patissier",
        price: "4€",
        image:
          "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=85",
        imageAlt: "Tarte du jour",
      },
    ],
  },
];

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
      whileHover={{ scale: 1.03 }}
      className="group relative flex flex-col rounded-xl overflow-hidden border border-[#c8922a]/10 bg-[#1a1209] hover:border-[#c8922a]/50 transition-all duration-300 cursor-default"
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(26,18,9,0.8) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="flex items-start justify-between gap-2 p-4">
        <div className="flex flex-col gap-1">
          <h3
            className="text-[#f5f0e8] font-semibold text-sm"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {item.name}
          </h3>
          <p className="text-[#9e8e7a] text-xs leading-relaxed">
            {item.description}
          </p>
        </div>
        <span className="shrink-0 text-[#e8b84b] font-semibold text-sm">
          {item.price}
        </span>
      </div>
    </motion.article>
  );
}

export default function MenuSection() {
  return (
    <section
      id="menu"
      className="py-24 md:py-32 px-6 bg-[#0a0705]"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#c8922a] mb-4">
            Notre selection
          </p>
          <h2
            id="menu-heading"
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            La carte
          </h2>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-col gap-16">
          {MENU_DATA.map((category) => (
            <div key={category.title}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-lg font-semibold text-[#c8922a] tracking-wider uppercase mb-6 pb-3 border-b border-[#c8922a]/20"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {category.title}
              </motion.h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.items.map((item, i) => (
                  <MenuCard key={item.name} item={item} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
