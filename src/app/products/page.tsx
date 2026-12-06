'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider, useCart } from '@/context/CartContext';

interface Product {
  id: string;
  name: string;
  category: string;
  leatherType: string;
  price: number;
  gradient: string;
  badge?: string;
  description: string;
}

const products: Product[] = [
  {
    id: 'p001', name: 'Manila Messenger Bag', category: 'Bags',
    leatherType: 'Pull-Up', price: 15500,
    gradient: 'linear-gradient(135deg, #3D1A00, #8B4513)',
    badge: 'Signature', description: 'Full-grain pull-up leather with tribal woven strap.',
  },
  {
    id: 'p002', name: 'Urban Tote — Large', category: 'Bags',
    leatherType: 'Vegetable-Tanned', price: 13800,
    gradient: 'linear-gradient(135deg, #2A1500, #5C3317)',
    description: 'Spacious vegetable-tanned tote with brass hardware.',
  },
  {
    id: 'p003', name: 'Heritage Crossbody', category: 'Bags',
    leatherType: 'Crazy Horse', price: 11200,
    gradient: 'linear-gradient(135deg, #3D1A00, #6B3A1F)',
    badge: 'Bestseller', description: 'Compact crossbody with Baybayin-tooled front panel.',
  },
  {
    id: 'p004', name: 'Minimalist Bifold', category: 'Wallets',
    leatherType: 'Vegetable-Tanned', price: 4500,
    gradient: 'linear-gradient(135deg, #1C0D00, #5C3317)',
    badge: 'Bestseller', description: 'Slim bifold with 6 card slots and bill compartment.',
  },
  {
    id: 'p005', name: 'The Card Vault', category: 'Wallets',
    leatherType: 'Pull-Up', price: 3200,
    gradient: 'linear-gradient(135deg, #2A1500, #8B4513)',
    description: 'Minimal card holder with pull-tab for 8 cards.',
  },
  {
    id: 'p006', name: 'Long Zip Wallet', category: 'Wallets',
    leatherType: 'Crazy Horse', price: 6800,
    gradient: 'linear-gradient(135deg, #1C0D00, #6B3A1F)',
    description: 'Full-zip wallet with coin pocket and 12 card slots.',
  },
  {
    id: 'p007', name: 'Key Organizer Compact', category: 'EDC',
    leatherType: 'Vegetable-Tanned', price: 1800,
    gradient: 'linear-gradient(135deg, #2A1500, #5C3317)',
    description: 'Holds up to 6 keys flat. Brass hardware.',
  },
  {
    id: 'p008', name: 'Valet Tray — Manila', category: 'EDC',
    leatherType: 'Pull-Up', price: 3500,
    gradient: 'linear-gradient(135deg, #3D1A00, #7A3B1E)',
    description: 'Hand-stitched leather desk tray with tribal emboss.',
  },
  {
    id: 'p009', name: 'Tech Sleeve 13"', category: 'EDC',
    leatherType: 'Vegetable-Tanned', price: 5200,
    gradient: 'linear-gradient(135deg, #1C0D00, #5C3317)',
    badge: 'New', description: 'Padded laptop sleeve with felt interior lining.',
  },
  {
    id: 'p010', name: 'Passport Holder', category: 'EDC',
    leatherType: 'Crazy Horse', price: 2800,
    gradient: 'linear-gradient(135deg, #2A1500, #8B4513)',
    description: 'Full-grain passport cover with card slots.',
  },
  {
    id: 'p011', name: 'Weekender Duffel', category: 'Bags',
    leatherType: 'Pull-Up', price: 18000,
    gradient: 'linear-gradient(135deg, #3D1A00, #5C3317)',
    badge: 'Limited', description: 'Full-size weekend bag with removable shoulder strap.',
  },
  {
    id: 'p012', name: 'Coin & Card Snap', category: 'Wallets',
    leatherType: 'Vegetable-Tanned', price: 2200,
    gradient: 'linear-gradient(135deg, #1C0D00, #6B3A1F)',
    description: 'Compact snap wallet — 4 cards + coin pocket.',
  },
];

const categories = ['All', 'Bags', 'Wallets', 'EDC'];
const leatherTypes = ['All', 'Pull-Up', 'Vegetable-Tanned', 'Crazy Horse'];
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: '₱1,500 – ₱5,000', min: 1500, max: 5000 },
  { label: '₱5,000 – ₱10,000', min: 5000, max: 10000 },
  { label: '₱10,000+', min: 10000, max: Infinity },
];

