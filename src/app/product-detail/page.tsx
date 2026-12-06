'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider, useCart } from '@/context/CartContext';

const finishes = [
  { id: 'crazy-horse', label: 'Crazy Horse Brown', color: '#8B4513' },
  { id: 'matte-obsidian', label: 'Matte Obsidian', color: '#2A2A2A' },
  { id: 'natural-tan', label: 'Natural Tan', color: '#C4A265' },
  { id: 'vintage-cognac', label: 'Vintage Cognac', color: '#A0522D' },
];

const accordionData = [
  {
    title: 'Materials',
    content:
      'Full-grain vegetable-tanned leather sourced from trusted Philippine tanneries. Brass hardware, natural linen thread for saddle stitching. Interior lining in waxed canvas.',
  },
  {
    title: 'Dimensions',
    content:
      'W: 30cm × H: 22cm × D: 8cm. Adjustable strap: 80–130cm. Weight: approx. 680g. All dimensions are hand-measured and may vary ±5mm.',
  },
  {
    title: 'Care Instructions',
    content:
      'Apply leather conditioner every 3–6 months. Wipe clean with damp cloth. Avoid prolonged sun exposure. Store in dust bag when not in use. Natural pull-up leather will patina beautifully with use.',
  },
  {
    title: 'Craftsmanship',
    content:
      'Hand-cut with chrome-free blades. 11 saddle stitches per inch using waxed linen thread. Hand-burnished edges with beeswax finish. Philippine tribal tooling applied by certified artisans.',
  },
];

const relatedProducts = [
  { id: 'p004', name: 'Minimalist Bifold', price: 4500, gradient: 'linear-gradient(135deg, #1C0D00, #5C3317)' },
  { id: 'p007', name: 'Key Organizer Compact', price: 1800, gradient: 'linear-gradient(135deg, #2A1500, #5C3317)' },
  { id: 'p008', name: 'Valet Tray — Manila', price: 3500, gradient: 'linear-gradient(135deg, #3D1A00, #7A3B1E)' },
];

function ProductDetailContent() {
  const { addItem } = useCart();
  const [selectedFinish, setSelectedFinish] = useState(finishes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('Materials');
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

  const handleAddToCart = () => {
    addItem({
      id: 'artisan-crossbody',
      name: 'The Artisan Crossbody & Messenger',
      price: 12500,
      quantity,
      finish: selectedFinish?.label,
    });
  };

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <CartDrawer />

      {/* Breadcrumb */}
      <div className="pt-28 pb-4 px-6 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Collections</Link>
          <span>/</span>
          <span className="text-foreground">Artisan Crossbody</span>
        </nav>
      </div>

      {/* Main Product */}
      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left: Image */}
          <div className="reveal-on-scroll">
            {/* Main image */}
            <div className="relative aspect-square overflow-hidden border border-border">
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{
                  background: `linear-gradient(135deg, #3D1A00 0%, ${selectedFinish?.color} 50%, #3D1A00 100%)`,
                }}
              />
              <div className="absolute inset-0 tribal-texture opacity-10" />
              {/* Stitching detail lines */}
              <div className="absolute inset-4 border border-white/5" />
              <div className="absolute inset-7 border border-white/[0.03]" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="font-mono text-xs text-muted-foreground text-center">
                  Finish: {selectedFinish?.label}
                </p>
              </div>
            </div>

            {/* Thumbnail row */}
            <div className="grid grid-cols-4 gap-2 mt-3">
              {finishes?.map((f) => (
                <button
                  key={f?.id}
                  onClick={() => setSelectedFinish(f)}
                  className={`aspect-square border transition-all duration-300 ${
                    selectedFinish?.id === f?.id ? 'border-primary' : 'border-border hover:border-primary/50'
                  }`}
                  style={{ background: `linear-gradient(135deg, #2A1500, ${f?.color})` }}
                  aria-label={f?.label}
                />
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="space-y-7 reveal-on-scroll">
            <div>
              <span className="section-label">Signature Collection</span>
              <h1 className="font-syne font-extrabold text-3xl md:text-4xl text-foreground mt-3 tracking-tight leading-tight">
                The Artisan Crossbody & Messenger
              </h1>
              <p className="font-mono text-2xl text-primary font-medium mt-4">
                ₱12,500
              </p>
            </div>

            <p className="font-mono text-sm text-muted-foreground leading-relaxed">
              Full-grain pull-up leather body with hand-tooled Philippine tribal panel. Tribal-woven strap in teal/brown/orange Aztec motif. Brass hardware throughout. Hand-burnished edges finished in beeswax. Built for the urban journey — deepens with age.
            </p>

            {/* Finish selector */}
            <div>
              <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-3">
                Select Finish: <span className="text-primary">{selectedFinish?.label}</span>
              </p>
              <div className="flex gap-2 flex-wrap">
                {finishes?.map((f) => (
                  <button
                    key={f?.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`flex items-center gap-2 px-3 py-2 border font-mono text-xs transition-all duration-300 ${
                      selectedFinish?.id === f?.id
                        ? 'border-primary text-primary bg-primary/10' :'border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: f?.color }}
                    />
                    {f?.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-3">
                Quantity
              </p>
              <div className="inline-flex items-center border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  −
                </button>
                <span className="w-12 text-center font-mono text-sm text-foreground">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={handleAddToCart} className="btn-bronze flex-1 justify-center">
                Add to Cart — ₱{(12500 * quantity)?.toLocaleString()}
              </button>
              <Link href="/bespoke-atelier" className="btn-outline-bronze flex-1 justify-center">
                Commission Custom
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 pt-2 border-t border-border">
              {[
                { icon: '🤝', label: 'Free Consultation' },
                { icon: '📦', label: 'Nationwide Shipping' },
                { icon: '🔨', label: 'Handcrafted Guarantee' },
              ]?.map((b) => (
                <div key={b?.label} className="flex items-center gap-1.5">
                  <span className="text-sm">{b?.icon}</span>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
                    {b?.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Accordion */}
            <div className="border-t border-border pt-6 space-y-0">
              {accordionData?.map((item) => (
                <div key={item?.title} className="border-b border-border">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === item?.title ? null : item?.title)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="font-syne font-semibold text-sm text-foreground tracking-wide">
                      {item?.title}
                    </span>
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      className={`text-primary transition-transform duration-300 ${
                        openAccordion === item?.title ? 'rotate-180' : ''
                      }`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {openAccordion === item?.title && (
                    <div className="pb-4">
                      <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                        {item?.content}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <div className="tribal-divider mb-12" />
          <span className="section-label">You May Also Like</span>
          <h2 className="font-syne font-bold text-2xl text-foreground mt-3 mb-8 tracking-tight">
            Complete the Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedProducts?.map((p) => (
              <Link
                key={p?.id}
                href={`/product-detail?id=${p?.id}`}
                className="group border border-border hover:border-primary/50 transition-all duration-300 bg-card overflow-hidden"
              >
                <div className="h-40 relative overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    style={{ background: p?.gradient }}
                  />
                  <div className="absolute inset-0 tribal-texture opacity-10" />
                </div>
                <div className="p-4">
                  <p className="font-syne font-semibold text-sm text-foreground">{p?.name}</p>
                  <p className="font-mono text-sm text-primary mt-1">₱{p?.price?.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <CartProvider>
      <ProductDetailContent />
    </CartProvider>
  );
}