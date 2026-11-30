"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Zap,
  Award,
  Gauge,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function FuelComparisonSection() {
  // 4 Core Comparison Metrics Represented as 3D Column Graphs
  const columnGraphs = [
    {
      id: "expense",
      title: "Hourly Fuel Expense",
      titleHindi: "प्रति घंटा ईंधन खर्च",
      diffText: "Save ₹100/hr (40% Cash)",
      icon: Zap,
      accent: "#f03e00",
      conventional: {
        label: "Coal / LPG",
        val: "₹250/hr",
        heightPct: 100, // 100% benchmark height
      },
      biomass: {
        label: "One Flame",
        val: "₹150/hr",
        heightPct: 60, // 60% of benchmark height
      },
      statDrop: "↓ 40% Less Cost",
      takeaway: "Save ₹100 every single hour • ₹25,000+ monthly cash savings",
      takeawayHindi: "प्रति घंटा ₹100 की सीधी बचत • हर महीने ₹25,000+ का शुद्ध लाभ",
    },
    {
      id: "ash",
      title: "Ash & Waste Residue",
      titleHindi: "राख और अपशिष्ट",
      diffText: "97% Less Ash",
      icon: Award,
      accent: "#027318",
      conventional: {
        label: "Coal / LPG",
        val: "25%–35% Ash",
        heightPct: 88,
      },
      biomass: {
        label: "One Flame",
        val: "< 1% Ash",
        heightPct: 12,
      },
      statDrop: "↓ 97% Less Waste",
      takeaway: "Near-zero ash • Clean cookware and no messy disposal",
      takeawayHindi: "97% कम राख • बर्तन धोने और राख फेंकने का झंझट खत्म",
    },
    {
      id: "smoke",
      title: "Smoke & Utensil Soot",
      titleHindi: "धुआं और कालापन",
      diffText: "Clean & Odorless",
      icon: Flame,
      accent: "#f03e00",
      conventional: {
        label: "Coal / LPG",
        val: "Black Soot",
        heightPct: 92,
      },
      biomass: {
        label: "One Flame",
        val: "Zero Smoke",
        heightPct: 10,
      },
      statDrop: "100% Smokeless",
      takeaway: "Pure blue-golden flame • Zero black soot on pots",
      takeawayHindi: "100% धुआं-मुक्त नीला फ्लेम • बर्तनों के पेंदे पर कोई कालिख नहीं",
    },
    {
      id: "temperature",
      title: "Temperature Control",
      titleHindi: "तापमान नियंत्रण",
      diffText: "Zero Food Burning",
      icon: Gauge,
      accent: "#027318",
      conventional: {
        label: "Coal / LPG",
        val: "Manual Guess",
        heightPct: 82,
      },
      biomass: {
        label: "One Flame",
        val: "Digital 0–800°C",
        heightPct: 20,
      },
      statDrop: "Auto Microprocessor",
      takeaway: "Digital temperature sensor • Prevents burnt oil and sweets",
      takeawayHindi: "सटीक डिजिटल सेंसर • तेल, चाशनी और नमकीन जलने से बचाए",
    },
  ];

  return (
    <section id="comparison" className="py-8 sm:py-12 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Solid Colors - NO Text Gradient) */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white clay-pill shadow-xs">
            <BarChart3 className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">
              Column Graph Comparison
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Commercial Fuel Comparison: <span className="text-[#f03e00]">Smart Profits</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm">
            पारंपरिक कोयला व LPG बनाम One Flame बायोमास — लाइव कॉलम ग्राफ़ (Column Chart) तुलना।
          </p>
        </div>

        {/* Visual Graph Legend Bar */}
        <div className="clay-card p-2.5 sm:p-3 max-w-xl mx-auto mb-6 sm:mb-8 bg-white flex items-center justify-center gap-4 sm:gap-6 text-xs font-bold text-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-md bg-gradient-to-t from-red-600 to-red-400 shadow-xs" />
            <span className="text-slate-700">Coal / LPG (High Cost & Smoke)</span>
          </div>
          <span className="text-slate-300 font-bold">|</span>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-md bg-gradient-to-t from-[#027318] to-[#55b425] shadow-xs" />
            <span className="text-[#027318]">One Flame (50% Saving & Eco)</span>
          </div>
        </div>

        {/* 4 3D COLUMN GRAPH CARDS (Main Graphical Showcase) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
          {columnGraphs.map((graph) => {
            const Icon = graph.icon;
            return (
              <div
                key={graph.id}
                className="clay-card p-4 sm:p-5 flex flex-col justify-between space-y-3.5 group hover:translate-y-[-2px] transition-transform"
              >
                {/* 1. Card Top: Icon, Difference Pill & Titles */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#f03e00] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="clay-pill text-[10px] font-black text-[#027318] bg-green-50 px-2.5 py-0.5 border border-green-200 truncate">
                      {graph.diffText}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-950 leading-snug">
                      {graph.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-bold text-[#f03e00]">
                      {graph.titleHindi}
                    </p>
                  </div>
                </div>

                {/* 2. THE 3D COLUMN GRAPH STAGE (Vertical Bar Chart) */}
                <div className="clay-inset p-3 sm:p-4 rounded-2xl relative bg-slate-100/80">
                  
                  {/* Subtle Grid Lines (Reference Y-axis) */}
                  <div className="absolute inset-x-3 top-3 bottom-8 flex flex-col justify-between pointer-events-none opacity-40">
                    <div className="w-full border-b border-dashed border-slate-300" />
                    <div className="w-full border-b border-dashed border-slate-300" />
                    <div className="w-full border-b border-dashed border-slate-300" />
                  </div>

                  {/* Top Drop Indicator Pill */}
                  <div className="flex justify-center mb-1">
                    <span className="clay-pill text-[9px] sm:text-[10px] font-black text-[#027318] bg-white px-2 py-0.5 shadow-2xs">
                      {graph.statDrop}
                    </span>
                  </div>

                  {/* Vertical Columns Container */}
                  <div className="h-36 sm:h-40 flex items-end justify-around gap-2 px-2 pb-1 relative z-10 border-b-2 border-slate-300/80">
                    
                    {/* LEFT COLUMN: Conventional Fuel (Red Bar) */}
                    <div className="flex-1 flex flex-col items-center justify-end h-full max-w-[70px]">
                      {/* Floating Value Pill on Top of Bar */}
                      <span className="mb-1 text-[9px] sm:text-[10px] font-mono font-black text-red-600 bg-white/95 px-1 sm:px-1.5 py-0.5 rounded-md shadow-2xs border border-red-200 text-center whitespace-nowrap">
                        {graph.conventional.val}
                      </span>
                      {/* 3D Vertical Red Column */}
                      <div
                        className="clay-bar-red w-full"
                        style={{ height: `${graph.conventional.heightPct}%` }}
                      />
                    </div>

                    {/* RIGHT COLUMN: One Flame Biomass (Green Bar) */}
                    <div className="flex-1 flex flex-col items-center justify-end h-full max-w-[70px]">
                      {/* Floating Value Pill on Top of Bar */}
                      <span className="mb-1 text-[9px] sm:text-[10px] font-mono font-black text-[#027318] bg-white/95 px-1 sm:px-1.5 py-0.5 rounded-md shadow-2xs border border-green-200 text-center whitespace-nowrap">
                        {graph.biomass.val}
                      </span>
                      {/* 3D Vertical Green Column */}
                      <div
                        className="clay-bar-green w-full"
                        style={{ height: `${graph.biomass.heightPct}%` }}
                      />
                    </div>

                  </div>

                  {/* Column Bottom X-Axis Labels */}
                  <div className="flex items-center justify-around gap-2 pt-1.5 text-center">
                    <div className="flex-1 text-[10px] font-bold text-slate-600 flex items-center justify-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span>Coal/LPG</span>
                    </div>
                    <div className="flex-1 text-[10px] font-bold text-[#027318] flex items-center justify-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#027318]" />
                      <span>One Flame</span>
                    </div>
                  </div>

                </div>

                {/* 3. Card Bottom: Practical Benefit Takeaway */}
                <div className="pt-1 border-t border-slate-100 text-left space-y-0.5">
                  <p className="text-[11px] font-medium text-slate-700 leading-snug line-clamp-2">
                    {graph.takeaway}
                  </p>
                  <p className="text-[10px] font-bold text-[#027318] line-clamp-1">
                    {graph.takeawayHindi}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Monthly Net Profit Summary Banner */}
        <div className="clay-card p-4 sm:p-6 bg-white border border-green-200/80 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-green-50 text-[#027318] border border-green-200 flex items-center justify-center font-black shrink-0 shadow-xs">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-xs sm:text-sm font-black text-slate-950">
                  Monthly Fuel Comparison:
                </span>
                <span className="text-xs text-red-600 line-through font-mono font-bold">
                  ₹52,000–₹75,000 (Coal/LPG)
                </span>
                <span className="text-xs font-mono font-black text-[#027318]">
                  ➔ ₹31,000–₹42,000 (One Flame)
                </span>
              </div>
              <p className="text-xs text-slate-600">
                सीधी मासिक बचत: <strong className="text-[#027318] font-bold">₹25,000 से ₹35,000+ प्रति भट्टी</strong> हर महीने अपनी जेब में सुरक्षित रखें।
              </p>
            </div>
          </div>

          <Link
            href="/#calculator"
            className="clay-btn-orange px-6 py-3 text-xs sm:text-sm font-black flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md w-full sm:w-auto"
          >
            <span>Calculate Your Savings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
