"use client";

import React, { useState } from "react";
import { TrendingUp, Calculator, ArrowRight, ShieldCheck, Sparkles, MessageSquare, Check, Flame } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

export default function SavingsCalculator() {
  const [currentFuel, setCurrentFuel] = useState<"lpg" | "coal" | "diesel" | "wood">("lpg");
  const [dailyHours, setDailyHours] = useState<number>(8);
  const [fuelKgPerHour, setFuelKgPerHour] = useState<number>(12);

  const fuelRates: Record<
    string,
    { name: string; nameHindi: string; costPerKg: number; heatEfficiencyFactor: number; note: string }
  > = {
    lpg: {
      name: "Commercial LPG Cylinder (19 Kg)",
      nameHindi: "कमर्शियल एलपीजी गैस सिलेंडर",
      costPerKg: 95,
      heatEfficiencyFactor: 1.0,
      note: "19 Kg Cylinder costs approx ₹1,800–₹1,950"
    },
    coal: {
      name: "Steam Coal / Hard Coke",
      nameHindi: "कच्चा स्टीम कोयला / कोक",
      costPerKg: 20,
      heatEfficiencyFactor: 1.4,
      note: "High ash (25-35%), black soot, fluctuating heat"
    },
    diesel: {
      name: "Industrial Light Diesel (LDO)",
      nameHindi: "लाइट डीजल ऑयल (LDO)",
      costPerKg: 94,
      heatEfficiencyFactor: 0.95,
      note: "High nozzle clogging & pungent smoke smell"
    },
    wood: {
      name: "Firewood (सूखी लकड़ी)",
      nameHindi: "जलाऊ लकड़ी",
      costPerKg: 10,
      heatEfficiencyFactor: 2.2,
      note: "High moisture, massive ash, sparks & safety hazards"
    }
  };

  const pelletRate = 14; // ₹14 per kg avg

  // Calculations
  const activeCurrent = fuelRates[currentFuel];
  const currentDailyKg = dailyHours * fuelKgPerHour * (currentFuel === "lpg" ? 0.45 : activeCurrent.heatEfficiencyFactor);
  const currentDailyCost = Math.round(currentDailyKg * activeCurrent.costPerKg);

  const pelletDailyKg = dailyHours * fuelKgPerHour;
  const pelletDailyCost = Math.round(pelletDailyKg * pelletRate);

  const dailySavings = Math.max(0, currentDailyCost - pelletDailyCost);
  const monthlySavings = dailySavings * 26; // 26 working days
  const annualSavings = monthlySavings * 12;
  const savingsPercent = currentDailyCost > 0 ? Math.round((dailySavings / currentDailyCost) * 100) : 0;

  const handleWhatsAppInquiry = () => {
    const text = `*Fuel Savings Inquiry - ONE FLAME*\n\n*Current Fuel:* ${activeCurrent.name}\n*Daily Hours:* ${dailyHours} hrs/day\n*Burner Feed Rate:* ${fuelKgPerHour} kg/hr\n*Estimated Monthly Savings:* ₹${monthlySavings.toLocaleString("en-IN")}\n*Projected Annual Savings:* ₹${annualSavings.toLocaleString("en-IN")}\n\nPlease share suitable One Flame burner model quotation & pellet delivery details.`;
    window.open(`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-gradient-to-b from-white via-[#f8fafc] to-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with generous breathing space */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white clay-pill shadow-xs">
            <Calculator className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">ONE FLAME ROI Calculator • लागत एवं बचत का हिसाब</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Calculate Your Industrial Fuel Cost Savings
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            अपने वर्तमान ईंधन का चयन करें और देखें कि One Flame बायोमास तकनीक से हर महीने कितने रुपयों की सीधी बचत होगी।
          </p>
        </div>

        {/* 3D Claymorphic Calculator Widget */}
        <div className="max-w-5xl mx-auto clay-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Left Column: Interactive Inputs */}
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              
              {/* Step 1: Fuel Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full clay-inset flex items-center justify-center text-[11px] font-mono font-black text-[#f03e00]">1</span>
                  <span>Select Current Conventional Fuel:</span>
                </label>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setCurrentFuel("lpg")}
                    className={`p-3.5 rounded-2xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "lpg"
                        ? "clay-btn-orange font-bold shadow-md"
                        : "clay-card hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold">Commercial LPG</span>
                      {currentFuel === "lpg" && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`text-[11px] font-bold ${currentFuel === "lpg" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹95 / kg (Cylinder)
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("coal")}
                    className={`p-3.5 rounded-2xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "coal"
                        ? "clay-btn-orange font-bold shadow-md"
                        : "clay-card hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold">Steam Coal</span>
                      {currentFuel === "coal" && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`text-[11px] font-bold ${currentFuel === "coal" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹20 / kg (Raw)
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("diesel")}
                    className={`p-3.5 rounded-2xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "diesel"
                        ? "clay-btn-orange font-bold shadow-md"
                        : "clay-card hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold">Diesel / LDO</span>
                      {currentFuel === "diesel" && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`text-[11px] font-bold ${currentFuel === "diesel" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹94 / Litre
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("wood")}
                    className={`p-3.5 rounded-2xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "wood"
                        ? "clay-btn-orange font-bold shadow-md"
                        : "clay-card hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold">Firewood (लकड़ी)</span>
                      {currentFuel === "wood" && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`text-[11px] font-bold ${currentFuel === "wood" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹10 / kg
                    </span>
                  </button>
                </div>
                <div className="clay-inset p-3 mt-3 text-[11px] text-slate-700 flex items-center justify-between font-semibold">
                  <span>Selected: <strong>{activeCurrent.name}</strong></span>
                  <span className="text-[#027318] font-bold">One Flame Pellets: ₹14/kg</span>
                </div>
              </div>

              {/* Step 2: Slider for Daily Working Hours */}
              <div className="clay-inset p-4 sm:p-5 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[11px] font-mono font-black text-[#f03e00] shadow-2xs">2</span>
                    <span>Daily Bhatti Operation Hours:</span>
                  </span>
                  <span className="clay-pill bg-white px-3 py-1 font-mono text-sm font-black text-[#f03e00]">
                    {dailyHours} Hours / Day
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="18"
                  step="1"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full accent-[#f03e00] cursor-pointer h-3 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>4 hrs (Small Eatery)</span>
                  <span className="text-slate-800">8 hrs (Standard)</span>
                  <span>18 hrs (Heavy Industrial)</span>
                </div>
              </div>

              {/* Step 3: Slider for Burner Pellet Consumption Rate */}
              <div className="clay-inset p-4 sm:p-5 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[11px] font-mono font-black text-[#f03e00] shadow-2xs">3</span>
                    <span>Burner Pellet Feeding Rate:</span>
                  </span>
                  <span className="clay-pill bg-white px-3 py-1 font-mono text-sm font-black text-[#f03e00]">
                    {fuelKgPerHour} kg / hr
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="45"
                  step="1"
                  value={fuelKgPerHour}
                  onChange={(e) => setFuelKgPerHour(Number(e.target.value))}
                  className="w-full accent-[#f03e00] cursor-pointer h-3 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>BRV30 (5–15 kg/h)</span>
                  <span className="text-slate-800">BRV50-1 (15–25 kg/h)</span>
                  <span>BRV50-2 (25–45 kg/h)</span>
                </div>
              </div>

            </div>

            {/* Right Column: Live Savings Result Box (Claymorphic) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-white via-orange-50/30 to-green-50/20 space-y-5 flex flex-col justify-between h-full">
                
                <div className="space-y-4">
                  {/* Title and Percentage Badge */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-xs text-slate-500 uppercase font-black tracking-wider">
                      Live Economics Analysis
                    </span>
                    <span className="clay-pill px-3.5 py-1 text-xs font-black bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white">
                      SAVE {savingsPercent}% COST
                    </span>
                  </div>

                  {/* Comparison Rows */}
                  <div className="space-y-3">
                    <div className="clay-inset p-3.5 flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-slate-700 font-semibold">Current Fuel Cost (Monthly):</span>
                      <span className="font-black text-red-600 font-mono text-base">
                        ₹{(currentDailyCost * 26).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="clay-inset p-3.5 flex items-center justify-between text-xs sm:text-sm bg-green-50/40">
                      <span className="text-slate-700 font-semibold">ONE FLAME Pellets (Monthly):</span>
                      <span className="font-black text-[#027318] font-mono text-base">
                        ₹{(pelletDailyCost * 26).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Big Glowing Monthly Net Savings Clay Pill */}
                  <div className="clay-btn-orange p-5 sm:p-6 rounded-3xl text-center space-y-1 shadow-xl">
                    <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-amber-100 block">
                      Estimated Net Monthly Cash Savings:
                    </span>
                    <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight drop-shadow-sm">
                      ₹{monthlySavings.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-amber-100 font-bold pt-1 flex items-center justify-center gap-1.5">
                      <span>Annual Savings:</span>
                      <strong className="font-black text-white">₹{annualSavings.toLocaleString("en-IN")} / year</strong>
                    </div>
                  </div>

                  {/* Payback period note */}
                  <div className="clay-inset p-3 text-[11px] text-slate-700 font-bold flex items-center justify-between">
                    <span>Payback Period on Burner:</span>
                    <span className="font-black text-[#f03e00]">3 to 5 Months Only</span>
                  </div>
                </div>

                {/* Direct Action Button to WhatsApp */}
                <div className="pt-4 mt-2 border-t border-slate-100 space-y-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="clay-btn-green w-full py-4 px-5 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>Claim This Saving on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  <p className="text-[10px] text-slate-500 text-center font-medium">
                    *Calculations based on 26 monthly working days and verified commercial market rates.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}