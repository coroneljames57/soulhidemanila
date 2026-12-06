'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const curations = [
  {
    id: 'crossbody-001',
    name: 'The Artisan Crossbody & Messenger',
    tagline: 'Tribal-woven straps · Hand-burnished pull-up leather',
    price: 'From ₱12,500',
    priceNum: 12500,
    colSpan: 'sm:col-span-2 md:col-span-2',
    gradient: 'linear-gradient(135deg, #3D1A00 0%, #5C3317 45%, #8B4513 75%, #3D1A00 100%)',
    badge: 'Signature',
  },
  {
    id: 'bifold-001',
    name: 'The Minimalist Bifold & Card Vault',
    tagline: 'Vegetable-tanned leather · Hand-stitched edges',
    price: 'From ₱4,500',
    priceNum: 4500,
    colSpan: 'sm:col-span-1 md:col-span-1',
    gradient: 'linear-gradient(160deg, #2A1500 0%, #5C3317 60%, #4A2810 100%)',
    badge: 'Bestseller',
  },
  {
    id: 'edc-001',
    name: 'Heritage EDC Accessories',
    tagline: 'Key organizers · Valet trays · Tech sleeves',
    price: 'From ₱1,800',
    priceNum: 1800,
    colSpan: 'sm:col-span-1 md:col-span-1',
    gradient: 'linear-gradient(135deg, #1C0D00 0%, #3D1A00 50%, #5C3317 100%)',
    badge: 'Craft',
  },
  {
    id: 'new-arrivals',
    name: 'New Arrivals · Season Collection',
    tagline: 'Fresh hides · Contemporary silhouettes',
    price: 'From ₱6,800',
    priceNum: 6800,
    colSpan: 'sm:col-span-2 md:col-span-2',
    gradient: 'linear-gradient(120deg, #0E0700 0%, #3D1A00 40%, #8B4513 70%, #B8860B 100%)',
    badge: 'New',
  },
];

export default function FeaturedCurations() {
  const { addItem, openCart } = useCart();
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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleQuickAdd = (item: typeof curations[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.priceNum,
      quantity: 1,
      finish: 'Crazy Horse Brown',
    });
  };

  return (
    <section ref={sectionRef} className="py-14 sm:py-16 lg:py-20 bg-obsidian relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4 reveal-on-scroll">
          <div>
            <span className="section-label">Handcrafted Collection</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-syne font-extrabold text-foreground mt-3 tracking-tight">
              The Collection
            </h2>
          </div>
          <Link
            href="/products"
            className="font-mono text-xs tracking-widest uppercase text-primary hover:text-accent transition-colors flex items-center gap-2 flex-shrink-0"
          >
            View All Pieces
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {curations.map((item, i) => (
            <div
              key={item.id}
              className={`reveal-on-scroll group relative overflow-hidden cursor-pointer ${item.colSpan}`}
              style={{
                transitionDelay: `${i * 80}ms`,
                minHeight: 'clamp(240px, 28vw, 320px)',
              }}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{ background: item.gradient }}
              />

              {/* Tribal texture overlay */}
              <div className="absolute inset-0 opacity-10 pointer-events-none tribal-texture" />

              {/* Content overlay */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 sm:p-6 bg-gradient-to-t from-black/85 via-black/30 to-transparent">
                <div>
                  {/* Badge — sits above title in the natural flow */}
                  <div className="mb-2">
                    <span className="font-mono text-[9px] tracking-widest uppercase bg-primary text-primary-foreground px-2.5 py-1 inline-block">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-syne font-bold text-base sm:text-lg text-foreground leading-tight mb-1.5 transition-transform duration-300 group-hover:-translate-y-1">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground mb-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                    {item.tagline}
                  </p>
                  <p className="font-mono text-sm text-primary font-medium mb-4">
                    {item.price}
                  </p>

                  {/* Reveal on hover */}
                  <div className="flex flex-wrap gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <Link
                      href={`/product-detail?id=${item.id}`}
                      className="btn-outline-bronze text-xs py-2 px-4"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleQuickAdd(item)}
                      className="btn-bronze text-xs py-2 px-4"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative stitching lines */}
              <div className="absolute inset-3 border border-white/5 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}