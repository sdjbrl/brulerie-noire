// components/Footer.tsx

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Notre histoire", href: "#about" },
  { label: "Galerie", href: "#galerie" },
  { label: "Contact", href: "#contact" },
];

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="2"
        y="2"
        width="16"
        height="16"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14.5" cy="5.5" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18 10C18 5.6 14.4 2 10 2C5.6 2 2 5.6 2 10C2 14 4.9 17.3 8.7 17.9V12.3H6.7V10H8.7V8.2C8.7 6.2 9.9 5.1 11.7 5.1C12.6 5.1 13.5 5.3 13.5 5.3V7.3H12.5C11.5 7.3 11.2 7.9 11.2 8.5V10H13.4L13 12.3H11.2V17.9C15 17.3 18 14 18 10Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#1a1209] border-t border-[#c8922a]/15 pt-16 pb-8 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <span
              className="text-2xl font-bold text-[#f5f0e8]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Brulerie Noire
            </span>
            <span className="text-xs tracking-[0.2em] text-[#c8922a] uppercase">
              Le cafe, autrement.
            </span>
            <p className="text-[#9e8e7a] text-sm leading-relaxed mt-2">
              Torrefaction artisanale depuis 2018.
              <br />
              47 rue de la Roquette, 75011 Paris.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation pied de page">
            <p className="text-xs tracking-widest uppercase text-[#c8922a] mb-5">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#9e8e7a] hover:text-[#e8b84b] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c8922a] mb-5">
              Suivre
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram de la Brulerie Noire"
                className="w-10 h-10 rounded-full border border-[#c8922a]/30 flex items-center justify-center text-[#9e8e7a] hover:text-[#e8b84b] hover:border-[#e8b84b]/50 transition-all duration-300"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Facebook de la Brulerie Noire"
                className="w-10 h-10 rounded-full border border-[#c8922a]/30 flex items-center justify-center text-[#9e8e7a] hover:text-[#e8b84b] hover:border-[#e8b84b]/50 transition-all duration-300"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#c8922a]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9e8e7a] text-xs">
            &copy; 2025 Brulerie Noire. Tous droits reserves.
          </p>
          <p className="text-[#9e8e7a] text-xs">
            47 rue de la Roquette &bull; 75011 Paris &bull; France
          </p>
        </div>
      </div>
    </footer>
  );
}
