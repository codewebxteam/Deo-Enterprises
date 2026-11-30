"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, Building, ShieldCheck, Clock, Flame } from "lucide-react";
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
    const text = `*New Factory Quotation Request - ONE FLAME*\n\n*Name:* ${formData.name || "Customer"}\n*Phone:* ${formData.phone}\n*City:* ${formData.city}\n*Business:* ${formData.businessType}\n*Product:* ${formData.interestedProduct}\n*Consumption:* ${formData.estimatedConsumption}\n*Notes:* ${formData.message || "Please share One Flame quotation & price list."}`;
    window.open(`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contact" className="py-10 sm:py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#ea580c] border border-orange-200">
            <Flame className="w-3.5 h-3.5 text-[#ff5500]" />
            <span>ONE FLAME Factory Connect • फैक्टरी संपर्क एवं कोटेशन</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Get Factory Quotation & Technical Consultation
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            गोरखपुर मैन्युफैक्चरिंग प्लांट से सीधे बर्नर, पेलेट्स एवं डीलरशिप हेतु संपर्क करें।
          </p>
        </div>

        {/* 2 Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Direct Factory Contacts in Deep Carbon Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-5 sm:p-7 rounded-3xl bg-[#0c1427] border-2 border-slate-800 text-white shadow-xl space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5500]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#ff5500] shrink-0" />
                  <span>Manufacturing Plant & Office</span>
                </h3>
                <span className="text-[10px] font-mono font-bold text-[#ff5500] bg-[#060b17] px-2.5 py-0.5 rounded-full border border-slate-800">
                  Gorakhpur, UP
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#080d1a] border border-slate-800 flex items-center justify-center shrink-0 text-[#ff5500]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-bold">Plant Location:</strong>
                    <span>Village – Baikunthpur, Belwa-Babu Sundar Nagar, District – Gorakhpur, Uttar Pradesh, India – 273202</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#080d1a] border border-slate-800 flex items-center justify-center shrink-0 text-[#ff5500]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-bold">Direct Call Line:</strong>
                    <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="hover:text-[#ff5500] transition font-mono font-bold text-[#ff5500]">
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#080d1a] border border-slate-800 flex items-center justify-center shrink-0 text-[#ff5500]">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-bold">WhatsApp Business:</strong>
                    <a
                      href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ff5500] hover:underline font-mono font-bold"
                    >
                      +91 7052529336 (Instant Reply)
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#080d1a] border border-slate-800 flex items-center justify-center shrink-0 text-[#ff5500]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-bold">Official Email:</strong>
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-[#ff5500] transition text-slate-300">
                      {COMPANY_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#080d1a] border border-slate-800 flex items-center justify-center shrink-0 text-[#ff5500]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block font-bold">Plant Operating Hours:</strong>
                    <span className="text-slate-300">Mon – Sat: 8:00 AM – 8:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Action Box */}
              <div className="p-4 rounded-2xl bg-[#080d1a] border-2 border-slate-800 space-y-2">
                <p className="text-xs text-white font-bold">Need Immediate Technical Advice?</p>
                <p className="text-[11px] text-slate-300">
                  Chat directly with our burner engineering team on WhatsApp for bhatti sizing and pellet pricing.
                </p>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I need quotation for Pellet Burners and Fuel.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#ff5500] text-white font-black text-xs sm:text-sm transition shadow-md shadow-orange-500/25 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start Direct WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Factory Visit Trust card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 text-xs text-slate-600 space-y-2 shadow-sm">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Live Plant Demonstration & Firing Test</span>
              </div>
              <p className="leading-relaxed text-[11px] sm:text-xs text-slate-600">
                You are welcome to visit our Baikunthpur (Gorakhpur) plant for live burner firing trials, inspecting flame stability, and testing raw pellet sample quality.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 rounded-3xl bg-white border-2 border-slate-200 shadow-xl">
              
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 border-2 border-emerald-300 flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">Enquiry Received Successfully!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our technical engineering sales team will call you back at <strong className="text-[#ff5500]">{formData.phone}</strong> shortly with exact quotation details.
                  </p>
                  
                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleWhatsAppForward}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-orange-500/25 cursor-pointer active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Forward Directly to WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm hover:bg-slate-200 transition font-semibold cursor-pointer active:scale-95"
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b-2 border-slate-100 pb-3">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">Send Commercial Quotation Request</h3>
                    <p className="text-xs text-slate-500">Provide details below to receive factory rates and customized ROI calculations.</p>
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Industry / Application
                      </label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
                      >
                        <option value="Namkeen Manufacturing">Namkeen & Snacks Factory</option>
                        <option value="Wedding Caterer / Event">Wedding Caterer / Banquet Hall</option>
                        <option value="Sweet / Halwai Unit">Sweets / Halwai Manufacturing</option>
                        <option value="Bakery / Oven">Bakery & Rotary Oven</option>
                        <option value="Food Processing / Boiler">Food Processing / Steam Boiler</option>
                        <option value="Domestic Cooking">Domestic Household Stove</option>
                        <option value="Dealership / Showroom">Dealership / Franchise Partner</option>
                        <option value="Other">Other Commercial Application</option>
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
                      >
                        <option value="BRV30-1 Model (20,000-1,00,000 Kcal)">BRV30-1 Burner (Small Kitchen / Catering)</option>
                        <option value="BRV50-1 Model (30,000-1,00,000 Kcal)">BRV50-1 Burner (Namkeen / Sweets Factory)</option>
                        <option value="BRV50-2 Model (50,000-2,00,000 Kcal)">BRV50-2 Burner (Heavy Industrial / Boiler)</option>
                        <option value="Biomass Pellet Fuel Only">Biomass Pellet Fuel Bags (Bulk Monthly Supply)</option>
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
                      >
                        <option value="10-20 kg/day">10–20 kg/day (Trial / Small scale)</option>
                        <option value="20-50 kg/day">20–50 kg/day (Standard sweet/restaurant)</option>
                        <option value="50-150 kg/day">50–150 kg/day (Namkeen factory)</option>
                        <option value="150+ kg/day">150+ kg/day (Heavy industrial/boiler)</option>
                        <option value="Not Sure">Not sure (Require technical estimate)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cooking Requirements or Existing Setup (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Currently using 2 commercial LPG cylinders daily for namkeen frying. Want to replace with pellet burner."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#ff5500] focus:bg-white outline-none transition"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#ff5500] text-white font-black text-sm sm:text-base shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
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
                    🔒 Direct factory submission. We will call you back within 2 to 4 business hours.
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
