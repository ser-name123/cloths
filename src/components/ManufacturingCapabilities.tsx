'use client';

import React, { useState } from 'react';
import { MANUFACTURING_STEPS } from '@/data/mockData';
import AnimatedCounter from './AnimatedCounter';
import { 
  Factory, 
  Layers, 
  Scissors, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  CheckCircle2,
  MapPin,
  ArrowRight
} from 'lucide-react';

export default function ManufacturingCapabilities() {
  const [activeStep, setActiveStep] = useState<string>(MANUFACTURING_STEPS[0]?.step ?? '01');

  const iconMap: Record<string, React.ReactNode> = {
    Layers: <Layers className="w-4 h-4 text-amber-700" />,
    Scissors: <Scissors className="w-4 h-4 text-amber-700" />,
    Sparkles: <Sparkles className="w-4 h-4 text-amber-700" />,
    ShieldCheck: <ShieldCheck className="w-4 h-4 text-amber-700" />,
    Truck: <Truck className="w-4 h-4 text-amber-700" />,
  };

  return (
    <section id="factory" className="scroll-mt-24 sm:scroll-mt-28 py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-900 tracking-wider shadow-2xs">
              <Factory className="w-3.5 h-3.5 text-amber-600" />
              <span>EFZEE FASHION • AJMAN &amp; DUBAI</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-slate-900 tracking-tight leading-[1.15]">
              Why Choose Uniform Studio 81?
            </h2>
            <p className="text-slate-600 text-sm">
              More than just a uniform supplier — we are your trusted partner in creating professional, functional, and brand-focused uniforms with 35+ years of industry experience.
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
            <div className="flex-1 sm:flex-initial p-3 sm:p-3.5 rounded-2xl bg-[#fafbfc] border border-slate-200 text-center min-w-[100px] sm:min-w-[120px] shadow-2xs">
              <span className="block text-lg sm:text-xl font-bold text-slate-900 font-mono">
                <AnimatedCounter target={30000} suffix="+" />
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Monthly Garments</span>
            </div>
            <div className="flex-1 sm:flex-initial p-3 sm:p-3.5 rounded-2xl bg-[#fafbfc] border border-slate-200 text-center min-w-[100px] sm:min-w-[120px] shadow-2xs">
              <span className="block text-lg sm:text-xl font-bold text-emerald-600 font-mono">
                <AnimatedCounter target={35} suffix="+" />
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Years Experience</span>
            </div>
          </div>
        </div>

        {/* Modern Split Showcase: Featured Image + Step 01..05 Process */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Featured Visual Showcase Card (Gallery Image) */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl group bg-slate-950 flex flex-col justify-between">
              {/* Top Studio Product Stage */}
              <div className="relative flex-1 bg-white flex items-center justify-center p-6 sm:p-8 overflow-hidden">
                <img
                  src="/images/gallery/gallery-04.jpeg"
                  alt="Uniform Studio 81 Technical Performance Polo"
                  className="w-full h-full max-h-[290px] object-contain group-hover:scale-105 transition-transform duration-700"
                />

                {/* Top Floating Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-[11px] font-semibold text-white shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Showroom #1 • Fashion Mart, Ajman
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-[10px] font-bold text-white uppercase tracking-wider shadow-sm">
                    ISO Audited
                  </span>
                </div>
              </div>

              {/* Bottom Editorial Overlay */}
              <div className="p-6 sm:p-7 space-y-4 bg-slate-950 border-t border-white/10">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-400 font-semibold">
                    End-to-End Uniform Production
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                    From Fabric Swatch to GCC Doorstep Delivery
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                    Every sector uniform is patterned, embroidered, and quality-checked in-house across our UAE facilities.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/15">
                  <div className="rounded-xl bg-white/10 backdrop-blur-md px-3 py-2 border border-white/10">
                    <span className="block text-sm font-bold text-white font-mono">35+ Yrs</span>
                    <span className="text-[10px] text-slate-300">Heritage</span>
                  </div>
                  <div className="rounded-xl bg-white/10 backdrop-blur-md px-3 py-2 border border-white/10">
                    <span className="block text-sm font-bold text-amber-300 font-mono">30,000+</span>
                    <span className="text-[10px] text-slate-300">Monthly Units</span>
                  </div>
                  <div className="rounded-xl bg-white/10 backdrop-blur-md px-3 py-2 border border-white/10">
                    <span className="block text-sm font-bold text-emerald-300 font-mono">5 Steps</span>
                    <span className="text-[10px] text-slate-300">QC Workflow</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Modern Step 1..2..3..4..5 Connected Timeline */}
          <div className="lg:col-span-7 relative flex flex-col justify-between">
            {/* Vertical Connecting Line */}
            <div
              className="hidden sm:block absolute left-[23px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-amber-400 via-amber-200 to-emerald-400/70"
              aria-hidden="true"
            />

            <div className="space-y-3.5">
              {MANUFACTURING_STEPS.map((step) => {
                const isActive = activeStep === step.step;
                return (
                  <div
                    key={step.step}
                    onMouseEnter={() => setActiveStep(step.step)}
                    onClick={() => setActiveStep(step.step)}
                    className={`relative flex items-start gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-50/80 via-white to-white border-amber-400 shadow-lg shadow-amber-500/10'
                        : 'bg-[#fcfcfd] border-slate-200/90 hover:border-amber-300 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    {/* Step Number Circle */}
                    <div
                      className={`relative z-10 shrink-0 w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-mono transition-all duration-300 border ${
                        isActive
                          ? 'bg-slate-900 text-amber-400 border-slate-900 shadow-md scale-105'
                          : 'bg-white text-slate-700 border-slate-200 shadow-2xs'
                      }`}
                    >
                      <span className="text-[9px] uppercase tracking-widest opacity-75 leading-none">
                        Step
                      </span>
                      <span className="text-sm font-bold leading-tight mt-0.5">
                        {step.step}
                      </span>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
                            {iconMap[step.icon]}
                          </span>
                          <h3 className="text-sm sm:text-base font-bold text-slate-900">
                            {step.title}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Audited Standard
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-600 mt-2 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <ArrowRight
                      className={`hidden sm:block w-4 h-4 shrink-0 mt-1 transition-all duration-300 ${
                        isActive ? 'text-amber-600 translate-x-0.5' : 'text-slate-300'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Technical Fleet Grid */}
        <div className="mt-14 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8">
          <div className="max-w-xl space-y-1 mb-6">
            <h3 className="text-lg font-bold text-slate-900">Advanced Industrial Machinery Fleet</h3>
            <p className="text-xs text-slate-500">Heavy-duty Japanese & German machinery engineered for extreme UAE wash cycles.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-2xs interactive-card spotlight-card hover:border-amber-400/80">
              <span className="text-slate-500 font-mono text-[10px] font-bold block uppercase">01 / Tajima Embroidery</span>
              <p className="text-xs font-bold text-slate-900">15-Needle Multi-Head Units</p>
              <p className="text-[11px] text-slate-500">German Madeira colorfast threads resistant to 90°C industrial laundry.</p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-2xs interactive-card spotlight-card hover:border-amber-400/80">
              <span className="text-slate-500 font-mono text-[10px] font-bold block uppercase">02 / Automatic Silkscreen</span>
              <p className="text-xs font-bold text-slate-900">M&R Oval 12-Color Stations</p>
              <p className="text-[11px] text-slate-500">Eco water-based inks, high-density puff print, and metallic foils.</p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-2xs interactive-card spotlight-card hover:border-amber-400/80">
              <span className="text-slate-500 font-mono text-[10px] font-bold block uppercase">03 / Digital Sublimation</span>
              <p className="text-xs font-bold text-slate-900">Mimaki Japanese Printers</p>
              <p className="text-[11px] text-slate-500">Full garment zero-fade printing ideal for activewear, sportswear & PE kits.</p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-2xs interactive-card spotlight-card hover:border-amber-400/80">
              <span className="text-slate-500 font-mono text-[10px] font-bold block uppercase">04 / Rotary Fiber Laser</span>
              <p className="text-xs font-bold text-slate-900">360° Seamless Etching</p>
              <p className="text-[11px] text-slate-500">Permanent micron-level marking on stainless steel tumblers & electronics.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
