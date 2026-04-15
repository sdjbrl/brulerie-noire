// components/ContactSection.tsx
"use client";

import { motion } from "framer-motion";

interface HoursRow {
  days: string;
  hours: string;
}

const HOURS: HoursRow[] = [
  { days: "Lundi — Vendredi", hours: "7h30 – 19h" },
  { days: "Samedi", hours: "8h00 – 20h" },
  { days: "Dimanche", hours: "9h00 – 18h" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 bg-[#0a0705]"
      aria-labelledby="contact-heading"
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
            Venir nous voir
          </p>
          <h2
            id="contact-heading"
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Horaires &amp; Contact
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <h3
              className="text-2xl font-bold text-[#f5f0e8]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Nos horaires
            </h3>

            <dl className="flex flex-col gap-4">
              {HOURS.map((row) => (
                <div
                  key={row.days}
                  className="flex items-center justify-between py-3 border-b border-[#c8922a]/15"
                >
                  <dt className="text-[#9e8e7a] text-sm">{row.days}</dt>
                  <dd className="text-[#f5f0e8] font-medium text-sm">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Reservation CTA */}
            <div className="mt-4 p-6 rounded-xl border border-[#c8922a]/25 bg-[#1a1209]">
              <p className="text-[#9e8e7a] text-sm leading-relaxed mb-4">
                Reservez votre table pour une degustation privee ou un
                evenement.
              </p>
              <a
                href="mailto:bonjour@brulerienoire.fr"
                className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[#c8922a] text-[#0a0705] text-sm font-semibold tracking-widest uppercase hover:bg-[#e8b84b] transition-colors duration-300"
              >
                Reserver par email
              </a>
            </div>
          </motion.div>

          {/* Address + map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <h3
              className="text-2xl font-bold text-[#f5f0e8]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Nous trouver
            </h3>

            {/* Map placeholder */}
            <div
              className="relative h-52 rounded-xl overflow-hidden border border-[#c8922a]/15 bg-[#1a1209] flex items-center justify-center"
              aria-label="Carte de localisation — 47 rue de la Roquette, 75011 Paris"
              role="img"
            >
              {/* Stylized grid background simulating a map */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(#c8922a 1px, transparent 1px), linear-gradient(90deg, #c8922a 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col items-center gap-2 text-center px-4">
                {/* Pin icon */}
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14 3C10.1 3 7 6.1 7 10C7 15.5 14 25 14 25C14 25 21 15.5 21 10C21 6.1 17.9 3 14 3Z"
                    stroke="#c8922a"
                    strokeWidth="1.5"
                    fill="rgba(200,146,42,0.15)"
                  />
                  <circle cx="14" cy="10" r="3" fill="#c8922a" />
                </svg>
                <p className="text-[#f5f0e8] font-semibold text-sm">
                  47 rue de la Roquette
                </p>
                <p className="text-[#9e8e7a] text-xs">75011 Paris</p>
              </div>
            </div>

            {/* Contact details */}
            <address className="not-italic flex flex-col gap-4">
              <div className="flex items-start gap-4 p-4 rounded-xl border border-[#c8922a]/15 bg-[#1a1209]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0 mt-0.5"
                >
                  <path
                    d="M2 4H18V15C18 15.6 17.6 16 17 16H3C2.4 16 2 15.6 2 15V4Z"
                    stroke="#c8922a"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M2 4L10 11L18 4"
                    stroke="#c8922a"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <p className="text-xs text-[#9e8e7a] uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:bonjour@brulerienoire.fr"
                    className="text-[#f5f0e8] hover:text-[#e8b84b] transition-colors text-sm"
                  >
                    bonjour@brulerienoire.fr
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl border border-[#c8922a]/15 bg-[#1a1209]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0 mt-0.5"
                >
                  <path
                    d="M5 2H9L11 7L8.5 8.5C9.5 10.5 11.5 12.5 13.5 13.5L15 11L20 13V17C20 18.1 19.1 19 18 19C9.7 19 3 12.3 3 4C3 2.9 3.9 2 5 2Z"
                    stroke="#c8922a"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <p className="text-xs text-[#9e8e7a] uppercase tracking-wider mb-1">
                    Telephone
                  </p>
                  <a
                    href="tel:+33142000000"
                    className="text-[#f5f0e8] hover:text-[#e8b84b] transition-colors text-sm"
                  >
                    01 42 XX XX XX
                  </a>
                </div>
              </div>
            </address>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
