'use client';
import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const MARQUEE_IMAGES = [
  { src: '/assets/images/1-1789053552057.jpg', alt: 'Soulhide Manila leather bag product image 1' },
  { src: '/assets/images/6-1789053573941.jpg', alt: 'Soulhide Manila leather bag product image 6' },
  { src: '/assets/images/12-1789053587987.jpg', alt: 'Soulhide Manila leather bag product image 12' },
  { src: '/assets/images/40-1789053596803.jpg', alt: 'Soulhide Manila leather bag product image 40' },
  { src: '/assets/images/51-1789053625158.jpg', alt: 'Soulhide Manila leather bag product image 51' },
];

export default function CraftShowcase() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState<string>('');
  const [paused, setPaused] = useState(false);

  // Duplicate images for seamless loop
  const marqueeItems = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  return (
    <section className="py-12 sm:py-16 lg:py-20 xl:py-24 relative overflow-hidden" style={{ background: '#0E0A06' }}>
      {/* Tagline */}
      <div className="text-center mb-10 sm:mb-12 lg:mb-16 px-4">
        <p className="font-mono text-xs sm:text-sm md:text-base lg:text-lg tracking-[0.2em] sm:tracking-[0.25em] uppercase text-muted-foreground">
          Handcrafted in Manila. Built to last a lifetime.
        </p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <div className="h-px w-10 sm:w-12 bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="w-1 h-1 rounded-full bg-primary" />
          <div className="h-px w-10 sm:w-12 bg-gradient-to-r from-primary via-primary to-transparent" />
        </div>
      </div>

      {/* Perspective image trio — responsive layout */}
      {/* Mobile: single center image | Tablet: 2 images | Desktop: full 3D trio */}
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Mobile: single centered image */}
        <div className="flex sm:hidden justify-center">
          <div className="relative w-56 overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '3/4' }}>
            <AppImage
              src="/assets/images/69-1789052192145.jpg"
              alt="Soulhide Manila leather backpack lifestyle shot — artisan crafted full-grain leather bag worn outdoors"
              width={320}
              height={427}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </div>

        {/* Tablet: 2 images side by side */}
        <div className="hidden sm:flex lg:hidden items-end justify-center gap-5">
          <div className="relative w-44 md:w-52 overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '3/4' }}>
            <AppImage
              src="/assets/images/78-1789052182425.jpg"
              alt="Handcrafted leather tote bag by Soulhide Manila — full-grain pull-up leather with brass hardware and woven strap"
              width={300}
              height={400}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <div className="relative w-52 md:w-60 -mb-3 overflow-hidden rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.7)]" style={{ aspectRatio: '3/4' }}>
            <AppImage
              src="/assets/images/69-1789052192145.jpg"
              alt="Soulhide Manila leather backpack lifestyle shot — artisan crafted full-grain leather bag worn outdoors"
              width={360}
              height={480}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </div>

        {/* Desktop: full 3D trio */}
        <div className="hidden lg:flex items-end justify-center gap-6 xl:gap-8" style={{ perspective: '1200px' }}>
          {/* Left image — tilted right */}
          <div
            className="relative w-56 xl:w-64 2xl:w-72 flex-shrink-0"
            style={{
              transform: 'rotateY(25deg) rotateX(4deg) translateZ(-30px)',
              transformStyle: 'preserve-3d',
              transition: 'transform 0.4s ease',
            }}
          >
            <div className="relative overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '3/4' }}>
              <AppImage
                src="/assets/images/78-1789052182425.jpg"
                alt="Handcrafted leather tote bag by Soulhide Manila — full-grain pull-up leather with brass hardware and woven strap"
                width={400}
                height={533}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Center image — straight, elevated */}
          <div
            className="relative w-64 xl:w-72 2xl:w-80 flex-shrink-0 -mb-4"
            style={{
              transform: 'rotateY(0deg) rotateX(2deg) translateZ(40px) translateY(-16px)',
              transformStyle: 'preserve-3d',
              transition: 'transform 0.4s ease',
              zIndex: 10,
            }}
          >
            <div className="relative overflow-hidden rounded-lg shadow-[0_30px_80px_rgba(0,0,0,0.8)]" style={{ aspectRatio: '3/4' }}>
              <AppImage
                src="/assets/images/69-1789052192145.jpg"
                alt="Soulhide Manila leather backpack lifestyle shot — artisan crafted full-grain leather bag worn outdoors"
                width={480}
                height={640}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            {/* Center glow */}
            <div
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-8 blur-2xl rounded-full"
              style={{ background: 'rgba(184, 134, 11, 0.35)' }}
            />
          </div>

          {/* Right image — tilted left */}
          <div
            className="relative w-56 xl:w-64 2xl:w-72 flex-shrink-0"
            style={{
              transform: 'rotateY(-25deg) rotateX(4deg) translateZ(-30px)',
              transformStyle: 'preserve-3d',
              transition: 'transform 0.4s ease',
            }}
          >
            <div className="relative overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '3/4' }}>
              <AppImage
                src="/assets/images/76-1789052201346.jpg"
                alt="Collection of Soulhide Manila crossbody bags — handcrafted full-grain leather in various finishes displayed together"
                width={400}
                height={533}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee / Infinite Ticker */}
      <div className="mt-12 sm:mt-16 lg:mt-20 relative">
        {/* Edge fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-16 md:w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0E0A06, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-16 md:w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0E0A06, transparent)' }} />

        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex gap-3 sm:gap-4 md:gap-5 lg:gap-6"
            style={{
              animation: 'marquee-scroll 22s linear infinite',
              animationPlayState: paused ? 'paused' : 'running',
              width: 'max-content',
            }}
          >
            {marqueeItems?.map((img, idx) => (
              <button
                key={idx}
                onClick={() => { setLightboxSrc(img?.src); setLightboxAlt(img?.alt); }}
                className="flex-shrink-0 relative overflow-hidden rounded-lg cursor-pointer group focus:outline-none"
                style={{ width: '140px', height: '186px' }}
                aria-label={`View ${img?.alt} fullscreen`}
              >
                <AppImage
                  src={img?.src}
                  alt={img?.alt}
                  width={140}
                  height={186}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white transition-colors z-10"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close fullscreen view"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div
            className="relative max-w-[90vw] max-h-[90vh]"
            onClick={(e) => e?.stopPropagation()}
          >
            <img
              src={lightboxSrc}
              alt={lightboxAlt}
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Marquee keyframe */}
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-140px * 5 - 1.25rem * 5)); }
        }
      `}</style>
    </section>
  );
}
