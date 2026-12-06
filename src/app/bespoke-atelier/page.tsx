'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/context/CartContext';

const steps = ['Base Product', 'Leather & Finish', 'Customizations', 'Review & Submit'];

const baseProducts = [
  {
    id: 'messenger', name: 'Messenger Bag',
    desc: 'Full-size urban carry with tribal woven strap.',
    gradient: 'linear-gradient(135deg, #3D1A00, #8B4513)',
    price: 'From ₱12,500',
  },
  {
    id: 'crossbody', name: 'Crossbody Bag',
    desc: 'Compact everyday carry, adjustable strap.',
    gradient: 'linear-gradient(135deg, #2A1500, #6B3A1F)',
    price: 'From ₱9,800',
  },
  {
    id: 'bifold', name: 'Bifold Wallet',
    desc: 'Slim minimalist with 6 card slots.',
    gradient: 'linear-gradient(135deg, #1C0D00, #5C3317)',
    price: 'From ₱4,500',
  },
  {
    id: 'card-vault', name: 'Card Vault',
    desc: 'Ultra-slim 8-card holder with pull-tab.',
    gradient: 'linear-gradient(135deg, #2A1500, #8B4513)',
    price: 'From ₱3,200',
  },
  {
    id: 'tote', name: 'Tote Bag',
    desc: 'Spacious open-top tote with inside pocket.',
    gradient: 'linear-gradient(135deg, #3D1A00, #7A3B1E)',
    price: 'From ₱13,800',
  },
  {
    id: 'accessory', name: 'EDC Accessory',
    desc: 'Key organizer, tech sleeve, or valet tray.',
    gradient: 'linear-gradient(135deg, #1C0D00, #5C3317)',
    price: 'From ₱1,800',
  },
];

const leatherOptions = [
  { id: 'pull-up', name: 'Pull-Up Leather', desc: 'Ages beautifully, shows character with use.', color: '#8B4513' },
  { id: 'veg-tan', name: 'Vegetable-Tanned', desc: 'Natural, firm, develops rich patina over time.', color: '#A0522D' },
  { id: 'crazy-horse', name: 'Crazy Horse', desc: 'Waxy finish, scratch-resistant, vintage look.', color: '#6B3A1F' },
  { id: 'chrome-tan', name: 'Chrome-Tanned', desc: 'Soft, supple, modern feel. Wide color range.', color: '#5C3317' },
];

const finishOptions = [
  { id: 'natural', name: 'Natural', color: '#C4A265' },
  { id: 'espresso', name: 'Espresso Brown', color: '#5C3317' },
  { id: 'cognac', name: 'Vintage Cognac', color: '#A0522D' },
  { id: 'obsidian', name: 'Matte Obsidian', color: '#2A2A2A' },
  { id: 'tan', name: 'Honey Tan', color: '#D4A76A' },
  { id: 'forest', name: 'Forest Green', color: '#2D4A2A' },
];

const hardwareOptions = [
  { id: 'brass', name: 'Polished Brass', color: '#B8860B' },
  { id: 'antique-silver', name: 'Antique Silver', color: '#8C8C8C' },
  { id: 'matte-black', name: 'Matte Black', color: '#1C1C1C' },
];

const toolingOptions = [
  { id: 'none', name: 'No Tooling', desc: 'Clean, minimal leather surface.' },
  { id: 'baybayin', name: 'Baybayin Script', desc: 'Ancient Philippine script — your name or phrase.' },
  { id: 'weave', name: 'T\'nalak Weave', desc: 'Sacred T\'boli weave geometric pattern.' },
  { id: 'diamond', name: 'Diamond Lattice', desc: 'Classic indigenous diamond grid motif.' },
  { id: 'tribal-border', name: 'Tribal Border', desc: 'Full perimeter tribal geometric frame.' },
];

interface FormData {
  baseProduct: string;
  leather: string;
  finish: string;
  hardware: string;
  tooling: string;
  monogram: string;
  monogramStyle: string;
  customNotes: string;
  name: string;
  email: string;
  phone: string;
}

