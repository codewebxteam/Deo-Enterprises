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
    <section className="py-8 sm:py-12 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Generous Breathing Room */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">The ONE FLAME 4-Step Ecosystem</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            4 Simple Steps to <span className="text-[#f03e00]">Clean Energy</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            चयन से निरंतर ईंधन आपूर्ति तक — संपूर्ण बायोमास समाधान।
          </p>
        </div>

        {/* 4 Steps Grid in Claymorphism */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="clay-card clay-card-hover p-4 sm:p-5 flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#f03e00] border border-orange-200 flex items-center justify-center font-bold shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-300 font-mono group-hover:text-[#f03e00] transition">
                      {st.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-xs font-bold text-[#f03e00] mt-0.5">{st.titleHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {st.desc}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                  <span>{st.tag}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ready to Go Green Callout Banner in Claymorphism */}
        <div className="clay-card p-5 sm:p-7 bg-[#f8faf8] flex flex-col lg:flex-row items-center justify-between gap-6">
          
          <div className="space-y-1.5 text-center lg:text-left">
            <span className="clay-pill px-3 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#f03e00] bg-white inline-block">
              Instant Plant Dispatch
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-slate-950">
              Ready to Upgrade with ONE FLAME?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium">
              Factory-direct pricing on automated bhattis and doorstep pellet deliveries in Eastern UP & Bihar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="clay-btn-orange px-6 py-3 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>Get Factory Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I want to discuss installing a Biomass Pellet Burner at my setup.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn-green px-5 py-3 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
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