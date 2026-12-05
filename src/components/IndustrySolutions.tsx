'use client';

import React, { useState } from 'react';
import {
  Building2,
  Flame,
  HeartPulse,
  UtensilsCrossed,
  GraduationCap,
  ArrowRight,
  Check
} from 'lucide-react';

interface IndustrySolutionsProps {
  onOpenQuoteModal: (category?: string, details?: any) => void;
}

export default function IndustrySolutions({ onOpenQuoteModal }: IndustrySolutionsProps) {
  const [activeSector, setActiveSector] = useState(0);

  const sectors = [
    {
      id: 'oil-gas',
      name: 'Oil & Gas / Heavy Industry',
      icon: <Flame className="w-4 h-4" />,
      tagline: 'NFPA 2112 & EN ISO Certified Flame-Resistant Workwear',
      description: 'Engineered specifically for industrial plants, logistics fleets, security services, and construction sites across UAE, Kuwait & Qatar.',
      keyProducts: ['FR Cotton Coveralls 240/300 GSM', 'Anti-Static High-Vis Jackets', 'Electrical Arc Flash Suits', 'Safety Steel Toe Boots'],
      clients: '30+ Certified Energy & Industrial Contractors',
      image: '/images/gallery/gallery-20.jpeg',
    },
    {
      id: 'hospitality',
      name: 'Hospitality, Delivery & F&B',
      icon: <UtensilsCrossed className="w-4 h-4" />,
      tagline: 'High-Performance Front & Back of House Uniform Collections',
      description: 'Supplying UAE hotels, restaurants, and delivery fleets with breathable chef jackets, aprons, housekeeping tunics, and F&B server uniforms.',
      keyProducts: ['Breathable Mesh Chef Coats', 'Heavy Canvas Cross-Back Aprons', 'F&B Server Waistcoats', 'Delivery & Logistics Polos'],
      clients: '75+ UAE Hospitality & F&B Groups',
      image: '/images/gallery/gallery-10.jpeg',
    },
    {
      id: 'healthcare',
      name: 'Healthcare & Clinical Teams',
      icon: <HeartPulse className="w-4 h-4" />,
      tagline: 'Antimicrobial & Fluid-Repellent Medical Scrubs & Lab Coats',
      description: '4-way spandex stretch scrubs tailored for physicians, nurses, and dental clinics requiring comfort during long shifts.',
      keyProducts: ['Antimicrobial 4-Way Stretch Scrubs', 'Doctor Embroidered Lab Coats', 'Patient Gowns', 'Surgical Scrub Caps'],
      clients: '120+ Hospitals & Private Clinics in UAE',
      image: '/images/gallery/gallery-37.jpeg',
    },
    {
      id: 'corporate-tech',
      name: 'Corporate Wear & Winter Jackets',
      icon: <Building2 className="w-4 h-4" />,
      tagline: 'Tailored Blazers, Personalized Polos & Premium Winter Jackets',
      description: 'Complete wardrobe programs including fleece, bomber, and waterproof winter jackets, oxford shirts, and blazers customizable with your company logo.',
      keyProducts: ['Pique Corporate Polos', 'Non-Iron Oxford Business Shirts', 'Tailored Blazers', 'Fleece, Bomber & Waterproof Jackets'],
      clients: '200+ Enterprise Corporates',
      image: '/images/gallery/gallery-04.jpeg',
    },
    {
      id: 'education',
      name: 'School Uniforms & Sportswear',
      icon: <GraduationCap className="w-4 h-4" />,
      tagline: 'Durable, Kid-Friendly Fabric Programs & Sublimation PE Kits',
      description: 'Complete school uniform programs with exact Pantone matching across terms — cotton-rich shirts, blazers, ties, and full-color sublimation sportswear.',
      keyProducts: ['Cotton Rich School Shirts', 'Sublimation Sport PE Kits', 'School Crest Blazers', 'Winter Pullover Knits'],
      clients: '40+ International Schools in UAE',
      image: '/images/gallery/gallery-02.jpeg',
    },
  ];

  const current = sectors[activeSector];

  return (
    <section id="industries" className="scroll-mt-24 sm:scroll-mt-28 py-20 bg-slate-950 text-white border-b border-white/10 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-1/3 w-[640px] h-[280px] rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="reveal-on-scroll text-center max-w-3xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-semibold text-amber-300 tracking-wider shadow-2xs">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>UNIFORM STUDIO 81 • SECTOR SPECIALIZATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.15]">
            Customized Company Uniforms to Tell Your Brand Story
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Uniforms crafted for logistics, hospitality, delivery &amp; F&amp;B, healthcare, industrial workwear, schools, and sportswear.
          </p>
        </div>

        {/* Sector Tabs */}
        <div className="reveal-on-scroll stagger-1 mt-10 flex items-center justify-start lg:justify-center gap-2 overflow-x-auto no-scrollbar pb-3">
          {sectors.map((sec, idx) => (
            <button
              key={sec.id}
              onClick={() => setActiveSector(idx)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 chip-hover cursor-pointer ${activeSector === idx
                ? 'bg-amber-400 text-slate-950 shadow-xs border border-amber-400'
                : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
            >
              <span>{sec.icon}</span>
              <span>{sec.name}</span>
            </button>
          ))}
        </div>

        {/* Featured Card */}
        <div className="reveal-on-scroll-scale stagger-2 mt-6 bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 spotlight-card group interactive-card">

          <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/10 text-amber-300 border border-white/15 badge-interactive">
                {current.clients}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {current.tagline}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {current.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Sector Uniform Specifications:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {current.keyProducts.map((prod, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200 bg-white/[0.04] p-2.5 rounded-lg border border-white/10 hover:border-amber-400/60 hover:bg-white/[0.07] transition-all chip-hover">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{prod}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => onOpenQuoteModal('industry-' + current.id, { sector: current.name })}
                className="btn-shimmer w-full sm:w-auto px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow transition-all flex items-center justify-center gap-2 cursor-pointer group/btn"
              >
                <span>Request {current.name} Lookbook</span>
                <ArrowRight className="w-3.5 h-3.5 hover-arrow group-hover/btn:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://wa.me/971522954810"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-300 hover:text-emerald-400 font-medium transition-colors link-glide"
              >
                <span>Have tender requirements? WhatsApp us →</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-white flex items-center justify-center p-4 sm:p-6 img-zoom-stage overflow-hidden">
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full max-h-[380px] object-contain group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = '/images/gallery/gallery-03.jpeg';
              }}
            />
          </div>

        </div>

      </div>
    </section>
  );
}
