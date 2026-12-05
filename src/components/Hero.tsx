'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Currency } from '@/types';
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Flame,
  Scissors,
  Gift,
  Shirt,
  Clock,
  ChevronRight,
  Pause,
  Play
} from 'lucide-react';

interface HeroProps {
  currentCurrency: Currency;
  onOpenQuoteModal: (category?: string, details?: any) => void;
}

interface SlideItem {
  id: string;
  number: string;
  category: string;
  verticalTitle: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  tint: string;
  categoryKey: string;
  highlights: string[];
  link: string;
}

export default function Hero({ currentCurrency, onOpenQuoteModal }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const slides: SlideItem[] = [
    {
      id: 'apparel',
      number: '01',
      category: 'UNIFORM STUDIO 81',
      verticalTitle: 'Every Thread Counts',
      title: 'Crafting Identity Through Exceptional Uniform Design',
      subtitle: '35+ Years of Excellence • EFZEE Fashion',
      description: 'Good uniform design is more than clothing — it is a powerful statement about your company. Exclusively crafted uniforms create outstanding first impressions, elevate your brand image, and enhance every guest’s experience.',
      image: '/images/gallery/gallery-59.jpeg',
      badge: '30,000+ Garments / Month',
      tint: 'bg-[#121620]/75',
      categoryKey: 'apparel',
      highlights: ['35+ Years Expertise', 'Showroom #1 Ajman', 'HO CBD Building Dubai'],
      link: '#catalog',
    },
    {
      id: 'workwear',
      number: '02',
      category: 'CORPORATE & HOSPITALITY',
      verticalTitle: 'Corporate & Hospitality',
      title: 'Customized Company Uniforms to Tell Your Brand Story',
      subtitle: 'Corporate • Hospitality • Healthcare • F&B',
      description: 'EFZEE Fashion specializes in custom-designed uniform solutions for corporates, hospitality, healthcare, and logistics — combining thoughtful design, comfortable fabrics, and consistent fit across your teams.',
      image: '/images/gallery/gallery-01.jpeg',
      badge: 'Tailored Brand Identity',
      tint: 'bg-[#2b170c]/75',
      categoryKey: 'workwear',
      highlights: ['Corporate & Executive Wear', 'Hospitality & F&B', 'Antimicrobial Healthcare'],
      link: '#industries',
    },
    {
      id: 'factory',
      number: '03',
      category: 'WINTER & WORKWEAR',
      verticalTitle: 'Winter & Workwear',
      title: 'Premium Winter Jackets & Certified Industrial Workwear',
      subtitle: 'Fleece • Bomber • Waterproof • FR Coveralls',
      description: 'Embrace the cooler season with our exclusive collection of winter jackets designed for dynamic professionals in Dubai, alongside heavy-duty industrial workwear customizable with 3D print, embroidery, DTF & sublimation.',
      image: '/images/gallery/gallery-20.jpeg',
      badge: 'New Collection',
      tint: 'bg-[#10221c]/75',
      categoryKey: 'factory',
      highlights: ['3D & Rubberized Print', 'Embroidery & DTF', 'Eco-Friendly Options'],
      link: '#factory',
    },
    {
      id: 'gifting',
      number: '04',
      category: 'SCHOOL & SUBLIMATION',
      verticalTitle: 'Schools & Gifts',
      title: 'School Uniforms, Sublimation Printing & Corporate Gifts',
      subtitle: 'Complete Educational & Promotional Solutions',
      description: 'Durable, comfortable school uniforms, vibrant sublimation sportswear, personalized polos, and curated corporate gifting — backed by our Fashion Mart Ajman showroom and rapid UAE & GCC delivery.',
      image: '/images/gallery/gallery-58.jpeg',
      badge: 'Eco-Friendly & Recycled',
      tint: 'bg-[#1f1622]/75',
      categoryKey: 'gifting',
      highlights: ['School & PE Uniforms', 'Full-Color Sublimation', 'Promotional Gifts'],
      link: '#gifting',
    },
    {
      id: 'healthcare',
      number: '05',
      category: 'HEALTHCARE & CLINICAL',
      verticalTitle: 'Healthcare & Scrubs',
      title: 'Antimicrobial Medical Scrubs, Lab Coats & Clinic Wear',
      subtitle: '4-Way Stretch • Breathable • Fluid-Resistant',
      description: 'Engineered for doctors, nurses, and clinics across the UAE & GCC — soft 4-way stretch antimicrobial fabrics that stay crisp, comfortable, and colorfast through industrial laundering.',
      image: '/images/gallery/gallery-37.jpeg',
      badge: 'Antimicrobial & ISO Certified',
      tint: 'bg-[#0f1f28]/75',
      categoryKey: 'healthcare',
      highlights: ['4-Way Stretch Scrubs', 'Custom Embroidered Coats', 'Express Clinic Restock'],
      link: '#industries',
    },
    {
      id: 'sportswear',
      number: '06',
      category: 'SPORTS & DESIGN STUDIO',
      verticalTitle: 'Sports & Jerseys',
      title: 'Custom Sublimation Jerseys & Live 3D Design Studio',
      subtitle: 'Dri-Fit Micro-Mesh • Unlimited Colors • No Minimums',
      description: 'Design team jerseys, corporate marathon tees, and branded activewear online with our live Design Studio — featuring zero-fade full sublimation, DTF prints, and rapid 48-72h turnaround.',
      image: '/images/gallery/gallery-02.jpeg',
      badge: 'Live Design Studio',
      tint: 'bg-[#1a1426]/75',
      categoryKey: 'sportswear',
      highlights: ['Dri-Fit Performance Knit', 'Zero-Fade Sublimation', '48-72h Express Delivery'],
      link: '/design',
    },
  ];

  // Auto-advance slider every 5.5s, pause cleanly when hovered
  useEffect(() => {
    if (isPaused) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      return;
    }

    autoPlayRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, slides.length]);

  // Clean hover-intent activation (prevents accordion flicker/oscillation)
  const handleSlideEnter = (idx: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (activeSlide === idx) return;

    hoverTimerRef.current = setTimeout(() => {
      setActiveSlide(idx);
    }, 75);
  };

  const handleSlideLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleSlideClick = (idx: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setActiveSlide(idx);
  };

  // Cleanup hover timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const current = slides[activeSlide];

  return (
    <section className="relative bg-gradient-to-b from-slate-50 via-white to-[#f8f9fb] text-slate-900 border-b border-slate-200/80 pt-4 pb-10 lg:pt-6 lg:pb-12 overflow-hidden">

      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none animate-float-slow" style={{ animationDelay: '-6s' }} />

      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ============================================================== */}
        {/* BAHARNANI-STYLE EXPANDING HORIZONTAL ACCORDION SLIDER           */}
        {/* ============================================================== */}
        <div
          className="relative w-full h-[480px] sm:h-[560px] lg:h-[620px] flex gap-1.5 sm:gap-3.5 lg:gap-4 select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            handleSlideLeave();
          }}
        >
          {slides.map((slide, idx) => {
            const isActive = activeSlide === idx;

            return (
              <div
                key={slide.id}
                onMouseEnter={() => handleSlideEnter(idx)}
                onMouseLeave={handleSlideLeave}
                onClick={() => handleSlideClick(idx)}
                className={`relative rounded-2xl sm:rounded-3xl overflow-hidden transition-[flex,width,max-width] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isActive
                    ? 'flex-[4] sm:flex-[4] lg:flex-[5] shadow-2xl ring-1 ring-slate-200'
                    : 'w-10 sm:w-16 md:w-20 lg:w-28 flex-shrink-0 cursor-pointer hover:brightness-105 border border-slate-200/90 shadow-md bg-white'
                  }`}
              >
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 pointer-events-none ${isActive
                      ? 'scale-105 filter brightness-95'
                      : 'filter brightness-90 opacity-35'
                    }`}
                  loading="eager"
                />

                {/* Inactive State: Light Frosted Tint + Vertical Title + Number */}
                <div
                  className={`absolute inset-0 bg-white/70 backdrop-blur-[2px] flex flex-col justify-between items-center py-4 sm:py-6 px-0.5 sm:px-1 transition-opacity duration-300 pointer-events-none ${isActive ? 'opacity-0' : 'opacity-100'
                    }`}
                >
                  {/* Top Accent Dot */}
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500" />

                  {/* Centered Rotated Vertical Title */}
                  <div className="flex-1 flex items-center justify-center my-auto">
                    <span
                      style={{ fontFamily: 'var(--font-heading), sans-serif' }}
                      className="writing-mode-vertical text-slate-900 font-semibold text-[11px] sm:text-xs md:text-sm lg:text-[16px] tracking-wider sm:tracking-[0.2em] uppercase whitespace-nowrap"
                    >
                      {slide.verticalTitle}
                    </span>
                  </div>

                  {/* Bottom Number */}
                  <div className="select-none pointer-events-none">
                    <span
                      style={{ fontFamily: 'var(--font-heading), sans-serif' }}
                      className="text-slate-500 font-normal text-xl sm:text-2xl md:text-3xl lg:text-[38px] tracking-wider leading-none"
                    >
                      {slide.number}
                    </span>
                  </div>
                </div>

                {/* Active State: Rich Content, Gradient, Tags, Title, Description, Round Arrow Button (Smooth Continuous Cross-fade) */}
                <div
                  className={`absolute inset-0 w-full h-full bg-gradient-to-t from-black/95 via-black/55 to-black/15 p-4 sm:p-6 lg:p-12 flex flex-col justify-between transition-all duration-400 ease-out ${isActive
                      ? 'opacity-100 pointer-events-auto scale-100 z-10'
                      : 'opacity-0 pointer-events-none scale-[0.98] z-0'
                    }`}
                >
                  {/* Top Row: Category Badge & Slide Progress Controls (Overlaid on Image) */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-semibold text-white shadow-xs">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                      <span className="truncate max-w-[85px] sm:max-w-none">{slide.badge}</span>
                    </div>

                    {/* Integrated Slide Progress Controls Overlaid directly on Image */}
                    <div className="flex items-center gap-1.5 sm:gap-2.5 bg-black/40 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-white/15 shadow-sm">
                      <div className="flex items-center gap-1 sm:gap-1.5">
                        {slides.map((s, sIdx) => (
                          <button
                            key={s.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSlideClick(sIdx);
                            }}
                            className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === sIdx
                                ? 'w-4 sm:w-6 bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]'
                                : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/80'
                              }`}
                            aria-label={`Go to slide ${s.number}`}
                          />
                        ))}
                      </div>

                      <span
                        style={{ fontFamily: 'var(--font-heading), sans-serif' }}
                        className="text-[10px] sm:text-xs text-white/90 font-normal tracking-wider ml-0.5"
                      >
                        {slide.number} / 0{slides.length}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPaused(!isPaused);
                        }}
                        title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
                        className="p-0.5 sm:p-1 rounded-full text-white/80 hover:text-white transition-colors"
                      >
                        {isPaused ? <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                      </button>
                    </div>
                  </div>

                  {/* Bottom Content Area */}
                  <div className="space-y-2 sm:space-y-3.5 max-w-2xl">

                    {/* Category Tag with Amber Accent Line */}
                    <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-400">
                      <span className="w-5 sm:w-7 h-[2px] bg-amber-400 shrink-0" />
                      <span>{slide.category}</span>
                    </div>

                    {/* Main Title (Consistent with Global Typography) */}
                    <h2 className="text-base sm:text-2xl lg:text-4xl font-semibold text-white tracking-tight leading-snug sm:leading-tight line-clamp-2 sm:line-clamp-none">
                      {slide.title}
                    </h2>

                    {/* Descriptive Summary */}
                    <p className="text-[11px] sm:text-xs lg:text-sm text-slate-300 leading-relaxed font-normal line-clamp-2 sm:line-clamp-none">
                      {slide.description}
                    </p>

                    {/* Feature Highlights Pills */}
                    <div className="hidden sm:flex items-center gap-2 pt-1 flex-wrap">
                      {slide.highlights.map((item, hIdx) => (
                        <div
                          key={hIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-slate-200 chip-hover"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Triggers (Baharnani Circle Arrow Button + Quote Trigger) */}
                    <div className="pt-1.5 sm:pt-3 flex items-center gap-2 sm:gap-4">

                      {/* Circular Arrow Button (Exact Baharnani Feature) */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQuoteModal(slide.categoryKey, { title: slide.title });
                        }}
                        aria-label={`Inquire about ${slide.title}`}
                        className="btn-luxury w-9 h-9 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full border border-white/40 hover:border-amber-400 bg-white/5 hover:bg-white text-white hover:text-slate-950 flex items-center justify-center transition-all duration-300 shadow-xl group/btn shrink-0 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>

                      {/* Primary RFQ CTA Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQuoteModal(slide.categoryKey, { title: slide.title });
                        }}
                        className="btn-shimmer btn-luxury flex-1 sm:flex-initial px-3.5 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] sm:text-xs lg:text-sm font-bold transition-all shadow-lg flex items-center justify-center gap-1.5 sm:gap-2 group/cta cursor-pointer"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="w-3.5 h-3.5 hover-arrow group-hover/cta:translate-x-1 transition-transform" />
                      </button>

                      {/* Secondary Anchor Link */}
                      <a
                        href={slide.link}
                        onClick={(e) => e.stopPropagation()}
                        className="hidden md:inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors py-2 px-3 rounded-full hover:bg-white/10 link-glide"
                      >
                        <span>Explore Specs</span>
                        <ChevronRight className="w-3.5 h-3.5 hover-arrow" />
                      </a>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* BOTTOM STATS MATRIX (Clean Light Editorial Metric Strip)        */}
        {/* ============================================================== */}
        <div className="mt-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 overflow-hidden">
          {[
            {
              value: '35+ Years',
              label: 'Uniform Industry Expertise',
              icon: <ShieldCheck className="w-5 h-5 text-amber-600" />,
              badgeBg: 'bg-amber-50 border-amber-200/80',
              valueColor: 'text-slate-900',
            },
            {
              value: '30,000+',
              label: 'Garments Monthly Capacity',
              icon: <Shirt className="w-5 h-5 text-sky-600" />,
              badgeBg: 'bg-sky-50 border-sky-200/80',
              valueColor: 'text-slate-900',
            },
            {
              value: '48–72h',
              label: 'Express Delivery Speed',
              icon: <Clock className="w-5 h-5 text-amber-600" />,
              badgeBg: 'bg-amber-50 border-amber-200/80',
              valueColor: 'text-amber-600',
            },
            {
              value: 'Eco & ISO',
              label: 'Recycled & Certified Quality',
              icon: <Sparkles className="w-5 h-5 text-emerald-600" />,
              badgeBg: 'bg-emerald-50 border-emerald-200/80',
              valueColor: 'text-emerald-600',
            },
          ].map((stat) => (
            <div
              key={stat.value}
              className="group flex items-center gap-3.5 px-5 py-4 hover:bg-slate-50/80 transition-colors"
            >
              <div className={`w-11 h-11 rounded-xl border ${stat.badgeBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                {stat.icon}
              </div>
              <div className="min-w-0">
                <p
                  style={{ fontFamily: 'var(--font-heading), sans-serif' }}
                  className={`text-2xl sm:text-[28px] font-normal uppercase tracking-wide leading-tight ${stat.valueColor}`}
                >
                  {stat.value}
                </p>
                <p className="font-sans text-[11px] font-semibold text-slate-500 tracking-wide mt-0.5 truncate">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
