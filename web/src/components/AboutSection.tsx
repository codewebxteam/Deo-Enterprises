"use client";

import React from "react";
import Link from "next/link";
import {
  Leaf,
  Zap,
  ShieldCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  Flame,
  Factory,
  Building2,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

export default function AboutSection() {
  const cards = [
    {
      title: "100%",
      label: "Renewable Energy",
      desc: "पराली व कृषि कचरे से निर्मित उच्च क्षमता सॉलिड बायोमास फ्यूल।",
      icon: Leaf,
      highlight: "Zero Coal",
      color: "green",
    },
    {
      title: "40%-50%",
      label: "Lower Running Cost",
      desc: "LPG व डीजल की तुलना में भारी मासिक कमर्शियल ईंधन बचत।",
      icon: Zap,
      highlight: "Save Money",
      color: "orange",
    },
    {
      title: "~1% Ash",
      label: "Eco-Friendly & Clean",
      desc: "न्यूनतम राख और शून्य काला धुआं — स्वच्छ बर्तन और साफ हवा।",
      icon: Award,
      highlight: "Smoke-Free",
      color: "green",
    },
    {
      title: "24/7",
      label: "Reliable Support",
      desc: "ऑटोमैटिक ऑगर भट्टी मेंटेनेंस एवं निरंतर फ्यूल सप्लाई गारंटी।",
      icon: ShieldCheck,
      highlight: "Heavy Duty",
      color: "orange",
    },
  ];

  return (
    <section id="about" className="py-10 sm:py-16 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        
        {/* 1. Header: Parent Company & Brand Equal Identity */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-slate-800">
              Deo Enterprises <span className="text-slate-400 font-normal">&amp;</span> One Flame
            </span>
            <span className="w-2 h-2 rounded-full bg-[#f03e00]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Industrial Manufacturing Meets{" "}
            <span className="text-[#f03e00]">Commercial Clean Energy</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            <strong>Deo Enterprises (Parent Company)</strong> के आधुनिक रुद्रपुर प्लांट की उत्पादन क्षमता और <strong>One Flame</strong> के मोहाद्दीपुर ऑफिस द्वारा संचालित अत्याधुनिक बायोमास बर्नर टेक्नोलॉजी का सशक्त संगम।
          </p>
        </div>

        {/* 2. DUAL PRIORITY PILLARS: DEO ENTERPRISES & ONE FLAME (EQUAL PROMINENCE) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* LEFT PILLAR: DEO ENTERPRISES (PARENT MANUFACTURING BACKBONE) */}
          <div className="clay-card p-6 sm:p-8 bg-slate-50/80 border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-[0_12px_28px_rgba(15,23,42,0.08)] relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#027318]" />

            <div className="space-y-5 text-left">
              
              {/* Badge & Logo Row */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#027318] text-[11px] font-black uppercase tracking-wider">
                  <Factory className="w-3.5 h-3.5" />
                  <span>Parent Company • Manufacturing Plant</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                  Rudrapur, U.P.
                </span>
              </div>

              {/* Logo & Identity */}
              <div className="flex items-center gap-4">
                <div className="w-20 sm:w-24 h-14 rounded-2xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/images/deo-enterprise-logo.png"
                    alt="Deo Enterprise Official Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 leading-tight">
                    DEO ENTERPRISES
                  </h3>
                  <p className="text-xs font-bold text-[#027318] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>Kushmahi (Near Cement Factory), Rudrapur</span>
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                देव एंटरप्राइजेज हमारी मूल मैन्युफैक्चरिंग कंपनी है। हमारे रुद्रपुर प्लांट में पराली, धान की भूसी, सरसों डंठल और लकड़ी की छीलन जैसे 8+ कृषि कचरे से उच्च-कैलोरी <strong>8mm – 10mm बायोमास पेलेट्स</strong> का भारी मात्रा में उत्पादन किया जाता है।
              </p>

              {/* 4 Core Manufacturing Highlights */}
              <div className="clay-inset p-3.5 sm:p-4 rounded-2xl space-y-2.5 bg-white/80 border border-slate-200/90">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>100% इन-हाउस पेलेट्स उत्पादन प्लांट</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>स्थानीय किसानों से सीधे पराली व एग्रो वेस्ट खरीद</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>हैवी इंडस्ट्रियल टेस्टिंग एवं सख्त क्वालिटी कंट्रोल</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                  <span>पूर्वांचल की सभी फैक्ट्रियों के लिए निर्बाध थोक फ्यूल सप्लाई</span>
                </div>
              </div>

            </div>

            {/* Bottom Tag */}
            <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-600 font-bold">
              <span className="flex items-center gap-1 text-[#027318]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Certified Biomass Production Facility</span>
              </span>
              <span className="font-mono text-slate-500">Rudrapur Plant</span>
            </div>
          </div>

          {/* RIGHT PILLAR: ONE FLAME (COMMERCIAL CLEAN-TECH BRAND) */}
          <div className="clay-card p-6 sm:p-8 bg-slate-50/80 border-2 border-slate-200/90 rounded-3xl flex flex-col justify-between shadow-[0_12px_28px_rgba(15,23,42,0.08)] relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#f03e00]" />

            <div className="space-y-5 text-left">
              
              {/* Badge & Logo Row */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#f03e00] text-[11px] font-black uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Clean-Tech Brand • Operating Office</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                  Gorakhpur City
                </span>
              </div>

              {/* Logo & Identity */}
              <div className="flex items-center gap-4">
                <div className="w-20 sm:w-24 h-14 rounded-2xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/images/logo.png"
                    alt="One Flame Official Brand Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 leading-tight">
                    ONE FLAME
                  </h3>
                  <p className="text-xs font-bold text-[#f03e00] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>Ground Floor, V.K. Tower, Mohaddipur</span>
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                वन फ्लेम हमारा कमर्शियल ब्रांड है, जिसका संचालन मोहाद्दीपुर स्थित ऑफिस से होता है। यह ब्रांड हलवाई, नमकीन निर्माताओं, कैटरर्स और बेकरियों को ऑटोमैटिक बायोमास पेलेट बर्नर भट्टी और ऑन-साइट इंस्टालेशन व सपोर्ट प्रदान करता है।
              </p>

              {/* 4 Core Brand Highlights */}
              <div className="clay-inset p-3.5 sm:p-4 rounded-2xl space-y-2.5 bg-white/80 border border-slate-200/90">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>कमर्शियल किचन का 40% से 50% मासिक ईंधन खर्च कम</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>धुआं-मुक्त, कोयला-मुक्त 1100°C स्थिर कुकिंग फ्लेम</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>माइक्रो-कंट्रोलर ऑटोमैटिक पेलेट फीडिंग टेक्नोलॉजी</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                  <span>लाइव डेमो, ऑन-साइट इंस्टॉलेशन और टेक्निकल सपोर्ट</span>
                </div>
              </div>

            </div>

            {/* Bottom Tag */}
            <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-600 font-bold">
              <span className="flex items-center gap-1 text-[#f03e00]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Commercial Clean Energy Pioneer</span>
              </span>
              <span className="font-mono text-slate-500">Mohaddipur Office</span>
            </div>
          </div>

        </div>

        {/* 3. DIRECTOR'S VISION & LEADERSHIP BLOCK (DIRECTOR-IMAGE.PNG) */}
        <div className="p-6 sm:p-8 lg:p-10 bg-[#090d16] text-white rounded-3xl shadow-[0_24px_50px_rgba(0,0,0,0.5)] relative overflow-hidden border-2 border-slate-800">
          
          {/* Subtle Ambient Backing Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-600/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            
            {/* Director Photo (Left Column) */}
            <div className="lg:col-span-5 xl:col-span-4 flex justify-center">
              <div className="relative group w-full max-w-[280px] sm:max-w-[320px]">
                
                {/* 3D Glow behind photo */}
                <div className="absolute -inset-2 bg-gradient-to-r from-[#027318] to-[#f03e00] rounded-3xl blur-lg opacity-40 group-hover:opacity-70 transition duration-500" />
                
                {/* Photo Frame Container */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 bg-slate-800 shadow-2xl">
                  <div className="relative w-full h-[340px] sm:h-[390px] overflow-hidden">
                    <img
                      src="/images/director-image.png"
                      alt="Managing Director - Deo Enterprises & One Flame"
                      className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500 ease-out"
                    />

                    {/* Gradient Overlay for bottom text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Badge at Bottom of photo */}
                    <div className="absolute bottom-3 left-3 right-3 text-left p-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 shadow-md">
                      <p className="font-extrabold text-sm sm:text-base text-white leading-tight">
                        Managing Director
                      </p>
                      <p className="text-[11px] text-amber-300 font-semibold mt-0.5">
                        Deo Enterprises &amp; One Flame
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Director Message & Leadership Content (Right Column) */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-4 text-left">
              
              {/* Header Badges */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-white text-[11px] font-mono font-bold tracking-wide shadow-xs">
                <Quote className="w-3.5 h-3.5 text-amber-400" />
                <span>DIRECTOR'S MESSAGE &amp; VISION</span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-white tracking-tight leading-snug">
                "हमारा संकल्प: पूर्वांचल के किसानों को सशक्त करना और कमर्शियल किचनों को <span className="text-orange-400">महंगे ईंधन से आजादी दिलाना</span>।"
              </h3>

              {/* Message Paragraphs */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-100 leading-relaxed font-normal">
                <p>
                  "पूर्वांचल में हर साल हजारों टन पराली और कृषि कचरा जलाया जाता था, जिससे वायु प्रदूषण और धुंध फैलती थी। वहीं दूसरी ओर, हमारे हलवाई भाई, नमकीन निर्माता और कैटरर्स महंगे कमर्शियल एलपीजी सिलेंडर और भारी धुएं वाले पत्थर कोयले की ऊंची कीमतों से परेशान थे।"
                </p>
                <p>
                  "इसी समस्या के समाधान के लिए हमने <strong className="text-emerald-400">देव एंटरप्राइजेज (रुद्रपुर)</strong> में हाई-कैपेसिटी बायोमास पेलेट मैन्युफैक्चरिंग प्लांट स्थापित किया और <strong className="text-orange-400">One Flame (मोहाद्दीपुर)</strong> ब्रांड के तहत ऑटोमैटिक पेलेट बर्नर तकनीक विकसित की। आज हमारी मशीनें 1100°C की स्थिर नीली लौ प्रदान करती हैं और रसोई का मासिक खर्च <strong>50% तक कम</strong> करती हैं।"
                </p>
              </div>

              {/* 3 Core Director Commitments */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-left shadow-sm">
                  <p className="font-mono font-black text-sm text-[#55b425]">100% In-House</p>
                  <p className="text-[11px] text-slate-300 mt-0.5 font-medium">Rudrapur Plant Tested</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-left shadow-sm">
                  <p className="font-mono font-black text-sm text-orange-400">Zero Black Smoke</p>
                  <p className="text-[11px] text-slate-300 mt-0.5 font-medium">Healthy &amp; Clean Kitchens</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-left shadow-sm">
                  <p className="font-mono font-black text-sm text-amber-300">50% Fuel Saving</p>
                  <p className="text-[11px] text-slate-300 mt-0.5 font-medium">Direct Monthly Profit</p>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 4. 4 QUICK METRIC CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {cards.map((c, i) => {
            const Icon = c.icon;
            const isOrange = c.color === "orange";
            return (
              <div
                key={i}
                className="clay-card p-4 sm:p-5 flex flex-col justify-between space-y-2.5 group bg-white border border-slate-200"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-xl ${
                      isOrange
                        ? "bg-orange-50 text-[#f03e00] border border-orange-200"
                        : "bg-green-50 text-[#027318] border border-green-200"
                    } flex items-center justify-center font-bold`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="clay-pill text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 font-mono">
                    {c.highlight}
                  </span>
                </div>

                <div>
                  <div
                    className={`text-xl sm:text-2xl font-black text-slate-900 group-hover:${
                      isOrange ? "text-[#f03e00]" : "text-[#027318]"
                    } transition font-mono`}
                  >
                    {c.title}
                  </div>
                  <div className="text-xs font-bold text-slate-800 leading-snug">
                    {c.label}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">
                    {c.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
