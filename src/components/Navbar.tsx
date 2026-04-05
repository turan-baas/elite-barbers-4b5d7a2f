"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#home"
          className="font-[family-name:var(--font-playfair)] text-2xl font-bold tracking-tight"
          style={{ color: scrolled ? "#C9A96E" : "#C9A96E" }}
        >
          Elite<span className="text-white"> Barbers</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/80 hover:text-white transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#C9A96E] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="inline-block bg-[#C9A96E] text-[#0A0A0A] text-[0.8rem] uppercase tracking-[0.15em] font-semibold px-7 py-2.5 rounded-full hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[5px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-[#0A0A0A]/98 z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {links.map((link, i) => (
            <li
              key={link.href}
              className="transition-all duration-500"
              style={{
                transitionDelay: menuOpen ? `${i * 80}ms` : "0ms",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-playfair)] text-3xl text-white hover:text-[#C9A96E] transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li
            className="transition-all duration-500"
            style={{
              transitionDelay: menuOpen ? `${links.length * 80}ms` : "0ms",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block mt-4 bg-[#C9A96E] text-[#0A0A0A] text-sm uppercase tracking-[0.15em] font-semibold px-10 py-3 rounded-full"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
