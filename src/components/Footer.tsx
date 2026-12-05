'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import {
  Building2,
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageSquare,
  ShieldCheck,
  Download,
  Award,
  ArrowUp,
  CheckCircle2,
  ChevronRight,
  FileText,
  Send,
  Sparkles,
  Globe,
  Truck,
  Flame,
  Scissors,
  Check,
  CreditCard,
  Layers,
  ArrowRight
} from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal?: (category?: string, details?: any) => void;
}

export default function Footer({ onOpenQuoteModal }: FooterProps) {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setEmailSubscribed(true);
      setTimeout(() => {
        setEmailInput('');
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-100 border-t border-slate-800 relative overflow-hidden">

      {/* Ambient background glow accents */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* ============================================================== */}
      {/* 1. VIP SHOWROOM, TOUR & NEWSLETTER ACTION BANNER               */}
      {/* ============================================================== */}
      <div className="border-b border-white/10 bg-gradient-to-b from-slate-900/60 to-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-[1560px] mx-auto">
          <div className="bg-slate-900/70 text-white border border-white/10 rounded-3xl p-6 sm:p-9 lg:p-12 shadow-2xl relative overflow-hidden">
            {/* Ambient Luxury Glows */}
            <div className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-28 -right-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden="true" />
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

              {/* Left Column: Physical Facility Invitations (7 cols) */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold tracking-wider uppercase">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span>EFZEE Fashion Tailoring LLC • Uniform Studio 81</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-slate-200 text-[11px] font-medium">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    Ajman &amp; Dubai
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[38px] font-semibold text-white tracking-tight leading-[1.15]">
                  Hands-On Uniform Development. <br className="hidden sm:inline" />
                  <span className="text-amber-300">Visit Our Ajman Showroom &amp; Dubai Office.</span>
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Our showroom at Fashion Mart, Industrial Area 1, Ajman is designed for hands-on uniform development. Meet our consultants, review fabric options, finalize fits, and align designs with your brand and operational requirements — all in one place.
                </p>

                {/* 3 Facility Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-100 bg-white/5 px-3.5 py-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-medium">Free Physical Swatch Ring</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-100 bg-white/5 px-3.5 py-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-medium">2h Fast Digital Proofing</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-100 bg-white/5 px-3.5 py-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-medium">48h Doorstep Courier</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Instant Concierge Action Console (5 cols) */}
              <div className="lg:col-span-5">
                <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-xl">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">Private Consultation Desk</p>
                      <p className="text-[11px] text-slate-400">Direct showroom booking &amp; sample dispatch</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-semibold text-emerald-300">
                      <Clock className="w-3 h-3" />
                      Mon–Sat
                    </span>
                  </div>

                  <a
                    href="https://wa.me/971522954810?text=Hi%20Uniform%20Studio%2081%20(EFZEE%20Fashion),%20I%20would%20like%20to%20book%20a%20showroom%20visit."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer btn-luxury w-full px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/25 transition-all cursor-pointer group/wa"
                  >
                    <MessageSquare className="w-4 h-4 fill-slate-950 hover-arrow" />
                    <span>Schedule Showroom Visit via WhatsApp</span>
                    <ArrowRight className="w-4 h-4 group-hover/wa:translate-x-0.5 transition-transform" />
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      onClick={() => onOpenQuoteModal ? onOpenQuoteModal('swatch-kit') : null}
                      className="btn-luxury px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 icon-hover-bounce" />
                      <span>Request Swatch Kit</span>
                    </button>

                    <a
                      href="#catalog"
                      className="btn-luxury px-4 py-2.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-300 hover-arrow" />
                      <span>2026 Lookbook (PDF)</span>
                    </a>
                  </div>

                  {/* Integrated Newsletter Micro-Form */}
                  <form onSubmit={handleSubscribe} className="pt-1">
                    {emailSubscribed ? (
                      <div className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-medium">
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Thank you! Your 2026 Textile Catalog has been dispatched.</span>
                      </div>
                    ) : (
                      <div className="flex items-center p-1 rounded-xl bg-white/10 border border-white/15 focus-within:border-amber-400/70 transition-colors">
                        <input
                          type="email"
                          required
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="Corporate email for wholesale price sheets..."
                          className="flex-1 min-w-0 px-3 py-1.5 bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="btn-luxury px-3.5 py-2 rounded-lg bg-white hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shrink-0 shadow cursor-pointer flex items-center gap-1 group/btn"
                        >
                          <span>Subscribe</span>
                          <Send className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MODERN DARK DIRECTORY & OPERATIONS HUB                      */}
      {/* ============================================================== */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Brand Info & Regional Operations Card (Span 5 on lg) */}
          <div className="lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Logo variant="dark" size="md" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[11px] text-emerald-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>30,000+ Garments/Mo</span>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              EFZEE Fashion Tailoring LLC (Uniform Studio 81) — 35+ years of expertise supplying custom corporate, hospitality, healthcare, school, and industrial uniforms across UAE &amp; GCC.
            </p>

            {/* 2x2 Quick Contact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-[11px]">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Direct Lines</span>
                </div>
                <p className="text-slate-200 font-medium">+971 52 295 4810</p>
                <p className="text-slate-400 text-[11px]">+971 6 741 1456</p>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-[11px]">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Corporate Desk</span>
                </div>
                <p className="text-slate-200 font-medium truncate">admin@efzeefashion.com</p>
                <p className="text-slate-400 text-[11px]">Mon – Sat • 8:00 AM – 7:30 PM</p>
              </div>

              <div className="sm:col-span-2 p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-[11px] text-slate-300 leading-relaxed">
                  <strong className="text-white">Showroom #1:</strong> Fashion Mart, Industrial Area 1, Ajman &bull; <strong className="text-white">HO:</strong> CBD Building, Dubai, UAE
                </div>
              </div>
            </div>
          </div>

          {/* Right Directory Columns + Service Strip (Span 7 on lg) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              {/* Col 1: Custom Apparel & Knits */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <h4 className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-300">
                    Custom Apparel
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li><a href="#catalog" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Personalized Corporate Polos</a></li>
                  <li><a href="#catalog" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Premium Winter Jackets</a></li>
                  <li><a href="#catalog" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Sublimation Sportswear</a></li>
                  <li><a href="#catalog" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Tailored Corporate Blazers</a></li>
                  <li><a href="#catalog" className="link-glide hover:text-amber-300 transition-colors block py-0.5">School Uniforms &amp; PE Kits</a></li>
                  <li><a href="#catalog" className="link-glide hover:text-amber-300 transition-colors block py-0.5">3D &amp; Rubberized Prints</a></li>
                </ul>
              </div>

              {/* Col 2: Safety & Technical Uniforms */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <h4 className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-300">
                    Workwear &amp; Sectors
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li><a href="#industries" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Industrial Workwear &amp; Coveralls</a></li>
                  <li><a href="#industries" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Logistics &amp; Delivery Uniforms</a></li>
                  <li><a href="#industries" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Healthcare &amp; Medical Scrubs</a></li>
                  <li><a href="#industries" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Hospitality &amp; F&amp;B Uniforms</a></li>
                  <li><a href="#industries" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Security &amp; Facility Uniforms</a></li>
                  <li><a href="#industries" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Eco-Friendly Recycled Options</a></li>
                </ul>
              </div>

              {/* Col 3: Corporate Gifts & VIP Swag */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <h4 className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-300">
                    Corporate Gifts
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li><a href="#gifting" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Executive Onboarding Boxes</a></li>
                  <li><a href="#gifting" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Promotional Merchandise</a></li>
                  <li><a href="#gifting" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Eco-Friendly ESG Kits</a></li>
                  <li><a href="#gifting" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Corporate Event Swag</a></li>
                  <li><a href="#gifting" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Recycled Cotton Tote Bags</a></li>
                </ul>
              </div>

              {/* Col 4: Branding & Production */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <h4 className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-300">
                    Branding &amp; Store
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li><a href="#factory" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Precision Embroidery</a></li>
                  <li><a href="#factory" className="link-glide hover:text-amber-300 transition-colors block py-0.5">3D &amp; Rubberized Printing</a></li>
                  <li><a href="#factory" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Sublimation &amp; Screen Printing</a></li>
                  <li><a href="#factory" className="link-glide hover:text-amber-300 transition-colors block py-0.5">Direct-To-Film (DTF)</a></li>
                </ul>
              </div>
            </div>

            {/* GCC Service Guarantee Mini-Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <Truck className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">48h GCC Courier</p>
                  <p className="text-[10px] text-slate-400">UAE, KSA, Qatar &amp; Kuwait</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <Scissors className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">In-House Tailoring</p>
                  <p className="text-[10px] text-slate-400">Custom Sizing &amp; Grading</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">35+ Years Heritage</p>
                  <p className="text-[10px] text-slate-400">Trusted Enterprise Partner</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. COMBINED PAYMENT GATEWAYS & SECURITY ACCREDITATIONS         */}
      {/* ============================================================== */}
      <div className="border-t border-b border-white/10 bg-slate-900/50 py-6 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-[1560px] mx-auto space-y-4">

          {/* Row 1: Supported Payment Gateways */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CreditCard className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-semibold text-white">Supported UAE &amp; GCC Payment Gateways:</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-center text-xs">
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 font-bold text-slate-100">Apple Pay</span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 font-bold text-slate-100">VISA</span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 font-bold text-slate-100">Mastercard</span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 font-bold text-slate-100">AMEX</span>
              <span className="px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 font-bold text-emerald-300">tabby (4 Payments)</span>
              <span className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 font-bold text-amber-300">tamara (Split 4)</span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 font-medium text-slate-300">B2B Wire / PO</span>
            </div>
          </div>

          {/* Row 2: Certified Accreditations & Standards */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-3 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-semibold text-white">Certified B2B Compliance &amp; Standards:</span>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ISO 9001:2015 Quality</span>
              </span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Eco-Friendly &amp; Recycled</span>
              </span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Flame className="w-4 h-4 text-orange-400 shrink-0" />
                <span>NFPA 2112 &amp; EN ISO 11612</span>
              </span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>UAE FTA Tax Compliant VAT</span>
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. BOTTOM LEGAL, REGION & BACK TO TOP BAR                      */}
      {/* ============================================================== */}
      <div className="py-6 px-4 sm:px-6 lg:px-8 bg-black/40 text-slate-400 text-xs relative z-10">
        <div className="max-w-[1560px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="text-center md:text-left space-y-1">
            <p className="text-slate-200 font-medium">Copyright © 2026 UNIFORM STUDIO 81 (EFZEE Fashion Tailoring LLC). All Rights Reserved.</p>
            <p className="text-[11px] text-slate-400">
              Showroom #1, Fashion Mart, Industrial Area 1, Ajman, UAE • HO: CBD Building, Dubai, UAE
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap justify-center">
            <span className="text-slate-300">Region: 🇦🇪 UAE • 🇸🇦 KSA • 🇶🇦 Qatar • 🇰🇼 Kuwait</span>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <a href="#" className="hover:text-amber-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-300 transition-colors">Wholesale Supply Terms</a>
            <a href="#" className="hover:text-amber-300 transition-colors">Tender Submissions</a>
            <a href="#" className="hover:text-amber-300 transition-colors">Ethical Labor Policy</a>

            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              title="Back to Top"
              className="ml-2 w-9 h-9 rounded-full bg-white/10 hover:bg-amber-400 text-slate-200 hover:text-slate-950 border border-white/15 flex items-center justify-center transition-all cursor-pointer shadow-sm"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
