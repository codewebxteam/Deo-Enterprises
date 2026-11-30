"use client";

import React, { useState } from "react";
import { Building2, MapPin, Phone, Plus, CheckCircle2, X } from "lucide-react";

export default function AdminDealersPage() {
  const [dealers, setDealers] = useState([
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
  ]);

  const [notification, setNotification] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newDealer, setNewDealer] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    city: "",
    address: "",
    monthlyPelletQuota: "10 Tons"
  });

  const handleDispatch = (dealerName: string) => {
    setNotification(`Refill dispatch order of 10 Tons initiated for ${dealerName} from Rudrapur Plant.`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDealer.businessName || !newDealer.phone) return;
    const created = {
      id: `DLR-${newDealer.city.substring(0, 3).toUpperCase() || "NEW"}-0${dealers.length + 1}`,
      businessName: newDealer.businessName,
      ownerName: newDealer.ownerName || "Authorized Manager",
      phone: newDealer.phone,
      city: newDealer.city || "Gorakhpur",
      address: newDealer.address || "Regional Hub",
      monthlyPelletQuota: newDealer.monthlyPelletQuota,
      stovesSold: 0,
      status: "Under Onboarding"
    };
    setDealers([created, ...dealers]);
    setModalOpen(false);
    setNewDealer({
      businessName: "",
      ownerName: "",
      phone: "",
      city: "",
      address: "",
      monthlyPelletQuota: "10 Tons"
    });
    setNotification(`New dealer partner "${created.businessName}" successfully registered.`);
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            <span>Authorized City Dealers &amp; Showrooms Network</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            District-level distribution network ensuring localized fuel availability and prompt stove maintenance
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 transition shadow-xs cursor-pointer"
        >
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
              <button
                type="button"
                onClick={() => handleDispatch(dlr.businessName)}
                className="flex-1 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition cursor-pointer"
              >
                Dispatch Fuel Stock
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Registration Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900">Register New Dealership</h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegister} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Business Name *</label>
                <input
                  type="text"
                  required
                  value={newDealer.businessName}
                  onChange={(e) => setNewDealer({ ...newDealer, businessName: e.target.value })}
                  placeholder="e.g. Gorakhpur Green Fuel Depot"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Contact Person Name</label>
                <input
                  type="text"
                  value={newDealer.ownerName}
                  onChange={(e) => setNewDealer({ ...newDealer, ownerName: e.target.value })}
                  placeholder="Manager / Owner Name"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={newDealer.phone}
                  onChange={(e) => setNewDealer({ ...newDealer, phone: e.target.value })}
                  placeholder="+91 9XXXXXXXXX"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">City / District *</label>
                <input
                  type="text"
                  required
                  value={newDealer.city}
                  onChange={(e) => setNewDealer({ ...newDealer, city: e.target.value })}
                  placeholder="e.g. Maharajganj / Basti"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 outline-none focus:border-emerald-600"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  Save Dealer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
