'use client';

import React, { useState } from 'react';
import { CLIENT_LOGOS } from '@/data/mockData';
import { ShieldCheck, Truck, Clock, Building2, ChevronDown, ChevronUp } from 'lucide-react';

export default function ClientTrustMarquee() {
  const [showAllClients, setShowAllClients] = useState(false);
  // Multiply logos to create an unbroken seamless infinite loop
  const duplicatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="pt-12 pb-14 bg-slate-950 text-white border-b border-white/10 overflow-hidden relative">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[260px] rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 mb-8 text-center space-y-2.5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[11px] font-semibold text-amber-300 tracking-wider uppercase">
          <span>Our Clientele</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Trusted by Leading Enterprises Across UAE, Kuwait &amp; Qatar
        </h2>
        <p className="text-xs sm:text-sm font-medium text-slate-300 max-w-xl mx-auto">
          35+ years of trusted uniform &amp; workwear partnerships across security, power, hospitality, healthcare &amp; education.
        </p>
      </div>

      {/* Seamless Infinite Auto-Scrolling Marquee Track */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]">
        <div className="animate-marquee gap-8 sm:gap-10 py-4 items-center">
          {/* Track 1 */}
          <div className="flex items-center gap-8 sm:gap-10 shrink-0">
            {duplicatedLogos.map((logo, idx) => (
              <div
                key={`track1-${idx}`}
                className="h-20 sm:h-24 px-5 rounded-2xl bg-white/95 border border-white/20 shadow-md flex items-center justify-center select-none shrink-0"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-12 sm:h-14 max-w-[150px] sm:max-w-[180px] w-auto object-contain opacity-95 hover:opacity-100 hover:scale-105 transition-all"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Track 2 (Duplicate for continuous loop) */}
          <div className="flex items-center gap-8 sm:gap-10 shrink-0" aria-hidden="true">
            {duplicatedLogos.map((logo, idx) => (
              <div
                key={`track2-${idx}`}
                className="h-20 sm:h-24 px-5 rounded-2xl bg-white/95 border border-white/20 shadow-md flex items-center justify-center select-none shrink-0"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-12 sm:h-14 max-w-[150px] sm:max-w-[180px] w-auto object-contain opacity-95 hover:opacity-100 hover:scale-105 transition-all"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* More Clients CTA Button & Expandable Client Grid */}
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 mt-6 text-center">
        <button
          type="button"
          onClick={() => setShowAllClients((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer"
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>{showAllClients ? 'Hide Full Client List' : `View More Clients (${CLIENT_LOGOS.length}+)`}</span>
          {showAllClients ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showAllClients && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4 text-left">
            {CLIENT_LOGOS.map((logo, idx) => (
              <div
                key={`all-client-${idx}`}
                className="p-4 rounded-2xl bg-white/95 border border-white/20 shadow-md flex flex-col items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-12 max-w-[140px] w-auto object-contain"
                  loading="lazy"
                />
                <span className="text-[11px] font-semibold text-slate-700 text-center line-clamp-1">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Express Shipping Strip */}
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="reveal-on-scroll stagger-1 interactive-card spotlight-card card-tilt p-4.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-3.5 hover:border-amber-400/60 transition-all">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Express UAE Delivery (48h)</p>
            <p className="text-[11px] text-slate-400">Doorstep delivery to Dubai, Abu Dhabi, Sharjah & all Emirates.</p>
          </div>
        </div>

        <div className="reveal-on-scroll stagger-2 interactive-card spotlight-card card-tilt p-4.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-3.5 hover:border-amber-400/60 transition-all">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">GCC Road & Air Freight</p>
            <p className="text-[11px] text-slate-400">Daily cargo dispatch to Riyadh, Jeddah, Doha & Muscat.</p>
          </div>
        </div>

        <div className="reveal-on-scroll stagger-3 interactive-card spotlight-card card-tilt p-4.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-3.5 hover:border-emerald-400/60 transition-all">
          <div className="w-10 h-10 rounded-xl bg-emerald-400/15 text-emerald-300 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">FTA Tax & Customs Invoicing</p>
            <p className="text-[11px] text-slate-400">UAE FTA Compliant VAT tax invoices & GCC Certificates of Origin.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
