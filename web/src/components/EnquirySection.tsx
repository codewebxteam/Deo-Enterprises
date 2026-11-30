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
    <section id="contact" className="py-10 sm:py-16 bg-slate-50/70 border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#f03e00] border-2 border-orange-200 shadow-2xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span>ONE FLAME Factory Connect • फैक्टरी संपर्क एवं कोटेशन</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Get Factory Quotation & Technical Consultation
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            गोरखपुर मैन्युफैक्चरिंग प्लांट से सीधे बर्नर, पेलेट्स एवं डीलरशिप हेतु संपर्क करें।
          </p>
        </div>

        {/* 2 Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Direct Factory Contacts in Clean Light Surface */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-5 sm:p-7 rounded-3xl bg-white border-2 border-slate-200 text-slate-900 shadow-sm space-y-5 relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
                <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#f03e00] shrink-0" />
                  <span>Manufacturing Plant & Office</span>
                </h3>
                <span className="text-[10px] font-mono font-bold text-[#f03e00] bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
                  Gorakhpur, UP
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-[#f03e00]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-950 block font-bold">Plant Location:</strong>
                    <span>Village – Baikunthpur, Belwa-Babu Sundar Nagar, District – Gorakhpur, Uttar Pradesh, India – 273202</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-[#f03e00]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-950 block font-bold">Direct Call Line:</strong>
                    <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="hover:text-[#f03e00] transition font-mono font-bold text-[#f03e00]">
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0 text-[#027318]">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-950 block font-bold">WhatsApp Business:</strong>
                    <a
                      href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#027318] hover:underline font-mono font-bold"
                    >
                      +91 7052529336 (Instant Reply)
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-[#f03e00]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-950 block font-bold">Official Email:</strong>
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-[#f03e00] transition text-slate-700">
                      {COMPANY_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-slate-600">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-950 block font-bold">Plant Operating Hours:</strong>
                    <span className="text-slate-600">Mon – Sat: 8:00 AM – 8:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Action Box */}
              <div className="p-4 rounded-2xl bg-orange-50/50 border-2 border-orange-200 space-y-2 shadow-2xs">
                <p className="text-xs text-slate-900 font-bold">Need Immediate Technical Advice?</p>
                <p className="text-[11px] text-slate-600">
                  Chat directly with our burner engineering team on WhatsApp for bhatti sizing and pellet pricing.
                </p>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I need quotation for Pellet Burners and Fuel.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb355] text-white font-black text-xs sm:text-sm transition shadow-md shadow-[#25D366]/20 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start Direct WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Factory Visit Trust card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 text-xs text-slate-600 space-y-2 shadow-sm">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <ShieldCheck className="w-4 h-4 text-[#027318] shrink-0" />
                <span>Live Plant Demonstration & Firing Test</span>
              </div>
              <p className="leading-relaxed text-[11px] sm:text-xs text-slate-600">
                You are welcome to visit our Baikunthpur (Gorakhpur) plant for live burner firing trials, inspecting flame stability, and testing raw pellet sample quality.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 rounded-3xl bg-white border-2 border-slate-200 shadow-sm">
              
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-green-50 text-[#027318] border-2 border-green-200 flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">Enquiry Received Successfully!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our technical engineering sales team will call you back at <strong className="text-[#f03e00]">{formData.phone}</strong> shortly with exact quotation details.
                  </p>
                  
                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleWhatsAppForward}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-orange-500/25 cursor-pointer active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Forward Directly to WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 text-slate-700 text-xs sm:text-sm hover:bg-slate-200 transition font-semibold cursor-pointer active:scale-95"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Business / Industry Type
                      </label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
                      >
                        <option value="Namkeen Manufacturing">Namkeen & Snack Manufacturing</option>
                        <option value="Halwai / Sweet Shop">Halwai & Sweet Shop</option>
                        <option value="Catering & Banquet">Catering & Banquet Hall</option>
                        <option value="Bakery & Ovens">Bakery & Industrial Oven</option>
                        <option value="Food Processing / Boiler">Food Processing / Steam Boiler</option>
                        <option value="Community Kitchen / Ashram">Community Kitchen / Temple / Hostel</option>
                        <option value="Dealership / Distributor">Dealership / Distributorship</option>
                        <option value="Other">Other Commercial Application</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Interested Product
                      </label>
                      <select
                        value={formData.interestedProduct}
                        onChange={(e) => setFormData({ ...formData, interestedProduct: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
                      >
                        <option value="BRV30-1 Burner & Bhatti">BRV30-1 Burner (20,000–30,000 Kcal)</option>
                        <option value="BRV50-1 Burner & Bhatti">BRV50-1 Burner (30,000–50,000 Kcal)</option>
                        <option value="BRV50-2 Heavy Burner">BRV50-2 Heavy Burner (50k–2 Lakh Kcal)</option>
                        <option value="Biomass Pellet Fuel Only">Biomass Pellet Fuel Bulk Order</option>
                        <option value="Complete Burner + Monthly Pellets">Complete Burner + Monthly Fuel Package</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Current Fuel Usage / Hours
                      </label>
                      <input
                        type="text"
                        value={formData.estimatedConsumption}
                        onChange={(e) => setFormData({ ...formData, estimatedConsumption: e.target.value })}
                        placeholder="e.g. 2 LPG cylinders / day or 8 hours"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Additional Requirements / Message (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Mention your kadhai size, boiler capacity, or specific setup query..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-base sm:text-sm focus:border-[#fd7b02] focus:bg-white outline-none transition"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] hover:opacity-95 text-white font-black text-sm transition shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Sending..." : "Submit Quotation Request"}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}