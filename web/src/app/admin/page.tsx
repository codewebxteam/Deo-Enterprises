"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Inbox,
  ShoppingBag,
  Flame,
  Package,
  Layers,
  ArrowUpRight,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  Truck
} from "lucide-react";
import { getStoredEnquiries, fetchFirestoreEnquiries, getStoredOrders, EnquiryRecord, OrderRecord } from "@/lib/firebase";
import { BURNER_MODELS } from "@/lib/data";

export default function AdminDashboardPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  useEffect(() => {
    setEnquiries(getStoredEnquiries());
    setOrders(getStoredOrders());

    // Fetch live Cloud Firestore records
    fetchFirestoreEnquiries().then((live) => {
      if (live && live.length > 0) {
        setEnquiries(live);
      }
    });
  }, []);

  const totalRevenue = orders.reduce((sum, ord) => sum + ord.totalAmount, 0);

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-50 via-white to-slate-50 border border-emerald-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-700 uppercase">ONE FLAME Operations</span>
          <h2 className="text-2xl font-bold text-slate-900">Brand Operations & Pellet Plant Management</h2>
          <p className="text-xs text-slate-500 font-medium mt-1">Brand Office: Mohaddipur, Gorakhpur • Plant: Kushmahi, Rudrapur (Deo Enterprises)</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/enquiries"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-xs"
          >
            Review Enquiries ({enquiries.length})
          </Link>
          <Link
            href="/admin/orders"
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-xs transition shadow-2xs"
          >
            Manage Orders
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Total Revenue (Pipeline)</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </div>
          <span className="text-[11px] text-emerald-700 font-bold">Stoves + Recurring Pellet fuel</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Active Customer Enquiries</span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">{enquiries.length} Leads</div>
          <span className="text-[11px] text-blue-700 font-bold">Namkeen, Caterers & Dealers</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Total Orders</span>
            <div className="w-8 h-8 rounded-lg bg-lime-100 text-lime-700 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">{orders.length} Active</div>
          <span className="text-[11px] text-lime-700 font-bold">Commercial & Event dispatches</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Pellet Warehouse Stock</span>
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">38.5 Tons</div>
          <span className="text-[11px] text-amber-800 font-bold">Ready in Rudrapur Plant (Deo Enterprises)</span>
        </div>
      </div>

      {/* 2-Column: Recent Enquiries & Active Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Enquiries */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Inbox className="w-4 h-4 text-emerald-600" />
              <span>Latest Website Leads & Quotation Requests</span>
            </h3>
            <Link href="/admin/enquiries" className="text-xs font-bold text-emerald-700 hover:underline">
              View All ↗
            </Link>
          </div>

          <div className="space-y-3">
            {enquiries.slice(0, 4).map((enq) => (
              <div
                key={enq.id}
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition space-y-2 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{enq.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">
                      {enq.businessType} • <span className="text-slate-800 font-semibold">{enq.city}</span>
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {enq.status}
                  </span>
                </div>

                <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <strong className="text-emerald-800">Req:</strong> {enq.interestedProduct} {enq.message && `— "${enq.message}"`}
                </p>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[11px] text-slate-500">{enq.createdAt}</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${enq.phone}`}
                      className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold flex items-center gap-1 transition"
                    >
                      <Phone className="w-3 h-3 text-emerald-600" />
                      <span>{enq.phone}</span>
                    </a>
                    <a
                      href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold flex items-center gap-1 transition"
                    >
                      <MessageSquare className="w-3 h-3 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Orders & Dispatches */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Live Dispatches & Orders</span>
            </h3>
            <Link href="/admin/orders" className="text-xs font-bold text-emerald-700 hover:underline">
              Manage ↗
            </Link>
          </div>

          <div className="space-y-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 text-xs shadow-2xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-slate-400 block">{ord.id}</span>
                    <h4 className="font-bold text-slate-900 text-sm">{ord.customerName}</h4>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ord.status === "Delivered"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : ord.status === "Dispatched"
                        ? "bg-blue-100 text-blue-800 border border-blue-200"
                        : "bg-amber-100 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {ord.status}
                  </span>
                </div>

                <div className="text-slate-700">
                  <p><strong className="text-slate-500 font-semibold">Item:</strong> {ord.item}</p>
                  <p><strong className="text-slate-500 font-semibold">Qty:</strong> {ord.quantity} • <span className="text-slate-500">{ord.city}</span></p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between font-mono">
                  <span className="text-slate-500">{ord.createdAt}</span>
                  <span className="font-bold text-emerald-700 text-sm">₹{ord.totalAmount.toLocaleString("en-IN")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Burner Equipment Master Catalog in Admin */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Flame className="w-4 h-4 text-emerald-600" />
            <span>Active Factory Burner Models</span>
          </h3>
          <Link href="/admin/products" className="text-xs font-bold text-emerald-700 hover:underline">
            Manage Specifications ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BURNER_MODELS.map((b) => (
            <div key={b.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between items-start">
                <span className="font-bold font-mono text-emerald-700">{b.modelCode}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200 font-bold">In Production</span>
              </div>
              <h4 className="font-bold text-slate-900 text-sm">{b.name}</h4>
              <p className="text-slate-600">{b.capacityRange}</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-700">
                <span>Feed: {b.fuelConsumptionMinKgHr}-{b.fuelConsumptionMaxKgHr} kg/h</span>
                <span className="text-emerald-700 font-bold">{b.pelletSize}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
