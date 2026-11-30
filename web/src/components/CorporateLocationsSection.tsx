"use client";

import React, { useState } from "react";
import {
  Building2,
  Factory,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  ArrowRight,
  Flame,
  CheckCircle2,
  Sparkles,
  Layers,
  Truck,
  Zap,
  ExternalLink,
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface CorporateLocationsSectionProps {
  onOpenEnquiry?: (context?: string) => void;
}

export default function CorporateLocationsSection({
  onOpenEnquiry,
}: CorporateLocationsSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | "office" | "plant">("all");

  return (
    <section id="locations" className="py-12 sm:py-16 bg-[#f8faf8] border-b-2 border-slate-200 relative overflow-hidden">
      
      {/* Subtle Background Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 relative z-10">
        
        {/* 1. Header with Modern Cleantech Badge */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white clay-pill shadow-xs border border-slate-200">
            <Factory className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-slate-800">
              Dual-Hub Infrastructure • Gorakhpur &amp; Rudrapur
            </span>
            <Building2 className="w-3.5 h-3.5 text-[#f03e00]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            From Production Plant to <span className="text-[#f03e00]">Commercial Kitchen</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            <strong>Deo Enterprises</strong> की मजबूत मैन्युफैक्चरिंग क्षमता और <strong>One Flame</strong> का आधुनिक कॉर्पोरेट ऑपरेशन्स केंद्र मिलकर पूर्वांचल को स्वच्छ, सस्ती और निरंतर बायोमास एनर्जी प्रदान करते हैं।
          </p>

          {/* Interactive Filter Pills */}
          <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-full shadow-xs gap-1 mt-2">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                activeTab === "all"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Both Hubs View
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("office")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === "office"
                  ? "bg-[#f03e00] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#f03e00]"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>One Flame Office</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("plant")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === "plant"
                  ? "bg-[#027318] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#027318]"
              }`}
            >
              <Factory className="w-3.5 h-3.5" />
              <span>Deo Enterprises Plant</span>
            </button>
          </div>
        </div>

        {/* 2. DUAL-HUB INTERACTIVE SHOWCASE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* ======================================================== */}
          {/* HUB 1: ONE FLAME BRAND OPERATIONS (MOHADDIPUR, GORAKHPUR) */}
          {/* ======================================================== */}
          {(activeTab === "all" || activeTab === "office") && (
            <div className={`clay-card p-0 bg-white border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-[0_16px_36px_rgba(15,23,42,0.08)] relative overflow-hidden group hover:shadow-xl transition-all duration-300 ${activeTab === "office" ? "lg:col-span-2 max-w-3xl mx-auto w-full" : ""}`}>
              
              {/* Card Top Visual Banner with Official Machine Visual */}
              <div className="relative h-44 sm:h-52 w-full bg-slate-900 overflow-hidden">
                <img
                  src="/images/stove.png"
                  alt="One Flame Commercial Burner Bhatti in Kitchen"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Visual Gradient Shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Top Corner Floating Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/20 text-[#f03e00] text-[10px] sm:text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Commercial Energy Venture</span>
                </div>

                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] sm:text-xs font-mono font-bold">
                  Gorakhpur City
                </div>

                {/* Overlaid Logo and Identity inside Banner */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                  <div className="w-16 sm:w-20 h-12 sm:h-14 rounded-2xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-md">
                    <img
                      src="/images/logo.png"
                      alt="One Flame Official Brand Logo"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="text-left text-white">
                    <h3 className="text-xl sm:text-2xl font-black leading-tight flex items-center gap-2">
                      <span>ONE FLAME</span>
                      <span className="text-[10px] font-bold text-orange-200 bg-orange-600/60 px-2 py-0.5 rounded-full border border-orange-400/40">
                        Operating Office
                      </span>
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                      Brand Operations, Experience Center &amp; Sales Hub
                    </p>
                  </div>
                </div>

              </div>

              {/* Card Body Content */}
              <div className="p-5 sm:p-7 space-y-4 text-left flex-1 flex flex-col justify-between">
                
                <div className="space-y-4">
                  
                  {/* Physical Address Pod */}
                  <div className="clay-inset p-3.5 rounded-2xl space-y-2 bg-slate-50 border border-slate-200">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center shrink-0 text-[#f03e00]">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                          Ground Floor, V.K. Tower, Mohaddipur
                        </p>
                        <p className="text-[11px] text-slate-600 font-medium">
                          Gorakhpur, Uttar Pradesh – 273008
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/90 text-[11px] text-slate-700">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
                      </span>
                      <a
                        href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                        className="font-mono font-bold text-[#f03e00] hover:underline flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3 text-[#f03e00]" />
                        <span>{COMPANY_DETAILS.phone}</span>
                      </a>
                    </div>
                  </div>

                  {/* Operational Capabilities */}
                  <div className="space-y-2">
                    <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-500">
                      Services &amp; Operations Handled Here:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                        <span>Live Burner Demo Booking</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                        <span>Commercial Fuel Savings Audit</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                        <span>Direct Quotation &amp; Invoicing</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                        <span>24/7 Technician Support</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Bottom CTA Row */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                    className="clay-btn-orange px-5 py-2.5 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs text-white"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Mohaddipur Office</span>
                  </a>

                  <a
                    href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello One Flame, I want to visit your Mohaddipur office for a burner discussion.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="clay-btn-white px-4 py-2.5 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>WhatsApp Direct</span>
                    <ArrowRight className="w-3 h-3 text-[#f03e00]" />
                  </a>
                </div>

              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* HUB 2: DEO ENTERPRISES PRODUCTION PLANT (RUDRAPUR, U.P.)  */}
          {/* ======================================================== */}
          {(activeTab === "all" || activeTab === "plant") && (
            <div className={`clay-card p-0 bg-white border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-[0_16px_36px_rgba(15,23,42,0.08)] relative overflow-hidden group hover:shadow-xl transition-all duration-300 ${activeTab === "plant" ? "lg:col-span-2 max-w-3xl mx-auto w-full" : ""}`}>
              
              {/* Card Top Visual Banner with Genuine Biomass Pellets Photo */}
              <div className="relative h-44 sm:h-52 w-full bg-slate-900 overflow-hidden">
                <img
                  src="/images/pallets.png"
                  alt="Deo Enterprises High Density Biomass Pellet Production"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Visual Gradient Shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Top Corner Floating Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/20 text-[#027318] text-[10px] sm:text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <Factory className="w-3.5 h-3.5" />
                  <span>Pellet Manufacturing Plant</span>
                </div>

                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-400/30 text-emerald-300 text-[10px] sm:text-xs font-mono font-bold">
                  Parent Company
                </div>

                {/* Overlaid Logo and Identity inside Banner */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                  <div className="w-16 sm:w-20 h-12 sm:h-14 rounded-2xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-md">
                    <img
                      src="/images/deo-enterprise-logo.png"
                      alt="Deo Enterprise Official Logo"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="text-left text-white">
                    <h3 className="text-xl sm:text-2xl font-black leading-tight flex items-center gap-2">
                      <span>DEO ENTERPRISES</span>
                      <span className="text-[10px] font-bold text-emerald-200 bg-emerald-700/60 px-2 py-0.5 rounded-full border border-emerald-400/40">
                        Production Unit
                      </span>
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                      High-Capacity Biomass Pellet Plant &amp; Engineering Depot
                    </p>
                  </div>
                </div>

              </div>

              {/* Card Body Content */}
              <div className="p-5 sm:p-7 space-y-4 text-left flex-1 flex flex-col justify-between">
                
                <div className="space-y-4">
                  
                  {/* Physical Address Pod */}
                  <div className="clay-inset p-3.5 rounded-2xl space-y-2 bg-slate-50 border border-slate-200">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-green-100/80 border border-green-200 flex items-center justify-center shrink-0 text-[#027318]">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                          Kushmahi (Near Cement Factory)
                        </p>
                        <p className="text-[11px] text-slate-600 font-medium">
                          Rudrapur, Uttar Pradesh
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/90 text-[11px] text-slate-700">
                      <span className="flex items-center gap-1 font-medium text-[#027318]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#027318]" />
                        <span>Daily Bulk Pellet Production</span>
                      </span>
                      <span className="font-mono text-slate-500 font-bold">
                        Rudrapur Industrial Zone
                      </span>
                    </div>
                  </div>

                  {/* Production Capabilities */}
                  <div className="space-y-2">
                    <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-500">
                      Engineering &amp; Production Capabilities:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                        <span>Parali &amp; Agro Waste Pelletization</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                        <span>Standardized 8mm – 10mm Eco Pellets</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                        <span>Burner Assembly &amp; Firing Testing</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                        <span>Central Bulk Dispatch Depot</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Bottom CTA Row */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry && onOpenEnquiry("Plant Visit & Firing Trial: Kushmahi Rudrapur")}
                    className="clay-btn-orange px-5 py-2.5 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs text-white"
                  >
                    <Factory className="w-3.5 h-3.5" />
                    <span>Schedule Plant Visit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenEnquiry && onOpenEnquiry("Bulk Biomass Pellet Supply Quote: Deo Enterprises")}
                    className="clay-btn-white px-4 py-2.5 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Bulk Pellet Inquiry</span>
                    <ArrowRight className="w-3 h-3 text-[#027318]" />
                  </button>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* 3. "FROM SEED TO STEAM" — INTERCONNECTED SUPPLY PIPELINE CIRCUIT */}
        <div className="clay-card p-5 sm:p-6 bg-white border border-slate-200/90 rounded-3xl shadow-xs">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5 text-left">
              <span className="w-9 h-9 rounded-2xl bg-[#027318] text-white flex items-center justify-center font-bold shadow-xs">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <h4 className="font-extrabold text-sm sm:text-base text-slate-950">
                  How Deo Enterprises &amp; One Flame Power Your Kitchen
                </h4>
                <p className="text-xs text-slate-600 font-medium">
                  कच्चे कृषि अवशेषों से लेकर 1100°C की धुएं-मुक्त कुकिंग लौ तक का पूरा सफर।
                </p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#027318] border border-emerald-200 text-xs font-mono font-bold">
              100% In-House Clean Cleantech
            </span>
          </div>

          {/* 4 Connected Pipeline Stages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
            
            {/* Step 1 */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-left relative group hover:bg-white transition">
              <span className="text-[10px] font-mono font-black text-[#027318] bg-emerald-100/80 px-2 py-0.5 rounded-md">
                STEP 01 • RUDRAPUR
              </span>
              <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-2">
                Agro Waste Pelletization
              </p>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                Deo Enterprises प्लांट में पराली व कृषि कचरे को 200 bar प्रेशर पर दबाकर हाई-डेंसिटी पेलेट्स तैयार होते हैं।
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-left relative group hover:bg-white transition">
              <span className="text-[10px] font-mono font-black text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-md">
                STEP 02 • TESTING
              </span>
              <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-2">
                Moisture &amp; Quality Check
              </p>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                &lt;10% नमी और 4200+ Kcal/kg की कैलोरीफिक वैल्यू का सख्त लैब सर्टिफिकेशन ताकि भट्टी में 1% से कम राख बने।
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-left relative group hover:bg-white transition">
              <span className="text-[10px] font-mono font-black text-[#f03e00] bg-orange-100/80 px-2 py-0.5 rounded-md">
                STEP 03 • MOHADDIPUR
              </span>
              <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-2">
                Customer Demo &amp; Sizing
              </p>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                One Flame ऑफिस से आपकी कढ़ाई/भट्टी के आकार अनुसार सही बर्नर मॉडल का चयन व लाइव डेमो उपलब्ध कराया जाता है।
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-left relative group hover:bg-white transition">
              <span className="text-[10px] font-mono font-black text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                STEP 04 • KITCHEN FIRING
              </span>
              <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-2">
                50% Fuel Saving Firing
              </p>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                आपके प्रतिष्ठान पर ऑन-साइट इंस्टालेशन और बिना काले धुएं की 1100°C स्थिर कुकिंग लौ के साथ मासिक ₹25,000+ बचत।
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
