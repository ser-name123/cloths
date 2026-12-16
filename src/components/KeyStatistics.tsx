'use client';

import React from 'react';
import {
  Users,
  FileCheck2,
  Package,
  Globe2,
  Warehouse,
  BarChart3,
} from 'lucide-react';

const STATS = [
  {
    label: 'Clients Served',
    value: '300+',
    sub: 'Enterprise & Government Accounts',
    icon: Users,
    accent: 'text-amber-400 bg-amber-400/15 border-amber-400/30',
  },
  {
    label: 'Projects Handled',
    value: '2,080',
    sub: 'Custom Uniform Programs Delivered',
    icon: FileCheck2,
    accent: 'text-emerald-400 bg-emerald-400/15 border-emerald-400/30',
  },
  {
    label: 'Units Sold',
    value: '800K+',
    sub: 'Garments Supplied Across GCC',
    icon: Package,
    accent: 'text-sky-400 bg-sky-400/15 border-sky-400/30',
  },
  {
    label: 'Warehouse / Storage',
    value: '3 Warehouses',
    sub: 'Dedicated Stock & Logistics Hubs',
    icon: Warehouse,
    accent: 'text-violet-400 bg-violet-400/15 border-violet-400/30',
  },
];

const MARKETS = ['KSA', 'UAE', 'Kuwait', 'Qatar', 'Oman', 'India'];

export default function KeyStatistics() {
  return (
    <section className="py-20 bg-slate-950 text-white border-b border-white/10 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[640px] h-[280px] rounded-full bg-amber-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 7 Cols: Key Statistics Bento Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-semibold text-amber-300 tracking-wider uppercase">
                <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
                <span>EFZEE Fashion • Scale &amp; Footprint</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-[1.15]">
                Key Statistics
              </h2>
              <p className="text-sm text-slate-300 max-w-xl">
                Proven manufacturing scale, multi-warehouse fulfillment, and regional uniform delivery across the GCC and India.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STATS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-amber-400/60 transition-all flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-white font-mono">
                        {item.value}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.sub}</p>
                    </div>
                    <div className={`w-11 h-11 rounded-2xl border ${item.accent} flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                );
              })}

              {/* Market Presence Full-Width Card */}
              <div className="sm:col-span-2 p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-amber-400/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Market Presence
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {MARKETS.map((country) => (
                      <span
                        key={country}
                        className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-bold text-amber-300"
                      >
                        {country}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-2xl border text-amber-400 bg-amber-400/15 border-amber-400/30 flex items-center justify-center shrink-0 self-start sm:self-center">
                  <Globe2 className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-white/15 bg-white/[0.04] shadow-2xl">
              <div className="bg-white p-6 sm:p-8 flex items-center justify-center h-64 sm:h-72">
                <img
                  src="/images/gallery/gallery-03.jpeg"
                  alt="Uniform Studio 81 Enterprise Supply"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="p-6 bg-slate-900/90 border-t border-white/10 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Uniform Studio 81 • EFZEE Fashion
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  Built for High-Volume Enterprise Rollouts
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  From single-site clinics to multi-country corporate fleets, our 3 warehouses and dedicated production lines keep your teams uniformed on schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