function BespokeContent() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    baseProduct: '',
    leather: '',
    finish: '',
    hardware: 'brass',
    tooling: 'none',
    monogram: '',
    monogramStyle: 'blind-emboss',
    customNotes: '',
    name: '',
    email: '',
    phone: '',
  });

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [currentStep]);

  const canProceed = () => {
    if (currentStep === 0) return !!formData.baseProduct;
    if (currentStep === 1) return !!formData.leather && !!formData.finish;
    if (currentStep === 2) return true;
    if (currentStep === 3) return !!formData.name && !!formData.email;
    return true;
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col">
        <Navbar />
        <CartDrawer />
        <div className="flex-1 flex items-center justify-center px-6 pt-20">
          <div className="text-center max-w-lg">
            <div className="w-16 h-16 border-2 border-primary flex items-center justify-center mx-auto mb-6">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <span className="section-label">Commission Received</span>
            <h2 className="font-syne font-extrabold text-3xl text-foreground mt-3 mb-4">
              Your Legacy Piece Awaits
            </h2>
            <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-8">
              Thank you, {formData.name}. Our master craftsman will review your commission and reach out within 24–48 hours to begin your bespoke consultation.
            </p>
            <div className="border border-border p-5 mb-8 text-left space-y-2">
              <p className="font-mono text-xs text-muted-foreground">
                Base: <span className="text-foreground">{formData.baseProduct}</span>
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Leather: <span className="text-foreground">{formData.leather}</span>
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Finish: <span className="text-foreground">{formData.finish}</span>
              </p>
              {formData.monogram && (
                <p className="font-mono text-xs text-muted-foreground">
                  Monogram: <span className="text-foreground">{formData.monogram}</span>
                </p>
              )}
            </div>
            <Link href="/" className="btn-bronze">
              Return Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <CartDrawer />

      {/* Header */}
      <div className="pt-32 pb-10 px-6 max-w-4xl mx-auto text-center">
        <span className="section-label">Bespoke Commission</span>
        <h1 className="text-display-lg font-syne font-extrabold text-foreground mt-3 tracking-tight">
          Commission Your
          <span className="text-primary"> Legacy Piece</span>
        </h1>
        <p className="font-mono text-sm text-muted-foreground mt-4 max-w-md mx-auto leading-relaxed">
          4 steps to your bespoke leather piece. Free consultation included.
        </p>
      </div>

      {/* Progress indicator */}
      <div className="max-w-3xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-0">
          {steps.map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={`w-8 h-8 flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                    i < currentStep
                      ? 'bg-primary text-primary-foreground'
                      : i === currentStep
                      ? 'border-2 border-primary text-primary' :'border border-border text-muted-foreground'
                  }`}
                >
                  {i < currentStep ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <p className={`font-mono text-[9px] tracking-wider uppercase mt-1.5 hidden sm:block ${
                  i === currentStep ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {step}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-2 transition-all duration-500 ${
                  i < currentStep ? 'bg-primary' : 'bg-border'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div ref={sectionRef} className="max-w-3xl mx-auto px-6 pb-24">

        {/* Step 1: Base Product */}
        {currentStep === 0 && (
          <div className="space-y-6">
            <h2 className="font-syne font-bold text-xl text-foreground reveal-on-scroll">
              Choose Your Base Product
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {baseProducts.map((bp, i) => (
                <button
                  key={bp.id}
                  onClick={() => setFormData({ ...formData, baseProduct: bp.name })}
                  className={`reveal-on-scroll group relative text-left border transition-all duration-300 overflow-hidden ${
                    formData.baseProduct === bp.name
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 bg-card'
                  }`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div
                    className="h-28 w-full transition-transform duration-500 group-hover:scale-105"
                    style={{ background: bp.gradient }}
                  />
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-syne font-semibold text-sm text-foreground">{bp.name}</p>
                        <p className="font-mono text-xs text-muted-foreground mt-0.5 leading-relaxed">{bp.desc}</p>
                      </div>
                      {formData.baseProduct === bp.name && (
                        <div className="w-5 h-5 bg-primary flex items-center justify-center flex-shrink-0 ml-2">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <p className="font-mono text-xs text-primary mt-2">{bp.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Leather & Finish */}
        {currentStep === 1 && (
          <div className="space-y-10">
            <div>
              <h2 className="font-syne font-bold text-xl text-foreground mb-6 reveal-on-scroll">
                Select Leather Type
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {leatherOptions.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => setFormData({ ...formData, leather: l.name })}
                    className={`reveal-on-scroll text-left border p-5 transition-all duration-300 ${
                      formData.leather === l.name
                        ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 bg-card'
                    }`}
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ backgroundColor: l.color }} />
                      <p className="font-syne font-semibold text-sm text-foreground">{l.name}</p>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground leading-relaxed">{l.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-syne font-bold text-xl text-foreground mb-6 reveal-on-scroll">
                Choose Color Finish
              </h2>
              <div className="flex flex-wrap gap-3">
                {finishOptions.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFormData({ ...formData, finish: f.name })}
                    className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-xs transition-all duration-300 ${
                      formData.finish === f.name
                        ? 'border-primary text-primary bg-primary/10' :'border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: f.color }} />
                    {f.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Customizations */}
        {currentStep === 2 && (
          <div className="space-y-10">
            {/* Hardware */}
            <div>
              <h2 className="font-syne font-bold text-xl text-foreground mb-2 reveal-on-scroll">
                Hardware Selection
              </h2>
              <p className="font-mono text-xs text-muted-foreground mb-6 reveal-on-scroll">
                All hardware is solid metal — no plating, no compromise.
              </p>
              <div className="flex flex-wrap gap-3">
                {hardwareOptions.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setFormData({ ...formData, hardware: h.name })}
                    className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-xs transition-all duration-300 ${
                      formData.hardware === h.name
                        ? 'border-primary text-primary bg-primary/10' :'border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: h.color }} />
                    {h.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Tribal Tooling */}
            <div>
              <h2 className="font-syne font-bold text-xl text-foreground mb-2 reveal-on-scroll">
                Tribal Pattern Tooling
              </h2>
              <p className="font-mono text-xs text-muted-foreground mb-6 reveal-on-scroll">
                Hand-tooled by our certified artisans. +₱1,500–₱3,500 depending on coverage.
              </p>
              <div className="space-y-3">
                {toolingOptions.map((t, i) => (
                  <button
                    key={t.id}
                    onClick={() => setFormData({ ...formData, tooling: t.name })}
                    className={`reveal-on-scroll w-full text-left border p-4 transition-all duration-300 flex items-center gap-4 ${
                      formData.tooling === t.name
                        ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 bg-card'
                    }`}
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <div className={`w-4 h-4 border flex-shrink-0 transition-all ${
                      formData.tooling === t.name ? 'border-primary bg-primary' : 'border-border'
                    }`}>
                      {formData.tooling === t.name && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="font-syne font-semibold text-sm text-foreground">{t.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{t.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Monogram */}
            <div>
              <h2 className="font-syne font-bold text-xl text-foreground mb-2 reveal-on-scroll">
                Custom Monogram
              </h2>
              <p className="font-mono text-xs text-muted-foreground mb-4 reveal-on-scroll">
                Optional. 1–3 initials. +₱800.
              </p>
              <div className="space-y-4 reveal-on-scroll">
                <input
                  type="text"
                  maxLength={3}
                  placeholder="Your initials (e.g. JDM)"
                  value={formData.monogram}
                  onChange={(e) => setFormData({ ...formData, monogram: e.target.value.toUpperCase() })}
                  className="w-full bg-card border border-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <div className="flex gap-3">
                  {['blind-emboss', 'gold-foil', 'deboss'].map((style) => (
                    <button
                      key={style}
                      onClick={() => setFormData({ ...formData, monogramStyle: style })}
                      className={`px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase border transition-all ${
                        formData.monogramStyle === style
                          ? 'border-primary text-primary bg-primary/10' :'border-border text-muted-foreground hover:border-primary/50'
                      }`}
                    >
                      {style.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="reveal-on-scroll">
              <h2 className="font-syne font-bold text-xl text-foreground mb-4">
                Additional Notes
              </h2>
              <textarea
                rows={4}
                placeholder="Any special requirements, dimensions, references, or inspirations..."
                value={formData.customNotes}
                onChange={(e) => setFormData({ ...formData, customNotes: e.target.value })}
                className="w-full bg-card border border-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {currentStep === 3 && (
          <div className="space-y-8">
            <h2 className="font-syne font-bold text-xl text-foreground reveal-on-scroll">
              Review Your Commission
            </h2>

            {/* Summary */}
            <div className="border border-border p-6 space-y-3 reveal-on-scroll">
              <p className="font-mono text-[10px] tracking-widest uppercase text-primary mb-4">Commission Summary</p>
              {[
                { label: 'Base Product', val: formData.baseProduct || '—' },
                { label: 'Leather Type', val: formData.leather || '—' },
                { label: 'Color Finish', val: formData.finish || '—' },
                { label: 'Hardware', val: formData.hardware },
                { label: 'Tooling', val: formData.tooling },
                { label: 'Monogram', val: formData.monogram ? `${formData.monogram} (${formData.monogramStyle})` : 'None' },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="font-mono text-xs text-muted-foreground">{row.label}</span>
                  <span className="font-mono text-xs text-foreground">{row.val}</span>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="space-y-4 reveal-on-scroll">
              <p className="font-mono text-[10px] tracking-widest uppercase text-primary">Your Details</p>
              <input
                type="text"
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-card border border-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-card border border-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp (optional)"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-card border border-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="border border-primary/20 bg-primary/5 p-4 reveal-on-scroll">
              <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                <span className="text-primary font-medium">Note:</span> This form submits a commission inquiry. Our artisan will contact you within 24–48 hours to discuss timeline, pricing, and final details. No payment required at this stage.
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-8 border-t border-border">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            className={`btn-outline-bronze text-xs ${currentStep === 0 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          <div className="font-mono text-xs text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </div>

          {currentStep < steps.length - 1 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canProceed()}
              className={`btn-bronze text-xs ${!canProceed() ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              Continue
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceed()}
              className={`btn-bronze text-xs ${!canProceed() ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              Submit Commission
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function BespokeAtelierPage() {
  return (
    <CartProvider>
      <BespokeContent />
    </CartProvider>
  );
}