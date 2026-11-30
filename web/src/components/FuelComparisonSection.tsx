"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, ShieldCheck, XCircle, CheckCircle2, TrendingDown, Sparkles } from "lucide-react";

export default function FuelComparisonSection() {
  const comparisonMetrics = [
    {
      metric: "Hourly Operational Cost",
      metricHindi: "प्रति घंटा ईंधन खर्च",
      conventional: "₹250 / Hour",
      biomass: "₹150 / Hour",
      diff: "Save ₹100/hr (40% Cheaper)",
      conventionalBad: true
    },
    {
      metric: "Ash & Waste Residue",
      metricHindi: "राख और अपशिष्ट",
      conventional: "25% to 35% Heavy Ash",
      biomass: "< 1% Clean Residue",
      diff: "97% Less Waste",
      conventionalBad: true
    },
    {
      metric: "Smoke & Carbon Emission",
      metricHindi: "धुआं एवं प्रदूषण",
      conventional: "Heavy Black Soot & Fumes",
      biomass: "Zero Smoke & Odorless",
      diff: "100% Eco-Friendly",
      conventionalBad: true
    },
    {
      metric: "Heat Regulation",
      metricHindi: "तापमान नियंत्रण",
      conventional: "Manual & Highly Fluctuating",
      biomass: "Digital Auto Microprocessor",
      diff: "Constant Oil / Oven Temp",
      conventionalBad: true
    }
  ];

  return (
    <section id="comparison" className="py-10 sm:py-16 bg-slate-50/70 border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#f03e00] border-2 border-orange-200 shadow-2xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span>ONE FLAME Economics • 40% to 50% Cost Reduction</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Commercial Fuel Comparison: Smart Choice for High Profits
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            पारंपरिक कोयले और कमर्शियल LPG गैस की तुलना में One Flame बायोमास तकनीक से हर महीने भारी बचत और स्वच्छ वातावरण पाएं।
          </p>
        </div>

        {/* Main Comparison Container (Clean Light Mode) */}
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-4 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
          
          {/* Side by Side Comparison Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch relative z-10">
            
            {/* Left Box: Conventional Fuel (LPG / Raw Coal) */}
            <div className="lg:col-span-5 rounded-2xl bg-red-50/30 border-2 border-red-200 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b-2 border-red-100">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    Conventional Fuels
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 border border-red-200">
                    High Expense
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">Commercial LPG / Steam Coal</h3>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">कमर्शियल गैस सिलेंडर एवं कच्चा कोयला</p>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-xl bg-white border-2 border-red-200 text-center shadow-2xs">
                  <span className="text-xs text-slate-500 block font-medium">Average Commercial Operating Cost</span>
                  <div className="text-3xl sm:text-4xl font-black text-red-600 font-mono tracking-tight mt-1">
                    ₹250 <span className="text-sm font-normal text-slate-600">/ Hour</span>
                  </div>
                  <span className="text-[11px] text-red-600 block mt-1 font-semibold">
                    (₹2,000+ daily for 8 hours operation)
                  </span>
                </div>

                {/* Pain Points List */}
                <ul className="space-y-2.5 text-xs text-slate-700 pt-1">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong>Continuous Gas Price Hikes:</strong> Commercial cylinder rates fluctuate frequently.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong>Black Carbon & Soot:</strong> Kitchen walls, cookware, and worker health suffer.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong>Heavy Coal Handling:</strong> Manual shoveling, sparks, and high ash disposal cost.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span><strong>Safety Hazards:</strong> Open bhatti flare-ups and LPG leakage risks.</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-white border-2 border-red-200 text-center shadow-2xs">
                <span className="text-xs font-semibold text-slate-800">
                  Total Monthly Cost: <strong className="text-red-600 font-mono font-bold">₹52,000 – ₹75,000</strong>
                </span>
              </div>
            </div>

            {/* Middle VS Pill */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center py-2 lg:py-0">
              <div className="flex items-center gap-3 lg:flex-col">
                <div className="h-0.5 w-12 lg:h-12 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#f03e00] to-transparent" />
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-black text-sm flex items-center justify-center shadow-md shrink-0 border-2 border-white">
                  VS
                </div>
                <div className="h-0.5 w-12 lg:h-12 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#f03e00] to-transparent" />
              </div>
            </div>

            {/* Right Box: ONE FLAME Automated Biomass Pellets */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-orange-50/40 via-white to-green-50/30 border-2 border-[#fd7b02] p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm relative">
              
              {/* Highlight Badge */}
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
                ★ 40%-50% Savings Winner
              </div>

              <div>
                <div className="flex items-center justify-between pb-3 border-b-2 border-orange-100">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#f03e00] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-ping" />
                    ONE FLAME Ecosystem
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-[#027318] border border-green-200">
                    Maximum ROI
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-black text-slate-950">One Flame Burner + Pellets</h3>
                  <p className="text-xs text-[#027318] mt-0.5 font-bold">ऑटोमैटिक बायोमास बर्नर एवं उच्च गुणवत्ता पेलेट्स</p>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-xl bg-white border-2 border-orange-200 text-center shadow-2xs relative overflow-hidden">
                  <span className="text-xs text-slate-500 block font-medium">Standard Commercial Operating Cost</span>
                  <div className="text-3xl sm:text-4xl font-black text-[#f03e00] font-mono tracking-tight mt-1">
                    ₹150 <span className="text-sm font-normal text-slate-600">/ Hour</span>
                  </div>
                  <span className="text-[11px] text-[#027318] block mt-1 font-bold">
                    (Save ₹800+ daily / ₹20,000+ to ₹35,000+ monthly)
                  </span>
                </div>

                {/* Benefits List */}
                <ul className="space-y-2.5 text-xs text-slate-800 font-semibold pt-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                    <span><strong>Predictable Fuel Rate:</strong> Stable recurring supply at ₹13–₹15/kg directly from Gorakhpur.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                    <span><strong>Zero Smoke & Odor:</strong> Clean, blue-tipped high flame with zero soot on pots.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                    <span><strong>Auto Screw Feeding:</strong> Automated microcontroller feeds exact pellets per temperature need.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                    <span><strong>Rapid Payback:</strong> Entire burner setup cost is recovered within just 3 to 5 months!</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-white border-2 border-orange-200 text-center shadow-2xs">
                <span className="text-xs font-bold text-slate-800">
                  Total Monthly Cost: <strong className="text-[#f03e00] font-mono font-black">₹31,000 – ₹42,000</strong>
                </span>
              </div>
            </div>

          </div>

          {/* Detailed Metric Rows Breakdown */}
          <div className="mt-8 pt-6 border-t-2 border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 text-center sm:text-left">
              Direct Technical & Operational Comparison
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {comparisonMetrics.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-slate-900 block">{item.metric}</span>
                  <span className="text-[11px] text-slate-500 block -mt-1">{item.metricHindi}</span>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
                    <span className="text-red-600 font-mono font-semibold">{item.conventional}</span>
                    <span className="text-slate-400 text-[10px]">vs</span>
                    <span className="text-[#027318] font-mono font-black">{item.biomass}</span>
                  </div>
                  <div className="text-[10px] font-bold text-[#027318] bg-green-50 border border-green-200 py-1 px-2 rounded-md text-center">
                    {item.diff}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Saving Callout & Action */}
          <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-black text-sm flex items-center justify-center shrink-0 shadow-xs">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Want to calculate your exact monthly savings?</h4>
                <p className="text-xs text-slate-600">Use our interactive calculator with your specific daily cooking hours & fuel type.</p>
              </div>
            </div>
            <Link
              href="/#calculator"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] hover:opacity-95 text-white font-black text-xs sm:text-sm transition shadow-md shadow-orange-500/25 shrink-0 active:scale-95"
            >
              <span>Launch Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}