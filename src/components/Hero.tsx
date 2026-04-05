"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "1";
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ opacity: 0, transition: "opacity 1s ease-out" }}
    >
      {/* Background base */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Gradient mesh */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(201,169,110,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 30%, rgba(201,169,110,0.08) 0%, transparent 50%), radial-gradient(ellipse 50% 50% at 50% 80%, rgba(245,235,233,0.04) 0%, transparent 50%)",
        }}
      />

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A96E 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating geometric shapes */}
      <div
        className="absolute top-[15%] right-[10%] w-72 h-72 border border-[#C9A96E]/20 rounded-full"
        style={{ animation: "floatSlow 8s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-[20%] left-[5%] w-48 h-48 border border-[#C9A96E]/10 rotate-45"
        style={{ animation: "floatSlowReverse 10s ease-in-out infinite" }}
      />
      <div
        className="absolute top-[40%] left-[15%] w-3 h-3 bg-[#C9A96E]/30 rounded-full"
        style={{ animation: "floatSlow 6s ease-in-out infinite" }}
      />
      <div
        className="absolute top-[25%] right-[30%] w-2 h-2 bg-[#C9A96E]/20 rounded-full"
        style={{ animation: "floatSlowReverse 7s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-[30%] right-[20%] w-24 h-24 border border-[#C9A96E]/10"
        style={{ animation: "floatSlow 12s ease-in-out infinite" }}
      />

      {/* Diagonal accent line */}
      <div className="absolute top-0 right-[40%] w-[1px] h-full bg-gradient-to-b from-transparent via-[#C9A96E]/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          className="text-[#C9A96E] text-[0.8rem] uppercase tracking-[0.3em] mb-8 font-medium"
          style={{ animation: "fadeInUp 0.8s ease-out 0.3s both" }}
        >
          Premium Grooming Experience
        </p>
        <h1
          className="font-[family-name:var(--font-playfair)] text-white font-bold leading-[0.95]"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
            animation: "fadeInUp 0.8s ease-out 0.5s both",
          }}
        >
          Elite Barbers
        </h1>
        <p
          className="mt-8 text-white/60 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-[family-name:var(--font-inter)]"
          style={{ animation: "fadeInUp 0.8s ease-out 0.7s both" }}
        >
          Where tradition meets precision. Expertly crafted cuts and
          grooming in the heart of Bloomsbury, London.
        </p>
        <div style={{ animation: "fadeInUp 0.8s ease-out 0.9s both" }}>
          <a
            href="#services"
            className="inline-block mt-12 bg-[#C9A96E] text-[#0A0A0A] text-sm uppercase tracking-[0.15em] font-semibold px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
