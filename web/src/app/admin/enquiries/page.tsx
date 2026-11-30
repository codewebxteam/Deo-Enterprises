"use client";

import React, { useState, useEffect } from "react";
import { Inbox, Phone, MessageSquare, Filter, Search, CheckCircle2, RefreshCw, Cloud } from "lucide-react";
import { getStoredEnquiries, fetchFirestoreEnquiries, updateEnquiryStatus, EnquiryRecord } from "@/lib/firebase";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    // 1. Instant local render
    setEnquiries(getStoredEnquiries());
    // 2. Fetch live Cloud Firestore
    setRefreshing(true);
    try {
      const live = await fetchFirestoreEnquiries();
      setEnquiries(live);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (id: string, newStatus: EnquiryRecord["status"]) => {
    // Optimistic UI update
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    // Sync with Firestore & localStorage
    await updateEnquiryStatus(id, newStatus);
  };

  const filtered = enquiries.filter((item) => {
    const matchesFilter = filterStatus === "all" || item.status === filterStatus;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery) ||
      item.businessType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Inbox className="w-5 h-5 text-emerald-600" />
            <span>Customer & Dealer Enquiries Management</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
            <Cloud className="w-3.5 h-3.5 text-emerald-600" />
            <span>Connected to Cloud Firestore (Project: deo-enterprises)</span>
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={refreshing}
          className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-emerald-600 ${refreshing ? "animate-spin" : ""}`} />
          <span>{refreshing ? "Syncing..." : "Sync Firestore"}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, city, phone..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto text-xs overflow-x-auto">
          <span className="text-slate-500 font-semibold shrink-0">Status:</span>
          {["all", "new", "contacted", "quoted", "closed"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg capitalize font-bold transition shrink-0 cursor-pointer ${
                filterStatus === st
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 rounded-xl bg-white border border-slate-200 text-slate-500 text-sm shadow-2xs">
            No enquiries found matching this filter.
          </div>
        ) : (
          filtered.map((enq) => (
            <div
              key={enq.id}
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition space-y-3 shadow-2xs hover:shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700">{enq.id}</span>
                    <h3 className="font-bold text-slate-900 text-base">{enq.name}</h3>
                    {enq.source && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        {enq.source}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    Industry: <strong className="text-slate-800">{enq.businessType}</strong> • Location: <strong className="text-slate-800">{enq.city}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">Status:</span>
                  <select
                    value={enq.status}
                    onChange={(e) => handleStatusChange(enq.id!, e.target.value as any)}
                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-300 text-xs font-bold text-emerald-800 outline-none cursor-pointer"
                  >
                    <option value="new">New Lead</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed / Converted</option>
                  </select>
                </div>
              </div>

              {/* Requirement details */}
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                <div>
                  <strong className="text-emerald-800">Interested Product: </strong>
                  <span>{enq.interestedProduct}</span>
                  {enq.estimatedConsumption && (
                    <span className="text-slate-500 ml-2 font-medium">({enq.estimatedConsumption})</span>
                  )}
                </div>
                {enq.message && (
                  <p className="text-slate-600 italic">"{enq.message}"</p>
                )}
              </div>

              {/* Bottom bar with action links */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1 text-xs">
                <span className="text-slate-500 font-mono text-[11px] font-medium">Submitted: {enq.createdAt}</span>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href={`tel:${enq.phone.replace(/[^0-9]/g, "")}`}
                    className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Call: {enq.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Hello ${enq.name}, Greetings from One Flame (Bio Energy Solutions) Gorakhpur. Regarding your enquiry for ${enq.interestedProduct}:`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp Quote</span>
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
