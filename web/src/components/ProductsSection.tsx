"use client";

import React from "react";
import { Flame, CheckCircle2, Zap, ArrowRight, Package, Cpu } from "lucide-react";

interface ProductsSectionProps {
  onOpenEnquiry?: (productName?: string) => void;
}

export default function ProductsSection({ onOpenEnquiry }: ProductsSectionProps) {
  return (
    <section id="products" className="py-8 sm:py-12 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Tight, crisp, zero text gradient */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#f03e00]">
              Our Products
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Clean Fuel &amp; <span className="text-[#f03e00]">Auto Burners</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            उच्च कैलोरी बायोमास पेलेट्स एवं ऑटोमैटिक पेलेट बर्नर भट्टी — कमर्शियल एलपीजी और कोयले का 50% सस्ता विकल्प।
          </p>
        </div>

        {/* 3 High-Impact 3D Clay Cards (Clean, Visual & Actionable) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          
          {/* Card 1: Biomass Pellets Fuel */}
          <div className="clay-card p-4 sm:p-5 flex flex-col justify-between group bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.08)] rounded-3xl hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-3">
              {/* Product Photo */}
              <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center shadow-inner">
                <img
                  src="/images/pallets.png"
                  alt="Biomass Pellets Fuel"
                  className="h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                <span className="clay-pill absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-white/95 text-[#027318] shadow-xs">
                  Eco Solid Fuel
                </span>
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-xs">
                  6 mm – 10 mm Size
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-[#027318] transition leading-tight">
                  Biomass Pellets (Fuel)
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-snug">
                  100% जैविक कृषि अवशेषों से निर्मित उच्च कैलोरी सूखा ठोस ईंधन।
                </p>
              </div>

              {/* Quick High-Impact Highlights Pod */}
              <div className="clay-inset p-2.5 space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-[11px]">Calorific Value:</span>
                  <span className="font-mono font-bold text-[#027318]">3,800 – 4,500 Kcal/kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-[11px]">Ash Residue:</span>
                  <span className="font-mono font-bold text-slate-900">&lt; 1% Near Zero Ash</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-[11px]">Moisture Content:</span>
                  <span className="font-mono font-bold text-slate-900">&lt; 8% High Heat</span>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry("Biomass Pellets Fuel Order")}
                className="clay-btn-green w-full py-2.5 px-4 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs text-white"
              >
                <span>Get Fuel Quote</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>

          {/* Card 2: Biomass Pellet Burners */}
          <div className="clay-card p-4 sm:p-5 flex flex-col justify-between group bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.08)] rounded-3xl hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-3">
              {/* Product Photo */}
              <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center p-2 shadow-inner">
                <img
                  src="/images/image.png"
                  alt="Biomass Pellet Burners"
                  className="h-full w-full object-contain scale-115 group-hover:scale-120 transition-transform duration-300 drop-shadow-sm"
                  loading="lazy"
                />
                <span className="clay-pill absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-white/95 text-[#f03e00] shadow-xs">
                  Automated Bhatti
                </span>
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-xs">
                  1100°C Blue Flame
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-[#f03e00] transition leading-tight">
                  Biomass Pellet Burners
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-snug">
                  स्वचालित स्क्रू फीडर और डिजिटल थर्मोकपल तापमान नियंत्रक युक्त भट्टी।
                </p>
              </div>

              {/* Quick High-Impact Highlights Pod */}
              <div className="clay-inset p-2.5 space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-[11px]">Capacity Range:</span>
                  <span className="font-mono font-bold text-[#f03e00]">20,000 – 2,00,000 Kcal</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-[11px]">Fuel Consumption:</span>
                  <span className="font-mono font-bold text-slate-900">5 – 25 kg/hr (Auto Feed)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-[11px]">Smoke &amp; Soot:</span>
                  <span className="font-mono font-bold text-[#027318]">Zero Black Smoke</span>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry("Biomass Pellet Burner Inquiry")}
                className="clay-btn-orange w-full py-2.5 px-4 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs text-white"
              >
                <span>Get Bhatti Quote</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>

          {/* Card 3: Why Choose One Flame? Key Advantages */}
          <div className="clay-card p-4 sm:p-5 flex flex-col justify-between bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.08)] rounded-3xl hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="clay-pill px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#f03e00] bg-orange-50">
                  Why Choose One Flame?
                </span>
                <span className="w-2 h-2 rounded-full bg-[#027318] animate-pulse" />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950 leading-tight">
                  Direct Factory Benefits
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-snug">
                  रुद्रपुर प्लांट (Deo Enterprises) से सीधा निर्माण व मोहाद्दीपुर ऑफिस से लाइव सपोर्ट।
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-800 font-semibold">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>100% Eco-Friendly Renewable Solid Fuel</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>40% to 50% Direct Fuel Cost Reduction</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>Automated Screw Feeder &amp; Temp Sensor</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>Doorstep Pellet Delivery Across UP &amp; Bihar</span>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry("Factory Consultation Booking")}
                className="clay-btn-orange w-full py-2.5 px-4 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs text-white"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
