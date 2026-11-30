"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Leaf, TrendingUp, ShieldCheck, Flame, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  return (
    <section className="relative w-full bg-white overflow-hidden border-b border-slate-200">
      
      {/* 1. DESKTOP VIEW (Screens >= 1024px) */}
      <div className="hidden lg:block relative max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14 z-10">
        <div className="grid grid-cols-12 gap-8 items-center">
          
          {/* Left Column (Content) */}
          <div className="col-span-7 space-y-5 text-left">
            
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-slate-50 clay-pill shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></span>
              <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">
                ONE FLAME • Biomass Energy
              </span>
            </div>

            {/* Display Headline - SOLID COLOR (NO GRADIENT) */}
            <h1 className="text-4xl xl:text-5xl font-display font-extrabold tracking-tight text-slate-950 leading-tight">
              Turning Agri-Waste Into<br />
              <span className="text-[#f03e00]">Powerful Clean Energy</span>
            </h1>

            {/* Subtitle - Crisp, concise & easy to read */}
            <div className="space-y-2 text-slate-700 max-w-lg">
              <p className="text-base leading-relaxed">
                Automated pellet burner bhattis replacing coal & LPG with <strong className="text-slate-950 font-bold">40% to 50% direct fuel cost savings.</strong>
              </p>
              <div className="clay-inset px-3 py-1.5 inline-block text-slate-800 font-semibold text-xs">
                कोयले और कमर्शियल गैस की तुलना में 40% से 50% तक बचत।
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3.5 pt-1">
              <Link
                href="/#products"
                className="clay-btn-orange px-6 py-3 font-black text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={onOpenEnquiry}
                className="clay-btn-white px-6 py-3 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Get Factory Quotation</span>
              </button>
            </div>

            {/* 3 Micro Badges */}
            <div className="pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-700 font-semibold">
              <div className="clay-pill bg-white px-3 py-1.5 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                <span>100% Eco Fuel</span>
              </div>
              <div className="clay-pill bg-white px-3 py-1.5 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                <span>Save 40–50% Cost</span>
              </div>
              <div className="clay-pill bg-white px-3 py-1.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                <span>&lt;1% Low Ash</span>
              </div>
            </div>

          </div>

          {/* Right Column (Hero Product Photo Showcase Card) */}
          <div className="col-span-5 relative">
            <div className="clay-card p-2.5 bg-white relative group">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src="/images/hero.png"
                  alt="One Flame Industrial Biomass Burner Bhatti"
                  className="w-full h-full object-cover object-[84%_center] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 z-10">
                  <div className="clay-pill inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 text-slate-900 font-black text-xs shadow-md">
                    <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
                    <span className="text-[#027318]">ONE</span>
                    <span className="text-[#f03e00]">FLAME</span>
                  </div>
                </div>
              </div>

              <div className="p-2.5 mt-2 rounded-xl clay-inset flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></span>
                  <span className="font-bold text-slate-900">Auto Bhatti & Burners</span>
                </div>
                <span className="font-mono text-[#027318] font-bold bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200 text-[11px]">
                  20k – 2 Lakh Kcal
                </span>
              </div>
            </div>

            {/* Factory Direct Badge */}
            <div className="absolute -bottom-3 -left-3 z-20">
              <div className="clay-card p-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#027318]" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900 leading-tight">Direct Factory Plant</div>
                  <div className="text-[10px] text-slate-500 font-medium">Gorakhpur (U.P.)</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 2. MOBILE & TABLET VIEW (Screens < 1024px) */}
      <div className="block lg:hidden px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-xl mx-auto space-y-3.5">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white clay-pill shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></span>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">
              ONE FLAME • Bio Energy
            </span>
          </div>

          <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-950 leading-tight">
            Turning Agri-Waste Into<br />
            <span className="text-[#f03e00]">Powerful Clean Energy</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Automated pellet burner bhattis replacing coal & LPG with <strong className="text-slate-950 font-bold">40% to 50% savings.</strong>
            <span className="block text-[#027318] font-bold mt-0.5">
              कोयले और कमर्शियल गैस से भारी मासिक बचत।
            </span>
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
            <Link
              href="/#products"
              className="clay-btn-orange w-full py-2.5 px-5 font-black text-xs flex items-center justify-center gap-2 text-center"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={onOpenEnquiry}
              className="clay-btn-white w-full py-2.5 px-5 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Factory Quotation</span>
            </button>
          </div>

          <div className="clay-card p-2 mt-3 group">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
              <img
                src="/images/hero.png"
                alt="One Flame Biomass Bhatti"
                className="w-full h-full object-cover object-[78%_center]"
              />
              <div className="absolute top-2.5 right-2.5 z-10">
                <div className="clay-pill inline-flex items-center gap-1 px-2 py-0.5 bg-white/95 text-slate-900 font-black text-[10px] shadow-sm">
                  <Flame className="w-3 h-3 text-[#f03e00]" />
                  <span className="text-[#027318]">ONE</span>
                  <span className="text-[#f03e00]">FLAME</span>
                </div>
              </div>
            </div>

            <div className="p-2 mt-1.5 rounded-lg clay-inset flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 text-[11px]">Auto Bhatti & Burners</span>
              <span className="font-mono text-[#027318] font-bold bg-green-50 px-2 py-0.5 rounded-full border border-green-200 text-[10px]">
                20k – 2 Lakh Kcal
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="clay-pill bg-white p-2">
              <Leaf className="w-3.5 h-3.5 text-[#027318] mx-auto mb-0.5" />
              <span className="text-[10px] text-slate-700 font-bold block">100% Eco</span>
            </div>
            <div className="clay-pill bg-white p-2">
              <TrendingUp className="w-3.5 h-3.5 text-[#f03e00] mx-auto mb-0.5" />
              <span className="text-[10px] text-slate-700 font-bold block">Save 40–50%</span>
            </div>
            <div className="clay-pill bg-white p-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#027318] mx-auto mb-0.5" />
              <span className="text-[10px] text-slate-700 font-bold block">&lt;1% Ash</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}