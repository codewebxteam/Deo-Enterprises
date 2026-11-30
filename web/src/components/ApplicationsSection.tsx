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
      accent: "#ff5500",
    },
    catering: {
      image: "/images/serve-for/wedding.png",
      tag: "Wedding Banquets",
      savings: "Save ₹25k/Event",
      icon: Sparkles,
      accent: "#f59e0b",
    },
    sweets: {
      image: "/images/serve-for/sweetehouse.png",
      tag: "Halwai & Sweets",
      savings: "Up to 45% Saving",
      icon: Flame,
      accent: "#ea580c",
    },
    bakeries: {
      image: "/images/serve-for/bakries.png",
      tag: "Bakery & Ovens",
      savings: "50% vs Diesel",
      icon: Cake,
      accent: "#d97706",
    },
    "food-processing": {
      image: "/images/serve-for/foodprocess.png",
      tag: "Steam Boilers",
      savings: "35%-45% vs Coal",
      icon: Factory,
      accent: "#16a34a",
    },
    domestic: {
      image: "/images/serve-for/communitykitchen.png",
      tag: "Community Kitchen",
      savings: "Eco Cooking",
      icon: Home,
      accent: "#10b981",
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
    <section id="applications" className="py-8 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact & Punchy Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-slate-100">
          <div className="space-y-1.5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-orange-50 text-[#ea580c] border border-orange-200">
              <Flame className="w-3 h-3 text-[#ff5500]" />
              <span>ONE FLAME Heat Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
              Serving Multiple <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b]">Industries</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
              कोयले और कमर्शियल LPG का विकल्प — 40% से 50% प्रत्यक्ष ईंधन बचत।
            </p>
          </div>

          {/* Cool Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar shrink-0">
            {navFilters.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white shadow-md shadow-orange-500/25 scale-105"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact, Cinematic Photo Cards Grid (2 cols on mobile, 3 cols on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
          {displayedApps.map((app) => {
            const meta = appMeta[app.id] || {
              image: "/images/serve-for/namkeenfactory.png",
              tag: "Industrial",
              savings: "40% Saving",
              icon: Factory,
              accent: "#ff5500",
            };

            return (
              <div
                key={app.id}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-slate-200 hover:border-[#ff5500] shadow-xs hover:shadow-xl transition-all duration-300 bg-[#0c1427] flex flex-col justify-between"
              >
                {/* 1. Visual Photo Container with Dark Cinematic Vignette */}
                <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={meta.image}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1427] via-[#0c1427]/40 to-transparent" />

                  {/* Top Floating Badge (Savings Highlight) */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#060b17]/85 backdrop-blur-md border border-white/20 text-white text-[9px] sm:text-[11px] font-bold flex items-center gap-1 shadow-xs">
                    <TrendingUp className="w-3 h-3 text-[#ff5500] shrink-0" />
                    <span className="text-[#ff5500] font-mono">{meta.savings}</span>
                  </div>

                  {/* Top-Right Burner Model Pill */}
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-black text-[9px] sm:text-[11px] shadow-sm font-mono truncate max-w-[110px] sm:max-w-none">
                    {app.suitableBurner.split("&")[0].trim()}
                  </div>

                  {/* Hindi tag placed on the bottom of the photo */}
                  <div className="absolute bottom-2 left-2 sm:left-3 right-2 sm:right-3">
                    <span className="text-[10px] sm:text-xs font-bold text-amber-300 drop-shadow-md truncate block">
                      {app.titleHindi}
                    </span>
                  </div>
                </div>

                {/* 2. Compact Bottom Card Bar */}
                <div className="p-3 sm:p-4 bg-[#0c1427] text-white flex flex-col justify-between space-y-2.5 flex-1">
                  <div>
                    <h3 className="text-xs sm:text-base font-bold text-white group-hover:text-[#ff5500] transition line-clamp-1 leading-snug">
                      {app.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-slate-400 line-clamp-2 mt-1 leading-normal hidden sm:block">
                      {app.description}
                    </p>
                  </div>

                  {/* Action CTA Button */}
                  <button
                    onClick={() => onOpenEnquiry && onOpenEnquiry(`Industry Application: ${app.title}`)}
                    className="w-full py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-xl bg-white/10 hover:bg-[#ff5500] text-white hover:text-white border border-white/15 hover:border-[#ff5500] text-[10px] sm:text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Interactive Bottom Strip */}
        <div className="mt-5 sm:mt-6 p-3 sm:p-4 rounded-2xl bg-[#0c1427] border-2 border-slate-800 text-white flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff5500] to-[#ea580c] text-white flex items-center justify-center font-black shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                Save ₹25,000 to ₹60,000 Monthly per Bhatti with ONE FLAME
              </h4>
              <p className="text-[10px] sm:text-xs text-slate-400">
                100% replacement for commercial LPG cylinders and steam coal with ~1% ash.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenEnquiry && onOpenEnquiry("General Industrial Consultation")}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-black text-xs transition active:scale-95 shrink-0 cursor-pointer shadow-md"
          >
            Request Factory Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
