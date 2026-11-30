"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap,
  Play,
  ArrowRight,
  Leaf,
  Factory,
  Flame,
  Headphones,
  ChefHat,
  ShieldCheck,
  Truck,
  X,
  Phone,
  MessageSquare,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface HeroProps {
  onOpenEnquiry?: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <section className="relative w-full bg-[#f8faf8] overflow-hidden border-b-2 border-slate-200">
      
      {/* Soft Ambient Radial Lights (Clean Cleantech Atmosphere) */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-100/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-96 h-96 rounded-full bg-emerald-100/40 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#027318_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03] pointer-events-none" />

      {/* 1. MAIN HERO GRID (Headline on Left, Prominent Real Machine on Right) */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-6 sm:pb-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Clean Typography & Direct Action */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-4 sm:space-y-6 text-left">
            
            {/* Top Category Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e8f5e9] border border-[#c8e6c9] shadow-xs">
              <Leaf className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#027318] fill-[#027318]/20 shrink-0" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#027318]">
                COMMERCIAL BIOMASS SOLUTIONS
              </span>
            </div>

            {/* Main Display Headline (100% Matching Uploaded Design) */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-display font-black tracking-tight leading-[1.14] sm:leading-[1.1]">
              <span className="block text-slate-950">
                Power Your Business.
              </span>
              <span className="block text-[#027318]">
                Not Your Fuel Bills.
              </span>
              <span className="relative inline-block text-[#f03e00]">
                Switch to Biomass.
                {/* Handcrafted Orange Underline Brush Stroke */}
                <svg
                  className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-3 sm:h-4 text-[#fd7b02] pointer-events-none"
                  viewBox="0 0 260 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 14C60 6 155 3 256 9"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M30 16C85 9 180 6 248 11"
                    stroke="#f03e00"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-lg text-slate-700 font-medium leading-relaxed max-w-xl">
              Clean, efficient heat for commercial kitchens — powered by agricultural waste.
            </p>

            {/* High-Impact CTA Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              {/* Primary: Get Free Installation */}
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="clay-btn-orange px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl hover:scale-105 transition-all text-white"
              >
                <Zap className="w-4 h-4 fill-white" />
                <span>Get Free Installation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Secondary: Watch Live Demo */}
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="flex items-center gap-2.5 sm:gap-3 px-3 py-2 text-slate-800 hover:text-[#027318] transition group cursor-pointer"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-[#027318] flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:bg-[#f0fdf4] transition">
                  <Play className="w-4 h-4 text-[#027318] fill-[#027318] ml-0.5" />
                </div>
                <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#027318]">
                  Watch Live Demo
                </span>
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: Official Real Machine Photo (Large, High-Impact & Prominent) */}
          <div className="lg:col-span-6 xl:col-span-6 relative mt-4 sm:mt-0 flex justify-center items-center">
            <div className="relative w-full max-w-xl lg:max-w-2xl group">
              
              {/* Soft Ambient 3D Depth Glow behind machine */}
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-400/20 via-amber-300/20 to-emerald-400/20 rounded-3xl blur-2xl group-hover:blur-3xl transition duration-500 opacity-70 pointer-events-none" />

              {/* The Real Machine Showcase Container */}
              <div className="relative rounded-3xl overflow-hidden bg-white/85 p-2 sm:p-3 shadow-2xl border-2 border-slate-200/90">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[16/10] bg-slate-100 shadow-inner">
                  <img
                    src="/images/hero.png"
                    alt="One Flame Official Automated Commercial Pellet Bhatti Machine"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Top-Right Badge: 1100°C Constant Blue Flame */}
                  <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] sm:text-xs font-mono font-bold text-white shadow-md flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse" />
                    <span>1100°C Constant Flame</span>
                  </div>

                  {/* Bottom-Left Badge: Direct Factory Tested */}
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] sm:text-xs font-bold text-slate-900 shadow-md flex items-center gap-1.5 border border-slate-200/60">
                    <Leaf className="w-3.5 h-3.5 text-[#027318]" />
                    <span>50% Fuel Cost Saving</span>
                  </div>

                  {/* Bottom-Right Tag: Plant in Gorakhpur */}
                  <div className="absolute bottom-3 right-3 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-md">
                    <Factory className="w-3.5 h-3.5 text-amber-300" />
                    <span>Gorakhpur Plant Firing</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 2. FLOATING 4-ITEM TRUST STRIP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 sm:mt-4 relative z-20">
        <div className="bg-white rounded-2xl sm:rounded-full border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)] py-3 sm:py-4 px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            
            {/* 1. Direct Manufacturing Plant – Gorakhpur */}
            <div className="flex items-center gap-2.5 sm:gap-3 px-2 sm:px-4 py-1">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0 shadow-2xs">
                <Factory className="w-4 sm:w-5 h-4 sm:h-5 text-[#027318]" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                  Direct Manufacturing
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                  Plant – Gorakhpur
                </p>
              </div>
            </div>

            {/* 2. Automated & Efficient */}
            <div className="flex items-center gap-2.5 sm:gap-3 px-2 sm:px-4 py-1 pt-2 md:pt-1">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 shadow-2xs">
                <Flame className="w-4 sm:w-5 h-4 sm:h-5 text-[#f03e00] fill-[#f03e00]/20" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                  Automated &amp; Efficient
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                  Microcontroller Auger
                </p>
              </div>
            </div>

            {/* 3. Installation & Technical Support */}
            <div className="flex items-center gap-2.5 sm:gap-3 px-2 sm:px-4 py-1 pt-2 md:pt-1">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 shadow-2xs">
                <Headphones className="w-4 sm:w-5 h-4 sm:h-5 text-[#027318]" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                  Installation &amp;
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                  Technical Support
                </p>
              </div>
            </div>

            {/* 4. Ideal for Commercial Kitchens */}
            <div className="flex items-center gap-2.5 sm:gap-3 px-2 sm:px-4 py-1 pt-2 md:pt-1">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 shadow-2xs">
                <ChefHat className="w-4 sm:w-5 h-4 sm:h-5 text-[#0f766e]" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                  Ideal for Commercial
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                  Kitchens &amp; Halwai
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. BOTTOM CURVED ORGANIC GREEN ECO RIBBON */}
      <div className="relative w-full mt-6 sm:mt-10 overflow-hidden leading-none">
        
        {/* Smooth Organic Wave Shape connecting seamlessly to ribbon */}
        <div className="w-full overflow-hidden leading-none">
          <svg
            className="w-full h-6 sm:h-10 text-[#035414] -mb-[1px] block"
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0,35 C320,65 520,5 820,20 C1100,35 1280,55 1440,25 L1440,60 L0,60 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Green Ribbon Body */}
        <div className="bg-gradient-to-r from-[#035414] via-[#027318] to-[#01400d] text-white pt-3 pb-4 sm:pt-4 sm:pb-5 px-4 sm:px-8 shadow-inner">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
            
            {/* 3 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-8 w-full md:w-auto">
              
              {/* 1. Eco-Friendly */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Leaf className="w-4 h-4 text-emerald-300" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-xs sm:text-sm text-white leading-tight">Eco-Friendly</p>
                  <p className="text-[11px] text-emerald-200/90 font-medium">Green Energy</p>
                </div>
              </div>

              {/* 2. Reliable Performance */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-xs sm:text-sm text-white leading-tight">Reliable Performance</p>
                  <p className="text-[11px] text-emerald-200/90 font-medium">Long-Term Savings</p>
                </div>
              </div>

              {/* 3. Assured Fuel Supply */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-emerald-300" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-xs sm:text-sm text-white leading-tight">Assured Fuel Supply</p>
                  <p className="text-[11px] text-emerald-200/90 font-medium">On Time Delivery</p>
                </div>
              </div>

            </div>

            {/* Right Script Accent Typography */}
            <div className="text-center md:text-right shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/15 w-full md:w-auto">
              <span className="font-serif italic text-sm sm:text-base text-emerald-100 tracking-wide">
                Clean Energy for a Sustainable Tomorrow
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* 4. LIVE FIRING DEMO MODAL */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="clay-card p-5 sm:p-6 bg-white max-w-lg w-full relative shadow-2xl border-2 border-slate-200">
            
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#f03e00]" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg text-slate-900 leading-tight">
                  One Flame Live Firing Demonstration
                </h3>
                <p className="text-xs text-slate-600">
                  Baikunthpur Plant, Gorakhpur (U.P.)
                </p>
              </div>
            </div>

            {/* Demo Image Preview */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/10 border border-slate-200 mb-4">
              <img
                src="/images/hero.png"
                alt="One Flame Official Pellet Bhatti"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3 text-white">
                <div>
                  <p className="font-bold text-sm">1100°C High-Heat Smoke-Free Firing</p>
                  <p className="text-xs text-white/80">Save ₹100/hr compared to Commercial LPG</p>
                </div>
              </div>
            </div>

            {/* Highlights List */}
            <div className="space-y-2 mb-4 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                <span><strong>Instant Digital Ignition:</strong> 0 से 800°C सटीक तापमान नियंत्रण।</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                <span><strong>Auto Pellet Feeding:</strong> स्वचालित ऑगर से लगातार एकसमान आंच।</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                <span><strong>Zero Black Soot:</strong> बर्तनों पर कोई कालिख नहीं, 100% धुआं-मुक्त।</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME team, I want to watch a live video call demonstration of your Biomass Bhatti.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn-green flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer text-white"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Live Demo</span>
              </a>

              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="clay-btn-orange flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer text-white"
              >
                <Phone className="w-4 h-4" />
                <span>Direct Call Expert</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
