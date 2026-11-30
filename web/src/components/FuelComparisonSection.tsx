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
    <section id="comparison" className="py-10 sm:py-14 bg-[#f8fafc] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#ea580c] border border-orange-200">
            <Flame className="w-3.5 h-3.5 text-[#ff5500]" />
            <span>ONE FLAME Economics • 40% to 50% Cost Reduction</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Commercial Fuel Comparison: Smart Choice for High Profits
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            पारंपरिक कोयले और कमर्शियल LPG गैस की तुलना में One Flame बायोमास तकनीक से हर महीने भारी बचत और स्वच्छ वातावरण पाएं।
          </p>
        </div>

        {/* Main Comparison Container with Carbon & One Flame Fire Branding */}
        <div className="rounded-3xl bg-[#0c1427] border-2 border-slate-800 p-4 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff5500]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Side by Side Comparison Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch relative z-10">
            
            {/* Left Box: Conventional Fuel (LPG / Raw Coal) */}
            <div className="lg:col-span-5 rounded-2xl bg-[#080d1a] border-2 border-red-500/30 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    Conventional Fuels
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-950/80 text-red-300 border border-red-700/50">
                    High Expense
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">Commercial LPG / Steam Coal</h3>
                  <p className="text-xs text-slate-400 mt-0.5">कमर्शियल गैस सिलेंडर एवं कच्चा कोयला</p>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-xl bg-[#050812] border-2 border-red-900/40 text-center">
                  <span className="text-xs text-slate-400 block font-medium">Average Commercial Operating Cost</span>
                  <div className="text-3xl sm:text-4xl font-black text-red-400 font-mono tracking-tight mt-1">
                    ₹250 <span className="text-sm font-normal text-slate-400">/ Hour</span>
                  </div>
                  <span className="text-[11px] text-red-300/80 block mt-1 font-medium">
                    (₹2,000+ daily for 8 hours operation)
                  </span>
                </div>

                {/* Pain Points List */}
                <ul className="space-y-2.5 text-xs text-slate-300 pt-1">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span><strong>Continuous Gas Price Hikes:</strong> Commercial cylinder rates fluctuate frequently.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span><strong>Black Carbon & Soot:</strong> Kitchen walls, cookware, and worker health suffer.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span><strong>Heavy Coal Handling:</strong> Manual shoveling, sparks, and high ash disposal cost.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span><strong>Safety Hazards:</strong> Open bhatti flare-ups and LPG leakage risks.</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-red-950/30 border border-red-800/30 text-center">
                <span className="text-xs font-semibold text-red-300">
                  Total Monthly Cost: <strong className="text-red-400 font-mono font-bold">₹52,000 – ₹75,000</strong>
                </span>
              </div>
            </div>

            {/* Middle VS Pill (Desktop & Mobile) */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center py-2 lg:py-0">
              <div className="flex items-center gap-3 lg:flex-col">
                <div className="h-0.5 w-12 lg:h-12 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#ff5500] to-transparent" />
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff5500] via-[#ea580c] to-[#f59e0b] text-white font-black text-sm flex items-center justify-center shadow-lg shadow-orange-500/40 shrink-0 border-2 border-white/60">
                  VS
                </div>
                <div className="h-0.5 w-12 lg:h-12 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#ff5500] to-transparent" />
              </div>
            </div>

            {/* Right Box: ONE FLAME Automated Biomass Pellets */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#121f3d] via-[#101b33] to-[#0a1224] border-2 border-[#ff5500] p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-xl shadow-orange-500/10 relative">
              
              {/* Highlight Badge */}
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md">
                ★ 40%-50% Savings Winner
              </div>

              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/60">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#ff5500] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-ping" />
                    ONE FLAME Ecosystem
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-950/80 text-orange-300 border border-orange-600/50">
                    Maximum ROI
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">One Flame Burner + Pellets</h3>
                  <p className="text-xs text-orange-300 mt-0.5">ऑटोमैटिक बायोमास बर्नर एवं उच्च गुणवत्ता पेलेट्स</p>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-xl bg-[#060b17] border-2 border-orange-500/50 text-center relative overflow-hidden">
                  <span className="text-xs text-slate-300 block font-medium">Standard Commercial Operating Cost</span>
                  <div className="text-3xl sm:text-4xl font-black text-[#ff5500] font-mono tracking-tight mt-1">
                    ₹150 <span className="text-sm font-normal text-slate-300">/ Hour</span>
                  </div>
                  <span className="text-[11px] text-amber-300 block mt-1 font-bold">
                    (Save ₹800+ daily / ₹20,000+ to ₹35,000+ monthly)
                  </span>
                </div>

                {/* Benefits List */}
                <ul className="space-y-2.5 text-xs text-slate-200 pt-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Predictable Fuel Rate:</strong> Stable recurring supply at ₹13–₹15/kg directly from Gorakhpur.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Zero Smoke & Odor:</strong> Clean, blue-tipped high flame with zero soot on pots.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Auto Screw Feeding:</strong> Automated microcontroller feeds exact pellets per temperature need.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Rapid Payback:</strong> Entire burner setup cost is recovered within just 3 to 5 months!</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-orange-950/40 border border-orange-700/40 text-center">
                <span className="text-xs font-bold text-white">
                  Total Monthly Cost: <strong className="text-[#ff5500] font-mono">₹31,000 – ₹42,000</strong>
                </span>
              </div>
            </div>

          </div>

          {/* Detailed Metric Rows Breakdown */}
          <div className="mt-6 sm:mt-8 pt-6 border-t border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center sm:text-left">
              Direct Technical & Operational Comparison
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {comparisonMetrics.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#080d1a] border-2 border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-white block">{item.metric}</span>
                  <span className="text-[11px] text-slate-400 block -mt-1">{item.metricHindi}</span>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                    <span className="text-red-400 font-mono font-semibold">{item.conventional}</span>
                    <span className="text-slate-500 text-[10px]">vs</span>
                    <span className="text-[#ff5500] font-mono font-bold">{item.biomass}</span>
                  </div>
                  <div className="text-[10px] font-bold text-emerald-400 bg-[#050812] py-1 px-2 rounded-md text-center">
                    {item.diff}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Saving Callout & Action */}
          <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#080d1a] border-2 border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff5500] to-[#ea580c] text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Want to calculate your exact monthly savings?</h4>
                <p className="text-xs text-slate-400">Use our interactive calculator with your specific daily cooking hours & fuel type.</p>
              </div>
            </div>
            <Link
              href="/#calculator"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#ff5500] text-white font-black text-xs sm:text-sm transition shadow-lg shadow-orange-500/25 shrink-0 active:scale-95"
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
