"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Flame,
  Sparkles,
  Zap,
  TrendingDown,
  Phone,
  CheckCircle2,
  ChevronRight,
  Factory
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  // Interactive Product Showcase Switcher (Gives the Hero interactive "kick")
  const [activeTab, setActiveTab] = useState<"bhatti" | "pellets" | "stove">("bhatti");

  const productData = {
    bhatti: {
      image: "/images/hero.png",
      title: "Automated Pellet Bhatti",
      titleHindi: "ऑटोमैटिक पेलेट भट्टी",
      spec: "20,000 – 2,00,000 Kcal",
      tag: "Auto Auger Feeder",
      savings: "Save ₹35k–₹60k / Month",
      accent: "#f03e00",
    },
    pellets: {
      image: "/images/pallets.png",
      title: "Biomass Pellet Fuel",
      titleHindi: "बायोमास पेलेट्स (100% जैविक)",
      spec: "4,200+ Kcal/Kg",
      tag: "Pure Agri-Residue",
      savings: "₹150/hr vs ₹250 LPG",
      accent: "#027318",
    },
    stove: {
      image: "/images/stove.png",
      title: "Commercial Heavy Burner",
      titleHindi: "हैवी कमर्शियल बर्नर यूनिट",
      spec: "1100°C Constant Flame",
      tag: "Industrial Firing",
      savings: "Zero Black Smoke",
      accent: "#f03e00",
    },
  };

  const current = productData[activeTab];

  return (
    <section className="relative w-full bg-[#f8faf8] overflow-hidden border-b-2 border-slate-200">
      
      {/* Subtle Ambient 3D Clay Lighting Atmosphere (No Gradients on Text) */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-200/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-green-200/30 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#027318_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.035] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-14 z-10">
        
        {/* Main 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Punchy, Clear Value Proposition */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-5 text-left">
            
            {/* Top Factory Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 bg-white clay-pill shadow-xs">
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#f03e00] animate-ping" />
              <Flame className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#f03e00]" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#027318]">
                Direct Factory • Gorakhpur (U.P.)
              </span>
            </div>

            {/* Display Headline - Perfectly Balanced on Mobile (No Awkward Word Break) */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-black tracking-tight text-slate-950 leading-[1.18] sm:leading-[1.12]">
              Turning Agri Waste Into<br />
              <span className="text-[#027318]">High-Heat</span>{" "}
              <span className="text-[#f03e00]">Clean Energy</span>
            </h1>

            {/* High-Impact Value Subtitle */}
            <div className="space-y-1.5 sm:space-y-2.5 max-w-xl">
              <p className="text-xs sm:text-base text-slate-700 font-medium leading-relaxed">
                Automated biomass bhattis replacing LPG & coal —{" "}
                <strong className="text-slate-950 font-black">
                  guaranteed 40% to 50% fuel savings
                </strong>{" "}
                with zero black smoke.
              </p>

              {/* Hindi High-Impact Callout Tag */}
              <div className="clay-inset px-2.5 sm:px-3.5 py-1 sm:py-1.5 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-slate-900">
                <Zap className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#f03e00] shrink-0" />
                <span>कमर्शियल LPG व कोयले से 50% बचत • धुआं-मुक्त</span>
              </div>
            </div>

            {/* High-Impact Action CTAs: Side-by-Side on Mobile for Clean Elegance */}
            <div className="flex items-center gap-2 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="clay-btn-orange flex-1 sm:flex-initial px-4 sm:px-7 py-2.5 sm:py-3.5 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer shadow-md"
              >
                <span>Get Quotation</span>
                <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </button>

              <Link
                href="/#products"
                className="clay-btn-white flex-1 sm:flex-initial px-3.5 sm:px-6 py-2.5 sm:py-3.5 font-bold text-xs sm:text-sm flex items-center justify-center gap-1 sm:gap-2 text-slate-800 cursor-pointer shadow-xs hover:text-[#027318]"
              >
                <span>Explore</span>
                <ChevronRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-slate-400" />
              </Link>

              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/80 border border-slate-200 text-xs font-bold text-slate-800 hover:text-[#f03e00] hover:border-[#f03e00] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#f03e00]" />
                <span className="font-mono">{COMPANY_DETAILS.phone}</span>
              </a>
            </div>

            {/* 3 Quick Confidence Badges in Single Structured Row */}
            <div className="pt-2 sm:pt-3 border-t border-slate-200/80 grid grid-cols-3 gap-1.5 sm:gap-2.5 text-center">
              <div className="clay-pill bg-white px-2 py-1 sm:py-1.5 flex items-center justify-center gap-1 sm:gap-1.5 shadow-2xs">
                <Leaf className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#027318] shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-slate-800">100% Eco</span>
              </div>
              <div className="clay-pill bg-white px-2 py-1 sm:py-1.5 flex items-center justify-center gap-1 sm:gap-1.5 shadow-2xs">
                <TrendingDown className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#f03e00] shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-[#f03e00]">Save 50%</span>
              </div>
              <div className="clay-pill bg-white px-2 py-1 sm:py-1.5 flex items-center justify-center gap-1 sm:gap-1.5 shadow-2xs">
                <ShieldCheck className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#027318] shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-slate-800">&lt;1% Ash</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive 3D Clay Showcase Card (The "Kick") */}
          <div className="lg:col-span-5 relative mt-1 sm:mt-0">
            
            {/* Interactive Selector Tabs: Allows user to click & inspect systems */}
            <div className="clay-inset p-1 sm:p-1.5 mb-2 sm:mb-3 flex items-center justify-between gap-1 text-[11px] sm:text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("bhatti")}
                className={`flex-1 py-1 sm:py-1.5 px-1.5 sm:px-2 rounded-xl font-bold transition-all text-center cursor-pointer ${
                  activeTab === "bhatti"
                    ? "clay-btn-orange shadow-xs text-white"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                Auto Bhatti
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("pellets")}
                className={`flex-1 py-1 sm:py-1.5 px-1.5 sm:px-2 rounded-xl font-bold transition-all text-center cursor-pointer ${
                  activeTab === "pellets"
                    ? "clay-btn-green shadow-xs text-white"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                Pellet Fuel
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("stove")}
                className={`flex-1 py-1 sm:py-1.5 px-1.5 sm:px-2 rounded-xl font-bold transition-all text-center cursor-pointer ${
                  activeTab === "stove"
                    ? "clay-btn-orange shadow-xs text-white"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                Burner Unit
              </button>
            </div>

            {/* Main Tactile Clay Showcase Window */}
            <div className="clay-card p-2 sm:p-4 bg-white relative group overflow-hidden">
              
              {/* Product Visual Container with Smooth Transition */}
              <div className="relative w-full aspect-[16/11] sm:aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Floating 3D Floater 1: Top-Left Heat Output */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-20 clay-card px-2 sm:px-2.5 py-1 sm:py-1.5 bg-white/95 backdrop-blur-xs flex items-center gap-1.5 sm:gap-2 shadow-md">
                  <div className="w-5 sm:w-7 h-5 sm:h-7 rounded-lg sm:rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                    <Flame className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#f03e00]" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-black text-slate-900 leading-none">1100°C Flame</div>
                    <div className="text-[8px] sm:text-[9px] text-[#027318] font-bold font-mono mt-0.5 hidden sm:block">Continuous Heat</div>
                  </div>
                </div>

                {/* Floating 3D Floater 2: Top-Right Savings Metric */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-20 clay-card px-2 sm:px-2.5 py-1 sm:py-1.5 bg-white/95 backdrop-blur-xs flex items-center gap-1.5 sm:gap-2 shadow-md">
                  <div className="w-5 sm:w-7 h-5 sm:h-7 rounded-lg sm:rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                    <TrendingDown className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#027318]" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-black text-[#027318] leading-none">50% Saving</div>
                    <div className="text-[8px] sm:text-[9px] text-slate-500 font-mono mt-0.5 hidden sm:block">vs Commercial LPG</div>
                  </div>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3 z-20">
                  <div className="clay-card p-2 sm:p-2.5 bg-white/95 backdrop-blur-md flex items-center justify-between shadow-md">
                    <div>
                      <div className="text-[11px] sm:text-xs font-black text-slate-950 leading-tight">
                        {current.title}
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-slate-500 font-bold">
                        {current.titleHindi}
                      </div>
                    </div>
                    <span className="clay-pill text-[9px] sm:text-[10px] font-mono font-bold text-[#027318] bg-green-50 px-2 sm:px-2.5 py-0.5 border border-green-200 shrink-0">
                      {current.spec}
                    </span>
                  </div>
                </div>

              </div>

              {/* Bottom Quick Spec Bar */}
              <div className="mt-2 sm:mt-2.5 p-1.5 sm:p-2 rounded-xl clay-inset flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#f03e00] animate-pulse" />
                  <span className="font-bold text-slate-900 text-[10px] sm:text-[11px]">Factory Tested</span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#f03e00]">
                  {current.savings}
                </span>
              </div>

            </div>

            {/* Bottom-Left Plant Trust Badge */}
            <div className="absolute -bottom-3 -left-3 hidden sm:flex z-30">
              <div className="clay-card p-2 bg-white flex items-center gap-2 shadow-md">
                <div className="w-7 h-7 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                  <Factory className="w-3.5 h-3.5 text-[#f03e00]" />
                </div>
                <div className="text-left pr-1">
                  <div className="text-[10px] font-black text-slate-950 leading-tight">Gorakhpur Plant</div>
                  <div className="text-[9px] text-slate-500">Live Firing Demos</div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* 4-METRIC HIGH-IMPACT CLAY TICKER STRIP (Instant Trust & Kick) */}
        <div className="mt-6 sm:mt-10 clay-card p-3 sm:p-5 bg-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            
            <div className="p-1 sm:p-2 space-y-0.5">
              <div className="text-lg sm:text-2xl font-black text-[#f03e00] font-mono">
                ₹150 / hr
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Pellet Running Cost</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">vs ₹250/hr LPG Cylinder</div>
            </div>

            <div className="p-1 sm:p-2 space-y-0.5 pt-2 sm:pt-0">
              <div className="text-lg sm:text-2xl font-black text-[#027318] font-mono">
                40% – 50%
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Direct Monthly Saving</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">₹30k to ₹70k / Month</div>
            </div>

            <div className="p-1 sm:p-2 space-y-0.5 pt-2 md:pt-0">
              <div className="text-lg sm:text-2xl font-black text-slate-950 font-mono">
                1100°C
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Regulated Flame</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">Even Bhatti Temp</div>
            </div>

            <div className="p-1 sm:p-2 space-y-0.5 pt-2 md:pt-0">
              <div className="text-lg sm:text-2xl font-black text-[#027318] font-mono">
                &lt; 1% Ash
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Zero Black Smoke</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">100% Clean Cooking</div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
