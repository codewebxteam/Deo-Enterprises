"use client";

import React from "react";
import { UtensilsCrossed, Sparkles, Cake, Flame, Factory, Home, CheckCircle2, ArrowRight } from "lucide-react";
import { TARGET_APPLICATIONS } from "@/lib/data";

interface ApplicationsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function ApplicationsSection({ onOpenEnquiry }: ApplicationsSectionProps) {
  const iconMap: Record<string, any> = {
    UtensilsCrossed: UtensilsCrossed,
    Sparkles: Sparkles,
    Cake: Cake,
    Flame: Flame,
    Factory: Factory,
    Home: Home,
  };

  const industriesList = [
    { title: "Namkeen Factories", icon: UtensilsCrossed, tag: "Continuous Frying" },
    { title: "Catering", icon: Sparkles, tag: "Weddings & Banquets" },
    { title: "Hotels & Restaurants", icon: Flame, tag: "Commercial Kitchens" },
    { title: "Canteens", icon: UtensilsCrossed, tag: "Bulk Institutional Food" },
    { title: "Bakeries", icon: Cake, tag: "Rotational Ovens" },
    { title: "Sweets Manufacturing", icon: Flame, tag: "Khoya & Chashni Vats" },
    { title: "Food Processing Units", icon: Factory, tag: "Industrial Steam Boilers" },
  ];

  return (
    <section id="applications" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            Our Applications
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Serving Multiple Industries
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From namkeen frying factories to mega wedding caterers and industrial boilers, DEO Enterprise delivers reliable energy with 40%–50% cost savings.
          </p>
        </div>

        {/* Quick Industry Pill Grid as seen in reference mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-14">
          {industriesList.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={i}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#74bf1a] hover:bg-white transition-all text-center space-y-2 shadow-2xs hover:shadow-md group"
              >
                <div className="w-12 h-12 rounded-full bg-[#0a1128] text-[#74bf1a] flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                  {ind.title}
                </h4>
                <span className="text-[10px] text-slate-500 font-medium block">
                  {ind.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Detailed Application Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TARGET_APPLICATIONS.map((app) => {
            const Icon = iconMap[app.icon] || Flame;
            return (
              <div
                key={app.id}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#74bf1a] hover:bg-white flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-xl group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#ecf8d9] text-[#5c9914] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#0a1128] text-[#74bf1a] border border-[#1e2f5b]">
                      {app.suitableBurner}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                      {app.title}
                    </h3>
                    <p className="text-xs text-[#5c9914] font-bold">{app.titleHindi}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0a1128] text-white border border-[#1e2f5b] text-xs font-bold flex items-center justify-between">
                    <span>Commercial Advantage:</span>
                    <span className="text-[#74bf1a]">{app.typicalSavings}</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{app.description}</p>

                  <div className="space-y-2 pt-2">
                    {app.benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#74bf1a] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200">
                  <button
                    onClick={() => onOpenEnquiry && onOpenEnquiry(`Application: ${app.title}`)}
                    className="w-full py-2.5 px-3 rounded-full bg-white hover:bg-[#74bf1a] hover:text-slate-950 text-slate-800 border border-slate-300 hover:border-[#74bf1a] text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Enquire for {app.title.split("&")[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
