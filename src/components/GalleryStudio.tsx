'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { Currency } from '@/types';
import {
  GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  GALLERY_CATALOGS,
  GalleryItem,
  GalleryCatalog,
} from '@/data/galleryData';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import RFQModal from './RFQModal';
import WhatsAppFloatingButton from './WhatsAppFloatingButton';
import {
  Search,
  Grid2x2,
  LayoutGrid,
  Columns3,
  Heart,
  Download,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCw,
  ZoomOut,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  Images,
  MessageSquare,
  Moon,
  Sun,
  Share2,
  Check,
  Award,
  Layers,
  FileText,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

type ViewMode = 'masonry' | 'grid' | 'compact';
type SortMode = 'default' | 'newest' | 'favorites';

export default function GalleryStudio() {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('AED');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string>('General Inquiry');
  const [quoteDetails, setQuoteDetails] = useState<any>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('masonry');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [darkCanvas, setDarkCanvas] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Lightbox & PDF Reader state
  const [activeTab, setActiveTab] = useState<'all' | 'photos' | 'catalogs'>('all');
  const [activeCatalog, setActiveCatalog] = useState<GalleryCatalog | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState<number>(1);
  const [lightboxRotate, setLightboxRotate] = useState<number>(0);
  const [isSlideshow, setIsSlideshow] = useState<boolean>(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('us81_gallery_favs');
      if (raw) setFavorites(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }

    // Deep-link support (?photo=US81-01)
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('photo');
      if (code) {
        const foundIdx = GALLERY_ITEMS.findIndex(
          (item) => item.code.toLowerCase() === code.toLowerCase()
        );
        if (foundIdx >= 0) {
          setLightboxIndex(foundIdx);
        }
      }
    }
  }, []);

  const toggleFavorite = useCallback((id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('us81_gallery_favs', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleOpenQuoteModal = (category = 'General Inquiry', details: any = null) => {
    setQuoteCategory(category);
    setQuoteDetails(details);
    setQuoteModalOpen(true);
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: GALLERY_ITEMS.length };
    for (const item of GALLERY_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = GALLERY_ITEMS.filter((item) => {
      if (selectedCategory === 'favorites') {
        if (!favorites.includes(item.id)) return false;
      } else if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'newest') {
      list = [...list].reverse();
    } else if (sortMode === 'favorites') {
      list = [...list].sort((a, b) => {
        const af = favorites.includes(a.id) ? 1 : 0;
        const bf = favorites.includes(b.id) ? 1 : 0;
        return bf - af || a.id - b.id;
      });
    }
    return list;
  }, [selectedCategory, searchQuery, sortMode, favorites]);

  const featuredItems = useMemo(() => GALLERY_ITEMS.slice(0, 6), []);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  const openLightbox = (idx: number, autoPlay = false) => {
    setLightboxIndex(idx);
    setLightboxZoom(1);
    setLightboxRotate(0);
    setIsSlideshow(autoPlay);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setIsSlideshow(false);
    setLightboxZoom(1);
    setLightboxRotate(0);
  }, []);

  const goNext = useCallback(() => {
    if (filteredItems.length === 0) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
    setLightboxZoom(1);
    setLightboxRotate(0);
  }, [filteredItems.length]);

  const goPrev = useCallback(() => {
    if (filteredItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
    );
    setLightboxZoom(1);
    setLightboxRotate(0);
  }, [filteredItems.length]);

  // Keyboard shortcuts inside Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === '+' || e.key === '=')
        setLightboxZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      else if (e.key === '-')
        setLightboxZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
      else if (e.key === ' ') {
        e.preventDefault();
        setIsSlideshow((s) => !s);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  // Slideshow auto-advance
  useEffect(() => {
    if (!isSlideshow || lightboxIndex === null) return;
    const timer = setInterval(goNext, 3500);
    return () => clearInterval(timer);
  }, [isSlideshow, lightboxIndex, goNext]);

  const handleDownload = (item: GalleryItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const a = document.createElement('a');
    a.href = item.src;
    a.download = `${item.code.toLowerCase()}.jpeg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShare = (item: GalleryItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/gallery?photo=${item.code}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        darkCanvas ? 'bg-[#070b14] text-slate-100' : 'bg-[#f8fafc] text-slate-900'
      }`}
    >
      <Header
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      <main className="flex-1">
        {/* Luxury Editorial Hero Banner */}
        <section className="relative bg-[#0b1120] text-white py-8 sm:py-14 lg:py-16 overflow-hidden border-b border-slate-800">
          <div className="absolute -top-28 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-28 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
              <div className="space-y-2.5 sm:space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-amber-300">
                  <Images className="w-3.5 h-3.5 shrink-0" />
                  <span>Uniform Studio 81 • Production Archive ({GALLERY_ITEMS.length} Photos)</span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-[54px] text-white leading-[1.12] tracking-wide">
                  Uniform &amp; Workwear Production Gallery
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Explore real garments crafted at our Ajman &amp; Dubai facilities — corporate tailoring,
                  industrial coveralls, hospitality attire, clinical scrubs, sublimation sportswear, and precision embroidery.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openLightbox(0, true)}
                  disabled={filteredItems.length === 0}
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-40"
                >
                  <Play className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>Start Slideshow</span>
                </button>
                <Link
                  href="/design"
                  className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Open Design Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Featured Production Spotlight Strip */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Award className="w-3.5 h-3.5" />
                  Featured Craftsmanship Spotlight
                </span>
                <span className="text-[11px] text-slate-400">Click any piece to inspect full-screen</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
                {featuredItems.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      openLightbox(i);
                    }}
                    className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 hover:border-amber-400 transition-all cursor-pointer bg-slate-900"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2">
                      <span className="text-[10px] font-bold text-white truncate">{item.code}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Filter, Search & View Controls Bar */}
        <section
          className={`relative sm:sticky sm:top-20 z-30 backdrop-blur-md border-b shadow-2xs transition-colors ${
            darkCanvas
              ? 'bg-[#0b1120]/95 border-slate-800 text-white'
              : 'bg-white/95 border-slate-200/90 text-slate-900'
          }`}
        >
          <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 space-y-2.5 sm:space-y-3">
            {/* Top Row: Search + Section Switcher + View Switcher + Sort */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by style, code (US81-01), or sector..."
                    className={`w-full pl-10 pr-9 py-2 rounded-xl border text-xs font-medium focus:outline-none focus:border-amber-400 ${
                      darkCanvas
                        ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-500'
                        : 'bg-slate-100/80 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Photos vs Catalogs Switcher */}
                <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
                  {[
                    { id: 'all', label: `All (${GALLERY_ITEMS.length + GALLERY_CATALOGS.length})` },
                    { id: 'photos', label: `Photos (${GALLERY_ITEMS.length})` },
                    { id: 'catalogs', label: `Catalogs (${GALLERY_CATALOGS.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as 'all' | 'photos' | 'catalogs')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                        activeTab === tab.id
                          ? 'bg-slate-950 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[11px] font-semibold mr-1 ${darkCanvas ? 'text-slate-400' : 'text-slate-500'}`}>
                  Showing <strong className={darkCanvas ? 'text-white' : 'text-slate-900'}>{filteredItems.length}</strong> of {GALLERY_ITEMS.length}
                </span>

                {/* Sort Select */}
                <div
                  className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border ${
                    darkCanvas ? 'bg-slate-900 border-slate-700' : 'bg-slate-100 border-slate-200'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className={`bg-transparent text-xs font-semibold focus:outline-none cursor-pointer ${
                      darkCanvas ? 'text-white' : 'text-slate-800'
                    }`}
                  >
                    <option value="default" className="text-slate-900">Default Order</option>
                    <option value="newest" className="text-slate-900">Reverse Order</option>
                    <option value="favorites" className="text-slate-900">Favorites First</option>
                  </select>
                </div>

                {/* Layout View Mode Switcher */}
                <div
                  className={`flex items-center p-1 rounded-xl border ${
                    darkCanvas ? 'bg-slate-900 border-slate-700' : 'bg-slate-100 border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('masonry')}
                    className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                      viewMode === 'masonry'
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                    title="Masonry View"
                    aria-label="Masonry View"
                  >
                    <Columns3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                    title="Grid View"
                    aria-label="Grid View"
                  >
                    <Grid2x2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('compact')}
                    className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                      viewMode === 'compact'
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                    title="Compact Showcase"
                    aria-label="Compact Showcase"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Row: Category Pills with Live Counts */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : darkCanvas
                          ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? 'bg-slate-950/15 text-slate-950'
                          : darkCanvas
                            ? 'bg-slate-800 text-slate-400'
                            : 'bg-white text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedCategory('favorites')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  selectedCategory === 'favorites'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-rose-50 text-rose-700 border border-rose-200/80 hover:bg-rose-100'
                }`}
              >
                <Heart className={`w-3 h-3 ${selectedCategory === 'favorites' ? 'fill-white' : 'fill-rose-500'}`} />
                <span>Saved ({favorites.length})</span>
              </button>
            </div>
          </div>
        </section>

        {/* Digital Catalogs & Brochures Section */}
        {activeTab !== 'photos' && (
          <section className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Digital Catalogs &amp; Company Profiles</span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl text-slate-950 mt-0.5">
                  Downloadable Uniform Brochures &amp; Profiles
                </h2>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {GALLERY_CATALOGS.length} Official PDF Documents
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {GALLERY_CATALOGS.map((cat) => (
                <div
                  key={cat.id}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-amber-400/80 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={cat.coverImage}
                        alt={cat.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">
                          {cat.badge}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/80 text-white text-[10px] font-mono font-bold">
                          PDF • {cat.fileSize}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1.5 text-white">
                        <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="text-[11px] font-semibold truncate">{cat.category}</span>
                      </div>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-slate-950 leading-snug">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCatalog(cat)}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      <span>Preview PDF</span>
                    </button>
                    <a
                      href={cat.pdfUrl}
                      download
                      className="py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
                      title={`Download ${cat.title}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Gallery Grid / Masonry Container */}
        {activeTab !== 'catalogs' && (
        <section className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {filteredItems.length === 0 ? (
            <div
              className={`py-20 text-center space-y-3 rounded-3xl border ${
                darkCanvas ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <Images className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-sm font-bold">No matching gallery items found</p>
              <p className="text-xs text-slate-400">Try clearing your search or switching back to All Photos.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-2 px-4 py-2 rounded-full bg-amber-500 text-slate-950 text-xs font-bold cursor-pointer"
              >
                Show All {GALLERY_ITEMS.length} Photos
              </button>
            </div>
          ) : viewMode === 'masonry' ? (
            <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-2.5 sm:gap-4 space-y-2.5 sm:space-y-4">
              {filteredItems.map((item, idx) => {
                const isFav = favorites.includes(item.id);
                const isCopied = copiedId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => openLightbox(idx)}
                    className={`group relative break-inside-avoid rounded-xl sm:rounded-2xl overflow-hidden border shadow-xs hover:shadow-2xl hover:border-amber-400/70 transition-all duration-300 cursor-pointer ${
                      darkCanvas ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    {/* Top Badges */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                      <span className="px-2 py-0.5 rounded-full bg-slate-950/75 backdrop-blur-sm text-white text-[9px] sm:text-[10px] font-bold">
                        {item.code}
                      </span>
                      <div className="flex items-center gap-1 pointer-events-auto">
                        <button
                          type="button"
                          onClick={(e) => handleShare(item, e)}
                          className="hidden sm:flex w-7 h-7 rounded-full items-center justify-center backdrop-blur-sm bg-white/85 text-slate-700 opacity-0 group-hover:opacity-100 hover:bg-white transition-all cursor-pointer"
                          title="Copy Share Link"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => toggleFavorite(item.id, e)}
                          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer ${
                            isFav
                              ? 'bg-rose-500 text-white shadow-sm'
                              : 'bg-white/85 text-slate-700 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-white'
                          }`}
                          aria-label="Save photo"
                        >
                          <Heart className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isFav ? 'fill-white' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Hover / Mobile Bottom Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3.5 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between gap-1.5">
                      <div className="min-w-0">
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-amber-300 block truncate">
                          {item.categoryLabel}
                        </span>
                        <p className="text-[10.5px] sm:text-xs font-bold text-white truncate">{item.title}</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenQuoteModal(item.categoryLabel, {
                              title: `Gallery Reference: ${item.title} (${item.code})`,
                            });
                          }}
                          className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                          title="Request Quote"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDownload(item, e)}
                          className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                          title="Download"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className={
                viewMode === 'compact'
                  ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
              }
            >
              {filteredItems.map((item, idx) => {
                const isFav = favorites.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => openLightbox(idx)}
                    className={`group relative rounded-2xl overflow-hidden border shadow-xs hover:shadow-xl hover:border-amber-400/70 transition-all duration-300 cursor-pointer flex flex-col ${
                      darkCanvas ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'aspect-square' : 'aspect-[4/3]'} ${darkCanvas ? 'bg-slate-950' : 'bg-slate-100'}`}>
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        type="button"
                        onClick={(e) => toggleFavorite(item.id, e)}
                        className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer ${
                          isFav
                            ? 'bg-rose-500 text-white'
                            : 'bg-white/85 text-slate-700 opacity-0 group-hover:opacity-100'
                        }`}
                        aria-label="Save photo"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                      </button>
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-slate-950/75 text-white text-[10px] font-bold">
                        {item.code}
                      </span>
                    </div>

                    {viewMode === 'grid' && (
                      <div className="p-3.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 block">
                            {item.categoryLabel}
                          </span>
                          <p className={`text-xs font-bold truncate mt-0.5 ${darkCanvas ? 'text-white' : 'text-slate-900'}`}>
                            {item.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => handleShare(item, e)}
                            className={`p-2 rounded-lg cursor-pointer ${
                              darkCanvas ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                            title="Copy Share Link"
                          >
                            {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleDownload(item, e)}
                            className={`p-2 rounded-lg cursor-pointer ${
                              darkCanvas ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                            title="Download"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
        )}
      </main>

      {/* Full-Screen PDF Catalog Reader Modal */}
      {activeCatalog && (
        <div
          onClick={() => setActiveCatalog(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex-1 max-w-6xl w-full mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-slate-700"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-950 text-white border-b border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate">{activeCatalog.title}</p>
                  <p className="text-[10.5px] text-slate-400">
                    {activeCatalog.category} • PDF ({activeCatalog.fileSize})
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeCatalog.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={activeCatalog.pdfUrl}
                  download
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCatalog(null)}
                  className="p-1.5 rounded-lg bg-white/15 hover:bg-rose-600 text-white cursor-pointer"
                  aria-label="Close PDF preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={activeCatalog.pdfUrl}
              title={activeCatalog.title}
              className="flex-1 w-full bg-slate-100"
            />
          </div>
        </div>
      )}

      {/* Pro Full-Screen Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between select-none"
        >
          {/* Top Lightbox Toolbar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3.5 border-b border-white/10 text-white"
          >
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 max-w-full sm:max-w-md">
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] sm:text-[11px] font-extrabold shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold truncate">{activeLightboxItem.title}</p>
                <p className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                  {activeLightboxItem.code} • {activeLightboxItem.categoryLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Zoom Out (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-[11px] sm:text-xs font-mono w-10 text-center">{Math.round(lightboxZoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Zoom In (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxRotate((r) => (r + 90) % 360)}
                className="hidden sm:inline-flex p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Rotate 90°"
              >
                <RotateCw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsSlideshow((s) => !s)}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  isSlideshow ? 'bg-amber-500 text-slate-950' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title="Slideshow (Space)"
              >
                {isSlideshow ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isSlideshow ? 'Pause' : 'Slideshow'}</span>
              </button>
              <button
                type="button"
                onClick={(e) => handleShare(activeLightboxItem, e)}
                className="hidden sm:inline-flex p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Copy Share Link"
              >
                {copiedId === activeLightboxItem.id ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={(e) => toggleFavorite(activeLightboxItem.id, e)}
                className={`p-1.5 sm:p-2 rounded-lg cursor-pointer ${
                  favorites.includes(activeLightboxItem.id)
                    ? 'bg-rose-500 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title="Favorite"
              >
                <Heart
                  className={`w-4 h-4 ${favorites.includes(activeLightboxItem.id) ? 'fill-white' : ''}`}
                />
              </button>
              <button
                type="button"
                onClick={(e) => handleDownload(activeLightboxItem, e)}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Download"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-1.5 sm:p-2 rounded-lg bg-white/15 hover:bg-rose-600 text-white cursor-pointer ml-0.5 sm:ml-1"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden p-3 sm:p-8">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-2 sm:left-6 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <img
              onClick={(e) => e.stopPropagation()}
              src={activeLightboxItem.src}
              alt={activeLightboxItem.title}
              style={{
                transform: `scale(${lightboxZoom}) rotate(${lightboxRotate}deg)`,
              }}
              className="max-h-[56vh] sm:max-h-[68vh] max-w-[92vw] sm:max-w-[86vw] object-contain rounded-xl shadow-2xl transition-transform duration-200"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-2 sm:right-6 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Production Spec Floating Pill */}
            <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-[11px] text-slate-300 pointer-events-none">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>EFZEE Fashion Ajman &amp; Dubai • Custom Embroidery, DTF &amp; Sublimation Ready</span>
            </div>
          </div>

          {/* Bottom Action Bar & Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="border-t border-white/10 bg-slate-950/90 px-3 sm:px-6 py-2.5 sm:py-3 space-y-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="hidden sm:block text-[11px] text-slate-400">
                Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">←</kbd>{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">→</kbd> to navigate,{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">Space</kbd> for slideshow
              </p>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const item = activeLightboxItem;
                    closeLightbox();
                    handleOpenQuoteModal(item.categoryLabel, {
                      title: `Gallery Reference: ${item.title} (${item.code})`,
                    });
                  }}
                  className="flex-1 sm:flex-initial px-3 sm:px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">Quote Style</span>
                </button>
                <Link
                  href="/design"
                  className="flex-1 sm:flex-initial px-3.5 sm:px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Customize</span>
                </Link>
              </div>
            </div>

            {/* Filmstrip */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(idx, isSlideshow)}
                  className={`w-12 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === lightboxIndex
                      ? 'border-amber-400 scale-105 opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-85'
                  }`}
                >
                  <img src={item.src} alt={item.code} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer onOpenQuoteModal={handleOpenQuoteModal} />
      <WhatsAppFloatingButton />
      <RFQModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialCategory={quoteCategory}
        initialDetails={quoteDetails}
      />
      <CartDrawer currentCurrency={currentCurrency} />
    </div>
  );
}
