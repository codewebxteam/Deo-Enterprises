"use client";

import React, { useState } from "react";
import { Package, Flame, Plus, CheckCircle2, Edit2, ShieldAlert } from "lucide-react";
import { BURNER_MODELS, FUEL_PACKAGES, PELLET_SPECS } from "@/lib/data";

export default function AdminProductsPage() {
  const [activeTab, setActiveTab] = useState<"burners" | "pellets">("burners");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-600" />
            <span>Product Catalog & Burner Models Master</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Configure specifications, feeding rates, and packaging prices</p>
        </div>

        <div className="flex items-center gap-2 bg-slate-200/80 p-1 rounded-xl border border-slate-300">
          <button
            onClick={() => setActiveTab("burners")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === "burners" ? "bg-white text-emerald-800 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Burner Models
          </button>
          <button
            onClick={() => setActiveTab("pellets")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === "pellets" ? "bg-white text-emerald-800 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Pellet Packaging
          </button>
        </div>
      </div>

      {activeTab === "burners" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BURNER_MODELS.map((b) => (
            <div key={b.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-700">{b.modelCode}</span>
                  <h3 className="text-lg font-bold text-slate-900">{b.name}</h3>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Active
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Capacity:</span>
                  <span className="text-slate-900 font-bold">{b.capacityRange}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Consumption:</span>
                  <span className="text-emerald-700 font-bold">{b.fuelConsumptionMinKgHr} – {b.fuelConsumptionMaxKgHr} kg/hr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Electrical:</span>
                  <span className="text-slate-800 font-semibold">{b.electricalSupply}</span>
                </div>
              </div>

              <div className="text-xs text-slate-700 space-y-1">
                <p className="font-bold text-slate-900">Features:</p>
                {b.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "pellets" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FUEL_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-emerald-700 font-bold">{pkg.weightKg} KG</span>
                  <span className="text-xs font-semibold text-slate-500">Standard Pack</span>
                </div>
                <h4 className="font-bold text-slate-900 text-base">{pkg.name}</h4>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Rate:</span>
                    <span className="text-emerald-700 font-bold">{pkg.perKg}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Package Price:</span>
                    <span className="text-slate-900 font-bold">₹{pkg.priceInr}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">{pkg.bestFor}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Fuel Specification Parameters</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-700">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[11px] font-medium">Gross Calorific Value</span>
                <span className="text-emerald-700 font-bold text-sm">2,800 – 4,000 kcal/kg</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[11px] font-medium">Moisture Ceiling</span>
                <span className="text-lime-700 font-bold text-sm">Below 14%</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[11px] font-medium">Effective Burn Ash Residue</span>
                <span className="text-emerald-700 font-bold text-sm">~1% (Observed Field Trials)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
