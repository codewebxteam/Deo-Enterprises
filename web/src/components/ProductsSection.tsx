"use client";

import React, { useState } from "react";
import { Flame, Cpu, CheckCircle2, ChevronRight, Package, Zap, ArrowRight, Sparkles } from "lucide-react";
import { BURNER_MODELS, PELLET_SPECS, FUEL_PACKAGES } from "@/lib/data";

interface ProductsSectionProps {
  onOpenEnquiry?: (productName?: string) => void;
}

export default function ProductsSection({ onOpenEnquiry }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<"burners" | "pellets">("burners");

  return (
    <section id="products" className="py-8 sm:py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
          <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-[#ea580c] border border-orange-200 inline-flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#ff5500]" />
            <span>ONE FLAME Products</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Complete Solution for Clean & Powerful Energy
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            High calorific value biomass pellets and industrial automated burner stoves engineered for maximum thermal efficiency.
          </p>
        </div>

        {/* Top 3 Product Highlights Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8 items-stretch">
          
          {/* Card 1: Biomass Pellets */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-3">
              {/* Product Photo: pallets.png */}
              <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-slate-100 border-2 border-slate-200/90 shadow-xs flex items-center justify-center group-hover:border-emerald-500 transition-colors">
                <img
                  src="/images/pallets.png"
                  alt="Biomass Pellets (Fuel)"
                  className="h-full w-full object-cover scale-110 group-hover:scale-115 transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50/95 backdrop-blur-xs text-emerald-700 border border-emerald-300 shadow-xs">
                  Eco Solid Fuel
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition">
                  Biomass Pellets (Fuel)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1">
                  High calorific value (2800–4000 kcal/kg), low ash content (~1%), precision compressed agricultural residue pellets.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-4 border-t-2 border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700">6–10 mm Size</span>
              <button
                onClick={() => setActiveTab("pellets")}
                className="text-xs font-bold text-slate-900 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Biomass Pellet Burners */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#ff5500] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-3">
              {/* Product Photo: image.png */}
              <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-slate-50 border-2 border-slate-200/90 shadow-xs flex items-center justify-center p-2 group-hover:border-[#ff5500] transition-colors">
                <img
                  src="/images/image.png"
                  alt="Biomass Pellet Burners"
                  className="h-full w-full object-contain scale-130 group-hover:scale-135 transition-transform duration-300 drop-shadow-sm"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#060b17]/95 backdrop-blur-xs text-[#ff5500] border border-orange-500/40 shadow-xs">
                  Auto Bhatti
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#ff5500] transition">
                  Biomass Pellet Burners
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1">
                  Automatic auger feeding system with digital thermocouple temperature controller and forced secondary combustion.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-4 border-t-2 border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-[#ff5500]">20k to 2 Lakh Kcal</span>
              <button
                onClick={() => setActiveTab("burners")}
                className="text-xs font-bold text-slate-900 hover:text-[#ff5500] flex items-center gap-1 cursor-pointer"
              >
                <span>View Models</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Why Choose One Flame? */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0c1427] border-2 border-slate-800 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#ff5500]">
                  Why Choose One Flame?
                </span>
                <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse"></span>
              </div>

              <h3 className="text-base sm:text-lg font-black text-white">
                Proven Commercial Superiority
              </h3>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Renewable & Eco-Friendly Solid Fuel</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff5500] shrink-0" />
                  <span>40% to 50% Direct Cost Effective</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Advanced Automatic Feeder Technology</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff5500] shrink-0" />
                  <span>Reliable Lifetime Fuel Supply Network</span>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Gorakhpur Factory Unit</span>
              <span className="font-bold text-emerald-400">100% Tested</span>
            </div>
          </div>

        </div>

        {/* Responsive Mobile-Friendly Tab Controls */}
        <div className="flex justify-center mb-6">
          <div className="grid grid-cols-2 gap-1 p-1 sm:p-1.5 rounded-full bg-[#0c1427] border-2 border-slate-800 shadow-md w-full max-w-lg">
            <button
              onClick={() => setActiveTab("burners")}
              className={`flex items-center justify-center gap-1.5 px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer text-center ${
                activeTab === "burners"
                  ? "bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white shadow-md shadow-orange-500/25"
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
                  ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/25"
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
                  className="rounded-2xl bg-white border-2 border-slate-200 hover:border-[#ff5500] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#ff5500]">
                          {burner.modelCode}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#ff5500] transition mt-0.5">
                          {burner.name}
                        </h3>
                      </div>
                      {burner.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-[#ea580c] border border-orange-200 shrink-0">
                          {burner.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border-2 border-slate-100 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Capacity Range:</span>
                        <span className="font-bold text-slate-900">{burner.capacityRange}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Consumption:</span>
                        <span className="font-bold text-[#ea580c]">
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
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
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
                      className="w-full py-2.5 px-4 rounded-full bg-[#0c1427] hover:bg-[#1a2747] text-[#ff5500] border-2 border-slate-800 hover:border-[#ff5500] font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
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
                  <Zap className="w-5 h-5 text-emerald-600" />
                  <span>Technical Fuel Specifications</span>
                </h3>
                
                <div className="rounded-xl border-2 border-slate-200 overflow-x-auto bg-white shadow-xs">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#0c1427] text-white border-b-2 border-slate-800">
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
                          <td className="py-3 px-3 sm:px-4 text-emerald-700 font-mono font-bold">{spec.specification}</td>
                          <td className="py-3 px-3 sm:px-4 text-slate-600 hidden sm:table-cell">{spec.commercialBenefit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-orange-50 border-2 border-orange-200 text-xs text-orange-950 space-y-1">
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
                      className="p-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-emerald-500 shadow-xs flex items-center justify-between transition group"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm group-hover:text-emerald-700 transition">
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
                        className="px-3.5 py-1.5 rounded-full bg-orange-50 text-[#ff5500] hover:bg-[#ff5500] hover:text-white border border-orange-200 font-bold text-xs transition cursor-pointer shadow-2xs"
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
