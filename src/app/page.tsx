import React from 'react';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CraftShowcase from '@/components/CraftShowcase';
import ManifestoSection from '@/components/ManifestoSection';
import FeaturedCurations from '@/components/FeaturedCurations';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

export default function HomePage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-obsidian">
        <Navbar />
        <CartDrawer />
        <main>
          <HeroSection />
          <CraftShowcase />
          <ManifestoSection />
          {/* Commission Legacy Piece Static Box */}
          <section className="py-12 sm:py-16 lg:py-20 bg-obsidian relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[460px] lg:w-[640px] h-[180px] sm:h-[280px] lg:h-[360px] rounded-full opacity-20"
                style={{ background: 'radial-gradient(ellipse, rgba(184,134,11,0.35) 0%, transparent 70%)' }} />
              <div className="diagonal-stripe absolute inset-0 opacity-60" />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center relative z-10">
              <div className="relative w-full group">
                {/* Outer glow border */}
                <div className="absolute -inset-[1px] rounded-none"
                  style={{ background: 'linear-gradient(135deg, #B8860B 0%, #CD853F 30%, #B8860B 60%, #CD853F 100%)', opacity: 0.7 }} />

                {/* Main box */}
                <div className="relative bg-[#0e0e0e] px-5 py-8 sm:px-8 sm:py-12 md:px-12 md:py-14 lg:px-14 lg:py-16 text-center tribal-texture">
                  {/* Corner ornaments */}
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 text-primary text-base sm:text-xl opacity-70 font-mono">◆</span>
                  <span className="absolute top-3 right-3 sm:top-4 sm:right-4 text-primary text-base sm:text-xl opacity-70 font-mono">◆</span>
                  <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-primary text-base sm:text-xl opacity-70 font-mono">◆</span>
                  <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 text-primary text-base sm:text-xl opacity-70 font-mono">◆</span>

                  {/* Top decorative line */}
                  <div className="flex items-center gap-3 sm:gap-4 justify-center mb-5 sm:mb-7">
                    <div className="h-px flex-1 max-w-[50px] sm:max-w-[80px]" style={{ background: 'linear-gradient(90deg, transparent, #B8860B)' }} />
                    <span className="section-label text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em]">Atelier · Manila</span>
                    <div className="h-px flex-1 max-w-[50px] sm:max-w-[80px]" style={{ background: 'linear-gradient(90deg, #B8860B, transparent)' }} />
                  </div>

                  {/* Main headline */}
                  <h2 className="font-syne font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0.08em] sm:tracking-[0.1em] uppercase leading-tight mb-4 sm:mb-5"
                    style={{ background: 'linear-gradient(135deg, #B8860B 0%, #E8C96A 40%, #CD853F 70%, #B8860B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    Commission Your<br />Legacy Piece
                  </h2>

                  {/* Tribal divider */}
                  <div className="tribal-divider w-20 sm:w-28 mx-auto mb-4 sm:mb-5" />

                  {/* Subtext */}
                  <p className="font-syne text-xs sm:text-sm tracking-[0.12em] sm:tracking-[0.18em] uppercase mb-6 sm:mb-8"
                    style={{ color: 'var(--muted-foreground)' }}>
                    Handcrafted to order · One-of-a-kind · Built to endure generations
                  </p>

                  {/* Bottom label */}
                  <p className="mt-4 sm:mt-6 font-mono-custom text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase opacity-40">
                    Est. 2024 · Soulhide Leather Co.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <FeaturedCurations />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}