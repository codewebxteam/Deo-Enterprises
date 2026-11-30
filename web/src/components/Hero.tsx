"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Leaf, TrendingUp, ShieldCheck, Flame, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  return (
    <section className="relative w-full bg-gradient-to-b from-white via-slate-50/60 to-white overflow-hidden border-b-2 border-slate-200">
      
      {/* Ambient background blur elements in logo colors (subtle) */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#55b425]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#fd7b02]/10 rounded-full blur-3xl pointer-events-none" />

      {/* ============================================================== */}
      {/* 1. DESKTOP VIEW (Screens >= 1024px: High-Impact Split Layout) */}
      {/* ============================================================== */}
      <div className="hidden lg:block relative max-w-7xl mx-auto px-6 lg:px-8 py-16 xl:py-20 z-10">
        <div className="grid grid-cols-12 gap-8 items-center">
          
          {/* Left Column (Content) */}
          <div className="col-span-7 space-y-6 text-left">
            
            {/* Top Pill Tag in Logo Colors */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border-2 border-orange-200 shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f03e00] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#f03e00]">
                ONE FLAME • Sustainable Biomass Energy
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-5xl xl:text-6xl font-display font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Turning Agricultural Waste<br />
              Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#027318] via-[#fd7b02] to-[#f03e00]">Powerful Clean Energy.</span>
            </h1>

            {/* Subtitles (English & Hindi) */}
            <div className="space-y-2 text-slate-700 max-w-xl">
              <p className="text-lg leading-relaxed font-normal">
                Advanced biomass pellet fuel & intelligent automated burner systems replacing coal and commercial LPG with <strong className="text-slate-950 font-bold">40% to 50% fuel cost economy.</strong>
              </p>
              <p className="text-sm text-slate-600 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 inline-block">
                कोयले और कमर्शियल LPG की तुलना में 40% से 50% तक ईंधन लागत कम करें।
              </p>
            </div>

            {/* Desktop Action Buttons */}
            <div className="flex items-center gap-4 pt-2">
              <Link
                href="/#products"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] hover:opacity-95 text-white font-black text-sm sm:text-base shadow-lg shadow-orange-500/25 transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2.5 cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={onOpenEnquiry}
                className="px-8 py-4 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-300 text-slate-900 font-bold text-sm sm:text-base transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <span>Get Factory Quotation</span>
              </button>
            </div>

            {/* 3 Micro Badges */}
            <div className="pt-6 border-t-2 border-slate-200 flex items-center gap-6 text-xs text-slate-700 font-semibold">
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-slate-200">
                <Leaf className="w-4 h-4 text-[#027318] shrink-0" />
                <span>100% Eco Biomass</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-slate-200">
                <TrendingUp className="w-4 h-4 text-[#f03e00] shrink-0" />
                <span>Save 40% to 50% Cost</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-slate-200">
                <ShieldCheck className="w-4 h-4 text-[#027318] shrink-0" />
                <span>~1% Clean Low Ash</span>
              </div>
            </div>

          </div>

          {/* Right Column (Hero Product Photo Showcase Card) */}
          <div className="col-span-5 relative">
            
            {/* Showcase Card */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200 shadow-xl bg-white group">
              
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/images/hero.png"
                  alt="One Flame Industrial Biomass Burner Bhatti"
                  className="w-full h-full object-cover object-[84%_center] group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Top Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 font-black text-xs border-2 border-[#fd7b02] shadow-md">
                    <Flame className="w-4 h-4 text-[#f03e00]" />
                    <span className="text-[#027318]">ONE</span>
                    <span className="text-[#f03e00]">FLAME</span>
                  </div>
                </div>
              </div>

              {/* Bottom Info Bar inside Card */}
              <div className="p-4 bg-slate-50 border-t-2 border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f03e00] animate-pulse"></span>
                  <span className="font-bold text-slate-900">Automatic Bhatti & Burners</span>
                </div>
                <span className="font-mono text-[#027318] font-bold bg-green-50 px-3 py-1 rounded-full border border-green-200">
                  20k – 2 Lakh Kcal
                </span>
              </div>

            </div>

            {/* Floating Factory Direct Badge */}
            <div className="absolute -bottom-4 -left-4 z-20">
              <div className="bg-white border-2 border-slate-200 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#027318]" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900">Direct Factory Plant</div>
                  <div className="text-[10px] text-slate-500 font-medium">Baikunthpur, Gorakhpur (U.P.)</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MOBILE & TABLET VIEW (Screens < 1024px: Clean Stacked)      */}
      {/* ============================================================== */}
      <div className="block lg:hidden px-4 sm:px-6 pt-6 pb-10">
        <div className="max-w-xl mx-auto space-y-4">
          
          {/* Top Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border-2 border-orange-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#f03e00]">
              ONE FLAME • Clean Bio Energy
            </span>
          </div>

          {/* Mobile Display Headline */}
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-950 leading-[1.14]">
            Turning Agricultural Waste<br />
            Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#027318] via-[#fd7b02] to-[#f03e00]">Powerful Energy.</span>
          </h1>

          {/* Mobile Subtitle */}
          <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
            Advanced biomass pellet fuel & intelligent automated burner systems replacing coal and LPG with <strong className="text-slate-950 font-bold">40% to 50% fuel economy.</strong>
            <span className="block text-[#027318] font-bold mt-1">
              कोयले और कमर्शियल LPG की तुलना में भारी ईंधन बचत।
            </span>
          </p>

          {/* Mobile Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <Link
              href="/#products"
              className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-black text-sm shadow-md shadow-orange-500/25 active:scale-95 flex items-center justify-center gap-2 text-center"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={onOpenEnquiry}
              className="w-full py-3 px-6 rounded-xl bg-white border-2 border-slate-300 text-slate-900 font-bold text-sm transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <span>Get Factory Quotation</span>
            </button>
          </div>

          {/* Centerpiece Showcase Photo Card */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 shadow-lg bg-white mt-4 group">
            
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
              <img
                src="/images/hero.png"
                alt="One Flame Biomass Bhatti with high roaring flame and pellets"
                className="w-full h-full object-cover object-[78%_center] group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating Pill Badge */}
              <div className="absolute top-3 right-3 z-10">
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 font-black text-[11px] border-2 border-[#fd7b02] shadow-sm">
                  <Flame className="w-3 h-3 text-[#f03e00]" />
                  <span className="text-[#027318]">ONE</span>
                  <span className="text-[#f03e00]">FLAME</span>
                </div>
              </div>
            </div>

            {/* Bottom Info Bar inside Card */}
            <div className="p-3 bg-slate-50 border-t-2 border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></div>
                <span className="font-bold text-slate-900 text-[11px]">Automatic Bhatti & Burners</span>
              </div>
              <span className="font-mono text-[#027318] font-bold bg-green-50 px-2 py-0.5 rounded-full border border-green-200 text-[10px]">
                20k – 2 Lakh Kcal
              </span>
            </div>

          </div>

          {/* 3 Mobile Badges */}
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="p-2 rounded-xl bg-white border-2 border-slate-200 shadow-2xs">
              <Leaf className="w-3.5 h-3.5 text-[#027318] mx-auto mb-1" />
              <span className="text-[10px] text-slate-700 font-bold block">100% Eco Bio</span>
            </div>
            <div className="p-2 rounded-xl bg-white border-2 border-slate-200 shadow-2xs">
              <TrendingUp className="w-3.5 h-3.5 text-[#f03e00] mx-auto mb-1" />
              <span className="text-[10px] text-slate-700 font-bold block">Save 40-50%</span>
            </div>
            <div className="p-2 rounded-xl bg-white border-2 border-slate-200 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#027318] mx-auto mb-1" />
              <span className="text-[10px] text-slate-700 font-bold block">&lt;1% Low Ash</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}