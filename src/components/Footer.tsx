import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const footerLinks = {
  Shop: [
    { label: 'Collections', href: '/products' },
    { label: 'New Arrivals', href: '/products?filter=new' },
    { label: 'Bespoke', href: '/bespoke-atelier' },
    { label: 'Gift Cards', href: '#' },
  ],
  Craft: [
    { label: 'Our Story', href: '/#manifesto' },
    { label: 'Atelier', href: '/bespoke-atelier' },
    { label: 'Materials', href: '#' },
    { label: 'Process', href: '#' },
  ],
  Support: [
    { label: 'FAQ', href: '#' },
    { label: 'Shipping', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Care Guide', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-border" id="contact">
      {/* Tribal divider top */}
      <div className="tribal-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 mb-10 sm:mb-12">
          {/* Left: Brand */}
          <div className="space-y-4 sm:space-y-5">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-12 h-12 sm:w-14 sm:h-14 overflow-hidden flex-shrink-0 rounded-sm">
                <AppImage
                  src="/assets/images/WEBSITE_LOGO-1789041586390.jpg"
                  alt="Soulhide Manila brand medallion carved wood relief with Philippine tribal geometric patterns"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-syne font-bold text-base tracking-[0.2em] uppercase text-foreground leading-none group-hover:text-primary transition-colors duration-300">
                  Soulhide
                </p>
                <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-primary leading-none mt-1.5">
                  Manila
                </p>
              </div>
            </Link>

            <p className="font-mono text-sm text-muted-foreground leading-relaxed max-w-xs italic">
              Crafted with Soul. Built for the Journey.
            </p>

            <div className="space-y-2">
              <p className="font-mono text-xs text-muted-foreground">
                Manila Atelier, Philippines
              </p>
              <a
                href="mailto:hello@soulhidemanila.com"
                className="font-mono text-xs text-primary hover:text-accent transition-colors"
              >
                hello@soulhidemanila.com
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-3 pt-1">
              {[
                {
                  label: 'Instagram',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
                    </svg>
                  ),
                },
                {
                  label: 'Facebook',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  ),
                },
              ]?.map((s) => (
                <a
                  key={s?.label}
                  href="#"
                  aria-label={s?.label}
                  className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  {s?.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Links */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
            {Object.entries(footerLinks)?.map(([group, links]) => (
              <div key={group}>
                <p className="font-mono text-[10px] tracking-widest uppercase text-primary mb-4">
                  {group}
                </p>
                <ul className="space-y-2.5">
                  {links?.map((link) => (
                    <li key={link?.label}>
                      <Link
                        href={link?.href}
                        className="font-mono text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link?.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Tribal divider */}
        <div className="tribal-divider mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-mono text-xs text-muted-foreground">
            © 2025 Soulhide Manila. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="#" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}