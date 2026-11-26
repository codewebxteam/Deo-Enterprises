"use client";

import React from "react";
import { Search, ShoppingBag, Truck, Flame, ArrowRight, CheckCircle2 } from "lucide-react";

interface EcosystemJourneyProps {
  onOpenEnquiry?: () => void;
}

export default function EcosystemJourney({ onOpenEnquiry }: EcosystemJourneyProps) {
  const steps = [
    {
      num: "1",
      title: "Explore Products",
      desc: "Choose the right BRV burner capacity or high-calorie pellet packaging for your kitchen.",
      icon: Search
    },
    {
      num: "2",
      title: "Place Order",
      desc: "Order through our website, mobile app, or contact our authorized district dealers.",
      icon: ShoppingBag
    },
    {
      num: "3",
      title: "Get Delivery",
      desc: "Fast doorstep delivery with factory installation & live operator training support.",
      icon: Truck
    },
    {
      num: "4",
      title: "Enjoy Clean Cooking",
      desc: "Save 40% to 50% on fuel bills with clean, smoke-free automated high-flame cooking.",
      icon: Flame
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            How It Works?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Just 4 Simple Steps to Clean Energy
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From burner selection to lifelong recurring fuel supply, our ecosystem ensures zero hassle for you.
          </p>
        </div>

        {/* 4 Steps Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#74bf1a] transition-all flex flex-col justify-between group shadow-2xs hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#ecf8d9] text-[#5c9914] flex items-center justify-center font-bold shadow-xs group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-slate-300 font-mono group-hover:text-[#74bf1a] transition">
                      0{st.num}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                    {st.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ready to Go Green Callout Banner */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#74bf1a]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#74bf1a]">
              Start Today
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Ready to Go Green?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Get your high-efficiency Biomass Pellet Stove & recurring fuel bags delivered directly to your commercial bhatti or factory.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenEnquiry}
              className="px-8 py-3.5 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black text-sm transition shadow-lg shadow-[#74bf1a]/25 flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
