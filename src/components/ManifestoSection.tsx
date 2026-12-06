'use client';

import React, { useEffect, useRef } from 'react';

const stats = [
  { val: 'Est. 2018', label: 'Manila' },
  { val: '100%', label: 'Full-Grain' },
  { val: 'Hand-Stitched', label: 'Every Piece' },
  { val: 'Bespoke', label: 'Orders Welcome' },
];

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0E0A06 0%, #1A1008 50%, #0E0A06 100%)' }}
    >
      {/* Tribal SVG texture */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tribal" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M40 0L80 40L40 80L0 40Z" stroke="#B8860B" strokeWidth="0.5" fill="none" />
              <path d="M40 10L70 40L40 70L10 40Z" stroke="#CD853F" strokeWidth="0.3" fill="none" />
              <circle cx="40" cy="40" r="5" stroke="#B8860B" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tribal)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top tribal divider */}
        <div className="reveal-on-scroll mb-8 sm:mb-10">
          <div className="tribal-divider" />
        </div>

        {/* Bronze quote mark */}
        <div className="reveal-on-scroll mb-5 text-center">
          <svg width="40" height="30" viewBox="0 0 48 36" fill="none" className="mx-auto">
            <path
              d="M0 36V24C0 10.745 8.178 3.49 24.533 0L27 5.333C20.089 7.2 15.978 10.4 14.667 14.933H22V36H0ZM26 36V24C26 10.745 34.178 3.49 50.533 0L53 5.333C46.089 7.2 41.978 10.4 40.667 14.933H48V36H26Z"
              fill="#B8860B"
              opacity="0.8"
            />
          </svg>
        </div>

        {/* Manifesto text */}
        <blockquote className="reveal-on-scroll text-center">
          <p className="font-mono text-sm sm:text-base leading-[1.9] sm:leading-[2] text-foreground/90 italic">
            At Soulhide Manila, leather is more than material — it is a living medium of identity and time. Every bag, wallet, and bespoke accessory is hand-cut, saddle-stitched, and edged in our Manila atelier, fusing modern urban utility with ancestral Philippine craftsmanship. Full-grain hides chosen for their natural grain, paired with intricate indigenous geometry that honors Filipino roots. Built to weather your journey and deepen with age, this is leather crafted with soul.
          </p>
        </blockquote>

        {/* Attribution */}
        <div className="reveal-on-scroll mt-6 sm:mt-7 text-center">
          <div className="inline-flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="font-mono text-xs tracking-widest uppercase text-primary">
              The Soulhide Manifesto
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
        </div>

        {/* Bottom tribal divider */}
        <div className="reveal-on-scroll mt-8 sm:mt-10 mb-10 sm:mb-12">
          <div className="tribal-divider" />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {stats?.map((s, i) => (
            <div
              key={s?.val}
              className="reveal-on-scroll text-center border border-border/50 p-3 sm:p-4 lg:p-5"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <p className="font-syne font-bold text-sm sm:text-base lg:text-lg text-primary">{s?.val}</p>
              <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mt-1">
                {s?.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}