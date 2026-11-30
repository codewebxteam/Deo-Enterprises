"use client";

import React from "react";
import { Layers, Warehouse, CheckCircle2, AlertTriangle, MapPin } from "lucide-react";

export default function AdminInventoryPage() {
  const warehouses = [
    {
      name: "Rudrapur Central Pellet Plant & Warehouse (Deo Enterprises)",
      city: "Rudrapur",
      address: "Kushmahi, Near Cement Factory, Rudrapur",
      pelletStockTons: 38.5,
      burnerBrv30Stock: 12,
      burnerBrv501Stock: 8,
      burnerBrv502Stock: 4,
      status: "Optimal"
    },
    {
      name: "Deoria Regional Distribution Depot",
      city: "Deoria",
      address: "Salempur Road, Deoria",
      pelletStockTons: 6.2,
      burnerBrv30Stock: 3,
      burnerBrv501Stock: 2,
      burnerBrv502Stock: 1,
      status: "Good"
    },
    {
      name: "Basti Commercial Depot",
      city: "Basti",
      address: "Industrial Area, Basti",
      pelletStockTons: 4.8,
      burnerBrv30Stock: 2,
      burnerBrv501Stock: 1,
      burnerBrv502Stock: 0,
      status: "Restock Advised"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-600" />
          <span>Warehouse & Inventory Tracking</span>
        </h2>
        <p className="text-xs text-slate-500 font-medium">Factory and regional city-wise stock levels for Pellet bags and Burner units</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono text-emerald-700 font-bold">{wh.city} Hub</span>
                <h3 className="text-base font-bold text-slate-900">{wh.name}</h3>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  wh.status === "Optimal"
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    : wh.status === "Good"
                    ? "bg-blue-100 text-blue-800 border border-blue-200"
                    : "bg-amber-100 text-amber-800 border border-amber-200"
                }`}
              >
                {wh.status}
              </span>
            </div>

            <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{wh.address}</span>
            </p>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 font-medium">Biomass Pellets Available:</span>
                <span className="font-bold text-emerald-700 text-sm font-mono">{wh.pelletStockTons} Tons</span>
              </div>
              <div className="border-t border-slate-200 pt-2 space-y-1">
                <div className="flex justify-between text-slate-700">
                  <span>BRV30-1 Units:</span>
                  <span className="font-bold text-slate-900">{wh.burnerBrv30Stock} units</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>BRV50-1 Units:</span>
                  <span className="font-bold text-slate-900">{wh.burnerBrv501Stock} units</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>BRV50-2 Units:</span>
                  <span className="font-bold text-slate-900">{wh.burnerBrv502Stock} units</span>
                </div>
              </div>
            </div>

            <button className="w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer">
              Dispatch Refill Shipment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
