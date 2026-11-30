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
    <section id="calculator" className="py-10 sm:py-16 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#f03e00] border-2 border-orange-200 shadow-2xs">
            <Calculator className="w-3.5 h-3.5 text-[#f03e00]" />
            <span>ONE FLAME ROI Calculator • लागत एवं बचत का हिसाब</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Calculate Your Industrial Fuel Cost Savings
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            अपने वर्तमान ईंधन का चयन करें और देखें कि One Flame बायोमास तकनीक से हर महीने कितने रुपयों की सीधी बचत होगी।
          </p>
        </div>

        {/* Calculator Widget Card with Permanent 2px Borders */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-slate-50/70 border-2 border-slate-200 shadow-sm p-4 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            
            {/* Left Column: Interactive Inputs */}
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
              
              {/* Step 1: Fuel Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-[10px] font-mono font-bold">1</span>
                  <span>Select Current Conventional Fuel:</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setCurrentFuel("lpg")}
                    className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "lpg"
                        ? "bg-orange-50 border-[#fd7b02] text-slate-950 shadow-2xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900">Commercial LPG</span>
                      {currentFuel === "lpg" && <Check className="w-4 h-4 text-[#f03e00]" />}
                    </div>
                    <span className="text-[11px] text-[#f03e00] font-bold">₹95 / kg (Cylinder)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("coal")}
                    className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "coal"
                        ? "bg-orange-50 border-[#fd7b02] text-slate-950 shadow-2xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900">Steam Coal / Coke</span>
                      {currentFuel === "coal" && <Check className="w-4 h-4 text-[#f03e00]" />}
                    </div>
                    <span className="text-[11px] text-[#f03e00] font-bold">₹20 / kg (Raw)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("diesel")}
                    className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "diesel"
                        ? "bg-orange-50 border-[#fd7b02] text-slate-950 shadow-2xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900">Diesel / LDO</span>
                      {currentFuel === "diesel" && <Check className="w-4 h-4 text-[#f03e00]" />}
                    </div>
                    <span className="text-[11px] text-[#f03e00] font-bold">₹94 / Litre</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("wood")}
                    className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "wood"
                        ? "bg-orange-50 border-[#fd7b02] text-slate-950 shadow-2xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900">Firewood (लकड़ी)</span>
                      {currentFuel === "wood" && <Check className="w-4 h-4 text-[#f03e00]" />}
                    </div>
                    <span className="text-[11px] text-[#f03e00] font-bold">₹10 / kg</span>
                  </button>
                </div>
                <div className="p-2.5 mt-2 rounded-xl bg-white border-2 border-slate-200 text-[11px] text-slate-700 flex items-center justify-between shadow-2xs">
                  <span>Selected: <strong>{activeCurrent.name}</strong></span>
                  <span className="text-[#027318] font-bold">One Flame Pellets: ₹14/kg</span>
                </div>
              </div>

              {/* Step 2: Slider for Daily Working Hours */}
              <div className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-2 shadow-2xs">
                <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-[10px] font-mono font-bold">2</span>
                    <span>Daily Bhatti / Kitchen Operation Hours:</span>
                  </span>
                  <span className="text-white font-mono text-sm font-bold bg-gradient-to-r from-[#f03e00] to-[#fd7b02] px-2.5 py-0.5 rounded-lg shadow-2xs">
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
                  className="w-full accent-[#f03e00] cursor-pointer h-2.5 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                  <span>4 hrs (Small Eatery)</span>
                  <span className="text-slate-800 font-bold">8 hrs (Standard)</span>
                  <span>18 hrs (Heavy Industrial)</span>
                </div>
              </div>

              {/* Step 3: Slider for Burner Pellet Consumption Rate */}
              <div className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-2 shadow-2xs">
                <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-[10px] font-mono font-bold">3</span>
                    <span>Burner Pellet Feeding Rate:</span>
                  </span>
                  <span className="text-white font-mono text-sm font-bold bg-gradient-to-r from-[#f03e00] to-[#fd7b02] px-2.5 py-0.5 rounded-lg shadow-2xs">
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
                  className="w-full accent-[#f03e00] cursor-pointer h-2.5 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                  <span>BRV30 (5–15 kg/h)</span>
                  <span className="text-slate-800 font-bold">BRV50-1 (15–25 kg/h)</span>
                  <span>BRV50-2 (25–45 kg/h)</span>
                </div>
              </div>

            </div>

            {/* Right Column: Live Savings Result Box (Light Mode) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-slate-200 text-slate-900 space-y-5 shadow-sm relative overflow-hidden flex flex-col justify-between h-full">
                
                <div className="space-y-4">
                  {/* Title and Percentage Badge */}
                  <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3">
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">
                      Live Economics Analysis
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white shadow-md shadow-orange-500/25">
                      SAVE {savingsPercent}% COST
                    </span>
                  </div>

                  {/* Comparison Rows */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm p-3 rounded-xl bg-red-50/50 border-2 border-red-100">
                      <span className="text-slate-700 font-semibold">Current Fuel Cost (Monthly):</span>
                      <span className="font-black text-red-600 font-mono text-base">
                        ₹{(currentDailyCost * 26).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs sm:text-sm p-3 rounded-xl bg-green-50/50 border-2 border-green-100">
                      <span className="text-slate-700 font-semibold">ONE FLAME Pellets (Monthly):</span>
                      <span className="font-black text-[#027318] font-mono text-base">
                        ₹{(pelletDailyCost * 26).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Big Glowing Monthly Net Savings Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white text-center space-y-1 shadow-lg shadow-orange-500/25">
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
                  <div className="p-3 rounded-xl bg-slate-50 border-2 border-slate-200 text-[11px] text-slate-700 font-semibold flex items-center justify-between">
                    <span>Payback Period on Burner:</span>
                    <span className="font-extrabold text-[#f03e00]">3 to 5 Months Only</span>
                  </div>
                </div>

                {/* Direct Action Button to WhatsApp */}
                <div className="pt-4 mt-2 border-t-2 border-slate-100 space-y-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1fb355] text-white font-black text-xs sm:text-sm transition shadow-lg shadow-[#25D366]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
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