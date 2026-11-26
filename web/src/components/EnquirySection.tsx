"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, Building, ShieldCheck } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";
import { submitEnquiry } from "@/lib/firebase";

interface EnquirySectionProps {
  initialProduct?: string;
}

export default function EnquirySection({ initialProduct = "" }: EnquirySectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    businessType: "Namkeen Manufacturing",
    interestedProduct: initialProduct || "BRV50-1 Burner & Fuel",
    estimatedConsumption: "20-50 kg/day",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await submitEnquiry(formData);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppForward = () => {
    const text = `*New Business Enquiry - DEO ENTERPRISE*\n\n*Name:* ${formData.name || "Customer"}\n*Phone:* ${formData.phone}\n*City:* ${formData.city}\n*Business:* ${formData.businessType}\n*Product:* ${formData.interestedProduct}\n*Message:* ${formData.message || "Please provide quotation."}`;
    window.open(`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            Connect with DEO ENTERPRISE
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Get Factory Quotation & Technical Consultation
          </h2>
          <p className="text-slate-600 text-xs sm:text-base">
            Reach out directly to our Gorakhpur manufacturing plant for burner demonstrations, pellet pricing, or dealership inquiries.
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          
          {/* Left Column: Direct Factory Contacts in Deep Navy Card */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="p-5 sm:p-8 rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white shadow-xl space-y-5 sm:space-y-6">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-[#74bf1a] shrink-0" />
                <span>Manufacturing Plant & Office</span>
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#74bf1a] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Factory Address:</strong>
                    <span>Village – Baikunthpur, Belwa-Babu Sundar Nagar, District – Gorakhpur, Uttar Pradesh, India – 273202</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#74bf1a] shrink-0" />
                  <div>
                    <strong className="text-white block font-bold">Call Factory:</strong>
                    <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="hover:text-[#74bf1a] transition font-mono font-bold text-[#74bf1a]">
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#74bf1a] shrink-0" />
                  <div>
                    <strong className="text-white block font-bold">Official Email:</strong>
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-[#74bf1a] transition text-slate-300 font-medium">
                      {COMPANY_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-[#74bf1a] shrink-0" />
                  <div>
                    <strong className="text-white block font-bold">Direct WhatsApp:</strong>
                    <a
                      href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#74bf1a] hover:underline font-mono font-bold"
                    >
                      +91 7052529336 (Instant Response)
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Action Box */}
              <div className="p-4 rounded-2xl bg-[#0f1c3f] border border-[#1e2f5b] space-y-2.5">
                <p className="text-xs text-white font-bold">Need Instant Answers?</p>
                <p className="text-xs text-slate-300">
                  Connect immediately with our technical engineers on WhatsApp for burner sizing recommendations.
                </p>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello Deo Enterprise, I need quotation for Pellet Burners and Fuel.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black text-xs sm:text-sm transition shadow-md shadow-[#74bf1a]/25 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Trust highlights */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <ShieldCheck className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <span>On-Site Factory Visit Welcome</span>
              </div>
              <p className="leading-relaxed">
                Visit our Baikunthpur (Gorakhpur) manufacturing facility to witness live burner firing tests, automatic auger operations, and sample high-caloric biomass pellets.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
              
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#ecf8d9] text-[#5c9914] flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Enquiry Received Successfully!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our technical sales team will review your requirement and contact you at <strong className="text-[#5c9914]">{formData.phone}</strong> shortly.
                  </p>
                  
                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleWhatsAppForward}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-[#74bf1a]/25 cursor-pointer active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Forward Directly to WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm hover:bg-slate-200 transition font-semibold cursor-pointer active:scale-95"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">Send Business / Product Enquiry</h3>
                    <p className="text-xs text-slate-500">Fill details below and we will prepare a tailored quotation for you.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name / Business Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ramesh Kumar / Shyam Namkeen"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile Number (WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9839012345"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        City / District & State *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Gorakhpur, UP"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Industry / Business Type
                      </label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                      >
                        <option value="Namkeen Manufacturing">Namkeen / Snacks Factory</option>
                        <option value="Wedding Caterer / Event">Wedding Caterer / Banquet Hall</option>
                        <option value="Sweet / Halwai Unit">Sweet / Halwai Manufacturing</option>
                        <option value="Bakery / Oven">Bakery & Rotary Oven</option>
                        <option value="Food Processing / Boiler">Food Processing / Steam Boiler</option>
                        <option value="Domestic Cooking">Domestic Household Stove</option>
                        <option value="Dealership / Showroom">Dealership / Franchise Partner</option>
                        <option value="Other">Other Application</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Interested Equipment / Product
                      </label>
                      <select
                        value={formData.interestedProduct}
                        onChange={(e) => setFormData({ ...formData, interestedProduct: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                      >
                        <option value="BRV30-1 Model (20,000-1,00,000 Kcal)">BRV30-1 Burner (Small Kitchen/Catering)</option>
                        <option value="BRV50-1 Model (30,000-1,00,000 Kcal)">BRV50-1 Burner (Namkeen/Sweets Factory)</option>
                        <option value="BRV50-2 Model (50,000-2,00,000 Kcal)">BRV50-2 Burner (Heavy Industrial/Boiler)</option>
                        <option value="Biomass Pellet Fuel Only">Biomass Pellet Fuel Bags (Bulk/Recurring)</option>
                        <option value="Complete Ecosystem (Burner + Fuel)">Complete Package (Burner + Regular Fuel)</option>
                        <option value="Dealership Inquiry">District Dealership / Franchise</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Estimated Fuel Consumption
                      </label>
                      <select
                        value={formData.estimatedConsumption}
                        onChange={(e) => setFormData({ ...formData, estimatedConsumption: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                      >
                        <option value="10-20 kg/day">10–20 kg/day (Trial / Small scale)</option>
                        <option value="20-50 kg/day">20–50 kg/day (Standard sweet/restaurant)</option>
                        <option value="50-150 kg/day">50–150 kg/day (Namkeen factory)</option>
                        <option value="150+ kg/day">150+ kg/day (Large industrial/boiler)</option>
                        <option value="Not Sure">Not sure (Require technical estimate)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Additional Message / Cooking Requirements (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Currently using 2 commercial LPG cylinders daily for potato chips frying. Need pellet burner to replace LPG."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:border-[#74bf1a] focus:bg-white outline-none transition"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#74bf1a] to-[#8ce820] hover:from-[#64a914] hover:to-[#74bf1a] text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-[#74bf1a]/30 hover:shadow-[#74bf1a]/50 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Submitting to Factory...</span>
                      ) : (
                        <>
                          <span>Submit Quotation Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center pt-1">
                    🔒 Direct factory submission. We will call you back within 2–4 hours during business hours.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
