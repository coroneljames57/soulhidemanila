'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden tribal-texture">
      {/* Background atmospheric layers */}
      <div className="absolute inset-0 bg-obsidian" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 70% 50%, rgba(92,51,23,0.4) 0%, transparent 70%)',
        }}
      />
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Tribal pattern SVG top-left decoration */}
      <svg
        className="absolute top-0 left-0 opacity-5 w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M100 0L200 100L100 200L0 100Z" stroke="#B8860B" strokeWidth="1" />
        <path d="M100 20L180 100L100 180L20 100Z" stroke="#CD853F" strokeWidth="0.5" />
        <path d="M100 40L160 100L100 160L40 100Z" stroke="#B8860B" strokeWidth="0.5" />
        <path d="M100 60L140 100L100 140L60 100Z" stroke="#CD853F" strokeWidth="0.5" />
      </svg>

      {/* ── STATIC BRAND LOGO — pinned just below navbar, full screen width ── */}
      <div className="relative z-10 flex flex-col items-center pt-16 pb-2 px-0 w-full">
        {/* Logo: full screen width, almost touching the navbar — size preserved on all devices */}
        <div className="w-full flex items-center justify-center overflow-hidden">
          <AppImage
            src="/assets/images/WEBSITE_LOGO-1789043138928.jpg"
            alt="Soulhide Manila official brand logo — carved artisan medallion with Philippine tribal geometric border"
            width={1920}
            height={600}
            priority
            className="w-full h-auto object-contain drop-shadow-2xl"
            style={{ maxHeight: '55vw', minHeight: '180px' }}
          />
        </div>

        {/* Creative luxury brand text */}
        <div className="flex flex-col items-center gap-1 select-none mt-2 sm:mt-3 px-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-6 sm:w-8 bg-gradient-to-r from-transparent to-primary" />
            <span className="font-mono text-[9px] tracking-[0.5em] uppercase text-primary">✦</span>
            <div className="h-px w-6 sm:w-8 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <p
            className="font-mono tracking-[0.4em] sm:tracking-[0.6em] uppercase text-primary text-center"
            style={{
              fontSize: 'clamp(0.5rem, 1.5vw, 0.75rem)',
            }}
          >
            MANILA
          </p>
          <div className="flex items-center gap-3 mt-1">
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
        </div>

        {/* Rotating Bag — placed directly below SOULHIDE MANILA text */}
        <div className="flex flex-col items-center mt-4 sm:mt-6 fade-up fade-up-delay-2">
          <div className="relative flex items-center justify-center">
            {/* Radial glow */}
            <div
              className="absolute w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72 rounded-full blur-[80px]"
              style={{ background: 'rgba(92, 51, 23, 0.6)' }}
            />
            {/* Perspective wrapper */}
            <div style={{ perspective: '1000px' }}>
              <div className="bag-rotate relative w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72">
                <AppImage
                  src="/assets/images/38-1789041609990.jpg"
                  alt="Premium handcrafted brown pull-up leather crossbody messenger bag with tribal-patterned teal aztec woven strap and brass hardware, dark studio background"
                  width={320}
                  height={320}
                  priority
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN HERO CONTENT GRID ── */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 sm:py-8 lg:py-10">
        <div className="flex flex-col items-center gap-6 sm:gap-8">

          {/* Editorial Content — centered */}
          <div className="space-y-4 sm:space-y-5 text-center max-w-2xl">
            <div className="fade-up">
              <span className="section-label">Manila Atelier · Est. 2018</span>
            </div>

            <h1 className="fade-up fade-up-delay-1 text-center leading-[1.05] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}>
              {/* Line 1 */}
              <span className="block font-playfair font-normal italic text-foreground/80"
                style={{ fontSize: '0.55em', letterSpacing: '0.05em' }}>
                Forged by
              </span>
              {/* Heritage — large display word */}
              <span
                className="block font-playfair font-black"
                style={{
                  fontSize: '1em',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  background: 'linear-gradient(135deg, #B8860B 0%, #F0C040 40%, #CD853F 70%, #B8860B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: 'none',
                  filter: 'drop-shadow(0 2px 12px rgba(184,134,11,0.45))',
                }}
              >
                Heritage.
              </span>
              {/* Divider */}
              <span className="block my-1 sm:my-2 flex items-center justify-center gap-3">
                <span className="inline-block h-px w-8 sm:w-12" style={{ background: 'linear-gradient(to right, transparent, #B8860B)' }} />
                <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-primary opacity-70">✦</span>
                <span className="inline-block h-px w-8 sm:w-12" style={{ background: 'linear-gradient(to left, transparent, #B8860B)' }} />
              </span>
              {/* Line 3 */}
              <span className="block font-playfair font-normal italic text-foreground/80"
                style={{ fontSize: '0.55em', letterSpacing: '0.05em' }}>
                Crafted for the
              </span>
              {/* Modern Soul — large display word */}
              <span
                className="block font-playfair font-black"
                style={{
                  fontSize: '1em',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: 'var(--foreground)',
                  WebkitTextStroke: '1.5px rgba(184,134,11,0.5)',
                }}
              >
                Modern Soul.
              </span>
            </h1>

            <div className="flex flex-wrap gap-3 justify-center fade-up fade-up-delay-3">
              <Link href="/products" className="btn-bronze">
                Explore Collection
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-6 sm:gap-8 md:gap-10 pt-4 border-t border-border justify-center fade-up fade-up-delay-4">
              {[
                { val: '100%', label: 'Full-Grain' },
                { val: 'Hand', label: 'Stitched' },
                { val: '6+', label: 'Years Craft' },
              ]?.map((s) => (
                <div key={s?.label}>
                  <p className="font-syne font-bold text-base sm:text-lg md:text-xl text-primary">{s?.val}</p>
                  <p className="font-mono text-[9px] sm:text-[10px] tracking-widest uppercase text-muted-foreground mt-0.5">
                    {s?.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-obsidian to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-[9px] tracking-widest uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-6 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}