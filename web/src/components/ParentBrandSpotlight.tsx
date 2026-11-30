"use client";

import React from "react";
import Link from "next/link";
import {
  Factory,
  Building2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Flame,
} from "lucide-react";

export default function ParentBrandSpotlight() {
  return (
    <section className="py-10 sm:py-14 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        {/* Header Tag & Title */}
        <div className="text-center space-y-2.5 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-slate-800">
              Parent &amp; Brand Synergy
            </span>
            <span className="w-2 h-2 rounded-full bg-[#f03e00]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Backed by <span className="text-[#027318]">Deo Enterprises</span>, Powered as{" "}
            <span className="text-[#f03e00]">One Flame</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            देव एंटरप्राइजेज (रुद्रपुर) की इन-हाउस बायोमास पेलेट मैन्युफैक्चरिंग और वन फ्लेम (मोहाद्दीपुर) की स्मार्ट बर्नर टेक्नोलॉजी मिलकर पूर्वांचल को आत्मनिर्भर स्वच्छ ऊर्जा प्रदान करती हैं।
          </p>
        </div>

        {/* 2-Column Jhalak Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          
          {/* Card 1: DEO ENTERPRISES (Parent Company) */}
          <div className="clay-card p-5 sm:p-6 bg-slate-50/70 border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-xs relative overflow-hidden group hover:border-[#027318]/50 transition">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#027318]" />

            <div className="space-y-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#027318] text-[11px] font-black uppercase tracking-wider">
                  <Factory className="w-3.5 h-3.5" />
                  <span>Parent Company</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                  Rudrapur Plant
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-16 h-12 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                  <img
                    src="/images/deo-enterprise-logo.png"
                    alt="Deo Enterprise Official Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-950">
                    DEO ENTERPRISES
                  </h3>
                  <p className="text-xs text-[#027318] font-bold">
                    Central Pellet Manufacturing Backbone
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                कुशमही (रुद्रपुर) स्थित हमारे प्लांट में पराली व कृषि कचरे से उच्च-कैलोरी <strong>8mm – 10mm बायोमास पेलेट्स</strong> का भारी मात्रा में उत्पादन होता है।
              </p>

              <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-700">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#027318]" />
                  <span>100% In-House Plant</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#027318]" />
                  <span>Direct Farmer Procurement</span>
                </span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Kushmahi, Near Cement Factory, Rudrapur</span>
              <span className="font-bold text-[#027318]">Production Hub</span>
            </div>
          </div>

          {/* Card 2: ONE FLAME (Commercial Clean-Tech Brand) */}
          <div className="clay-card p-5 sm:p-6 bg-slate-50/70 border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-xs relative overflow-hidden group hover:border-[#f03e00]/50 transition">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#f03e00]" />

            <div className="space-y-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#f03e00] text-[11px] font-black uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Clean-Tech Brand</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                  Mohaddipur Hub
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-16 h-12 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                  <img
                    src="/images/logo.png"
                    alt="One Flame Official Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-950">
                    ONE FLAME
                  </h3>
                  <p className="text-xs text-[#f03e00] font-bold">
                    Commercial Burners &amp; Kitchen Heating
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                मोहाद्दीपुर स्थित ऑफिस से संचालित, यह ब्रांड हलवाई, नमकीन निर्माताओं और कैटरर्स को ऑटोमैटिक पेलेट बर्नर भट्टी और <strong>50% मासिक ईंधन बचत</strong> प्रदान करता है।
              </p>

              <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-700">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#f03e00]" />
                  <span>1100°C Constant Blue Flame</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#f03e00]" />
                  <span>Zero Toxic Coal Smoke</span>
                </span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Ground Floor, V.K. Tower, Mohaddipur</span>
              <span className="font-bold text-[#f03e00]">Operations Center</span>
            </div>
          </div>

        </div>

        {/* Director Teaser Strip with Direct Link to /about */}
        <div className="clay-card-light-green p-4 sm:p-5 text-slate-900 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-[#027318]/25 shadow-xs">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-[#027318]/30 shrink-0 bg-white shadow-2xs">
              <img
                src="/images/director-image.png"
                alt="Managing Director"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                "हमारा लक्ष्य किसानों की आमदनी बढ़ाना और फूड इंडस्ट्री को महंगे ईंधन से आजादी दिलाना है।"
              </p>
              <p className="text-[11px] text-[#027318] font-extrabold mt-0.5">
                — Brijbhushan Singh, Managing Director (Deo Enterprises &amp; One Flame)
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="clay-btn-orange px-5 py-2.5 text-xs font-black flex items-center gap-2 shrink-0 cursor-pointer shadow-xs text-white"
          >
            <span>Read Full Company Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
