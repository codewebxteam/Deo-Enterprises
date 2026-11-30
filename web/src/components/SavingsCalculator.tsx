"use client";

import React, { useState } from "react";
import { TrendingUp, Calculator, ArrowRight, ShieldCheck, MessageSquare, Check, Flame } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

export default function SavingsCalculator() {
  const [currentFuel, setCurrentFuel] = useState<"lpg" | "coal" | "diesel" | "wood">("lpg");
  const [dailyHours, setDailyHours] = useState<number>(8);
  const [fuelKgPerHour, setFuelKgPerHour] = useState<number>(12);

  const fuelRates: Record<
    string,
    { name: string; costPerKg: number; heatEfficiencyFactor: number }
  > = {
    lpg: {
      name: "Commercial LPG (19 Kg)",
      costPerKg: 95,
      heatEfficiencyFactor: 1.0,
    },
    coal: {
      name: "Steam Coal / Coke",
      costPerKg: 20,
      heatEfficiencyFactor: 1.4,
    },
    diesel: {
      name: "Diesel / LDO",
      costPerKg: 94,
      heatEfficiencyFactor: 0.95,
    },
    wood: {
      name: "Firewood (लकड़ी)",
      costPerKg: 10,
      heatEfficiencyFactor: 2.2,
    }
  };

  const pelletRate = 14;

  const activeCurrent = fuelRates[currentFuel];
  const currentDailyKg = dailyHours * fuelKgPerHour * (currentFuel === "lpg" ? 0.45 : activeCurrent.heatEfficiencyFactor);
  const currentDailyCost = Math.round(currentDailyKg * activeCurrent.costPerKg);

  const pelletDailyKg = dailyHours * fuelKgPerHour;
  const pelletDailyCost = Math.round(pelletDailyKg * pelletRate);

  const dailySavings = Math.max(0, currentDailyCost - pelletDailyCost);
  const monthlySavings = dailySavings * 26;
  const annualSavings = monthlySavings * 12;
  const savingsPercent = currentDailyCost > 0 ? Math.round((dailySavings / currentDailyCost) * 100) : 0;

  const handleWhatsAppInquiry = () => {
    const text = `*Fuel Savings Inquiry - ONE FLAME*\n*Current Fuel:* ${activeCurrent.name}\n*Daily Hours:* ${dailyHours} hrs/day\n*Feed Rate:* ${fuelKgPerHour} kg/hr\n*Monthly Savings:* ₹${monthlySavings.toLocaleString("en-IN")}\n*Annual Savings:* ₹${annualSavings.toLocaleString("en-IN")}\n\nPlease share One Flame quotation.`;
    window.open(`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="calculator" className="py-8 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Tight & Crisp */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 clay-pill shadow-xs">
            <Calculator className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">ROI Calculator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Calculate Your <span className="text-[#f03e00]">Monthly Savings</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            ईंधन का चयन करें और देखें कि हर महीने कितने रुपयों की सीधी बचत होगी।
          </p>
        </div>

        {/* Calculator Widget */}
        <div className="max-w-4xl mx-auto clay-card p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            
            {/* Left Column: Interactive Inputs */}
            <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
              
              {/* Step 1: Fuel Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full clay-inset flex items-center justify-center text-[10px] font-mono font-bold text-[#f03e00]">1</span>
                  <span>Select Current Fuel:</span>
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setCurrentFuel("lpg")}
                    className={`p-2.5 rounded-xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "lpg"
                        ? "clay-btn-orange font-bold shadow-xs"
                        : "clay-card text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold">LPG Cylinder</span>
                      {currentFuel === "lpg" && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-[10px] font-bold ${currentFuel === "lpg" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹95 / kg
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("coal")}
                    className={`p-2.5 rounded-xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "coal"
                        ? "clay-btn-orange font-bold shadow-xs"
                        : "clay-card text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold">Steam Coal</span>
                      {currentFuel === "coal" && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-[10px] font-bold ${currentFuel === "coal" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹20 / kg
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("diesel")}
                    className={`p-2.5 rounded-xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "diesel"
                        ? "clay-btn-orange font-bold shadow-xs"
                        : "clay-card text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold">Diesel / LDO</span>
                      {currentFuel === "diesel" && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-[10px] font-bold ${currentFuel === "diesel" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹94 / Ltr
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentFuel("wood")}
                    className={`p-2.5 rounded-xl text-left transition cursor-pointer flex flex-col justify-between ${
                      currentFuel === "wood"
                        ? "clay-btn-orange font-bold shadow-xs"
                        : "clay-card text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold">Firewood</span>
                      {currentFuel === "wood" && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-[10px] font-bold ${currentFuel === "wood" ? "text-amber-100" : "text-[#f03e00]"}`}>
                      ₹10 / kg
                    </span>
                  </button>
                </div>
              </div>

              {/* Step 2: Slider for Hours */}
              <div className="clay-inset p-3.5 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[10px] font-mono font-bold text-[#f03e00]">2</span>
                    <span>Daily Cooking Hours:</span>
                  </span>
                  <span className="clay-pill bg-white px-2.5 py-0.5 font-mono text-xs font-black text-[#f03e00]">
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
                  className="w-full accent-[#f03e00] cursor-pointer h-2 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>4 hrs</span>
                  <span className="text-slate-800">8 hrs (Normal)</span>
                  <span>18 hrs</span>
                </div>
              </div>

              {/* Step 3: Slider for Feeding Rate */}
              <div className="clay-inset p-3.5 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[10px] font-mono font-bold text-[#f03e00]">3</span>
                    <span>Pellet Feed Rate:</span>
                  </span>
                  <span className="clay-pill bg-white px-2.5 py-0.5 font-mono text-xs font-black text-[#f03e00]">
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
                  className="w-full accent-[#f03e00] cursor-pointer h-2 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>BRV30 (10 kg/h)</span>
                  <span className="text-slate-800">BRV50-1 (20 kg/h)</span>
                  <span>BRV50-2 (35 kg/h)</span>
                </div>
              </div>

            </div>

            {/* Right Column: Results */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="clay-card p-5 bg-gradient-to-br from-white to-green-50/20 space-y-4 flex flex-col justify-between h-full">
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs text-slate-500 uppercase font-black">
                      Savings Estimate
                    </span>
                    <span className="clay-pill px-2.5 py-0.5 text-xs font-black bg-[#027318] text-white">
                      SAVE {savingsPercent}%
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="clay-inset p-2.5 flex items-center justify-between text-xs">
                      <span className="text-slate-700">Current Monthly Fuel:</span>
                      <span className="font-black text-red-600 font-mono">
                        ₹{(currentDailyCost * 26).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="clay-inset p-2.5 flex items-center justify-between text-xs bg-green-50/40">
                      <span className="text-slate-700">One Flame Pellets:</span>
                      <span className="font-black text-[#027318] font-mono">
                        ₹{(pelletDailyCost * 26).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Monthly Net Savings Pill */}
                  <div className="clay-btn-orange p-4 rounded-2xl text-center space-y-0.5 shadow-md">
                    <span className="text-[10px] font-black uppercase text-amber-100 block">
                      Estimated Monthly Savings:
                    </span>
                    <div className="text-2xl sm:text-3xl font-black font-mono">
                      ₹{monthlySavings.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[11px] text-amber-100 font-bold">
                      Annual: <strong className="font-black text-white">₹{annualSavings.toLocaleString("en-IN")} / year</strong>
                    </div>
                  </div>
                </div>

                {/* Direct Action Button to WhatsApp */}
                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="clay-btn-green w-full py-3 px-4 font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>Get This Quotation on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}