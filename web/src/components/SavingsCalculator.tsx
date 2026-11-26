"use client";

import React, { useState } from "react";
import { TrendingUp, Calculator, ArrowRight, ShieldCheck } from "lucide-react";

export default function SavingsCalculator() {
  const [currentFuel, setCurrentFuel] = useState<"lpg" | "coal" | "diesel" | "wood">("lpg");
  const [dailyHours, setDailyHours] = useState<number>(8);
  const [fuelKgPerHour, setFuelKgPerHour] = useState<number>(12);

  const fuelRates: Record<string, { name: string; costPerKg: number; heatEfficiencyFactor: number; note: string }> = {
    lpg: {
      name: "Commercial LPG Cylinder (19 Kg)",
      costPerKg: 95,
      heatEfficiencyFactor: 1.0,
      note: "19 Kg Cylinder costs approx ₹1,800–₹1,900"
    },
    coal: {
      name: "Steam Coal / Hard Coke",
      costPerKg: 20,
      heatEfficiencyFactor: 1.4,
      note: "High ash (25-35%), black smoke, erratic temp"
    },
    diesel: {
      name: "Industrial Light Diesel (LDO)",
      costPerKg: 94,
      heatEfficiencyFactor: 0.95,
      note: "High maintenance, nozzle clogging, strong diesel smell"
    },
    wood: {
      name: "Firewood (लकड़ी)",
      costPerKg: 10,
      heatEfficiencyFactor: 2.2,
      note: "Massive moisture, ash, sparks & illegal cutting risks"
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

  return (
    <section id="calculator" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            Interactive ROI Calculator
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Calculate Your Industrial Fuel Cost Savings
          </h2>
          <p className="text-slate-600 text-xs sm:text-base">
            Compare your existing commercial fuel expenses against Deo Enterprise automated biomass pellet systems.
          </p>
        </div>

        {/* Calculator Widget Card */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-50 border border-slate-200 shadow-xl p-5 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Select Current Conventional Fuel:
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setCurrentFuel("lpg")}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left font-medium transition cursor-pointer ${
                      currentFuel === "lpg"
                        ? "bg-[#ecf8d9] border-[#74bf1a] text-[#5c9914] font-bold shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="font-bold block text-slate-900">Commercial LPG</span>
                    <span className="text-[11px] text-slate-500">₹95/kg</span>
                  </button>

                  <button
                    onClick={() => setCurrentFuel("coal")}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left font-medium transition cursor-pointer ${
                      currentFuel === "coal"
                        ? "bg-[#ecf8d9] border-[#74bf1a] text-[#5c9914] font-bold shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="font-bold block text-slate-900">Coal / Coke</span>
                    <span className="text-[11px] text-slate-500">₹20/kg</span>
                  </button>

                  <button
                    onClick={() => setCurrentFuel("diesel")}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left font-medium transition cursor-pointer ${
                      currentFuel === "diesel"
                        ? "bg-[#ecf8d9] border-[#74bf1a] text-[#5c9914] font-bold shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="font-bold block text-slate-900">Diesel / LDO</span>
                    <span className="text-[11px] text-slate-500">₹94/kg</span>
                  </button>

                  <button
                    onClick={() => setCurrentFuel("wood")}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left font-medium transition cursor-pointer ${
                      currentFuel === "wood"
                        ? "bg-[#ecf8d9] border-[#74bf1a] text-[#5c9914] font-bold shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="font-bold block text-slate-900">Firewood</span>
                    <span className="text-[11px] text-slate-500">₹10/kg</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 mt-2 font-medium">{activeCurrent.note}</p>
              </div>

              {/* Slider 1: Daily Working Hours */}
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-2">
                  <span>2. Daily Cooking / Bhatti Hours:</span>
                  <span className="text-[#5c9914] font-mono text-sm">{dailyHours} Hours/Day</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="18"
                  step="1"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full accent-[#74bf1a] cursor-pointer h-2.5 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-medium mt-1">
                  <span>4 hrs (Small)</span>
                  <span>10 hrs (Standard)</span>
                  <span>18 hrs (Industrial)</span>
                </div>
              </div>

              {/* Slider 2: Average Pellet Consumption per Hour */}
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-2">
                  <span>3. Burner Pellet Consumption Rate:</span>
                  <span className="text-[#5c9914] font-mono text-sm">{fuelKgPerHour} kg/hr</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="45"
                  step="1"
                  value={fuelKgPerHour}
                  onChange={(e) => setFuelKgPerHour(Number(e.target.value))}
                  className="w-full accent-[#74bf1a] cursor-pointer h-2.5 bg-slate-200 rounded-lg touch-pan-x"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-medium mt-1">
                  <span>BRV30 (5-15 kg/h)</span>
                  <span>BRV50-1 (15-25 kg/h)</span>
                  <span>BRV50-2 (25-45 kg/h)</span>
                </div>
              </div>
            </div>

            {/* Result Visual Card in Deep Navy (#0a1128) & Logo Green (#74bf1a) */}
            <div className="lg:col-span-6">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white space-y-5 sm:space-y-6 shadow-xl">
                
                <div className="flex items-center justify-between border-b border-[#1e2f5b] pb-3">
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Estimated Comparison</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#74bf1a]/20 text-[#74bf1a] border border-[#74bf1a]/40">
                    Save {savingsPercent}%
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-400 font-medium">Current Monthly Expense:</span>
                    <span className="font-bold text-red-400 font-mono text-base">
                      ₹{(currentDailyCost * 26).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-400 font-medium">DEO Biomass Pellets:</span>
                    <span className="font-bold text-[#74bf1a] font-mono text-base">
                      ₹{(pelletDailyCost * 26).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Big Net Savings Highlight */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-[#74bf1a] to-[#8fe022] text-slate-950 text-center space-y-1 shadow-lg shadow-[#74bf1a]/25">
                  <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-900">
                    Estimated Net Monthly Savings:
                  </span>
                  <div className="text-2xl sm:text-4xl font-black font-mono">
                    ₹{monthlySavings.toLocaleString("en-IN")}
                  </div>
                  <span className="text-[11px] sm:text-xs text-slate-900 font-semibold block pt-1">
                    Annual Projected Savings: <strong className="font-black">₹{annualSavings.toLocaleString("en-IN")}/year</strong>
                  </span>
                </div>

                <p className="text-[10px] sm:text-[11px] text-slate-400 leading-normal">
                  *Calculations based on verified UP industrial market fuel costs and 26 operational work days per month. Burner equipment pays for itself within 3 to 5 months of operation.
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#1e2f5b] text-xs">
                  <span className="flex items-center gap-1.5 text-slate-400 font-medium text-[11px] sm:text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#74bf1a] shrink-0" />
                    <span>Verified Calculations</span>
                  </span>
                  <a
                    href="#contact"
                    className="font-bold text-[#74bf1a] hover:underline flex items-center gap-1 text-[11px] sm:text-xs"
                  >
                    <span>Request Audit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
