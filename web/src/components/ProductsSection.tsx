"use client";

import React, { useState } from "react";
import { Flame, Cpu, CheckCircle2, ChevronRight, Package, Zap, ArrowRight } from "lucide-react";
import { BURNER_MODELS, PELLET_SPECS, FUEL_PACKAGES } from "@/lib/data";

interface ProductsSectionProps {
  onOpenEnquiry?: (productName?: string) => void;
}

export default function ProductsSection({ onOpenEnquiry }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<"burners" | "pellets">("burners");

  return (
    <section id="products" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            Our Products
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Complete Solution for Clean & Green Energy
          </h2>
          <p className="text-slate-600 text-xs sm:text-base">
            High calorific value biomass pellets and industrial automated burner stoves engineered for maximum thermal efficiency.
          </p>
        </div>

        {/* Top 3 Product Highlights Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 mb-10 sm:mb-14 items-stretch">
          
          {/* Card 1: Biomass Pellets */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#74bf1a] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              {/* Product Photo: pallets.png (Large & with permanent visible border for phone/desktop) */}
              <div className="relative w-full h-60 sm:h-72 lg:h-72 rounded-2xl overflow-hidden bg-slate-50 border-2 border-slate-200/90 shadow-xs flex items-center justify-center p-2 group-hover:border-[#74bf1a] transition-colors">
                <img
                  src="/images/pallets.png"
                  alt="Biomass Pellets (Fuel)"
                  className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/40 shadow-xs">
                  Eco Solid Fuel
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                  Biomass Pellets (Fuel)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  High calorific value (2800–4000 kcal/kg), low ash content (~1%), precision compressed agricultural residue pellets.
                </p>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-[#5c9914]">6–10 mm Size</span>
              <button
                onClick={() => setActiveTab("pellets")}
                className="text-xs sm:text-sm font-bold text-slate-900 hover:text-[#5c9914] flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Biomass Pellet Burners */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#74bf1a] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              {/* Product Photo: image.png (Large & with permanent visible border for phone/desktop) */}
              <div className="relative w-full h-60 sm:h-72 lg:h-72 rounded-2xl overflow-hidden bg-slate-50 border-2 border-slate-200/90 shadow-xs flex items-center justify-center p-2 group-hover:border-[#74bf1a] transition-colors">
                <img
                  src="/images/image.png"
                  alt="Biomass Pellet Burners"
                  className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold bg-[#0a1128] text-[#74bf1a] border border-[#1e2f5b] shadow-xs">
                  Auto Bhatti
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                  Biomass Pellet Burners
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  Automatic auger feeding system with digital thermocouple temperature controller and forced secondary combustion.
                </p>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-[#0a1128]">20k to 2 Lakh Kcal</span>
              <button
                onClick={() => setActiveTab("burners")}
                className="text-xs sm:text-sm font-bold text-slate-900 hover:text-[#5c9914] flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Models</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 3: Why Choose Us? */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#74bf1a]">
                  Why Choose Us?
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#74bf1a] animate-pulse"></span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-white">
                Proven Commercial Superiority
              </h3>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0" />
                  <span>Renewable & Eco-Friendly Solid Fuel</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0" />
                  <span>40% to 50% Direct Cost Effective</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0" />
                  <span>Advanced Automatic Feeder Technology</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0" />
                  <span>Reliable Lifetime Fuel Supply Network</span>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-[#1e2f5b] flex items-center justify-between text-xs sm:text-sm text-[#74bf1a]">
              <span className="font-semibold">Gorakhpur Factory Unit</span>
              <span className="font-bold">100% Tested</span>
            </div>
          </div>

        </div>

        {/* Responsive Mobile-Friendly Tab Controls */}
        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-2 gap-1 p-1 sm:p-1.5 rounded-full bg-[#0a1128] border border-[#1e2f5b] shadow-md w-full max-w-lg">
            <button
              onClick={() => setActiveTab("burners")}
              className={`flex items-center justify-center gap-1.5 px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer text-center ${
                activeTab === "burners"
                  ? "bg-[#74bf1a] text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Burner Models</span>
            </button>
            <button
              onClick={() => setActiveTab("pellets")}
              className={`flex items-center justify-center gap-1.5 px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer text-center ${
                activeTab === "pellets"
                  ? "bg-[#74bf1a] text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Pellet Fuel</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BURNERS SPECIFICATIONS */}
        {activeTab === "burners" && (
          <div className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BURNER_MODELS.map((burner) => (
                <div
                  key={burner.id}
                  className="rounded-2xl bg-white border border-slate-200 hover:border-[#74bf1a] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#5c9914]">
                          {burner.modelCode}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#5c9914] transition mt-0.5">
                          {burner.name}
                        </h3>
                      </div>
                      {burner.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30 shrink-0">
                          {burner.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Capacity Range:</span>
                        <span className="font-bold text-slate-900">{burner.capacityRange}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Consumption:</span>
                        <span className="font-bold text-[#5c9914]">
                          {burner.fuelConsumptionMinKgHr} – {burner.fuelConsumptionMaxKgHr} kg/hr
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Fuel Size:</span>
                        <span className="font-semibold text-slate-800">{burner.pelletSize}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700">
                      <p className="font-bold text-slate-900 uppercase text-[11px]">Engineering Highlights:</p>
                      {burner.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#74bf1a] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-100 text-xs">
                      <span className="text-slate-500 font-medium">Ideal For: </span>
                      <span className="text-slate-800 font-semibold">{burner.idealFor.slice(0, 3).join(", ")}</span>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100">
                    <button
                      onClick={() => onOpenEnquiry && onOpenEnquiry(burner.name)}
                      className="w-full py-2.5 px-4 rounded-full bg-[#0a1128] hover:bg-[#14234f] text-[#74bf1a] border border-[#1e2f5b] hover:border-[#74bf1a] font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                    >
                      <span>Enquire for {burner.modelCode}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: PELLETS FUEL */}
        {activeTab === "pellets" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#74bf1a]" />
                  <span>Technical Fuel Specifications</span>
                </h3>
                
                <div className="rounded-xl border border-slate-200 overflow-x-auto bg-white shadow-xs">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#0a1128] text-white border-b border-[#1e2f5b]">
                      <tr>
                        <th className="py-3 px-3 sm:px-4 font-bold">Parameter</th>
                        <th className="py-3 px-3 sm:px-4 font-bold">Standard Specification</th>
                        <th className="py-3 px-3 sm:px-4 font-bold hidden sm:table-cell">Operational Advantage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {PELLET_SPECS.map((spec, i) => (
                        <tr key={i}>
                          <td className="py-3 px-3 sm:px-4 text-slate-900 font-semibold">{spec.property}</td>
                          <td className="py-3 px-3 sm:px-4 text-[#5c9914] font-mono font-bold">{spec.specification}</td>
                          <td className="py-3 px-3 sm:px-4 text-slate-600 hidden sm:table-cell">{spec.commercialBenefit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-bold">⚠️ Laboratory Testing Note:</p>
                  <p className="leading-relaxed">
                    Brochure mentions Below 14% Ash, while company operational tests reveal approx 1 kg ash per 100 kg fuel burned (~1% Ash). Actual ash content varies based on raw material batch (parali, husk, or sawdust).
                  </p>
                </div>
              </div>

              {/* Fuel Ordering Packages */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Standard Packaging Options</h3>
                <div className="space-y-3">
                  {FUEL_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#74bf1a] shadow-xs flex items-center justify-between transition group"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm group-hover:text-[#5c9914] transition">
                            {pkg.name}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {pkg.weightKg} KG
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{pkg.bestFor}</p>
                      </div>

                      <button
                        onClick={() => onOpenEnquiry && onOpenEnquiry(pkg.name)}
                        className="px-3 py-1.5 rounded-full bg-[#ecf8d9] text-[#5c9914] hover:bg-[#74bf1a] hover:text-slate-950 font-bold text-xs transition cursor-pointer"
                      >
                        Order Bag
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
