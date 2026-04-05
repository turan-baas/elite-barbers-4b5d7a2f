"use client";

import { useScrollReveal } from "./useScrollReveal";

export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text — 3 cols */}
          <div className="lg:col-span-3 reveal">
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-accent)] mb-4">
              About Us
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-text)] leading-tight"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Craftsmanship Rooted in Tradition
            </h2>
            <div className="mt-8 space-y-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              <p>
                Nestled on Marchmont Street in the vibrant Bloomsbury
                neighbourhood, Elite Barbers has become a trusted destination
                for those who appreciate the art of a proper cut. We blend
                timeless barbering techniques with a modern sensibility —
                because looking sharp should never go out of style.
              </p>
              <p>
                Every client who sits in our chair receives undivided attention.
                Our barbers bring years of experience and a genuine passion for
                their craft, whether you&apos;re after a classic taper, a sharp
                skin fade, or a meticulous beard sculpt. We take the time to
                listen, consult, and deliver a result that feels unmistakably
                you.
              </p>
              <p>
                Step inside, leave the bustle of London behind, and experience
                grooming the way it was meant to be — personal, precise, and
                always premium.
              </p>
            </div>
          </div>

          {/* Decorative — 2 cols */}
          <div className="lg:col-span-2 flex justify-center reveal stagger-2">
            <div className="relative w-72 h-80">
              {/* Overlapping shapes */}
              <div className="absolute top-0 right-0 w-52 h-52 bg-[var(--color-accent)]/10 rounded-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 border-2 border-[var(--color-accent)]/30 rounded-3xl" />
              <div className="absolute top-16 left-8 w-40 h-40 bg-[var(--color-surface)] rounded-3xl" />
              {/* Rating display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-[family-name:var(--font-playfair)] text-7xl font-bold text-[var(--color-text)]">
                  4.9
                </span>
                <div className="flex gap-1 mt-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 text-[var(--color-accent)]${i === 5 ? " opacity-80" : ""}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-2 text-sm text-[var(--color-text-muted)] tracking-wide">
                  Google Rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
