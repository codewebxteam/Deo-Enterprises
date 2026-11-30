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
    <section id="products" className="py-16 sm:py-24 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with generous breathing space */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">ONE FLAME Products</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Complete Solution for Clean & Powerful Energy
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            High calorific value biomass pellets and industrial automated burner stoves engineered for maximum thermal efficiency.
          </p>
        </div>

        {/* Top 3 Product Highlights Overview in 3D Clay Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 items-stretch">
          
          {/* Card 1: Biomass Pellets */}
          <div className="clay-card clay-card-hover p-6 flex flex-col justify-between group">
            <div className="space-y-4">
              {/* Product Photo: pallets.png */}
              <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-inner flex items-center justify-center">
                <img
                  src="/images/pallets.png"
                  alt="Biomass Pellets (Fuel)"
                  className="h-full w-full object-cover scale-110 group-hover:scale-115 transition-transform duration-300"
                />
                <span className="clay-pill absolute top-3 right-3 px-3 py-1 text-[11px] font-bold bg-white/95 text-[#027318] shadow-xs">
                  Eco Solid Fuel
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#027318] transition">
                  Biomass Pellets (Fuel)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  High calorific value (2800–4000 kcal/kg), low ash content (~1%), precision compressed agricultural residue pellets.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-[#027318] bg-green-50 px-3 py-1 rounded-full border border-green-200">
                6–10 mm Size
              </span>
              <button
                onClick={() => setActiveTab("pellets")}
                className="clay-btn-white px-4 py-2 text-xs font-bold text-slate-900 hover:text-[#027318] flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Biomass Pellet Burners */}
          <div className="clay-card clay-card-hover p-6 flex flex-col justify-between group">
            <div className="space-y-4">
              {/* Product Photo: image.png */}
              <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 shadow-inner flex items-center justify-center p-3">
                <img
                  src="/images/image.png"
                  alt="Biomass Pellet Burners"
                  className="h-full w-full object-contain scale-125 group-hover:scale-130 transition-transform duration-300 drop-shadow-sm"
                />
                <span className="clay-pill absolute top-3 right-3 px-3 py-1 text-[11px] font-bold bg-white/95 text-[#f03e00] shadow-xs">
                  Auto Bhatti
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#f03e00] transition">
                  Biomass Pellet Burners
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  Automatic auger feeding system with digital thermocouple temperature controller and forced secondary combustion.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-[#f03e00] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                20k to 2 Lakh Kcal
              </span>
              <button
                onClick={() => setActiveTab("burners")}
                className="clay-btn-white px-4 py-2 text-xs font-bold text-slate-900 hover:text-[#f03e00] flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Models</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Why Choose One Flame? (Tactile Clay Surface) */}
          <div className="clay-card p-6 bg-gradient-to-br from-orange-50/50 via-white to-green-50/40 border border-orange-200/80 flex flex-col justify-between relative overflow-hidden group">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="clay-pill px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#f03e00] bg-white">
                  Why Choose One Flame?
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#027318] animate-pulse"></span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-slate-950">
                Proven Commercial Superiority
              </h3>

              <div className="space-y-2.5 text-xs text-slate-800 font-semibold">
                <div className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>Renewable & Eco-Friendly Solid Fuel</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>40% to 50% Direct Cost Effective</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>Advanced Automatic Feeder Technology</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>Reliable Lifetime Fuel Supply Network</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">Gorakhpur Factory Unit</span>
              <span className="clay-pill px-3 py-0.5 font-black text-[#027318] bg-green-50 text-[10px]">
                100% Tested
              </span>
            </div>
          </div>

        </div>

        {/* Tactile Clay Tab Controls */}
        <div className="flex justify-center mb-10">
          <div className="clay-inset grid grid-cols-2 gap-2 p-2 w-full max-w-md">
            <button
              onClick={() => setActiveTab("burners")}
              className={`flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer text-center ${
                activeTab === "burners"
                  ? "clay-btn-orange font-black shadow-md"
                  : "text-slate-700 hover:text-slate-950 hover:bg-white/50"
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Burner Models</span>
            </button>
            <button
              onClick={() => setActiveTab("pellets")}
              className={`flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer text-center ${
                activeTab === "pellets"
                  ? "clay-btn-green font-black shadow-md"
                  : "text-slate-700 hover:text-slate-950 hover:bg-white/50"
              }`}
            >
              <Package className="w-4 h-4 shrink-0" />
              <span>Pellet Fuel</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BURNERS SPECIFICATIONS */}
        {activeTab === "burners" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {BURNER_MODELS.map((burner) => (
                <div
                  key={burner.id}
                  className="clay-card clay-card-hover p-6 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#f03e00]">
                          {burner.modelCode}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#f03e00] transition mt-0.5">
                          {burner.name}
                        </h3>
                      </div>
                      {burner.badge && (
                        <span className="clay-pill px-3 py-1 text-[10px] font-black bg-orange-50 text-[#f03e00] shrink-0">
                          {burner.badge}
                        </span>
                      )}
                    </div>

                    <div className="clay-inset p-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Capacity Range:</span>
                        <span className="font-bold text-slate-900">{burner.capacityRange}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Consumption:</span>
                        <span className="font-bold text-[#f03e00]">
                          {burner.fuelConsumptionMinKgHr} – {burner.fuelConsumptionMaxKgHr} kg/hr
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Fuel Size:</span>
                        <span className="font-semibold text-slate-800">{burner.pelletSize}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-slate-700">
                      <p className="font-bold text-slate-900 uppercase text-[11px]">Engineering Highlights:</p>
                      {burner.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0 mt-0.5" />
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
                      className="clay-btn-orange w-full py-3 px-4 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#027318]" />
                  <span>Technical Fuel Specifications</span>
                </h3>
                
                <div className="clay-card overflow-hidden">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-900 border-b border-slate-200">
                      <tr>
                        <th className="py-3.5 px-4 font-bold">Parameter</th>
                        <th className="py-3.5 px-4 font-bold">Standard Specification</th>
                        <th className="py-3.5 px-4 font-bold hidden sm:table-cell">Operational Advantage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {PELLET_SPECS.map((spec, i) => (
                        <tr key={i} className="hover:bg-slate-50/50">
                          <td className="py-3 px-4 text-slate-900 font-semibold">{spec.property}</td>
                          <td className="py-3 px-4 text-[#027318] font-mono font-bold">{spec.specification}</td>
                          <td className="py-3 px-4 text-slate-600 hidden sm:table-cell">{spec.commercialBenefit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="clay-card p-4 bg-orange-50/60 border border-orange-200 text-xs text-orange-950 space-y-1">
                  <p className="font-bold flex items-center gap-1.5 text-[#f03e00]">
                    <Sparkles className="w-4 h-4" />
                    <span>Laboratory Testing Note:</span>
                  </p>
                  <p className="leading-relaxed text-slate-700">
                    Brochure mentions Below 14% Ash, while company operational tests reveal approx 1 kg ash per 100 kg fuel burned (~1% Ash). Actual ash content varies based on raw material batch (parali, husk, or sawdust).
                  </p>
                </div>
              </div>

              {/* Fuel Ordering Packages */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Standard Packaging Options</h3>
                <div className="space-y-3">
                  {FUEL_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="clay-card clay-card-hover p-4 flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm group-hover:text-[#027318] transition">
                            {pkg.name}
                          </span>
                          <span className="clay-pill text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700">
                            {pkg.weightKg} KG
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{pkg.bestFor}</p>
                      </div>

                      <button
                        onClick={() => onOpenEnquiry && onOpenEnquiry(pkg.name)}
                        className="clay-btn-orange px-4 py-2 font-bold text-xs cursor-pointer shadow-xs"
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