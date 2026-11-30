"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Leaf, TrendingUp, ShieldCheck, Flame, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  return (
    <section className="relative w-full bg-[#060b17] overflow-hidden">
      
      {/* ============================================================== */}
      {/* 1. DESKTOP VIEW (Screens >= 1024px: Full-screen Side-by-Side) */}
      {/* ============================================================== */}
      <div className="hidden lg:flex relative w-full min-h-[92vh] items-center">
        
        {/* Full-Screen Background Image (100% Crisp & Clear on Right) */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img
            src="/images/hero.png"
            alt="One Flame Industrial Biomass Burner Bhatti with roaring flame"
            className="w-full h-full object-cover object-[84%_center]"
          />
          
          {/* Left-Side Solid-to-Transparent Dark Gradient (Right side 100% untouched) */}
          <div className="absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#060b17] via-[#060b17]/98 via-75% to-transparent pointer-events-none" />
        </div>

        {/* Floating One Flame Badge on Desktop (Top Right over hero machine) */}
        <div className="absolute top-8 right-10 z-10 pointer-events-none">
          <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-[#ff5500] via-[#ea580c] to-[#f59e0b] text-white font-black text-xs text-center shadow-2xl shadow-orange-500/40 border-2 border-white/40 backdrop-blur-md transform hover:scale-105 transition">
            <Flame className="w-6 h-6 text-white mb-0.5 animate-pulse" />
            <span className="leading-tight text-[11px] font-extrabold uppercase">ONE FLAME</span>
            <span className="leading-tight text-[9px] font-bold uppercase text-amber-200">Go Green Bio</span>
          </div>
        </div>

        {/* Desktop Left-Aligned Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="max-w-2xl space-y-6 text-left">
            
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#060b17]/90 border border-orange-500/30 backdrop-blur-md shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5500] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#ff5500]">
                ONE FLAME • Sustainable Biomass Energy
              </span>
            </div>

            {/* Display Headline (Syne font) */}
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
              Turning Agricultural Waste<br />
              Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#f97316] to-[#f59e0b]">Powerful Energy.</span>
            </h1>

            {/* Subtitle */}
            <div className="space-y-1.5 text-slate-300 max-w-xl">
              <p className="text-lg leading-relaxed font-normal">
                Advanced biomass pellet fuel & intelligent automated burner systems replacing coal and LPG with <span className="text-white font-bold">40% to 50% fuel economy.</span>
              </p>
              <p className="text-sm text-slate-400 font-medium">
                कोयले और कमर्शियल LPG की तुलना में 40% से 50% तक ईंधन लागत कम करें।
              </p>
            </div>

            {/* Desktop Action Buttons */}
            <div className="flex items-center gap-4 pt-2">
              <Link
                href="/#products"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#ff5500] text-white font-black text-sm sm:text-base shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2.5 cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={onOpenEnquiry}
                className="px-8 py-4 rounded-full bg-[#060b17]/80 hover:bg-[#060b17] border-2 border-slate-700 hover:border-[#ff5500]/60 text-white font-bold text-sm sm:text-base transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2 cursor-pointer backdrop-blur-md"
              >
                <span>Get Factory Quotation</span>
              </button>
            </div>

            {/* 3 Sleek Micro Badges */}
            <div className="pt-6 border-t border-slate-800 flex items-center gap-6 text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Eco Biomass</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#ff5500] shrink-0" />
                <span>Save 40% to 50% Cost</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>~1% Clean Low Ash</span>
              </div>
            </div>

          </div>
        </div>

      </div>


      {/* ============================================================== */}
      {/* 2. MOBILE & TABLET VIEW (Screens < 1024px: Clean Stacked Showcase) */}
      {/* ============================================================== */}
      <div className="block lg:hidden px-4 sm:px-6 pt-6 pb-10">
        <div className="max-w-xl mx-auto space-y-5">
          
          {/* Top Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-orange-500/30 backdrop-blur-md shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff5500]">
              ONE FLAME • Clean Bio Energy
            </span>
          </div>

          {/* Mobile Display Headline */}
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white leading-[1.14]">
            Turning Agricultural Waste<br />
            Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#f97316] to-[#f59e0b]">Powerful Energy.</span>
          </h1>

          {/* Mobile Subtitle */}
          <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
            Advanced biomass pellet fuel & intelligent automated burner systems replacing coal and LPG with <strong className="text-white font-bold">40% to 50% fuel economy.</strong>
            <span className="block text-[#ff5500] font-medium mt-1">
              कोयले और कमर्शियल LPG की तुलना में भारी ईंधन बचत।
            </span>
          </p>

          {/* Mobile Action Buttons (Full-width, thumb-friendly) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <Link
              href="/#products"
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] text-white font-black text-sm shadow-xl shadow-orange-500/30 active:scale-95 flex items-center justify-center gap-2 text-center"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={onOpenEnquiry}
              className="w-full py-3.5 px-6 rounded-full bg-white/5 hover:bg-white/10 border-2 border-slate-700 hover:border-slate-500 text-white font-bold text-sm transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Factory Quotation</span>
            </button>
          </div>

          {/* ========================================================== */}
          {/* CENTERPIECE PRODUCT SHOWCASE (100% Unobstructed Hero Photo) */}
          {/* ========================================================== */}
          <div className="relative rounded-3xl overflow-hidden border-2 border-slate-800 shadow-2xl bg-[#0c1427] mt-5 group">
            
            {/* Ambient Background Glow Behind Card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#ff5500]/15 via-transparent to-emerald-500/10 pointer-events-none" />

            {/* Photo Container */}
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-900">
              <img
                src="/images/hero.png"
                alt="One Flame Biomass Bhatti with high roaring flame and pellets"
                className="w-full h-full object-cover object-[78%_center] group-hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle bottom gradient to ensure text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060b17] via-transparent to-transparent pointer-events-none" />
              
              {/* Floating Top-Right Pill Badge on mobile */}
              <div className="absolute top-3.5 right-3.5 z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060b17]/90 text-white font-bold text-[11px] border border-orange-500/40 backdrop-blur-md shadow-lg">
                  <Flame className="w-3.5 h-3.5 text-[#ff5500]" />
                  <span>ONE FLAME</span>
                </div>
              </div>
            </div>

            {/* Bottom Info Bar inside Card */}
            <div className="p-4 bg-[#0c1427] border-t-2 border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5500] animate-pulse"></div>
                <span className="font-bold text-white">Automatic Bhatti & Burners</span>
              </div>
              <span className="font-mono text-emerald-400 font-bold bg-[#060b17] px-2.5 py-1 rounded-full border border-slate-800">
                20k – 2 Lakh Kcal
              </span>
            </div>

          </div>

          {/* 3 Mobile Badges */}
          <div className="grid grid-cols-3 gap-2 pt-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <Leaf className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
              <span className="text-[10px] text-slate-300 font-medium block">100% Eco Bio</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <TrendingUp className="w-4 h-4 text-[#ff5500] mx-auto mb-1" />
              <span className="text-[10px] text-slate-300 font-medium block">Save 40-50%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
              <span className="text-[10px] text-slate-300 font-medium block">&lt;1% Low Ash</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
