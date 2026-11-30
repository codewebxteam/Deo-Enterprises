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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14 z-10">
        
        {/* Main 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Punchy, Clear Value Proposition */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-left">
            
            {/* Top Factory Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white clay-pill shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-ping" />
              <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
              <span className="text-xs font-black uppercase tracking-wider text-[#027318]">
                Direct Factory • Gorakhpur (U.P.)
              </span>
            </div>

            {/* Display Headline - Solid Contrast, Zero Text Gradients */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold tracking-tight text-slate-950 leading-[1.12]">
              Turning Agri-Waste Into<br />
              <span className="text-[#027318]">High-Heat</span>{" "}
              <span className="text-[#f03e00]">Clean Energy</span>
            </h1>

            {/* High-Impact Value Subtitle */}
            <div className="space-y-2.5 max-w-xl">
              <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                Automated biomass bhattis replacing high-cost LPG & dirty coal —{" "}
                <strong className="text-slate-950 font-black">
                  guaranteed 40% to 50% fuel cost savings
                </strong>{" "}
                with zero black smoke.
              </p>

              {/* Hindi High-Impact Callout Tag */}
              <div className="clay-inset px-3.5 py-2 inline-flex items-center gap-2 text-xs font-bold text-slate-900">
                <Zap className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                <span>कोयले और कमर्शियल LPG से 50% तक मासिक बचत • 100% धुआं-मुक्त</span>
              </div>
            </div>

            {/* High-Impact Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="clay-btn-orange px-7 py-3.5 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Get Factory Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/#products"
                className="clay-btn-white px-6 py-3.5 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 text-slate-800 cursor-pointer shadow-xs hover:text-[#027318]"
              >
                <span>Explore Products</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/80 border border-slate-200 text-xs font-bold text-slate-800 hover:text-[#f03e00] hover:border-[#f03e00] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#f03e00]" />
                <span className="font-mono">{COMPANY_DETAILS.phone}</span>
              </a>
            </div>

            {/* 3 Quick Confidence Badges */}
            <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-2.5 text-xs text-slate-700 font-bold">
              <div className="clay-pill bg-white px-3 py-1 flex items-center gap-1.5 shadow-2xs">
                <Leaf className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                <span>100% Carbon Neutral</span>
              </div>
              <div className="clay-pill bg-white px-3 py-1 flex items-center gap-1.5 shadow-2xs">
                <TrendingDown className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                <span>Save ~₹42k / Month</span>
              </div>
              <div className="clay-pill bg-white px-3 py-1 flex items-center gap-1.5 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                <span>&lt;1% Near Zero Ash</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive 3D Clay Showcase Card (The "Kick") */}
          <div className="lg:col-span-5 relative">
            
            {/* Interactive Selector Tabs: Allows user to click & inspect systems */}
            <div className="clay-inset p-1.5 mb-3 flex items-center justify-between gap-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("bhatti")}
                className={`flex-1 py-1.5 px-2 rounded-xl font-bold transition-all text-center cursor-pointer ${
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
                className={`flex-1 py-1.5 px-2 rounded-xl font-bold transition-all text-center cursor-pointer ${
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
                className={`flex-1 py-1.5 px-2 rounded-xl font-bold transition-all text-center cursor-pointer ${
                  activeTab === "stove"
                    ? "clay-btn-orange shadow-xs text-white"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                Burner Unit
              </button>
            </div>

            {/* Main Tactile Clay Showcase Window */}
            <div className="clay-card p-3 sm:p-4 bg-white relative group overflow-hidden">
              
              {/* Product Visual Container with Smooth Transition */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Floating 3D Floater 1: Top-Left Heat Output */}
                <div className="absolute top-3 left-3 z-20 clay-card px-2.5 py-1.5 bg-white/95 backdrop-blur-xs flex items-center gap-2 shadow-md">
                  <div className="w-7 h-7 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                    <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-slate-900 leading-none">1100°C Flame</div>
                    <div className="text-[9px] text-[#027318] font-bold font-mono mt-0.5">Continuous Heat</div>
                  </div>
                </div>

                {/* Floating 3D Floater 2: Top-Right Savings Metric */}
                <div className="absolute top-3 right-3 z-20 clay-card px-2.5 py-1.5 bg-white/95 backdrop-blur-xs flex items-center gap-2 shadow-md">
                  <div className="w-7 h-7 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                    <TrendingDown className="w-3.5 h-3.5 text-[#027318]" />
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-[#027318] leading-none">50% Saving</div>
                    <div className="text-[9px] text-slate-500 font-mono mt-0.5">vs Commercial LPG</div>
                  </div>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-3 left-3 right-3 z-20">
                  <div className="clay-card p-2.5 bg-white/95 backdrop-blur-md flex items-center justify-between shadow-md">
                    <div>
                      <div className="text-xs font-black text-slate-950 leading-tight">
                        {current.title}
                      </div>
                      <div className="text-[10px] text-slate-500 font-bold">
                        {current.titleHindi}
                      </div>
                    </div>
                    <span className="clay-pill text-[10px] font-mono font-bold text-[#027318] bg-green-50 px-2.5 py-0.5 border border-green-200 shrink-0">
                      {current.spec}
                    </span>
                  </div>
                </div>

              </div>

              {/* Bottom Quick Spec Bar */}
              <div className="mt-2.5 p-2 rounded-xl clay-inset flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse" />
                  <span className="font-bold text-slate-900 text-[11px]">Factory Tested</span>
                </div>
                <span className="text-[11px] font-bold text-[#f03e00]">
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
        <div className="mt-8 sm:mt-10 clay-card p-4 sm:p-5 bg-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            
            <div className="p-2 space-y-0.5">
              <div className="text-xl sm:text-2xl font-black text-[#f03e00] font-mono">
                ₹150 / hr
              </div>
              <div className="text-xs font-bold text-slate-900">Pellet Running Cost</div>
              <div className="text-[11px] text-slate-500">vs ₹250/hr LPG Cylinder</div>
            </div>

            <div className="p-2 space-y-0.5 pt-3 md:pt-2">
              <div className="text-xl sm:text-2xl font-black text-[#027318] font-mono">
                40% – 50%
              </div>
              <div className="text-xs font-bold text-slate-900">Direct Monthly Saving</div>
              <div className="text-[11px] text-slate-500">₹30k to ₹70k / Month</div>
            </div>

            <div className="p-2 space-y-0.5">
              <div className="text-xl sm:text-2xl font-black text-slate-950 font-mono">
                1100°C
              </div>
              <div className="text-xs font-bold text-slate-900">Regulated Blue-Gold Flame</div>
              <div className="text-[11px] text-slate-500">Even Bhatti Temperature</div>
            </div>

            <div className="p-2 space-y-0.5 pt-3 md:pt-2">
              <div className="text-xl sm:text-2xl font-black text-[#027318] font-mono">
                &lt; 1% Ash
              </div>
              <div className="text-xs font-bold text-slate-900">Zero Black Smoke</div>
              <div className="text-[11px] text-slate-500">100% Smoke-Free Cooking</div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
