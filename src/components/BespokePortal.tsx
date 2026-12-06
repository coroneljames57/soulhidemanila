'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const options = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: 'Custom Monogram',
    desc: 'Your initials stamped in gold foil or blind emboss — a mark of personal legacy.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: 'Hardware Selection',
    desc: 'Choose from polished brass, antique silver, or matte black for every clasp and ring.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Tribal Pattern Tooling',
    desc: 'Hand-tooled indigenous Philippine geometric accents — Baybayin, weave motifs, and more.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      </svg>
    ),
    title: 'Custom Sizing',
    desc: 'Tailored dimensions crafted for your lifestyle — from compact EDC to full-size carry.',
  },
];

export default function BespokePortal() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 diagonal-stripe bg-obsidian relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, #8B4513, transparent)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 reveal-on-scroll">
          <span className="section-label">Atelier Services</span>
          <h2 className="text-display-lg font-syne font-extrabold text-foreground mt-3 tracking-tight">
            Commission Your
            <span className="text-primary"> Legacy Piece</span>
          </h2>
          <p className="font-mono text-sm text-muted-foreground mt-4 max-w-lg leading-relaxed">
            Every commission begins with a conversation. Tell us your vision — we bring it to life in full-grain leather.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {options?.map((opt, i) => (
            <div
              key={opt?.title}
              className="reveal-on-scroll card-hover-glow group border border-border bg-card p-7 transition-all duration-400 cursor-default"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="text-primary mb-5 transition-transform duration-300 group-hover:scale-110 w-fit">
                {opt?.icon}
              </div>
              <h3 className="font-syne font-bold text-lg text-foreground tracking-wide mb-2">
                {opt?.title}
              </h3>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                {opt?.desc}
              </p>
              <div className="mt-5 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal-on-scroll flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Link href="/bespoke-atelier" className="btn-bronze text-sm">
            Commission a Custom Piece
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <p className="font-mono text-xs text-muted-foreground">
            4–6 week lead time · Free consultation included
          </p>
        </div>
      </div>
    </section>
  );
}