const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — brand */}
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold tracking-tight">
              <span className="text-[#C9A96E]">Elite</span> Barbers
            </p>
            <p className="mt-4 text-white/50 text-sm leading-relaxed max-w-xs">
              Premium grooming in the heart of Bloomsbury. Where tradition meets precision.
            </p>
          </div>

          {/* Center — links */}
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.15em] font-medium text-[#C9A96E] mb-6">
              Quick Links
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — contact */}
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.15em] font-medium text-[#C9A96E] mb-6">
              Contact
            </p>
            <div className="space-y-3 text-sm text-white/60">
              <a
                href="tel:+442079169285"
                className="block hover:text-white transition-colors"
              >
                +44 20 7916 9285
              </a>
              <p>69 Marchmont St</p>
              <p>London WC1N 1AP</p>
              <p>United Kingdom</p>
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            &copy; 2026 Elite Barbers. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Crafted with care in London
          </p>
        </div>
      </div>
    </footer>
  );
}
