'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Currency } from '@/types';
import {
  ArrowRight,
  Sparkles,
  Shirt,
  Type,
  Grid,
  ShoppingBag,
  CheckCircle2,
  Layers,
  FileCheck2,
  Clock,
  ShieldCheck,
  Wand2,
  Upload,
  Hash,
  FileText,
} from 'lucide-react';

interface LiveCustomizerProps {
  currentCurrency: Currency;
  onOpenQuoteModal: (category?: string, details?: any) => void;
}

const PREVIEW_COLORS = [
  { name: 'Arctic White', hex: '#ffffff' },
  { name: 'Royal Blue', hex: '#1e3a8a' },
  { name: 'Midnight Navy', hex: '#0f172a' },
  { name: 'Emirates Green', hex: '#064e3b' },
  { name: 'Crimson Red', hex: '#991b1b' },
];

const PREVIEW_SIDES = [
  { id: 'front', label: 'Front', src: '/images/blanks/tee-front.png' },
  { id: 'back', label: 'Back', src: '/images/blanks/tee-back.png' },
  { id: 'right', label: 'Right', src: '/images/blanks/tee-right.png' },
  { id: 'left', label: 'Left', src: '/images/blanks/tee-left.png' },
] as const;

const DESIGN_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Choose your Product',
    desc: 'Pick from corporate polos, t-shirts, workwear, medical scrubs, or sportswear.',
    icon: Shirt,
    accent: 'text-amber-400 bg-amber-500/15 border-amber-400/30',
  },
  {
    step: '02',
    title: 'Customize your own Design',
    desc: 'Select garment colors, add custom text, and style Front, Back & Sleeve views.',
    icon: Wand2,
    accent: 'text-sky-400 bg-sky-500/15 border-sky-400/30',
  },
  {
    step: '03',
    title: 'Upload your brand logo',
    desc: 'Drop your PNG, SVG, or vector logo and position it cleanly on your uniform.',
    icon: Upload,
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-400/30',
  },
  {
    step: '04',
    title: 'Choose your Quantity',
    desc: 'Specify your XS–3XL size breakdown and order volume (MOQ: 100 pieces).',
    icon: Hash,
    accent: 'text-violet-400 bg-violet-500/15 border-violet-400/30',
  },
  {
    step: '05',
    title: 'Get your Quote',
    desc: 'Receive fast B2B pricing and a complimentary digital mockup proof before production.',
    icon: FileText,
    accent: 'text-rose-400 bg-rose-500/15 border-rose-400/30',
  },
];