function ProductsContent() {
  const { addItem } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLeather, setActiveLeather] = useState('All');
  const [activePriceIdx, setActivePriceIdx] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 60);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const priceRange = priceRanges[activePriceIdx];
  const filtered = products.filter((p) => {
    const catMatch = activeCategory === 'All' || p.category === activeCategory;
    const leatherMatch = activeLeather === 'All' || p.leatherType === activeLeather;
    const priceMatch = p.price >= priceRange.min && p.price <= priceRange.max;
    return catMatch && leatherMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <CartDrawer />

      {/* Page header */}
      <div className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <span className="section-label">Full Collection</span>
        <h1 className="text-display-lg font-syne font-extrabold text-foreground mt-3 tracking-tight">
          The Collection
        </h1>
        <p className="font-mono text-sm text-muted-foreground mt-3 max-w-lg leading-relaxed">
          Every piece hand-cut and saddle-stitched in our Manila atelier. Full-grain hides selected for character.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Filter Sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="lg:hidden w-full flex items-center justify-between border border-border px-4 py-3 font-mono text-xs tracking-widest uppercase text-foreground mb-4"
            >
              Filters
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                className={`transition-transform ${filterOpen ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            <div className={`space-y-8 ${filterOpen ? 'block' : 'hidden lg:block'}`}>
              {/* Category */}
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-primary mb-3">
                  Category
                </p>
                <div className="space-y-1">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setActiveCategory(c)}
                      className={`w-full text-left font-mono text-sm px-3 py-2 transition-all ${
                        activeCategory === c
                          ? 'text-primary bg-primary/10 border-l-2 border-primary' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Leather Type */}
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-primary mb-3">
                  Leather Type
                </p>
                <div className="space-y-1">
                  {leatherTypes.map((l) => (
                    <button
                      key={l}
                      onClick={() => setActiveLeather(l)}
                      className={`w-full text-left font-mono text-sm px-3 py-2 transition-all ${
                        activeLeather === l
                          ? 'text-primary bg-primary/10 border-l-2 border-primary' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-primary mb-3">
                  Price Range
                </p>
                <div className="space-y-1">
                  {priceRanges.map((pr, idx) => (
                    <button
                      key={pr.label}
                      onClick={() => setActivePriceIdx(idx)}
                      className={`w-full text-left font-mono text-sm px-3 py-2 transition-all ${
                        activePriceIdx === idx
                          ? 'text-primary bg-primary/10 border-l-2 border-primary' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div ref={sectionRef} className="flex-1">
            <p className="font-mono text-xs text-muted-foreground mb-6">
              {filtered.length} pieces found
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((product, i) => (
                <div
                  key={product.id}
                  className="reveal-on-scroll group border border-border hover:border-primary/50 transition-all duration-400 bg-card overflow-hidden"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  {/* Product image area */}
                  <div className="relative h-52 overflow-hidden">
                    <div
                      className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                      style={{ background: product.gradient }}
                    />
                    <div className="absolute inset-0 tribal-texture opacity-10" />
                    {product.badge && (
                      <div className="absolute top-3 left-3 z-10">
                        <span className="font-mono text-[9px] tracking-widest uppercase bg-primary text-primary-foreground px-2 py-0.5">
                          {product.badge}
                        </span>
                      </div>
                    )}
                    {/* Quick view overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Link
                        href={`/product-detail?id=${product.id}`}
                        className="btn-outline-bronze text-xs py-2 px-4 border-white/60 text-white hover:bg-white/10"
                      >
                        Quick View
                      </Link>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-syne font-semibold text-sm text-foreground leading-tight">
                        {product.name}
                      </h3>
                    </div>
                    <p className="font-mono text-[10px] text-muted-foreground mb-1">
                      {product.leatherType} · {product.category}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground/70 leading-relaxed mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-base font-medium text-primary">
                        ₱{product.price.toLocaleString()}
                      </p>
                      <button
                        onClick={() =>
                          addItem({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            finish: 'Crazy Horse Brown',
                          })
                        }
                        className="font-mono text-[10px] tracking-widest uppercase text-primary border border-primary/50 px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-24">
                <p className="font-mono text-muted-foreground text-sm">
                  No pieces match your filters.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveLeather('All');
                    setActivePriceIdx(0);
                  }}
                  className="btn-outline-bronze text-xs mt-4"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <CartProvider>
      <ProductsContent />
    </CartProvider>
  );
}