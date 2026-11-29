"use client";

import React, { useState } from "react";
import { UtensilsCrossed, Sparkles, Cake, Flame, Factory, Home, CheckCircle2, ArrowRight, TrendingUp, Zap, ShieldCheck } from "lucide-react";
import { TARGET_APPLICATIONS } from "@/lib/data";

interface ApplicationsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function ApplicationsSection({ onOpenEnquiry }: ApplicationsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const iconMap: Record<string, any> = {
    UtensilsCrossed: UtensilsCrossed,
    Sparkles: Sparkles,
    Cake: Cake,
    Flame: Flame,
    Factory: Factory,
    Home: Home,
  };

  const appImages: Record<string, string> = {
    namkeen: "/images/serve-for/namkeenfactory.png",
    catering: "/images/serve-for/wedding.png",
    sweets: "/images/serve-for/sweetehouse.png",
    bakeries: "/images/serve-for/bakries.png",
    "food-processing": "/images/serve-for/foodprocess.png",
    domestic: "/images/serve-for/communitykitchen.png",
  };

  const industryThemes: Record<string, { gradient: string; accentColor: string; badge: string }> = {
    namkeen: {
      gradient: "from-amber-500/15 via-orange-500/10 to-transparent",
      accentColor: "#f59e0b",
      badge: "Continuous Frying (180°C)",
    },
    catering: {
      gradient: "from-purple-500/15 via-pink-500/10 to-transparent",
      accentColor: "#a855f7",
      badge: "Mega Weddings & Banquets",
    },
    bakeries: {
      gradient: "from-amber-600/15 via-yellow-500/10 to-transparent",
      accentColor: "#d97706",
      badge: "Rotary & Deck Ovens",
    },
    sweets: {
      gradient: "from-rose-500/15 via-red-500/10 to-transparent",
      accentColor: "#f43f5e",
      badge: "Khoya & Chashni Vats",
    },
    "food-processing": {
      gradient: "from-blue-600/15 via-cyan-500/10 to-transparent",
      accentColor: "#0284c7",
      badge: "Steam Boilers & Process Lines",
    },
    domestic: {
      gradient: "from-emerald-500/15 via-green-500/10 to-transparent",
      accentColor: "#10b981",
      badge: "Community & Kitchen Stoves",
    },
  };

  const industriesNav = [
    { id: "all", title: "All Industries", titleHindi: "सभी उद्योग", icon: Factory },
    { id: "namkeen", title: "Namkeen Plants", titleHindi: "नमकीन इकाइयाँ", icon: UtensilsCrossed },
    { id: "catering", title: "Wedding Catering", titleHindi: "शादी कैटरर्स", icon: Sparkles },
    { id: "sweets", title: "Halwai & Sweets", titleHindi: "हलवाई व मिठाई", icon: Flame },
    { id: "bakeries", title: "Bakeries & Ovens", titleHindi: "बेकरी ओवन", icon: Cake },
    { id: "food-processing", title: "Boilers & Plants", titleHindi: "स्टीम बॉयलर्स", icon: Factory },
  ];

  const filteredApps = selectedFilter === "all"
    ? TARGET_APPLICATIONS
    : TARGET_APPLICATIONS.filter((app) => app.id === selectedFilter);

  return (
    <section id="applications" className="py-10 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30 inline-block">
            Our Applications
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Serving Multiple <span className="text-[#5c9914]">Industries</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            कोयले और कमर्शियल एलपीजी को बदलकर नमकीन फैक्ट्री, कैटरिंग, हलवाई, बेकरी व बॉयलर्स में <strong className="text-slate-900 font-bold">40% से 50% प्रत्यक्ष ईंधन बचत</strong>।
          </p>
        </div>

        {/* Graphical Industry Pill Selector Ribbon */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 no-scrollbar">
          {industriesNav.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedFilter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedFilter(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 transition-all duration-200 shrink-0 cursor-pointer shadow-2xs ${
                  isSelected
                    ? "bg-[#0a1128] border-[#74bf1a] text-white shadow-md shadow-[#74bf1a]/20 scale-[1.02]"
                    : "bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                  isSelected ? "bg-[#74bf1a] text-slate-950 font-bold" : "bg-slate-100 text-slate-600"
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-left leading-tight">
                  <span className="block text-xs font-bold">{item.title}</span>
                  <span className={`text-[10px] ${isSelected ? "text-[#74bf1a]" : "text-slate-400"}`}>
                    {item.titleHindi}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Application Cards Grid with Real Photographs & Permanent Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredApps.map((app) => {
            const Icon = iconMap[app.icon] || Flame;
            const theme = industryThemes[app.id] || {
              gradient: "from-slate-500/10 to-transparent",
              accentColor: "#5c9914",
              badge: "Industrial Heating",
            };
            const photoUrl = appImages[app.id] || "/images/serve-for/namkeenfactory.png";

            return (
              <div
                key={app.id}
                className="rounded-3xl bg-white border-2 border-slate-200/90 hover:border-[#74bf1a] flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl group overflow-hidden relative"
              >
                {/* 1. Dedicated Real Industry Photograph Header */}
                <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img
                    src={photoUrl}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Top-Left Floating Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050b16]/85 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold shadow-xs">
                    <Icon className="w-3.5 h-3.5 text-[#74bf1a]" />
                    <span>{theme.badge}</span>
                  </div>

                  {/* Top-Right Burner Compatibility Tag */}
                  <span className="absolute top-3 right-3 text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#74bf1a] text-slate-950 shadow-md">
                    {app.suitableBurner}
                  </span>

                  {/* Bottom Hindi Title on Photo */}
                  <div className="absolute bottom-2.5 left-4 right-4">
                    <span className="text-xs font-bold text-[#74bf1a] drop-shadow-md">
                      {app.titleHindi}
                    </span>
                  </div>
                </div>

                {/* 2. Card Content Body */}
                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Official Industry Title */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                        {app.title}
                      </h3>
                    </div>

                    {/* Graphical Commercial Advantage Box */}
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#0a1128] to-[#0f1c3f] text-white border-2 border-[#1e2f5b] shadow-xs space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-300">
                        <span className="flex items-center gap-1 font-medium">
                          <TrendingUp className="w-3.5 h-3.5 text-[#74bf1a]" />
                          Commercial Saving:
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">Tested Metric</span>
                      </div>
                      <div className="text-sm font-black text-[#74bf1a] font-mono">
                        {app.typicalSavings}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {app.description}
                    </p>

                    {/* Benefits Checklist with Custom Graphical Icons */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      {app.benefits.map((b, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0 mt-0.5" />
                          <span className="leading-snug">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA Button */}
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <button
                      onClick={() => onOpenEnquiry && onOpenEnquiry(`Application: ${app.title}`)}
                      className="w-full py-2.5 px-4 rounded-full bg-slate-50 hover:bg-[#74bf1a] text-slate-900 hover:text-slate-950 border-2 border-slate-200 hover:border-[#74bf1a] text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs group-hover:bg-[#74bf1a] group-hover:border-[#74bf1a] group-hover:text-slate-950"
                    >
                      <span>Enquire for {app.title.split("&")[0].trim()}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Graphical ROI Comparison Strip at Bottom */}
        <div className="mt-10 sm:mt-12 rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] p-5 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#74bf1a]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-center lg:text-left">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#74bf1a]/20 text-[#74bf1a] border border-[#74bf1a]/40 inline-block">
                Industrial Economic Proof
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                How Much Can Your Business Save Every Month?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Switch from high-cost commercial LPG and smoky coal to our automated biomass pellet burners.
              </p>
            </div>

            {/* 3 Quick Stat Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto">
              <div className="p-3.5 rounded-2xl bg-[#0f1c3f] border border-[#1e2f5b] text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Namkeen Plant</span>
                <span className="text-sm sm:text-base font-black text-[#74bf1a] font-mono">₹45,000/mo</span>
                <span className="text-[10px] text-slate-400 block">Typical Savings</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0f1c3f] border border-[#1e2f5b] text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Wedding Caterer</span>
                <span className="text-sm sm:text-base font-black text-[#74bf1a] font-mono">₹25,000/event</span>
                <span className="text-[10px] text-slate-400 block">Per Major Event</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0f1c3f] border border-[#1e2f5b] text-center space-y-1 col-span-2 sm:col-span-1">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Bakery / Halwai</span>
                <span className="text-sm sm:text-base font-black text-[#74bf1a] font-mono">40% - 50%</span>
                <span className="text-[10px] text-slate-400 block">Fuel Cost Reduction</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
