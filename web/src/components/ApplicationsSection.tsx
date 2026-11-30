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
    <section id="applications" className="py-8 sm:py-12 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with breathing space */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-slate-100">
          <div className="space-y-1.5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white clay-pill shadow-xs">
              <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
              <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">ONE FLAME Heat Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
              Serving Multiple <span className="text-[#f03e00]">Industries</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-xl font-medium">
              कोयले और LPG का सुरक्षित विकल्प — 40% से 50% प्रत्यक्ष ईंधन बचत।
            </p>
          </div>

          {/* Clay Tactile Filter Pills */}
          <div className="clay-inset p-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {navFilters.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all shrink-0 cursor-pointer ${
                    active
                      ? "clay-btn-orange shadow-sm"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/60"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cinematic Clay Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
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
                className="clay-card clay-card-hover overflow-hidden flex flex-col justify-between group"
              >
                {/* 1. Visual Photo Container */}
                <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={meta.image}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Top Floating Badge (Savings Highlight) */}
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-white/95 text-slate-900 text-[10px] sm:text-xs font-black flex items-center gap-1.5 clay-pill shadow-xs">
                    <TrendingUp className="w-3 h-3 text-[#f03e00] shrink-0" />
                    <span className="text-[#f03e00] font-mono">{meta.savings}</span>
                  </div>

                  {/* Top-Right Burner Model Pill */}
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-[#f03e00] text-white font-bold text-[10px] sm:text-xs shadow-sm font-mono truncate max-w-[120px] sm:max-w-none clay-pill">
                    {app.suitableBurner.split("&")[0].trim()}
                  </div>

                  {/* Hindi tag */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="inline-block px-2.5 py-1 rounded-xl bg-white/95 backdrop-blur-md text-xs font-bold text-slate-900 shadow-xs truncate max-w-full">
                      {app.titleHindi}
                    </span>
                  </div>
                </div>

                {/* 2. Bottom Card Area */}
                <div className="p-3.5 sm:p-4 bg-white text-slate-900 flex flex-col justify-between space-y-2.5 flex-1 border-t border-slate-100">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-950 group-hover:text-[#f03e00] transition line-clamp-1 leading-snug">
                      {app.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5 hidden sm:block">
                      {app.description}
                    </p>
                  </div>

                  {/* Action CTA Button */}
                  <button
                    onClick={() => onOpenEnquiry && onOpenEnquiry(`Industry Application: ${app.title}`)}
                    className="clay-btn-orange w-full py-2 px-3 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Bottom Strip in Clay Surface */}
        <div className="mt-8 clay-card p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#f03e00] text-white flex items-center justify-center font-black shrink-0 shadow-sm">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-950 leading-tight">
                Save ₹25,000 to ₹60,000 Monthly per Bhatti with ONE FLAME
              </h4>
              <p className="text-[11px] text-slate-600 mt-0.5 font-medium">
                100% replacement for commercial LPG cylinders and steam coal with ~1% ash.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenEnquiry && onOpenEnquiry("General Industrial Consultation")}
            className="clay-btn-orange px-5 py-2.5 font-black text-xs sm:text-sm shrink-0 cursor-pointer shadow-sm"
          >
            Request Factory Consultation
          </button>
        </div>

      </div>
    </section>
  );
}