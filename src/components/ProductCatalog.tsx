'use client';

import React, { useState } from 'react';
import { Currency } from '@/types';
import { CURRENCY_RATES } from '@/data/mockData';
import {
  Tag,
  Check,
  ArrowRight,
  Search,
  FileText,
} from 'lucide-react';

interface ProductCatalogProps {
  currentCurrency: Currency;
  onOpenQuoteModal: (category?: string, details?: any) => void;
}

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  basePriceAED: number;
  moq: number;
  badge: string;
  features: string[];
  colors: string[];
  image: string;
}

const PROJECTS_HANDLED: ProjectItem[] = [
  {
    id: 'proj-polo-1',
    title: 'Corporate Anti-Bacterial Pique Polo',
    category: 'polo-shirts',
    categoryLabel: 'Polo Shirts',
    description: 'Moisture-wicking, anti-odour, stain-resistant 240 GSM pique polo with custom chest embroidery.',
    basePriceAED: 44,
    moq: 100,
    badge: 'Polo Shirts',
    features: ['Anti-Bacterial & Wicking', 'Colorfast Collar & Cuffs'],
    colors: ['#0f172a', '#ffffff', '#1e3a8a', '#991b1b'],
    image: '/images/gallery/gallery-04.jpeg',
  },
  {
    id: 'proj-sublimation-1',
    title: 'NFPC Dubai Skyline Team Jersey',
    category: 'sublimation-jersey',
    categoryLabel: 'Sublimation Jersey',
    description: 'Full-color edge-to-edge sublimation printed Dri-Fit team jersey with custom player names & numbers.',
    basePriceAED: 58,
    moq: 100,
    badge: 'Sublimation Jersey',
    features: ['Zero-Fade Full Sublimation', 'Breathable Micro-Mesh'],
    colors: ['#ffffff', '#84cc16', '#1e3a8a'],
    image: '/images/gallery/gallery-02.jpeg',
  },
  {
    id: 'proj-industrial-1',
    title: 'Noatum Logistics Reflective Workwear',
    category: 'industrial-wear',
    categoryLabel: 'Industrial Wear',
    description: 'Heavy-duty navy long-sleeve industrial shirt with dual 3M reflective striping and corporate branding.',
    basePriceAED: 75,
    moq: 100,
    badge: 'Industrial Wear',
    features: ['Dual Reflective Taping', 'Industrial Wash Rated'],
    colors: ['#1e293b', '#1d4ed8', '#ea580c'],
    image: '/images/gallery/gallery-15.jpeg',
  },
  {
    id: 'proj-formal-1',
    title: 'Executive Tailored Uniform Trousers',
    category: 'formal-wear',
    categoryLabel: 'Formal Wear',
    description: 'Wrinkle-resistant poly-viscose suiting trousers tailored for corporate front-of-house and hotel teams.',
    basePriceAED: 95,
    moq: 100,
    badge: 'Formal Wear',
    features: ['Tailored Executive Fit', 'Crease & Stain Resistant'],
    colors: ['#0f172a', '#334155', '#18181b'],
    image: '/images/gallery/gallery-05.jpeg',
  },
  {
    id: 'proj-jackets-1',
    title: 'Two-Tone Industrial & Fleet Jacket',
    category: 'jackets',
    categoryLabel: 'Jackets',
    description: 'High-contrast navy & orange technical work jacket with reinforced seams and custom back print.',
    basePriceAED: 135,
    moq: 100,
    badge: 'Jackets',
    features: ['Weather-Resistant Shell', 'Custom Embroidery & DTF'],
    colors: ['#0f172a', '#ea580c', '#1e3a8a'],
    image: '/images/gallery/gallery-58.jpeg',
  },
  {
    id: 'proj-gifts-1',
    title: 'Executive Onboarding & VIP Swag Box',
    category: 'corporate-gifts',
    categoryLabel: 'Corporate Gifts',
    description: 'Magnetic rigid gift box featuring laser-engraved vacuum tumbler, notebook, pen & power bank.',
    basePriceAED: 135,
    moq: 100,
    badge: 'Corporate Gifts',
    features: ['Laser Engraved Branding', 'Custom EVA Foam Insert'],
    colors: ['#09090b', '#1e293b', '#78350f'],
    image: '/images/gifting/onboarding-box.jpg',
  },
  {
    id: 'proj-ppe-1',
    title: 'ANSI High-Vis Safety & PPE Shirt',
    category: 'ppe',
    categoryLabel: 'PPE',
    description: 'Fluorescent lime high-visibility protective long-sleeve shirt engineered for construction & port safety.',
    basePriceAED: 68,
    moq: 100,
    badge: 'PPE',
    features: ['High-Vis Fluorescent Knit', '360° Reflective Bands'],
    colors: ['#84cc16', '#f97316'],
    image: '/images/gallery/gallery-20.jpeg',
  },
  {
    id: 'proj-polo-2',
    title: 'DSV Global Logistics Reflective Polo',
    category: 'polo-shirts',
    categoryLabel: 'Polo Shirts',
    description: 'Custom-branded navy logistics polo with chest & back logo printing and high-visibility torso band.',
    basePriceAED: 48,
    moq: 100,
    badge: 'Polo Shirts',
    features: ['Reflective Safety Band', 'Crisp Screen & DTF Print'],
    colors: ['#0f172a', '#1d4ed8'],
    image: '/images/gallery/gallery-03.jpeg',
  },
];

