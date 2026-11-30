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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg clay-card p-6 sm:p-8 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="clay-btn-white absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-900 transition cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 sm:py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-green-50 text-[#027318] border border-green-200 flex items-center justify-center mx-auto clay-pill">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Quotation Request Received</h3>
            <p className="text-xs text-slate-600">
              Our engineering team will call you at <span className="text-[#f03e00] font-bold">{formData.phone}</span> shortly.
            </p>
            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={handleWhatsAppForward}
                className="clay-btn-orange w-full py-3.5 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </button>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="clay-btn-white w-full py-2.5 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="clay-pill px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#f03e00] bg-white inline-block">ONE FLAME Factory Direct</span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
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
                className="clay-inset w-full px-4 py-2.5 text-slate-900 text-sm focus:bg-white outline-none"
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
                className="clay-inset w-full px-4 py-2.5 text-slate-900 text-sm focus:bg-white outline-none"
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
                  className="clay-inset w-full px-4 py-2.5 text-slate-900 text-sm focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Business Type</label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="clay-inset w-full px-4 py-2.5 text-slate-900 text-sm focus:bg-white outline-none"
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
                className="clay-inset w-full px-4 py-2 text-slate-700 text-xs font-mono font-bold bg-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Requirement Note (Optional)</label>
              <input
                type="text"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Current daily fuel used or specific requirements"
                className="clay-inset w-full px-4 py-2.5 text-slate-900 text-sm focus:bg-white outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="clay-btn-orange w-full py-3.5 font-black text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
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