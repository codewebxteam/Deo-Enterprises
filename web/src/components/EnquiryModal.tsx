"use client";

import React, { useState } from "react";
import { X, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";
import { submitEnquiry } from "@/lib/firebase";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productPrefill?: string;
}

export default function EnquiryModal({ isOpen, onClose, productPrefill = "" }: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    businessType: "Namkeen Manufacturing",
    interestedProduct: productPrefill || "BRV50-1 Burner & Fuel",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitEnquiry({
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        businessType: formData.businessType,
        interestedProduct: productPrefill || formData.interestedProduct,
        message: formData.message
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppForward = () => {
    const text = `*New Instant Enquiry - ONE FLAME*\n*Name:* ${formData.name || "Customer"}\n*Phone:* ${formData.phone}\n*City:* ${formData.city}\n*Product:* ${productPrefill || formData.interestedProduct}\n*Message:* ${formData.message || "Please provide quotation."}`;
    window.open(`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0a1128]/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-white border-2 border-slate-200 shadow-2xl p-5 sm:p-8 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 sm:py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 border-2 border-emerald-300 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Quotation Request Received</h3>
            <p className="text-xs text-slate-600">
              Our engineering team will call you at <span className="text-[#ff5500] font-bold">{formData.phone}</span> shortly.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={handleWhatsAppForward}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </button>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full py-2.5 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold cursor-pointer active:scale-95"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#ff5500]">ONE FLAME Factory Direct</span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                Request Factory Quotation
              </h3>
              <p className="text-xs text-slate-500">Fast pricing for Burners & Biomass Pellets.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Full Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 7052529336"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">City / District *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Gorakhpur / Lucknow"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Business Type</label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none"
                >
                  <option value="Namkeen Manufacturing">Namkeen Factory</option>
                  <option value="Catering / Wedding">Catering / Banquet</option>
                  <option value="Sweet / Halwai">Sweet / Halwai</option>
                  <option value="Bakery / Oven">Bakery</option>
                  <option value="Domestic Cooking">Home Stove</option>
                  <option value="Dealer / Franchise">Dealership</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Selected Product</label>
              <input
                type="text"
                readOnly
                value={productPrefill || formData.interestedProduct}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Requirement Note (Optional)</label>
              <input
                type="text"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Current daily fuel used or specific requirements"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#ff5500] text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 transition cursor-pointer active:scale-95 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Send Request"}
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
