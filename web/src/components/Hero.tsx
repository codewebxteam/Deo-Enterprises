"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Leaf, TrendingUp, ShieldCheck, Flame, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  return (
    <section className="relative w-full bg-[#050b16] overflow-hidden">
      
      {/* ============================================================== */}
      {/* 1. DESKTOP VIEW (Screens >= 1024px: Full-screen Side-by-Side) */}
      {/* ============================================================== */}
      <div className="hidden lg:flex relative w-full min-h-[92vh] items-center">
        
        {/* Full-Screen Background Image (100% Crisp & Clear on Right) */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img
            src="/images/hero.png"
            alt="DEO Enterprise Biomass Bhatti with high roaring flame and pellets"
            className="w-full h-full object-cover object-[84%_center]"
          />
          
          {/* Left-Side Solid-to-Transparent Dark Gradient (Right side 100% untouched) */}
          <div className="absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#050b16] via-[#050b16]/98 via-75% to-transparent pointer-events-none" />
        </div>

        {/* Floating Green Badge on Desktop (Top Right over hero machine) */}
        <div className="absolute top-8 right-10 z-10 pointer-events-none">
          <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full bg-[#74bf1a] text-slate-950 font-black text-xs text-center shadow-2xl shadow-[#74bf1a]/40 border-2 border-white/30 backdrop-blur-md transform hover:scale-105 transition">
            <Leaf className="w-5 h-5 text-slate-950 mb-0.5" />
            <span className="leading-tight text-[11px] font-extrabold uppercase">Go Green</span>
            <span className="leading-tight text-[10px] font-black uppercase">Go Biomass</span>
          </div>
        </div>

        {/* Desktop Left-Aligned Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="max-w-2xl space-y-6 text-left">
            
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#050b16]/90 border border-white/15 backdrop-blur-md shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#74bf1a] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#74bf1a]">
                Sustainable Biomass Energy
              </span>
            </div>

            {/* Display Headline (Syne font) */}
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
              Turning Agricultural Waste<br />
              Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#74bf1a] via-[#8ce820] to-[#74bf1a]">Powerful Energy.</span>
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
                className="px-8 py-4 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-[#74bf1a]/30 hover:shadow-[#74bf1a]/50 transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2.5 cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={onOpenEnquiry}
                className="px-8 py-4 rounded-full bg-[#050b16]/80 hover:bg-[#050b16] border border-white/25 hover:border-[#74bf1a]/60 text-white font-bold text-sm sm:text-base transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2 cursor-pointer backdrop-blur-md"
              >
                <span>Get Factory Quotation</span>
              </button>
            </div>

            {/* 3 Sleek Micro Badges */}
            <div className="pt-6 border-t border-white/10 flex items-center gap-6 text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <span>Waste to Clean Energy</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <span>Save 40% to 50% Cost</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <span>~1% Low Ash Residue</span>
              </div>
            </div>

          </div>
        </div>

      </div>


      {/* ============================================================== */}
      {/* 2. MOBILE & TABLET VIEW (Screens < 1024px: Clean Stacked Showcase) */}
      {/* ============================================================== */}
      <div className="block lg:hidden px-4 sm:px-6 pt-8 pb-12">
        <div className="max-w-xl mx-auto space-y-6">
          
          {/* Top Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#74bf1a] animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#74bf1a]">
              Sustainable Biomass Energy
            </span>
          </div>

          {/* Mobile Display Headline */}
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white leading-[1.14]">
            Turning Agricultural Waste<br />
            Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#74bf1a] via-[#8ce820] to-[#74bf1a]">Powerful Energy.</span>
          </h1>

          {/* Mobile Subtitle */}
          <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
            Advanced biomass pellet fuel & intelligent automated burner systems replacing coal and LPG with <strong className="text-white font-bold">40% to 50% fuel economy.</strong>
            <span className="block text-[#74bf1a] font-medium mt-1">
              कोयले और कमर्शियल LPG की तुलना में भारी ईंधन बचत।
            </span>
          </p>

          {/* Mobile Action Buttons (Full-width, thumb-friendly) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Link
              href="/#products"
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#74bf1a] to-[#8ce820] hover:from-[#64a914] hover:to-[#74bf1a] text-slate-950 font-black text-sm shadow-xl shadow-[#74bf1a]/30 active:scale-95 flex items-center justify-center gap-2 text-center"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={onOpenEnquiry}
              className="w-full py-3.5 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-white font-bold text-sm transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Factory Quotation</span>
            </button>
          </div>

          {/* ========================================================== */}
          {/* CENTERPIECE PRODUCT SHOWCASE (100% Unobstructed Hero Photo) */}
          {/* ========================================================== */}
          <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#0a1128] mt-6 group">
            
            {/* Ambient Background Glow Behind Card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#74bf1a]/20 to-amber-500/10 rounded-3xl blur-lg pointer-events-none" />

            {/* Full High-Resolution Bhatti Photograph */}
            <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden">
              <img
                src="/images/hero.png"
                alt="DEO Enterprise Biomass Bhatti with high roaring flame and pellets"
                className="w-full h-full object-cover object-center"
              />

              {/* Floating Green Badge (Top Right) */}
              <div className="absolute top-3 right-3 bg-[#74bf1a] text-slate-950 font-black text-[10px] sm:text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-white/30 backdrop-blur-xs">
                <Leaf className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                <span>Go Green, Go Biomass</span>
              </div>

              {/* Bottom Translucent Pill Over Image */}
              <div className="absolute bottom-3 inset-x-3 bg-[#050b16]/85 backdrop-blur-md border border-white/15 px-3 py-2 rounded-xl flex items-center justify-between text-white text-[11px]">
                <div className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" />
                  <span className="font-bold truncate">Automatic Bhatti & Burners</span>
                </div>
                <span className="font-mono text-[#74bf1a] font-bold text-[10px] shrink-0">
                  20k – 2 Lakh Kcal
                </span>
              </div>
            </div>

          </div>

          {/* 3 Sleek Micro Badges below the image on mobile */}
          <div className="pt-2 grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs text-slate-300 font-medium">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center gap-1">
              <Leaf className="w-4 h-4 text-[#74bf1a]" />
              <span className="leading-tight">Waste to Energy</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center gap-1">
              <TrendingUp className="w-4 h-4 text-[#74bf1a]" />
              <span className="leading-tight">Save 40%-50%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#74bf1a]" />
              <span className="leading-tight">~1% Low Ash</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
