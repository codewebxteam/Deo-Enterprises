"use client";

import React, { useState } from "react";
import { UtensilsCrossed, Sparkles, Cake, Flame, Factory, Home, ArrowRight, TrendingUp, Zap, CheckCircle2 } from "lucide-react";
import { TARGET_APPLICATIONS } from "@/lib/data";

interface ApplicationsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function ApplicationsSection({ onOpenEnquiry }: ApplicationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const appMeta: Record<string, { image: string; tag: string; savings: string; icon: any; accent: string }> = {
    namkeen: {
      image: "/images/serve-for/namkeenfactory.png",
      tag: "Namkeen & Farsan",
      savings: "40%-55% vs LPG",
      icon: UtensilsCrossed,
      accent: "#f03e00",
    },
    catering: {
      image: "/images/serve-for/wedding.png",
      tag: "Wedding Banquets",
      savings: "Save ₹25k/Event",
      icon: Sparkles,
      accent: "#fd7b02",
    },
    sweets: {
      image: "/images/serve-for/sweetehouse.png",
      tag: "Halwai & Sweets",
      savings: "Up to 45% Saving",
      icon: Flame,
      accent: "#f03e00",
    },
    bakeries: {
      image: "/images/serve-for/bakries.png",
      tag: "Bakery & Ovens",
      savings: "50% vs Diesel",
      icon: Cake,
      accent: "#fd7b02",
    },
    "food-processing": {
      image: "/images/serve-for/foodprocess.png",
      tag: "Steam Boilers",
      savings: "35%-45% vs Coal",
      icon: Factory,
      accent: "#027318",
    },
    domestic: {
      image: "/images/serve-for/communitykitchen.png",
      tag: "Community Kitchen",
      savings: "Eco Cooking",
      icon: Home,
      accent: "#027318",
    },
  };

  const navFilters = [
    { id: "all", label: "All (6)" },
    { id: "namkeen", label: "Namkeen" },
    { id: "catering", label: "Weddings" },
    { id: "sweets", label: "Halwai" },
    { id: "bakeries", label: "Bakeries" },
    { id: "food-processing", label: "Boilers" },
    { id: "domestic", label: "Kitchens" },
  ];

  const displayedApps = activeFilter === "all"
    ? TARGET_APPLICATIONS
    : TARGET_APPLICATIONS.filter((a) => a.id === activeFilter);

  return (
    <section id="applications" className="py-8 sm:py-14 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact & Punchy Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b-2 border-slate-100">
          <div className="space-y-1.5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-orange-50 text-[#f03e00] border-2 border-orange-200 shadow-2xs">
              <Flame className="w-3 h-3 text-[#f03e00]" />
              <span>ONE FLAME Heat Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
              Serving Multiple <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#027318] via-[#fd7b02] to-[#f03e00]">Industries</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium">
              कोयले और कमर्शियल LPG का सुरक्षित विकल्प — 40% से 50% प्रत्यक्ष ईंधन बचत।
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar shrink-0">
            {navFilters.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white shadow-md shadow-orange-500/20"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cinematic Photo Cards Grid (Light Mode) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
          {displayedApps.map((app) => {
            const meta = appMeta[app.id] || {
              image: "/images/serve-for/namkeenfactory.png",
              tag: "Industrial",
              savings: "40% Saving",
              icon: Factory,
              accent: "#f03e00",
            };

            return (
              <div
                key={app.id}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-slate-200 hover:border-[#fd7b02] shadow-2xs hover:shadow-lg transition-all duration-300 bg-white flex flex-col justify-between"
              >
                {/* 1. Visual Photo Container */}
                <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={meta.image}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Top Floating Badge (Savings Highlight) */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/95 backdrop-blur-md border-2 border-slate-200 text-slate-900 text-[9px] sm:text-[11px] font-black flex items-center gap-1 shadow-xs">
                    <TrendingUp className="w-3 h-3 text-[#f03e00] shrink-0" />
                    <span className="text-[#f03e00] font-mono">{meta.savings}</span>
                  </div>

                  {/* Top-Right Burner Model Pill */}
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-bold text-[9px] sm:text-[11px] shadow-sm font-mono truncate max-w-[110px] sm:max-w-none">
                    {app.suitableBurner.split("&")[0].trim()}
                  </div>

                  {/* Hindi tag placed on the bottom of the photo with frosted glass badge */}
                  <div className="absolute bottom-2 left-2 sm:left-3 right-2 sm:right-3">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-md border border-slate-200 text-[10px] sm:text-xs font-bold text-slate-900 shadow-xs truncate max-w-full">
                      {app.titleHindi}
                    </span>
                  </div>
                </div>

                {/* 2. Bottom Card Area (Light Mode) */}
                <div className="p-3 sm:p-4 bg-white text-slate-900 flex flex-col justify-between space-y-2.5 flex-1 border-t-2 border-slate-100">
                  <div>
                    <h3 className="text-xs sm:text-base font-bold text-slate-900 group-hover:text-[#f03e00] transition line-clamp-1 leading-snug">
                      {app.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-slate-600 line-clamp-2 mt-1 leading-normal hidden sm:block">
                      {app.description}
                    </p>
                  </div>

                  {/* Action CTA Button */}
                  <button
                    onClick={() => onOpenEnquiry && onOpenEnquiry(`Industry Application: ${app.title}`)}
                    className="w-full py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-xl bg-orange-50 hover:bg-gradient-to-r hover:from-[#f03e00] hover:to-[#fd7b02] text-[#f03e00] hover:text-white border-2 border-orange-200 text-[10px] sm:text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <span>Get Free Quote</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Interactive Bottom Strip (Light Mode) */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white flex items-center justify-center font-black shrink-0 shadow-xs">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                Save ₹25,000 to ₹60,000 Monthly per Bhatti with ONE FLAME
              </h4>
              <p className="text-[10px] sm:text-xs text-slate-600">
                100% replacement for commercial LPG cylinders and steam coal with ~1% ash.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenEnquiry && onOpenEnquiry("General Industrial Consultation")}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] hover:opacity-95 text-white font-black text-xs transition active:scale-95 shrink-0 cursor-pointer shadow-md shadow-orange-500/20"
          >
            Request Factory Consultation
          </button>
        </div>

      </div>
    </section>
  );
}