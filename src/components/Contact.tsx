"use client";

import { useScrollReveal } from "./useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Contact info & form */}
          <div className="reveal">
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-accent)] mb-4">
              Get in Touch
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-text)]"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Visit Us Today
            </h2>
            <p className="mt-4 text-[var(--color-text-muted)] text-lg leading-relaxed max-w-lg">
              Drop by the shop or give us a ring to book your appointment.
              Walk-ins are always welcome.
            </p>

            {/* Contact details */}
            <div className="mt-10 space-y-5">
              {/* Phone */}
              <a
                href="tel:+442079169285"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Phone</p>
                  <p className="font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                    +44 20 7916 9285
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Address</p>
                  <p className="font-medium text-[var(--color-text)]">
                    69 Marchmont St, London WC1N 1AP
                  </p>
                </div>
              </div>

              {/* Google Maps link */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=69+Marchmont+St+London+WC1N+1AP"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-[var(--color-accent)] text-sm font-medium hover:underline"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Open in Google Maps
              </a>
            </div>

            {/* Contact form */}
            <form
              className="mt-12 space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all resize-none"
              />
              <button
                type="submit"
                className="bg-[var(--color-primary)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right — Map */}
          <div className="reveal stagger-2">
            <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border-2 border-[var(--color-accent)]/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.2!2d-0.1265!3d51.5255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b2e6e7d0b3d%3A0x2e7e4e5e6e7e4e5e!2s69%20Marchmont%20St%2C%20London%20WC1N%201AP!5e0!3m2!1sen!2suk!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, position: "absolute", inset: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Elite Barbers location — 69 Marchmont St, London WC1N 1AP"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
