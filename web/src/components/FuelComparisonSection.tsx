"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, ShieldCheck, XCircle, CheckCircle2, TrendingDown, Sparkles, Zap, Award, Gauge } from "lucide-react";

export default function FuelComparisonSection() {
  const [activeTab, setActiveTab] = useState<"visual" | "detailed">("visual");

  const comparisonTiles = [
    {
      title: "Hourly Fuel Expense",
      titleHindi: "प्रति घंटा ईंधन लागत",
      conventionalVal: "₹250 / hr",
      conventionalPct: 100,
      biomassVal: "₹150 / hr",
      biomassPct: 60,
      savingText: "Save ₹100/hr (40% Direct Cash)",
      icon: Zap,
    },
    {
      title: "Ash & Waste Residue",
      titleHindi: "राख और अपशिष्ट की मात्रा",
      conventionalVal: "25% – 35% Ash",
      conventionalPct: 85,
      biomassVal: "< 1% Clean Ash",
      biomassPct: 8,
      savingText: "97% Cleaner & Smoke-Free",
      icon: Award,
    },
    {
      title: "Kitchen Smoke & Soot",
      titleHindi: "धुआं और बर्तन का कालापन",
      conventionalVal: "Heavy Black Soot",
      conventionalPct: 95,
      biomassVal: "Zero Smoke (Blue Flame)",
      biomassPct: 5,
      savingText: "100% Eco-Friendly Clean Air",
      icon: Flame,
    },
    {
      title: "Heat & Temp Regulation",
      titleHindi: "तापमान और आंच का नियंत्रण",
      conventionalVal: "Manual Guesswork",
      conventionalPct: 75,
      biomassVal: "Digital Sensor (0–800°C)",
      biomassPct: 15,
      savingText: "Zero Product Burning",
      icon: Gauge,
    },
  ];

  return (
    <section id="comparison" className="py-16 sm:py-24 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Generous Breathing Room */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white clay-pill shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f03e00] animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">
              ONE FLAME Economics • 40% to 50% Cost Reduction
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Commercial Fuel Comparison:<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#027318] via-[#fd7b02] to-[#f03e00]">
              Smart Choice for High Profits
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            पारंपरिक कोयले और महंगे कमर्शियल गैस का खर्च आधा करें — One Flame बायोमास तकनीक से मासिक ₹25,000+ की सीधी बचत और स्वच्छ वातावरण पाएं।
          </p>
        </div>

        {/* 1. SIDE-BY-SIDE CLAY COMPARISON CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-12 sm:mb-16">
          
          {/* LEFT: Conventional Fuel Card (Soft Red-Toned Clay) */}
          <div className="lg:col-span-5 clay-card p-6 sm:p-8 bg-gradient-to-b from-[#fff8f8] to-white border border-red-200/80 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-red-100">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  Conventional Cooking Fuels
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-red-100 text-red-700 clay-pill">
                  High Expense ⚠️
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">Commercial LPG & Raw Coal</h3>
                <p className="text-xs text-slate-500 mt-0.5">कमर्शियल गैस सिलेंडर एवं स्टीम कोयला</p>
              </div>

              {/* Clay Visual Expense Meter */}
              <div className="clay-inset p-5 rounded-2xl space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-600">Hourly Operating Expense:</span>
                  <div className="text-3xl font-black text-red-600 font-mono">
                    ₹250 <span className="text-xs font-semibold text-slate-500">/ hr</span>
                  </div>
                </div>

                {/* Visual Clay Bar at 100% */}
                <div className="space-y-1">
                  <div className="clay-meter-track w-full h-3.5 p-0.5">
                    <div className="clay-meter-fill-red h-full w-full"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-red-600">
                    <span>Baseline Cost (Highest Rate)</span>
                    <span>100% Expense</span>
                  </div>
                </div>
              </div>

              {/* 3 Graphical Pain Point Cards (Clean & Tangible) */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                  <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 font-bold">
                    ✕
                  </div>
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-bold">Frequent Price Hikes</strong>
                    <span className="text-slate-500 text-[11px]">Commercial LPG cylinders fluctuate unpredictably.</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                  <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 font-bold">
                    ✕
                  </div>
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-bold">Heavy Black Ash (30%)</strong>
                    <span className="text-slate-500 text-[11px]">Stained pots, messy shoveling, and toxic kitchen smoke.</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                  <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 font-bold">
                    ✕
                  </div>
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-bold">Uneven Heat & Burn Risk</strong>
                    <span className="text-slate-500 text-[11px]">Manual bhatti flare-ups often spoil sweets & namkeen.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Total Monthly Conventional Expense Pill */}
            <div className="clay-inset p-3.5 text-center">
              <span className="text-xs font-medium text-slate-600">
                Total Monthly Cost: <strong className="text-red-600 font-mono font-bold text-sm">₹52,000 – ₹75,000</strong>
              </span>
            </div>
          </div>

          {/* MIDDLE: 3D CLAY SPHERE "VS" */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center py-2 lg:py-0">
            <div className="flex items-center gap-4 lg:flex-col">
              <div className="h-0.5 w-12 lg:h-16 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#f03e00]/40 to-transparent" />
              <div className="clay-sphere w-16 h-16 bg-gradient-to-br from-[#f03e00] to-[#fd7b02] text-white font-display font-black text-lg flex items-center justify-center shadow-lg shrink-0">
                VS
              </div>
              <div className="h-0.5 w-12 lg:h-16 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#f03e00]/40 to-transparent" />
            </div>
          </div>

          {/* RIGHT: ONE FLAME Ecosystem (The 3D Clay Winner) */}
          <div className="lg:col-span-5 clay-card p-6 sm:p-8 bg-gradient-to-b from-[#fffaf4] via-white to-[#f4fbf5] border-2 border-orange-200/90 relative flex flex-col justify-between space-y-6">
            
            {/* 3D Floating Top Winner Badge */}
            <div className="absolute -top-3.5 right-6 clay-btn-orange px-4 py-1 text-xs font-black uppercase tracking-wider shadow-md">
              ★ 40%-50% Savings Winner
            </div>

            <div className="space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-orange-100">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#f03e00] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f03e00] animate-ping" />
                  ONE FLAME Ecosystem
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-green-50 text-[#027318] border border-green-200 clay-pill">
                  Maximum ROI 🌿
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-950">One Flame Burner + Pellets</h3>
                <p className="text-xs text-[#027318] font-bold mt-0.5">ऑटोमैटिक बायोमास बर्नर एवं निरंतर पेलेट आपूर्ति</p>
              </div>

              {/* Clay Visual Expense Meter */}
              <div className="clay-inset p-5 rounded-2xl space-y-3 bg-orange-50/40">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-700">Hourly Operating Expense:</span>
                  <div className="text-3xl font-black text-[#027318] font-mono">
                    ₹150 <span className="text-xs font-semibold text-slate-500">/ hr</span>
                  </div>
                </div>

                {/* Visual Clay Bar at 60% with instant saving highlight */}
                <div className="space-y-1">
                  <div className="clay-meter-track w-full h-3.5 p-0.5">
                    <div className="clay-meter-fill-green h-full w-[60%]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-black">
                    <span className="text-[#027318]">Cut to 60% of Coal / LPG Cost</span>
                    <span className="text-[#f03e00]">Save 40% Guaranteed!</span>
                  </div>
                </div>
              </div>

              {/* 3 Graphical Advantage Cards */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-green-200/80 shadow-2xs">
                  <div className="w-8 h-8 rounded-xl bg-green-50 text-[#027318] flex items-center justify-center shrink-0 font-black">
                    ✓
                  </div>
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-bold">Stable Direct Plant Price</strong>
                    <span className="text-slate-600 text-[11px]">Guaranteed supply at ₹13–₹15/kg directly from Gorakhpur.</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-green-200/80 shadow-2xs">
                  <div className="w-8 h-8 rounded-xl bg-green-50 text-[#027318] flex items-center justify-center shrink-0 font-black">
                    ✓
                  </div>
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-bold">100% Smokeless Blue Flame</strong>
                    <span className="text-slate-600 text-[11px]">&lt;1% minimal ash, spotless utensils, clean healthy kitchen.</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-green-200/80 shadow-2xs">
                  <div className="w-8 h-8 rounded-xl bg-green-50 text-[#027318] flex items-center justify-center shrink-0 font-black">
                    ✓
                  </div>
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-bold">Automated Auger Feeder & Digital Sensor</strong>
                    <span className="text-slate-600 text-[11px]">Exact heat maintenance without manual labor. Recovers cost in 3–5 months!</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Total Monthly One Flame Cost Pill */}
            <div className="clay-inset p-3.5 text-center bg-orange-50/50">
              <span className="text-xs font-bold text-slate-800">
                Total Monthly Cost: <strong className="text-[#027318] font-mono font-black text-sm">₹31,000 – ₹42,000</strong>
                <span className="text-[#f03e00] font-black ml-1.5">(Save ₹25,000+/mo)</span>
              </span>
            </div>
          </div>

        </div>

        {/* 2. VISUAL GRAPHICAL METRIC TILES (Claymorphic Graphical Cards) */}
        <div className="mb-12">
          <div className="text-center mb-6">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              Visual Metric Breakdown • तुलनात्मक ग्राफिकल चार्ट
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {comparisonTiles.map((tile, i) => {
              const Icon = tile.icon;
              return (
                <div
                  key={i}
                  className="clay-card clay-card-hover p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#f03e00] border border-orange-200 flex items-center justify-center shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#027318] bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                        {tile.savingText}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-950 leading-snug">{tile.title}</h4>
                      <p className="text-[11px] font-bold text-[#f03e00] mt-0.5">{tile.titleHindi}</p>
                    </div>

                    {/* Dual Visual Meters inside Clay Inset */}
                    <div className="clay-inset p-3 rounded-xl space-y-2">
                      {/* Conventional Bar */}
                      <div>
                        <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                          <span>Coal / LPG</span>
                          <span className="text-red-600 font-mono">{tile.conventionalVal}</span>
                        </div>
                        <div className="clay-meter-track w-full h-2 p-0.5">
                          <div
                            className="clay-meter-fill-red h-full"
                            style={{ width: `${tile.conventionalPct}%` }}
                          />
                        </div>
                      </div>

                      {/* One Flame Bar */}
                      <div>
                        <div className="flex justify-between text-[11px] font-bold text-slate-900 mb-1">
                          <span className="text-[#027318]">One Flame</span>
                          <span className="text-[#027318] font-mono">{tile.biomassVal}</span>
                        </div>
                        <div className="clay-meter-track w-full h-2 p-0.5">
                          <div
                            className="clay-meter-fill-green h-full"
                            style={{ width: `${tile.biomassPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-center text-[11px] font-bold text-[#027318]">
                    ✓ Verified Plant Field Data
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. TACTILE CLAY ACTION BANNER */}
        <div className="clay-card p-6 sm:p-8 bg-gradient-to-r from-orange-50/70 via-white to-green-50/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f03e00] to-[#fd7b02] text-white flex items-center justify-center font-black shadow-md shrink-0">
              <TrendingDown className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-black text-slate-950">
                Want to calculate your exact monthly fuel savings?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                Use our interactive savings calculator with your daily kitchen hours and fuel rate.
              </p>
            </div>
          </div>

          <Link
            href="/#calculator"
            className="clay-btn-orange px-8 py-3.5 text-xs sm:text-sm font-black flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Launch Live Calculator</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}