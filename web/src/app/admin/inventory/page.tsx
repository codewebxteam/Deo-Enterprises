"use client";

import React, { useState } from "react";
import { Layers, Warehouse, CheckCircle2, AlertTriangle, MapPin, X } from "lucide-react";

export default function AdminInventoryPage() {
  const [notification, setNotification] = useState<string | null>(null);

  const [warehouses, setWarehouses] = useState([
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
  ]);

  const handleDispatchRefill = (depotName: string, idx: number) => {
    const updated = [...warehouses];
    updated[idx].pelletStockTons = +(updated[idx].pelletStockTons + 5).toFixed(1);
    updated[idx].status = "Refill In Transit";
    setWarehouses(updated);
    setNotification(`Refill dispatch of 5.0 Tons Biomass Pellets initiated for ${depotName}.`);
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Top Notification Toast */}
      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between shadow-sm animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification(null)} className="p-1 hover:text-emerald-950">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-600" />
          <span>Regional Fuel Inventory &amp; Stoves Stock</span>
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Live monitoring of pellet warehouses and assembled burner stock across East UP depots
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh, idx) => (
          <div key={wh.name} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{wh.name}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{wh.address}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 font-medium">Pellet Stock Available:</span>
                  <span className="font-mono font-bold text-base text-emerald-700">{wh.pelletStockTons} Tons</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 font-medium">Status:</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {wh.status}
                  </span>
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
            </div>

            <button
              type="button"
              onClick={() => handleDispatchRefill(wh.name, idx)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-800 text-xs font-bold transition cursor-pointer shadow-2xs"
            >
              Dispatch Refill Shipment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