export default function ProductCatalog({ currentCurrency, onOpenQuoteModal }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const curr = CURRENCY_RATES[currentCurrency];
  const formatPrice = (aed: number) => {
    return `${curr.symbol} ${(aed * curr.rate).toFixed(0)}`;
  };

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'polo-shirts', label: 'Polo Shirts' },
    { id: 'sublimation-jersey', label: 'Sublimation Jersey' },
    { id: 'industrial-wear', label: 'Industrial Wear' },
    { id: 'formal-wear', label: 'Formal Wear' },
    { id: 'jackets', label: 'Jackets' },
    { id: 'corporate-gifts', label: 'Corporate Gifts' },
    { id: 'ppe', label: 'PPE' },
  ];

  const filteredProducts = PROJECTS_HANDLED.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="catalog" className="scroll-mt-24 sm:scroll-mt-28 py-20 bg-slate-950 text-white border-b border-white/10 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/3 w-[640px] h-[280px] rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-semibold text-amber-300 tracking-wider shadow-2xs">
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              <span>UNIFORM STUDIO 81 • PORTFOLIO &amp; CATALOG</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-[1.15]">
              Projects Handled
            </h2>
            <p className="text-slate-300 text-sm">
              Explore delivered uniform &amp; corporate gifting programs across Polo Shirts, Sublimation Jerseys, Industrial Wear, Formal Wear, Jackets, Corporate Gifts, and PPE.
            </p>
          </div>

          {/* Search Input + RFQ CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <div className="w-full sm:w-64 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={() => onOpenQuoteModal('Projects Handled', { category: selectedCategory })}
              className="btn-shimmer px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Request RFQ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="reveal-on-scroll stagger-1 flex items-center gap-2 py-6 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all chip-hover ${selectedCategory === cat.id
                  ? 'bg-amber-400 text-slate-950 shadow-xs border border-amber-400'
                  : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden hover:border-amber-400/70 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between interactive-card spotlight-card"
            >
              <div>
                {/* Image with Studio Framing */}
                <div className="relative h-56 w-full overflow-hidden bg-white p-3 img-zoom-stage">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-650 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = '/images/gallery/gallery-01.jpeg';
                    }}
                  />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/90 text-amber-300 shadow-2xs">
                      {prod.badge}
                    </span>
                  </div>

                  {/* Color dots */}
                  <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 p-1 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 shadow-2xs">
                    {prod.colors.slice(0, 4).map((c, i) => (
                      <span
                        key={i}
                        className="w-3 h-3 rounded-full border border-slate-300"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
                    {prod.categoryLabel}
                  </span>
                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                    {prod.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>

                  <ul className="space-y-1 pt-2 border-t border-white/10">
                    {prod.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 pt-0 border-t border-white/10 mt-2">
                <div className="flex items-baseline justify-between py-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">Wholesale from</span>
                    <span className="text-base font-bold text-white font-mono">
                      {formatPrice(prod.basePriceAED)}
                    </span>
                    <span className="text-[10px] text-slate-400"> / unit</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-mono">Minimum Order</span>
                    <span className="text-xs font-semibold text-amber-300">
                      {prod.moq} pcs
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(prod.categoryLabel, { product: prod.title, price: prod.basePriceAED })}
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer group/quote"
                >
                  <span>Request Quote (RFQ)</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/quote:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
