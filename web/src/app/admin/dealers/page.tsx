"use client";

import React from "react";
import { Building2, MapPin, Phone, ShieldCheck, Plus, CheckCircle2 } from "lucide-react";

export default function AdminDealersPage() {
  const dealers = [
    {
      id: "DLR-GKP-01",
      businessName: "Purvanchal Biomass Solutions",
      ownerName: "Shri Harishankar Shukla",
      phone: "+91 9415012345",
      city: "Gorakhpur (Sahjanwa Hub)",
      address: "Plot 14, Sahjanwa Industrial Area, Gorakhpur",
      monthlyPelletQuota: "15 Tons",
      stovesSold: 18,
      status: "Authorized Active Dealer"
    },
    {
      id: "DLR-DEO-02",
      businessName: "Deoria Green Fuel Traders",
      ownerName: "Santosh Verma",
      phone: "+91 9839456789",
      city: "Deoria",
      address: "Station Road, Deoria",
      monthlyPelletQuota: "8 Tons",
      stovesSold: 9,
      status: "Authorized Active Dealer"
    },
    {
      id: "DLR-BST-03",
      businessName: "Basti Agro Energy Depot",
      ownerName: "Praveen Srivastava",
      phone: "+91 9120789012",
      city: "Basti",
      address: "Basti Bypass Road, Basti",
      monthlyPelletQuota: "6 Tons",
      stovesSold: 6,
      status: "Authorized Active Dealer"
    },
    {
      id: "DLR-KSH-04",
      businessName: "Kushinagar Clean Stove Center",
      ownerName: "Anand Kushwaha",
      phone: "+91 9450345678",
      city: "Kushinagar",
      address: "Kasya Road, Kushinagar",
      monthlyPelletQuota: "5 Tons",
      stovesSold: 4,
      status: "Under Onboarding"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            <span>Authorized City Dealers & Showrooms Network</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            District-level distribution network ensuring localized fuel availability and prompt stove maintenance
          </p>
        </div>

        <button className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 transition shadow-xs cursor-pointer">
          <Plus className="w-4 h-4" />
          <span>Register New Dealer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dealers.map((dlr) => (
          <div key={dlr.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700">{dlr.id}</span>
                <h3 className="text-lg font-bold text-slate-900">{dlr.businessName}</h3>
                <p className="text-xs text-slate-500 font-medium">{dlr.ownerName}</p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  dlr.status.includes("Active")
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    : "bg-amber-100 text-amber-800 border border-amber-200"
                }`}
              >
                {dlr.status}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{dlr.address}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <a href={`tel:${dlr.phone}`} className="hover:text-emerald-700 transition font-mono font-bold text-emerald-700">
                  {dlr.phone}
                </a>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between text-slate-500 font-medium">
                <span>Monthly Fuel Quota: <strong className="text-slate-900">{dlr.monthlyPelletQuota}</strong></span>
                <span>Burners Deployed: <strong className="text-emerald-700">{dlr.stovesSold}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={`tel:${dlr.phone}`}
                className="flex-1 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold text-center transition"
              >
                Call Dealer
              </a>
              <button className="flex-1 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition cursor-pointer">
                Dispatch Fuel Stock
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
