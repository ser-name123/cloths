'use client';

import React, { useState } from 'react';
import { Currency } from '@/types';
import { PRODUCTS_CATALOG, CURRENCY_RATES } from '@/data/mockData';
import { useCart } from '@/context/CartContext';
import { 
  Tag, 
  Check, 
  ArrowRight, 
  Search, 
  SlidersHorizontal,
  ShoppingBag
} from 'lucide-react';

interface ProductCatalogProps {
  currentCurrency: Currency;
  onOpenQuoteModal: (category?: string, details?: any) => void;
}

export default function ProductCatalog({ currentCurrency, onOpenQuoteModal }: ProductCatalogProps) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

  const handleAddSample = (prod: any) => {
    addToCart({
      productId: prod.id,
      title: prod.title,
      category: prod.category,
      priceAED: prod.basePriceAED,
      quantity: 1,
      color: 'Standard Sample Color',
      size: 'Sample Size',
      image: prod.image,
      isSample: true,
    });
    setAddedMap(prev => ({ ...prev, [prod.id]: true }));
    setTimeout(() => {
      setAddedMap(prev => ({ ...prev, [prod.id]: false }));
    }, 2000);
  };

  const curr = CURRENCY_RATES[currentCurrency];
  const formatPrice = (aed: number) => {
    return `${curr.symbol} ${(aed * curr.rate).toFixed(0)}`;
  };

  const categories = [
    { id: 'all', label: 'All Products (150+)' },
    { id: 'apparel', label: 'Custom Apparel' },
    { id: 'workwear', label: 'Workwear & FR Safety' },
    { id: 'kits', label: 'VIP Swag Boxes' },
    { id: 'drinkware', label: 'Tech & Drinkware' },
  ];

  const filteredProducts = PRODUCTS_CATALOG.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).slice(0, 4);

  return (
    <section id="catalog" className="scroll-mt-24 sm:scroll-mt-28 py-20 bg-slate-950 text-white border-b border-white/10 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/3 w-[640px] h-[280px] rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-semibold text-amber-300 tracking-wider shadow-2xs">
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              <span>UNIFORM STUDIO 81 • PRODUCT CATALOG</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-[1.15]">
              Discover True Quality Across Every Sector
            </h2>
            <p className="text-slate-300 text-sm">
              35+ years of expertise in corporate wear, hospitality, healthcare, school uniforms, winter jackets, industrial workwear, sublimation, and promotional gifts.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search apparel, coveralls..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="reveal-on-scroll stagger-1 flex items-center gap-2 py-6 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all chip-hover ${
                selectedCategory === cat.id
                  ? 'bg-amber-400 text-slate-950 shadow-xs border border-amber-400'
                  : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
          {filteredProducts.map((prod, idx) => (
            <div
              key={prod.id}
              className={`group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden hover:border-amber-400/70 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between interactive-card spotlight-card card-tilt reveal-on-scroll stagger-${(idx % 4) + 1}`}
            >
              <div>
                {/* Image with Advanced Zoom */}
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

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                    {prod.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-slate-900 shadow-2xs badge-interactive">
                        {prod.badge}
                      </span>
                    )}
                    {prod.isNoMoq && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-sky-600 text-white shadow-2xs badge-interactive">
                        No Minimum Order
                      </span>
                    )}
                  </div>

                  {/* Color dots */}
                  <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 p-1 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 shadow-2xs">
                    {prod.colors.slice(0, 4).map((c, i) => (
                      <span
                        key={i}
                        className="w-3 h-3 rounded-full border border-slate-300 hover:scale-130 transition-transform duration-200 cursor-pointer"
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
                    <span className="text-[10px] text-slate-400 block font-mono">Standard MOQ</span>
                    <span className="text-xs font-semibold text-slate-200">
                      {prod.moq} pcs
                    </span>
                  </div>
                </div>

                {/* Dual E-Commerce + RFQ Action */}
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleAddSample(prod)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer ${
                      addedMap[prod.id]
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    }`}
                  >
                    {addedMap[prod.id] ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Sample Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5 icon-hover-bounce" />
                        <span>Order 1 Sample ({formatPrice(prod.basePriceAED)})</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(prod.category, { product: prod.title, price: prod.basePriceAED })}
                    className="btn-luxury w-full py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white text-[11px] font-semibold border border-white/10 transition-all flex items-center justify-center gap-1 group/quote cursor-pointer"
                  >
                    <span>Request Bulk Wholesale Quote</span>
                    <ArrowRight className="w-3 h-3 text-amber-400 hover-arrow group-hover/quote:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
