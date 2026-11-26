"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, Truck, CheckCircle2, Clock, Plus, Phone } from "lucide-react";
import { getStoredOrders, OrderRecord } from "@/lib/firebase";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  useEffect(() => {
    setOrders(getStoredOrders());
  }, []);

  const handleStatusChange = (id: string, newStatus: OrderRecord["status"]) => {
    const updated = orders.map((ord) => {
      if (ord.id === id) return { ...ord, status: newStatus };
      return ord;
    });
    setOrders(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("deo_enterprise_orders_v1", JSON.stringify(updated));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <span>Customer Orders & Fuel Dispatches</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Track industrial burner deliveries and recurring pellet bags dispatches</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-bold">Order ID</th>
                <th className="py-3 px-4 font-bold">Customer</th>
                <th className="py-3 px-4 font-bold">Location</th>
                <th className="py-3 px-4 font-bold">Category</th>
                <th className="py-3 px-4 font-bold">Item & Qty</th>
                <th className="py-3 px-4 font-bold">Amount</th>
                <th className="py-3 px-4 font-bold">Status</th>
                <th className="py-3 px-4 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50 transition">
                  <td className="py-4 px-4 font-mono font-bold text-emerald-700">{ord.id}</td>
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900">{ord.customerName}</div>
                    <div className="text-[11px] text-slate-500">{ord.customerPhone}</div>
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-800">{ord.city}</td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {ord.orderType}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900">{ord.item}</div>
                    <div className="text-[11px] text-slate-500 font-medium">{ord.quantity}</div>
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-emerald-700 text-sm">
                    ₹{ord.totalAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="py-4 px-4">
                    <select
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                      className={`px-2 py-1 rounded text-[11px] font-bold outline-none border ${
                        ord.status === "Delivered"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : ord.status === "Dispatched"
                          ? "bg-blue-50 text-blue-800 border-blue-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Processing">Processing</option>
                      <option value="Dispatched">Dispatched</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <a
                      href={`tel:${ord.customerPhone.replace(/[^0-9]/g, "")}`}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 inline-flex items-center transition"
                      title="Call Customer"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
