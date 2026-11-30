"use client";

import React from "react";
import {
  Building2,
  Factory,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  ArrowRight,
  Flame,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface CorporateLocationsSectionProps {
  onOpenEnquiry?: (context?: string) => void;
}

export default function CorporateLocationsSection({
  onOpenEnquiry,
}: CorporateLocationsSectionProps) {
  return (
    <section id="locations" className="py-10 sm:py-14 bg-slate-100/70 border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        {/* 1. Header Section */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Factory className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#027318]">
              Dual Infrastructure • Gorakhpur &amp; Rudrapur
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Our Operating Office &amp; <span className="text-[#f03e00]">Manufacturing Plant</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            <strong>One Flame</strong> का कॉर्पोरेट व ब्रांड ऑपरेशन्स केंद्र और <strong>Deo Enterprises</strong> का केंद्रीय बायोमास पेलेट्स उत्पादन प्लांट।
          </p>
        </div>

        {/* 2. Dual-Hub Grid (2 Dedicated Cards Side-by-Side) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* HUB 1: ONE FLAME BRAND OPERATIONS OFFICE (MOHADDIPUR) */}
          <div className="clay-card p-5 sm:p-7 bg-white border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-[0_12px_28px_rgba(15,23,42,0.08)] relative overflow-hidden group">
            
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#f03e00]" />

            <div className="space-y-4 text-left">
              
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#f03e00] text-[11px] font-black uppercase tracking-wide">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Brand Operations &amp; Customer Hub</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  Gorakhpur City
                </span>
              </div>

              {/* Brand Title with Official One Flame Logo */}
              <div className="flex items-center gap-3">
                <div className="w-16 sm:w-20 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                  <img
                    src="/images/logo.png"
                    alt="One Flame Official Brand Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
                    <span>ONE FLAME</span>
                    <span className="text-xs font-bold text-[#f03e00] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                      Operating Office
                    </span>
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    जहां से One Flame ब्रांड का संपूर्ण संचालन, सेल्स कंसल्टेशन और कस्टमर सपोर्ट किया जाता है।
                  </p>
                </div>
              </div>

              {/* Address Highlight Card */}
              <div className="clay-inset p-3.5 rounded-2xl space-y-2 bg-slate-50 border border-slate-200/80">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <MapPin className="w-4 h-4 text-[#f03e00]" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 leading-snug">
                      Ground Floor, V.K. Tower, Mohaddipur
                    </p>
                    <p className="text-[11px] text-slate-600 font-medium">
                      Gorakhpur, Uttar Pradesh – 273008
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 border-t border-slate-200 text-[11px] text-slate-600 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
                  </span>
                  <span className="flex items-center gap-1 font-mono font-bold text-slate-900">
                    <Phone className="w-3.5 h-3.5 text-[#027318]" />
                    <span>{COMPANY_DETAILS.phone}</span>
                  </span>
                </div>
              </div>

              {/* Operational Capabilities List */}
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Operations &amp; Services Handled Here:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Live Burner Demo Booking</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Commercial Savings Audit</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Direct Quotation &amp; Invoicing</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Customer Technical Support</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-5 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="clay-btn-orange px-5 py-2.5 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs text-white"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Mohaddipur Office</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello One Flame, I want to visit your Mohaddipur office for a burner discussion.")}`}
                target="_blank"
                rel="noreferrer"
                className="clay-btn-white px-4 py-2.5 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>WhatsApp Office</span>
                <ArrowRight className="w-3 h-3 text-[#f03e00]" />
              </a>
            </div>

          </div>

          {/* HUB 2: DEO ENTERPRISES MANUFACTURING & PELLET PRODUCTION PLANT (RUDRAPUR) */}
          <div className="clay-card p-5 sm:p-7 bg-white border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-[0_12px_28px_rgba(15,23,42,0.08)] relative overflow-hidden group">
            
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#027318]" />

            <div className="space-y-4 text-left">
              
              {/* Header Badge & Parent Tag */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#027318] text-[11px] font-black uppercase tracking-wide">
                  <Factory className="w-3.5 h-3.5" />
                  <span>Pellet Manufacturing Plant</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#027318] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  Parent Company
                </span>
              </div>

              {/* Company Title with Official Deo Enterprise Logo */}
              <div className="flex items-center gap-3">
                <div className="w-16 sm:w-20 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                  <img
                    src="/images/deo-enterprise-logo.png"
                    alt="Deo Enterprise Official Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-1.5">
                    <span>DEO ENTERPRISES</span>
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Central Manufacturing &amp; Biomass Pellet Production Hub
                  </p>
                </div>
              </div>

              {/* Address Highlight Card */}
              <div className="clay-inset p-3.5 rounded-2xl space-y-2 bg-slate-50 border border-slate-200/80">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <MapPin className="w-4 h-4 text-[#027318]" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 leading-snug">
                      Kushmahi (Near Cement Factory)
                    </p>
                    <p className="text-[11px] text-slate-600 font-medium">
                      Rudrapur, Uttar Pradesh
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 border-t border-slate-200 text-[11px] text-slate-600 font-medium">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#027318]" />
                    <span>Heavy Industrial Production Facility</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#027318]">
                    Daily Bulk Pellet Supply Available
                  </span>
                </div>
              </div>

              {/* Manufacturing Plant Capabilities */}
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Production &amp; Engineering Capabilities:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Parali &amp; Agro Waste Pelletization</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Standardized 8mm – 10mm Eco Pellets</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Burner Assembly &amp; Firing Testing</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                    <span>Central Bulk Dispatch Depot</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-5 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry("Plant Visit & Firing Trial: Kushmahi Rudrapur")}
                className="clay-btn-orange px-5 py-2.5 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs text-white"
              >
                <Factory className="w-3.5 h-3.5" />
                <span>Schedule Rudrapur Plant Visit</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry("Bulk Biomass Pellet Supply Quote: Deo Enterprises")}
                className="clay-btn-white px-4 py-2.5 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Bulk Pellet Inquiry</span>
                <ArrowRight className="w-3 h-3 text-[#027318]" />
              </button>
            </div>

          </div>

        </div>

        {/* 3. Bottom Ecosystem Note */}
        <div className="clay-card p-3 sm:p-4 bg-white border border-slate-200/90 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-2xs">
          <div className="flex items-center gap-2.5 text-slate-800 font-medium text-left">
            <span className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#027318]" />
            </span>
            <span>
              <strong>Corporate Hierarchy:</strong> <span className="text-[#027318] font-bold">Deo Enterprises</span> is our parent manufacturing company based in Rudrapur, while <span className="text-[#f03e00] font-bold">One Flame</span> is the commercial clean-energy brand operated from Mohaddipur, Gorakhpur.
            </span>
          </div>

          <span className="px-3 py-1 rounded-full bg-slate-100 font-mono font-bold text-slate-700 text-[11px] shrink-0">
            100% In-House Clean Energy
          </span>
        </div>

      </div>
    </section>
  );
}
