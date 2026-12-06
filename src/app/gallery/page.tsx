'use client';

import React, { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import AppImage from '@/components/ui/AppImage';

interface GalleryPhoto {
  id: number;
  src: string;
  alt: string;
  span?: 'normal' | 'wide' | 'tall';
}

const initialPhotos: GalleryPhoto[] = [
  { id: 1, src: '/assets/images/76-1789052201346.jpg', alt: 'Handcrafted leather bag with intricate stitching detail', span: 'wide' },
  { id: 2, src: '/assets/images/78-1789052182425.jpg', alt: 'Premium leather wallet with gold hardware accents', span: 'tall' },
  { id: 3, src: '/assets/images/69-1789052192145.jpg', alt: 'Artisan leather belt with hand-tooled pattern', span: 'normal' },
  { id: 4, src: '/assets/images/12-1789053587987.jpg', alt: 'Bespoke leather journal with embossed cover design', span: 'normal' },
  { id: 5, src: '/assets/images/51-1789053625158.jpg', alt: 'Luxury leather tote bag in deep obsidian finish', span: 'wide' },
  { id: 6, src: '/assets/images/1-1789053552057.jpg', alt: 'Heritage leather satchel with brass buckle closure', span: 'normal' },
  { id: 7, src: '/assets/images/38-1789041609990.jpg', alt: 'Hand-stitched leather card holder with monogram detail', span: 'tall' },
  { id: 8, src: '/assets/images/6-1789053573941.jpg', alt: 'Artisan leather pouch with tribal weave pattern', span: 'normal' },
  { id: 9, src: '/assets/images/40-1789053596803.jpg', alt: 'Full-grain leather briefcase with aged brass fittings', span: 'wide' },
  { id: 10, src: '/assets/images/2-1789057825275.jpg', alt: 'Handcrafted leather piece showcasing artisan craftsmanship', span: 'normal' },
  { id: 11, src: '/assets/images/3-1789057825357.jpg', alt: 'Premium leather creation with fine detailing and texture', span: 'wide' },
  { id: 12, src: '/assets/images/4-1789057825362.jpg', alt: 'Bespoke leather work with heritage-inspired design elements', span: 'tall' },
  { id: 13, src: '/assets/images/5-1789057825359.jpg', alt: 'Luxury leather item featuring hand-finished edges and stitching', span: 'normal' },
  { id: 14, src: '/assets/images/8-1789057986053.jpg', alt: 'Handcrafted leather creation with refined artisan detailing', span: 'wide' },
  { id: 15, src: '/assets/images/9-1789057986053.jpg', alt: 'Premium leather work showcasing Soul Hide heritage craftsmanship', span: 'tall' },
  { id: 16, src: '/assets/images/10-1789057986057.jpg', alt: 'Bespoke leather piece with intricate hand-finished texture', span: 'normal' },
  { id: 17, src: '/assets/images/11-1789057986056.jpg', alt: 'Luxury leather item with signature artisan stitching and finish', span: 'normal' },
  { id: 18, src: '/assets/images/13-1789058107385.jpg', alt: 'Handcrafted leather piece with artisan Soul Hide signature finish', span: 'tall' },
  { id: 19, src: '/assets/images/14-1789058107397.jpg', alt: 'Premium bespoke leather work with refined heritage detailing', span: 'normal' },
  { id: 20, src: '/assets/images/15-1789058107407.jpg', alt: 'Luxury leather creation showcasing masterful atelier craftsmanship', span: 'wide' },
  { id: 21, src: '/assets/images/16-1789058107411.jpg', alt: 'Artisan leather piece with hand-finished edges and Soul Hide excellence', span: 'normal' },
  { id: 22, src: '/assets/images/19-1789058212642.jpg', alt: 'Handcrafted leather creation with refined Soul Hide artisan detailing', span: 'wide' },
  { id: 23, src: '/assets/images/20-1789058212614.jpg', alt: 'Premium leather piece showcasing heritage craftsmanship and fine texture', span: 'tall' },
  { id: 24, src: '/assets/images/21-1789058212630.jpg', alt: 'Bespoke leather work with intricate hand-finished artisan excellence', span: 'normal' },
  { id: 25, src: '/assets/images/22-1789058212651.jpg', alt: 'Luxury leather creation embodying Soul Hide atelier mastery', span: 'normal' },
  { id: 26, src: '/assets/images/23-1789058212626.jpg', alt: 'Artisan leather item with signature Soul Hide craftsmanship and finish', span: 'wide' },
  { id: 27, src: '/assets/images/24-1789058429940.jpg', alt: 'Handcrafted leather piece with luxurious texture and Soul Hide artisan finish', span: 'tall' },
  { id: 28, src: '/assets/images/25-1789058429948.jpg', alt: 'Premium bespoke leather creation showcasing refined heritage craftsmanship', span: 'normal' },
  { id: 29, src: '/assets/images/26-1789058429954.jpg', alt: 'Luxury leather work with intricate hand-stitched detailing and atelier excellence', span: 'wide' },
  { id: 30, src: '/assets/images/34-1789058542006.jpg', alt: 'Handcrafted leather creation with rich texture and Soul Hide artisan mastery', span: 'tall' },
  { id: 31, src: '/assets/images/35-1789058542005.jpg', alt: 'Premium bespoke leather piece with refined heritage finish and artisan detailing', span: 'normal' },
  { id: 32, src: '/assets/images/36-1789058541996.jpg', alt: 'Luxury leather work showcasing Soul Hide atelier craftsmanship and fine texture', span: 'wide' },
  { id: 33, src: '/assets/images/37-1789058541998.jpg', alt: 'Artisan leather creation with hand-finished edges and signature Soul Hide excellence', span: 'normal' },
  { id: 34, src: '/assets/images/39-1789058689348.jpg', alt: 'Handcrafted leather creation with rich Soul Hide artisan finish and heritage detailing', span: 'wide' },
  { id: 35, src: '/assets/images/41-1789058689332.jpg', alt: 'Luxury leather work with intricate hand-stitched detailing and Soul Hide excellence', span: 'normal' },
  { id: 36, src: '/assets/images/42-1789058689343.jpg', alt: 'Artisan leather creation embodying Soul Hide heritage mastery and signature finish', span: 'normal' },
  { id: 37, src: '/assets/images/43-1789058689337.jpg', alt: 'Bespoke leather item with hand-finished edges and refined Soul Hide atelier craftsmanship', span: 'wide' },
];

export default function GalleryPage() {
  const [photos] = useState<GalleryPhoto[]>(initialPhotos);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  return (
    <CartProvider>
      <div className="min-h-screen bg-obsidian">
        <Navbar />
        <CartDrawer />

        <main className="pt-24 pb-20">
          {/* Header */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[60px]" style={{ background: 'linear-gradient(90deg, transparent, #B8860B)' }} />
              <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-primary">Atelier · Manila</span>
              <div className="h-px flex-1 max-w-[60px]" style={{ background: 'linear-gradient(90deg, #B8860B, transparent)' }} />
            </div>
            <h1 className="font-syne font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-4">
              The Gallery
            </h1>
            <p className="font-mono text-sm text-muted-foreground tracking-wide max-w-xl">
              A living archive of craft — every piece a testament to heritage, precision, and soul.
            </p>
          </section>

          {/* Bento-style Photo Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[220px] gap-3">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setLightbox(photo)}
                  className={`relative overflow-hidden cursor-pointer group border border-border/40 hover:border-primary/50 transition-all duration-500
                    ${photo.span === 'wide' ? 'col-span-2' : ''}
                    ${photo.span === 'tall' ? 'row-span-2' : ''}
                  `}
                >
                  <AppImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/40 transition-all duration-500" />
                  {/* Corner accent */}
                  <span className="absolute top-3 left-3 text-primary text-xs opacity-0 group-hover:opacity-70 transition-opacity duration-300 font-mono">◆</span>
                  {/* Expand icon */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="1.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Upload prompt */}
            <div className="mt-12 border border-dashed border-border/60 hover:border-primary/40 transition-colors duration-300 p-10 text-center">
              <div className="flex flex-col items-center gap-3">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  More pieces coming soon
                </p>
                <p className="font-mono text-[10px] text-muted-foreground/50 tracking-wide max-w-xs">
                  The gallery grows with every commission and collection drop.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-[100] bg-obsidian/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-primary transition-colors font-mono text-xs tracking-widest uppercase flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              Close
            </button>
            <div
              className="relative max-w-4xl max-h-[85vh] w-full h-full border border-border/40"
              onClick={(e) => e.stopPropagation()}
            >
              <AppImage
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </CartProvider>
  );
}
