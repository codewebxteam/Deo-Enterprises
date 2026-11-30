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
    <section id="products" className="py-8 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Tight, crisp, solid colors */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">Our Products</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Clean Fuel & <span className="text-[#f03e00]">Auto Burners</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            हाई-कैलोरी बायोमास पेलेट्स एवं ऑटोमैटिक पेलेट बर्नर भट्टी।
          </p>
        </div>

        {/* Top 3 Product Highlights Overview in 3D Clay Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8 items-stretch">
          
          {/* Card 1: Biomass Pellets */}
          <div className="clay-card p-4 sm:p-5 flex flex-col justify-between group">
            <div className="space-y-3">
              {/* Product Photo */}
              <div className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center">
                <img
                  src="/images/pallets.png"
                  alt="Biomass Pellets"
                  className="h-full w-full object-cover scale-110 group-hover:scale-115 transition-transform duration-300"
                />
                <span className="clay-pill absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-white/95 text-[#027318]">
                  Eco Solid Fuel
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#027318] transition">
                  Biomass Pellets (Fuel)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  2800–4000 kcal/kg, ~1% low ash, precision compressed agri residue.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-[#027318]">6–10 mm Size</span>
              <button
                onClick={() => setActiveTab("pellets")}
                className="clay-btn-white px-3 py-1.5 text-xs font-bold text-slate-900 hover:text-[#027318] flex items-center gap-1 cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 2: Biomass Pellet Burners */}
          <div className="clay-card p-4 sm:p-5 flex flex-col justify-between group">
            <div className="space-y-3">
              {/* Product Photo */}
              <div className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center p-2">
                <img
                  src="/images/image.png"
                  alt="Biomass Pellet Burners"
                  className="h-full w-full object-contain scale-125 group-hover:scale-130 transition-transform duration-300 drop-shadow-sm"
                />
                <span className="clay-pill absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-white/95 text-[#f03e00]">
                  Auto Bhatti
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#f03e00] transition">
                  Biomass Pellet Burners
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Automatic auger feeder with digital thermocouple temperature controller.
                </p>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-[#f03e00]">20k to 2 Lakh Kcal</span>
              <button
                onClick={() => setActiveTab("burners")}
                className="clay-btn-white px-3 py-1.5 text-xs font-bold text-slate-900 hover:text-[#f03e00] flex items-center gap-1 cursor-pointer"
              >
                <span>View Models</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 3: Why Choose One Flame? */}
          <div className="clay-card p-4 sm:p-5 bg-gradient-to-br from-orange-50/40 via-white to-green-50/30 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="clay-pill px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#f03e00] bg-white">
                  Why Choose One Flame?
                </span>
                <span className="w-2 h-2 rounded-full bg-[#027318] animate-pulse"></span>
              </div>

              <h3 className="text-base font-black text-slate-950">
                Key Advantages
              </h3>

              <div className="space-y-2 text-xs text-slate-800 font-semibold">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-slate-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                  <span>100% Eco-Friendly Renewable Solid Fuel</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border-border-slate-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                  <span>40% to 50% Direct Fuel Cost Reduction</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-slate-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                  <span>Automated Screw Feeder & Temp Sensor</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-slate-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                  <span>Doorstep Pellet Delivery Across UP & Bihar</span>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">Gorakhpur Plant</span>
              <span className="clay-pill px-2.5 py-0.5 font-bold text-[#027318] bg-green-50 text-[10px]">
                100% Tested
              </span>
            </div>
          </div>

        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-6">
          <div className="clay-inset grid grid-cols-2 gap-1.5 p-1.5 w-full max-w-sm">
            <button
              onClick={() => setActiveTab("burners")}
              className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer text-center ${
                activeTab === "burners"
                  ? "clay-btn-orange font-black shadow-sm"
                  : "text-slate-700 hover:text-slate-950"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              <span>Burner Models</span>
            </button>
            <button
              onClick={() => setActiveTab("pellets")}
              className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer text-center ${
                activeTab === "pellets"
                  ? "clay-btn-green font-black shadow-sm"
                  : "text-slate-700 hover:text-slate-950"
              }`}
            >
              <Package className="w-3.5 h-3.5 shrink-0" />
              <span>Pellet Fuel</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BURNERS SPECIFICATIONS */}
        {activeTab === "burners" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {BURNER_MODELS.map((burner) => (
              <div
                key={burner.id}
                className="clay-card p-5 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-[#f03e00]">
                        {burner.modelCode}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#f03e00] transition mt-0.5">
                        {burner.name}
                      </h3>
                    </div>
                    {burner.badge && (
                      <span className="clay-pill px-2.5 py-0.5 text-[10px] font-bold bg-orange-50 text-[#f03e00] shrink-0">
                        {burner.badge}
                      </span>
                    )}
                  </div>

                  <div className="clay-inset p-3 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Capacity:</span>
                      <span className="font-bold text-slate-900">{burner.capacityRange}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Fuel Rate:</span>
                      <span className="font-bold text-[#f03e00]">
                        {burner.fuelConsumptionMinKgHr}–{burner.fuelConsumptionMaxKgHr} kg/hr
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Fuel Size:</span>
                      <span className="font-semibold text-slate-800">{burner.pelletSize}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-slate-700">
                    <p className="font-bold text-slate-900 text-[11px]">Highlights:</p>
                    {burner.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-[#027318] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-1 border-t border-slate-100 text-xs text-slate-600 truncate">
                    <strong>Best for:</strong> {burner.idealFor.slice(0, 2).join(", ")}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => onOpenEnquiry && onOpenEnquiry(burner.name)}
                    className="clay-btn-orange w-full py-2.5 px-4 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Enquire for {burner.modelCode}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: PELLETS FUEL */}
        {activeTab === "pellets" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#027318]" />
                <span>Fuel Specifications</span>
              </h3>
              
              <div className="clay-card overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-900 border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3 font-bold">Parameter</th>
                      <th className="py-2.5 px-3 font-bold">Standard Spec</th>
                      <th className="py-2.5 px-3 font-bold hidden sm:table-cell">Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {PELLET_SPECS.map((spec, i) => (
                      <tr key={i} className="hover:bg-slate-50/50">
                        <td className="py-2 px-3 text-slate-900 font-semibold">{spec.property}</td>
                        <td className="py-2 px-3 text-[#027318] font-mono font-bold">{spec.specification}</td>
                        <td className="py-2 px-3 text-slate-600 hidden sm:table-cell">{spec.commercialBenefit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">Packaging Options</h3>
              <div className="space-y-2.5">
                {FUEL_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="clay-card p-3.5 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">
                          {pkg.name}
                        </span>
                        <span className="clay-pill text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700">
                          {pkg.weightKg} KG
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">{pkg.bestFor}</p>
                    </div>

                    <button
                      onClick={() => onOpenEnquiry && onOpenEnquiry(pkg.name)}
                      className="clay-btn-orange px-3.5 py-1.5 font-bold text-xs cursor-pointer shadow-xs"
                    >
                      Order
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}