export default function LiveCustomizer({ onOpenQuoteModal }: LiveCustomizerProps) {
  const [previewSide, setPreviewSide] = useState<'front' | 'back' | 'right' | 'left'>('front');
  const [previewColor, setPreviewColor] = useState<string>('#ffffff');

  const activeSideObj = PREVIEW_SIDES.find((s) => s.id === previewSide) || PREVIEW_SIDES[0];

  return (
    <section
      id="customizer"
      className="py-14 lg:py-20 bg-slate-950 text-white border-b border-white/10 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 right-1/4 w-[640px] h-[280px] rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold tracking-wider uppercase mb-3 shadow-sm">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Uniform Studio 81 • Interactive Design Studio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-[1.12]">
            Design Your Uniforms in{' '}
            <span className="relative inline-block text-amber-400">
              Our Dedicated Studio
              <span className="block h-1 w-full rounded-full bg-gradient-to-r from-amber-400 to-amber-200 mt-1" />
            </span>
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed">
            All live garment coloring, 100+ Google Fonts, drag-and-drop artwork, and XS–3XL sizing
            now live inside our full-screen Design Studio. Preview how it works below and launch with one click.
          </p>
        </div>

        {/* Main 12-Col Showcase + Instructions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Cols: Pro Studio App Frame Preview */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0b1120] text-white p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl border border-slate-800">
            <div className="absolute -top-28 -right-28 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-28 -left-28 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Studio App Window Bar */}
            <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                <span className="ml-2 text-[11px] font-semibold text-slate-300 tracking-wide">
                  Uniform Studio 81 • Live Preview
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-bold text-emerald-300">
                4-Side Ready
              </span>
            </div>

            {/* Interactive Preview Stage */}
            <div className="relative z-10 my-4 rounded-2xl bg-white p-4 sm:p-5 shadow-inner flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 h-52 sm:h-60 flex items-center justify-center">
                  <img
                    src={activeSideObj.src}
                    alt={`Uniform Studio 81 ${activeSideObj.label} Preview`}
                    className="w-full h-full object-contain"
                  />
                  {previewColor.toLowerCase() !== '#ffffff' && (
                    <div
                      className="absolute inset-0 mix-blend-multiply opacity-85 pointer-events-none"
                      style={{
                        backgroundColor: previewColor,
                        WebkitMaskImage: `url(${activeSideObj.src})`,
                        maskImage: `url(${activeSideObj.src})`,
                        WebkitMaskSize: 'contain',
                        maskSize: 'contain',
                        WebkitMaskRepeat: 'no-repeat',
                        maskRepeat: 'no-repeat',
                        WebkitMaskPosition: 'center',
                        maskPosition: 'center',
                      }}
                    />
                  )}
                  {(previewSide === 'front' || previewSide === 'back') && (
                    <div className="absolute inset-[24%_31%_22%_31%] border border-dashed border-sky-500/75 bg-sky-400/[0.04] rounded flex items-center justify-center pointer-events-none">
                      <span className="px-1.5 py-0.5 rounded bg-sky-600 text-white text-[8px] font-bold uppercase tracking-wider shadow-xs">
                        Print Area • 12&quot;×16&quot;
                      </span>
                    </div>
                  )}
                </div>

                {/* Clickable 4-Side Selector */}
                <div className="flex flex-col gap-1.5 shrink-0">
                  {PREVIEW_SIDES.map((s) => {
                    const isActive = previewSide === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPreviewSide(s.id)}
                        className={`w-12 h-14 rounded-xl p-1 flex flex-col items-center justify-center transition-all cursor-pointer ${
                          isActive
                            ? 'bg-slate-950 text-white ring-2 ring-amber-400 shadow-sm'
                            : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        <img src={s.src} alt={s.label} className="w-7 h-8 object-contain" />
                        <span className="text-[8px] font-bold">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mini Sample Color Bar */}
              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Quick Color Preview
                </span>
                <div className="flex items-center gap-1.5">
                  {PREVIEW_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setPreviewColor(c.hex)}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                        previewColor === c.hex ? 'border-slate-950 scale-115 shadow-xs' : 'border-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Primary Redirect CTA */}
            <div className="relative z-10 pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/design"
                className="flex-1 py-3.5 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer group"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open Full Design Studio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  onOpenQuoteModal('Custom Design Studio', {
                    title: 'Custom Uniform Design Inquiry',
                  })
                }
                className="py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Bulk Quote
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Design Process Bullet List + Pro Studio Specifications */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {/* Design Process Bullet Points with Icons */}
            <div className="p-5 sm:p-7 rounded-2xl bg-white/[0.04] border border-white/10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                    5-Step Design Process
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                    How Customizing Works
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-xs font-bold text-amber-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Note: MOQ 100 pieces</span>
                </span>
              </div>

              <ul className="space-y-3">
                {DESIGN_PROCESS_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.step}
                      className="group flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-400/60 hover:bg-white/[0.06] transition-all"
                    >
                      <div className={`w-10 h-10 rounded-xl border ${item.accent} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-amber-400">
                            {item.step}
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-white">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Technical Specs & Artwork Guidelines Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                    Studio Specifications &amp; Print Guidelines
                  </h4>
                </div>
                <Link
                  href="/design"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold transition-colors"
                >
                  <span>Start Designing Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                  <FileCheck2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">Artwork Formats</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Transparent PNG, SVG Vector, JPG or WEBP (300 DPI).
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">Print &amp; Embroidery</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      DTF Full-Color, 3D Embroidery, Sublimation &amp; Screen.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">MOQ &amp; Dispatch</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Minimum MOQ 100 pcs. Express delivery across UAE &amp; GCC.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-[11px] font-semibold text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Free digital mockup proof before production
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Save &amp; reload designs anytime
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
