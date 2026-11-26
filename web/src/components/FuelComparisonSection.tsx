"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Zap, ShieldCheck } from "lucide-react";

export default function FuelComparisonSection() {
  return (
    <section id="comparison" className="py-14 sm:py-16 bg-[#f8fafc] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Comparison Container with 30% Navy & 40% Logo Green Branding */}
        <div className="rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] p-5 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#74bf1a]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & CTA */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-4 text-center lg:text-left">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#74bf1a]/20 text-[#74bf1a] border border-[#74bf1a]/40 inline-block">
                Economics & Savings
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white leading-tight">
                Fuel Comparison: Smart Choice for a Greener Tomorrow.
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Compare actual commercial operating costs per hour between traditional high-polluting fuels and Deo Biomass Pellets.
              </p>
              <div className="pt-1">
                <Link
                  href="/#calculator"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-[#74bf1a]/20 active:scale-95"
                >
                  <span>Calculate Your Savings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Center & Right: Visual Comparison Box */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                
                {/* Conventional Fuel Box */}
                <div className="sm:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#0f1c3f] border border-[#1e2f5b] text-center space-y-2">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                    Conventional Fuel
                  </span>
                  <div className="text-xs text-slate-400">Commercial LPG / Raw Steam Coal</div>
                  <div className="text-2xl sm:text-3xl font-black text-red-400 font-mono py-1">
                    ₹250 <span className="text-xs text-slate-400 font-normal">/ Hour</span>
                  </div>
                  <div className="text-[11px] text-slate-400 bg-[#070c1e] p-2 rounded-lg">
                    High soot, fluctuating gas rates, and high maintenance
                  </div>
                </div>

                {/* VS Badge */}
                <div className="sm:col-span-2 text-center py-1 sm:py-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#74bf1a] text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center mx-auto shadow-md">
                    VS
                  </div>
                </div>

                {/* Biomass Pellet Burner Box */}
                <div className="sm:col-span-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#122452] to-[#0f1c3f] border-2 border-[#74bf1a] text-center space-y-2 relative shadow-lg">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#74bf1a]">
                    Biomass Pellet Burner
                  </span>
                  <div className="text-xs text-slate-300">DEO Clean Agri-Pellets (6–10mm)</div>
                  <div className="text-2xl sm:text-3xl font-black text-[#74bf1a] font-mono py-1">
                    ₹150 <span className="text-xs text-slate-300 font-normal">/ Hour</span>
                  </div>
                  <div className="text-[11px] text-slate-200 bg-[#070c1e] p-2 rounded-lg font-medium">
                    Automated steady heat, ~1% ash residue, zero smoke
                  </div>
                </div>

              </div>

              {/* Big Saving Callout Footer Inside Box */}
              <div className="mt-5 sm:mt-6 p-4 rounded-2xl bg-[#070c1e] border border-[#1e2f5b] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#74bf1a] text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center shrink-0">
                    40%-50%
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">Direct Operating Cost Reduction</h4>
                    <p className="text-[11px] sm:text-xs text-slate-400">Save approx. ₹25,000 to ₹60,000 monthly per industrial bhatti</p>
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs text-[#74bf1a] font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Tested & Proven Field Results</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
