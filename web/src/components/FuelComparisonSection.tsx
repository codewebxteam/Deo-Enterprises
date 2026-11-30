"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, XCircle, CheckCircle2, TrendingDown, Zap, Award, Gauge, AlertTriangle, ShieldCheck } from "lucide-react";

export default function FuelComparisonSection() {
  const comparisonTiles = [
    {
      title: "Hourly Fuel Expense",
      titleHindi: "प्रति घंटा ईंधन खर्च",
      conventionalVal: "₹250 / hr",
      conventionalPct: 100,
      biomassVal: "₹150 / hr",
      biomassPct: 60,
      diffText: "Save ₹100/hr (40% Cash)",
      icon: Zap,
    },
    {
      title: "Ash & Waste Residue",
      titleHindi: "राख और अपशिष्ट",
      conventionalVal: "25%–35% Ash",
      conventionalPct: 85,
      biomassVal: "< 1% Ash",
      biomassPct: 8,
      diffText: "97% Less Ash",
      icon: Award,
    },
    {
      title: "Smoke & Utensil Soot",
      titleHindi: "धुआं और कालापन",
      conventionalVal: "Black Soot & Smoke",
      conventionalPct: 95,
      biomassVal: "Zero Smoke (Blue Flame)",
      biomassPct: 5,
      diffText: "Clean & Odorless",
      icon: Flame,
    },
    {
      title: "Temperature Control",
      titleHindi: "तापमान नियंत्रण",
      conventionalVal: "Manual Guesswork",
      conventionalPct: 75,
      biomassVal: "Digital Sensor (0–800°C)",
      biomassPct: 15,
      diffText: "Zero Food Burning",
      icon: Gauge,
    },
  ];

  return (
    <section id="comparison" className="py-8 sm:py-12 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Header (Solid Colors - NO Text Gradient) */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></span>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">
              Fuel Comparison & Economics
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Commercial Fuel Comparison: <span className="text-[#f03e00]">Smart Profits</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm">
            कोयले और गैस की तुलना में One Flame बायोमास से मासिक ₹25,000+ की सीधी बचत।
          </p>
        </div>

        {/* 1. SIDE-BY-SIDE COMPACT CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch mb-6 sm:mb-8">
          
          {/* LEFT: Conventional Fuel Card */}
          <div className="lg:col-span-5 clay-card p-4 sm:p-6 bg-white border border-red-200/70 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  Conventional Fuels
                </span>
                <span className="clay-pill px-2.5 py-0.5 text-[10px] font-bold bg-red-50 text-red-700">
                  High Expense
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900">Commercial LPG & Coal</h3>
                <p className="text-xs text-slate-500">कमर्शियल सिलेंडर एवं स्टीम कोयला</p>
              </div>

              {/* Expense Meter */}
              <div className="clay-inset p-3.5 rounded-xl space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-600">Hourly Operating Cost:</span>
                  <div className="text-2xl font-black text-red-600 font-mono">
                    ₹250 <span className="text-xs font-normal text-slate-500">/ hr</span>
                  </div>
                </div>

                <div className="clay-meter-track w-full h-2.5 p-0.5">
                  <div className="clay-meter-fill-red h-full w-full"></div>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-red-600">
                  <span>Standard Fuel Cost</span>
                  <span>100% Rate</span>
                </div>
              </div>

              {/* 3 Short Points */}
              <div className="space-y-2 pt-1 text-xs text-slate-700">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>Frequent cylinder price hikes</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>30% black ash & stained cookware</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>Uneven flame & risk of food burning</span>
                </div>
              </div>

            </div>

            <div className="clay-inset p-2.5 text-center text-xs text-slate-700 font-medium">
              Monthly Total: <strong className="text-red-600 font-mono font-bold text-sm">₹52,000 – ₹75,000</strong>
            </div>
          </div>

          {/* MIDDLE: "VS" Sphere */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center py-1 lg:py-0">
            <div className="flex items-center gap-3 lg:flex-col">
              <div className="h-0.5 w-8 lg:h-10 lg:w-0.5 bg-slate-200" />
              <div className="clay-sphere w-12 h-12 bg-gradient-to-br from-[#f03e00] to-[#fd7b02] text-white font-display font-black text-sm flex items-center justify-center shrink-0">
                VS
              </div>
              <div className="h-0.5 w-8 lg:h-10 lg:w-0.5 bg-slate-200" />
            </div>
          </div>

          {/* RIGHT: ONE FLAME Biomass Pellets */}
          <div className="lg:col-span-5 clay-card p-4 sm:p-6 bg-white border border-orange-200 flex flex-col justify-between space-y-4">
            
            <div className="space-y-3">
              
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#027318] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#027318]" />
                  ONE FLAME Ecosystem
                </span>
                <span className="clay-pill px-2.5 py-0.5 text-[10px] font-black bg-green-50 text-[#027318]">
                  40–50% Saving
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950">One Flame Pellet Bhatti</h3>
                <p className="text-xs text-[#027318] font-bold">ऑटोमैटिक बर्नर एवं निरंतर पेलेट्स</p>
              </div>

              {/* Expense Meter */}
              <div className="clay-inset p-3.5 rounded-xl space-y-2 bg-orange-50/30">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-700">Hourly Operating Cost:</span>
                  <div className="text-2xl font-black text-[#027318] font-mono">
                    ₹150 <span className="text-xs font-normal text-slate-500">/ hr</span>
                  </div>
                </div>

                <div className="clay-meter-track w-full h-2.5 p-0.5">
                  <div className="clay-meter-fill-green h-full w-[60%]"></div>
                </div>
                <div className="flex justify-between text-[10px] font-black">
                  <span className="text-[#027318]">60% of Coal / LPG Cost</span>
                  <span className="text-[#f03e00]">Save ₹100/hr</span>
                </div>
              </div>

              {/* 3 Short Points */}
              <div className="space-y-2 pt-1 text-xs text-slate-800 font-semibold">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-green-200/70">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>Fixed supply rate (₹13–₹15/kg) directly from Gorakhpur</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-green-200/70">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>&lt;1% ash, smokeless blue flame & clean pots</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-green-200/70">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>Auto temp control — recovers machine cost in 3–5 months</span>
                </div>
              </div>

            </div>

            <div className="clay-inset p-2.5 text-center text-xs text-slate-800 font-bold bg-green-50/40">
              Monthly Total: <strong className="text-[#027318] font-mono text-sm">₹31,000 – ₹42,000</strong>
              <span className="text-[#f03e00] ml-1.5">(Save ₹25,000+/mo)</span>
            </div>
          </div>

        </div>

        {/* 2. 4 VISUAL GRAPHICAL METRIC TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6 sm:mb-8">
          {comparisonTiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <div
                key={i}
                className="clay-card p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#f03e00] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="clay-pill text-[10px] font-bold text-[#027318] bg-green-50 px-2 py-0.5">
                    {tile.diffText}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{tile.title}</h4>
                  <p className="text-[10px] font-bold text-[#f03e00]">{tile.titleHindi}</p>
                </div>

                <div className="clay-inset p-2.5 rounded-lg space-y-1.5">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-0.5">
                      <span>Coal/LPG</span>
                      <span className="text-red-600 font-mono">{tile.conventionalVal}</span>
                    </div>
                    <div className="clay-meter-track w-full h-1.5 p-0.5">
                      <div className="clay-meter-fill-red h-full" style={{ width: `${tile.conventionalPct}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-900 mb-0.5">
                      <span className="text-[#027318]">One Flame</span>
                      <span className="text-[#027318] font-mono">{tile.biomassVal}</span>
                    </div>
                    <div className="clay-meter-track w-full h-1.5 p-0.5">
                      <div className="clay-meter-fill-green h-full" style={{ width: `${tile.biomassPct}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. COMPACT ACTION BANNER */}
        <div className="clay-card p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white flex items-center justify-center shrink-0">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-950">
                Want to calculate your exact monthly savings?
              </h4>
              <p className="text-xs text-slate-600">
                Enter your daily cooking hours in our live calculator.
              </p>
            </div>
          </div>

          <Link
            href="/#calculator"
            className="clay-btn-orange px-6 py-2.5 text-xs font-black flex items-center gap-2 shrink-0 cursor-pointer shadow-xs"
          >
            <span>Open Calculator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}