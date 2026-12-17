'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/data/mockData';
import { Star, Quote, CheckCircle2, ShieldCheck, Globe2, ChevronLeft, ChevronRight } from 'lucide-react';

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}

export default function Testimonials() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const featured = TESTIMONIALS[featuredIdx] ?? TESTIMONIALS[0];

  const handlePrev = () => {
    setFeaturedIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setFeaturedIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="relative py-20 lg:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
      {/* Subtle Ambient Accent */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-amber-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header + Summary Trust Bar */}
        <div className="reveal-on-scroll text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-900 tracking-wider shadow-2xs">
            <Quote className="w-3.5 h-3.5 text-amber-600" />
            <span>CLIENT TESTIMONIALS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.15]">
            Our Clients Love Us
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Verified feedback from security, power, facilities, and corporate procurement leaders across UAE, Kuwait, and Qatar.
          </p>

          {/* Aggregate Rating & Region Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-800">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                ))}
              </div>
              <span>5.0 / 5.0 Client Rating</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-medium text-slate-700">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Verified B2B Accounts</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-medium text-slate-700">
              <Globe2 className="w-3.5 h-3.5 text-amber-600" />
              <span>UAE • Kuwait • Qatar</span>
            </div>
          </div>
        </div>

        {/* Featured Editorial Spotlight */}
        {featured && (
          <div className="mt-12 rounded-3xl bg-slate-950 text-white p-6 sm:p-8 lg:p-10 relative overflow-hidden border border-slate-800 shadow-xl">
            <div
              className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-amber-500/15 blur-3xl"
              aria-hidden="true"
            />
            <Quote
              className="pointer-events-none absolute right-6 top-6 w-16 h-16 sm:w-24 sm:h-24 text-white/5"
              aria-hidden="true"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
              <div className="space-y-4 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                    Featured Partner Review
                  </span>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(featured.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-100 leading-relaxed">
                  &ldquo;{featured.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3.5 pt-1">
                  <div className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(featured.author)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                      <span>{featured.author}</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-xs text-amber-300 font-medium">
                      {featured.role} <span className="text-slate-400">• {featured.company}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Spotlight Controls */}
              <div className="flex items-center gap-2.5 self-start lg:self-end shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-300 px-2">
                  0{featuredIdx + 1} / 0{TESTIMONIALS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3-Column Reviews Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === featuredIdx;
            return (
              <div
                key={idx}
                onClick={() => setFeaturedIdx(idx)}
                className={`group relative bg-white rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer interactive-card spotlight-card border ${
                  isSelected
                    ? 'border-amber-400 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400/30'
                    : 'border-slate-200/90 hover:border-amber-400/80 hover:shadow-xl shadow-2xs'
                }`}
              >
                {/* Top Row: Stars & Quote Watermark */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      5.0 Verified
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Author Footer */}
                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-slate-900 text-amber-400'
                          : 'bg-amber-500/10 text-amber-900 border border-amber-500/20 group-hover:bg-slate-900 group-hover:text-amber-400'
                      }`}
                    >
                      {getInitials(item.author)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 truncate">
                        <span className="truncate">{item.author}</span>
                      </h4>
                      <p className="text-[11px] text-amber-700 font-medium truncate">{item.role}</p>
                      <p className="text-[10px] text-slate-400 font-mono truncate">{item.company}</p>
                    </div>
                  </div>

                  <Quote className="w-5 h-5 text-slate-200 group-hover:text-amber-300 transition-colors shrink-0" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
