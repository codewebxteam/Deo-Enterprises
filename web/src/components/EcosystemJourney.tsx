"use client";

import React from "react";
import { Search, ShoppingBag, Truck, Flame, ArrowRight, CheckCircle2, MessageSquare, Phone, Sparkles } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface EcosystemJourneyProps {
  onOpenEnquiry?: () => void;
}

export default function EcosystemJourney({ onOpenEnquiry }: EcosystemJourneyProps) {
  const steps = [
    {
      num: "01",
      title: "Select Burner Capacity",
      titleHindi: "बर्नर क्षमता का चयन",
      desc: "Choose between BRV30, BRV50-1, or BRV50-2 models based on your kitchen or boiler requirements.",
      tag: "20k to 2 Lakh Kcal",
      icon: Search
    },
    {
      num: "02",
      title: "Place Direct Order",
      titleHindi: "ऑर्डर एवं बुकिंग",
      desc: "Connect directly with our Gorakhpur plant via website, phone, or authorized district distributors.",
      tag: "Instant Factory Rates",
      icon: ShoppingBag
    },
    {
      num: "03",
      title: "Doorstep Delivery & Setup",
      titleHindi: "डिलीवरी एवं इंस्टॉलेशन",
      desc: "Fast dispatch of burner units and pellet fuel bags, accompanied by live operator setup and training.",
      tag: "On-Site Demonstration",
      icon: Truck
    },
    {
      num: "04",
      title: "Save 40%–50% on Fuel",
      titleHindi: "भारी बचत और धुआं-मुक्त कुकिंग",
      desc: "Enjoy automatic, uniform, high-temperature flame with regular monthly doorstep pellet refills.",
      tag: "Recurring Fuel Supply",
      icon: Flame
    }
  ];

  return (
    <section className="py-10 sm:py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border-2 border-[#74bf1a]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#5c9914]" />
            <span>The DEO 4-Step Ecosystem • आसान और सुगम प्रक्रिया</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Just 4 Simple Steps to Switch to Clean Energy
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            चयन से लेकर निरंतर ईंधन आपूर्ति तक — संपूर्ण बायोमास समाधान एक ही छत के नीचे।
          </p>
        </div>

        {/* 4 Steps Grid with Permanent 2px Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 flex flex-col justify-between space-y-4 shadow-sm hover:border-[#74bf1a] transition-colors group relative overflow-hidden"
              >
                {/* Top colored indicator */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-slate-200 group-hover:bg-[#74bf1a] transition-colors" />

                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#ecf8d9] text-[#5c9914] border-2 border-[#74bf1a]/30 flex items-center justify-center font-bold shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-slate-300 font-mono group-hover:text-[#5c9914] transition">
                      {st.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-xs font-bold text-[#5c9914] mt-0.5">{st.titleHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5c9914] shrink-0" />
                  <span>{st.tag}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ready to Go Green Callout Banner */}
        <div className="mt-8 sm:mt-12 p-5 sm:p-8 rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#74bf1a]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 text-center lg:text-left relative z-10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#74bf1a] block">
              Instant Plant Dispatch
            </span>
            <h3 className="text-xl sm:text-3xl font-black text-white">
              Ready to Cut Fuel Costs & Upgrade Your Kitchen?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Get factory-direct pricing on automated bhattis and doorstep recurring pellet deliveries throughout Eastern UP and Bihar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0 relative z-10">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="px-6 py-3.5 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black text-xs sm:text-sm transition shadow-lg shadow-[#74bf1a]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Get Factory Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello Deo Enterprise, I want to discuss installing a Biomass Pellet Burner at my setup.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-[#0f1c3f] hover:bg-[#182b5e] text-[#74bf1a] border-2 border-[#1e2f5b] font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
