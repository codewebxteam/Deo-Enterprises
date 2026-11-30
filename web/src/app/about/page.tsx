"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Factory,
  Building2,
  MapPin,
  Phone,
  ShieldCheck,
  ArrowRight,
  Flame,
  CheckCircle2,
  Sparkles,
  Quote,
  Leaf,
  Zap,
  Award,
  Truck,
  Clock,
  Compass,
  Users,
  Target,
  Layers,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import MobileBottomBar from "@/components/MobileBottomBar";
import { COMPANY_DETAILS } from "@/lib/data";

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenEnquiry = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setModalOpen(true);
  };

  const guarantees = [
    {
      title: "100% In-House Manufacturing",
      desc: "रुद्रपुर स्थित हमारे प्लांट में पराली व कृषि कचरे से उच्च-कैलोरी सॉलिड पेलेट्स का सीधा निर्माण।",
      icon: Factory,
      highlight: "Rudrapur Plant",
      color: "green",
    },
    {
      title: "40% – 50% Verified Savings",
      desc: "कमर्शियल एलपीजी सिलेंडर और डीजल के मुकाबले मासिक ₹25,000 से ₹1,00,000+ तक की वास्तविक बचत।",
      icon: Zap,
      highlight: "Direct Profit",
      color: "orange",
    },
    {
      title: "Zero Black Smoke & Clean Air",
      desc: "1100°C की स्थिर नीली लौ से बर्तनों पर कोई काली कालिख नहीं जमती और रसोई का वातावरण पूरी तरह स्वच्छ रहता है।",
      icon: ShieldCheck,
      highlight: "1% Ash Residue",
      color: "green",
    },
    {
      title: "Daily Uninterrupted Fuel Supply",
      desc: "पूर्वांचल की सभी फैक्ट्रियों, होटलों और कैटरर्स के लिए हमारे सेंट्रल डिपो से निरंतर सुरक्षित डिलीवरी।",
      icon: Truck,
      highlight: "24/7 Supply",
      color: "orange",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col pb-16 lg:pb-0">
      
      {/* 1. Header Navbar */}
      <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

      <main className="flex-grow space-y-12 sm:space-y-16">
        
        {/* ======================================================== */}
        {/* HERO STAGE: THE EXECUTIVE CORPORATE IDENTITY             */}
        {/* ======================================================== */}
        <section className="relative pt-12 sm:pt-20 pb-14 sm:pb-20 bg-gradient-to-b from-white via-slate-50 to-[#f8faf8] border-b-2 border-slate-200 overflow-hidden">
          
          {/* Subtle Cleantech Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-[480px] h-[480px] bg-orange-100/35 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[480px] h-[480px] bg-emerald-100/35 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
            
            {/* Top Corporate Category Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#027318]" />
              <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-800">
                DEO ENTERPRISES (PARENT) &amp; ONE FLAME (CLEANTECH BRAND)
              </span>
              <span className="w-2 h-2 rounded-full bg-[#f03e00]" />
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-slate-950 tracking-tight leading-[1.12]">
              From the Soil of Purvanchal to the{" "}
              <span className="text-[#f03e00]">Flame of Progress</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
              <strong>श्री बृजभूषण सिंह (Founder &amp; MD)</strong> के मार्गदर्शन में स्थापित, <strong>Deo Enterprises</strong> की इन-हाउस बायोमास पेलेट मैन्युफैक्चरिंग और <strong>One Flame</strong> की स्मार्ट बर्नर टेक्नोलॉजी मिलकर पूर्वांचल की फैक्ट्रियों और हलवाई भाइयों को प्रदूषण-मुक्त, 50% सस्ती ऊर्जा प्रदान करती हैं।
            </p>

            {/* Floating Executive Pill Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-bold text-slate-800">
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 flex items-center gap-2 shadow-2xs">
                <Factory className="w-4 h-4 text-[#027318]" />
                <span>Pellet Manufacturing Plant • Rudrapur</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 flex items-center gap-2 shadow-2xs">
                <Building2 className="w-4 h-4 text-[#f03e00]" />
                <span>Brand Operations Hub • Mohaddipur</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 flex items-center gap-2 shadow-2xs">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>1100°C Constant Blue Flame</span>
              </span>
            </div>

            {/* Dual Logo Crest (Side-by-Side Parity) */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              
              {/* Parent Logo Card */}
              <div className="clay-card p-3.5 sm:p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-16 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
                  <img
                    src="/images/deo-enterprise-logo.png"
                    alt="Deo Enterprises Official Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                    DEO ENTERPRISES
                  </p>
                  <p className="text-[11px] font-bold text-[#027318]">
                    Parent Company • Production Backbone
                  </p>
                </div>
              </div>

              {/* Plus Indicator */}
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-black text-slate-600 text-xs shadow-inner">
                +
              </div>

              {/* Brand Logo Card */}
              <div className="clay-card p-3.5 sm:p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-16 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
                  <img
                    src="/images/logo.png"
                    alt="One Flame Official Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                    ONE FLAME
                  </p>
                  <p className="text-[11px] font-bold text-[#f03e00]">
                    Clean-Tech Brand • Operating Office
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ======================================================== */}
        {/* CENTERPIECE: FOUNDER & MANAGING DIRECTOR BRIJBHUSHAN SINGH*/}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clay-card-light-green p-6 sm:p-10 lg:p-12 text-slate-900 relative overflow-hidden">
            
            {/* Subtle Cleantech Organic Ambient Accents */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white/60 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
              
              {/* Director Photo in Executive White Clay Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[320px] sm:max-w-[360px]">
                  
                  {/* Outer Clay Card Container for MD Portrait */}
                  <div className="clay-card p-3 sm:p-3.5 bg-white border-2 border-[#027318]/25 rounded-3xl shadow-sm transition-transform duration-300 group-hover:scale-[1.01]">
                    
                    {/* Image Box */}
                    <div className="relative w-full h-[360px] sm:h-[410px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                      <img
                        src="/images/director-image.png"
                        alt="Brijbhushan Singh - Managing Director, Deo Enterprises & One Flame"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                    </div>

                    {/* High-Contrast Director Name Plate Below Image */}
                    <div className="mt-3 p-3 rounded-xl bg-[#edf8ef] border border-[#027318]/25 text-left">
                      <div className="flex items-center gap-1.5 text-[#027318] text-[11px] font-mono font-black uppercase tracking-wider">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Founder &amp; Managing Director</span>
                      </div>
                      <h4 className="font-extrabold text-lg sm:text-xl text-slate-950 leading-tight mt-0.5">
                        Brijbhushan Singh
                      </h4>
                      <p className="text-xs text-slate-700 font-bold mt-0.5">
                        Deo Enterprises &amp; One Flame Bio Energy
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* Leadership Philosophy & Authentic Ground Message */}
              <div className="lg:col-span-7 space-y-5 text-left">
                
                {/* Header Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#027318]/30 text-slate-900 text-xs font-mono font-bold shadow-2xs">
                  <Quote className="w-3.5 h-3.5 text-[#027318]" />
                  <span className="text-slate-800 tracking-wide">FOUNDER'S VISION &amp; LEADERSHIP STATEMENT</span>
                </div>

                {/* Main Headline / Quote */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-snug">
                  "हमारा संकल्प केवल मशीनें बेचना नहीं, बल्कि पूर्वांचल के हर किचन को स्वावलंबी और प्रदूषण-मुक्त बनाना है।"
                </h2>

                {/* High Contrast Body Text on Light Green Surface */}
                <div className="space-y-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                  <p>
                    "जब हमने उत्तर प्रदेश के ग्रामीण और अर्ध-शहरी इलाकों में देखा कि किसान पराली जलाने को मजबूर हैं और दूसरी ओर हमारे छोटे-बड़े व्यवसायी भाई हर महीने एलपीजी और कोयले के बढ़े बिलों से जूझ रहे हैं, तो हमने तय किया कि इसका समाधान स्थानीय स्तर पर ही तैयार करना होगा।"
                  </p>
                  <p>
                    "<strong>देव एंटरप्राइजेज (रुद्रपुर)</strong> के माध्यम से हमने स्थानीय किसानों से सीधे कृषि कचरा खरीदने का सशक्त नेटवर्क बनाया, जिससे अन्नदाताओं की जेब में अतिरिक्त आमदनी पहुंची। और <strong>One Flame (मोहाद्दीपुर)</strong> ब्रांड के तहत ऐसी आधुनिक ऑटोमैटिक बर्नर भट्टियां तैयार कीं, जो हलवाईयों और फैक्ट्री मालिकों के मासिक खर्च को <strong className="text-[#027318]">50% तक घटा देती हैं</strong>।"
                  </p>
                  <p className="text-[#027318] font-bold text-xs sm:text-sm">
                    "आज हम गर्व के साथ कह सकते हैं कि हमारे रुद्रपुर प्लांट का प्रत्येक पेलेट और मोहाद्दीपुर का प्रत्येक बर्नर 'मेक इन पूर्वांचल, मेक फॉर इंडिया' के संकल्प को जमीन पर साकार कर रहा है।"
                  </p>
                </div>

                {/* Director's 3 Core Commitments on White Clay Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="clay-card p-3.5 bg-white border border-[#027318]/25 text-left shadow-xs">
                    <p className="font-mono font-black text-sm text-[#027318]">100% In-House</p>
                    <p className="text-[11px] text-slate-600 mt-0.5 font-medium">Rudrapur Plant Tested</p>
                  </div>
                  <div className="clay-card p-3.5 bg-white border border-[#027318]/25 text-left shadow-xs">
                    <p className="font-mono font-black text-sm text-[#f03e00]">Zero Black Smoke</p>
                    <p className="text-[11px] text-slate-600 mt-0.5 font-medium">Healthy &amp; Clean Kitchens</p>
                  </div>
                  <div className="clay-card p-3.5 bg-white border border-[#027318]/25 text-left shadow-xs">
                    <p className="font-mono font-black text-sm text-[#027318]">50% Fuel Saving</p>
                    <p className="text-[11px] text-slate-600 mt-0.5 font-medium">Direct Monthly Profit</p>
                  </div>
                </div>

                {/* Attribution Line */}
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-[#027318] font-black text-sm">— Brijbhushan Singh</span>
                  <span className="text-slate-400">•</span>
                  <span className="font-semibold text-slate-700">Managing Director, Deo Enterprises &amp; One Flame</span>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 2: DUAL PILLARS IN DETAIL (RUDRAPUR & MOHADDIPUR)*/}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              TWO PILLARS, ONE POWERFUL MISSION
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950">
              मैन्युफैक्चरिंग एवं ब्रांड ऑपरेशन्स का विस्तृत परिचय
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto font-medium">
              जानिए कैसे दोनों संस्थाएं मिलकर कच्चे कृषि कचरे को 1100°C की औद्योगिक हीटिंग में बदलती हैं।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* PILLAR 1: DEO ENTERPRISES (MANUFACTURING PLANT) */}
            <div className="clay-card p-0 bg-white border-2 border-slate-200/90 rounded-3xl space-y-0 text-left shadow-xs flex flex-col justify-between overflow-hidden">
              <div className="h-1.5 w-full bg-[#027318]" />

              {/* Photo Banner with genuine pallets */}
              <div className="relative h-44 sm:h-52 w-full bg-slate-900 overflow-hidden">
                <img
                  src="/images/pallets.png"
                  alt="Deo Enterprises Biomass Pellet Manufacturing"
                  className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#027318] text-[10px] sm:text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <Factory className="w-3.5 h-3.5" />
                  <span>Pellet Manufacturing Plant</span>
                </div>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-950/85 border border-emerald-400/40 text-emerald-300 text-[10px] sm:text-xs font-mono font-bold">
                  Parent Company
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                
                <div className="space-y-4">
                  {/* Logo and Name */}
                  <div className="flex items-center gap-3.5 pb-2 border-b border-slate-100">
                    <div className="w-16 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                      <img
                        src="/images/deo-enterprise-logo.png"
                        alt="Deo Enterprise Official Logo"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                        DEO ENTERPRISES
                      </h3>
                      <p className="text-xs text-[#027318] font-bold">
                        Central Pellet Manufacturing Backbone
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    <strong>देव एंटरप्राइजेज</strong> हमारी मूल पैरेंट कंपनी है, जिसका विशाल उत्पादन प्लांट <strong>कुशमही (सीमेंट फैक्ट्री के पास), रुद्रपुर</strong> में स्थापित है। यह प्लांट प्रतिदिन भारी मात्रा में कृषि कचरे को प्रोसेस करके मानकीकृत बायोमास पेलेट्स तैयार करता है।
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                      रुद्रपुर प्लांट की मुख्य क्षमताएं:
                    </p>
                    <ul className="space-y-2 text-xs text-slate-800 font-medium">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                        <span><strong>8+ सर्टिफाइड कच्चा माल:</strong> पराली, सरसों डंठल, चावल की भूसी व लकड़ी की छीलन का संकलन।</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                        <span><strong>200 Bar कम्प्रेशन रिंग-डाई:</strong> बिना किसी केमिकल के प्राकृतिक लिग्निन बाइंडिंग से 8mm–10mm गोल उच्च-घनत्व पेलेट्स।</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                        <span><strong>सख्त लैब क्वालिटी कंट्रोल:</strong> &lt;10% नमी और 4200+ Kcal/kg हीट कैपेसिटी की हर बैच में जांच।</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                        <span><strong>सेंट्रल डिपो व थोक लॉजिस्टिक्स:</strong> पूर्वांचल की फैक्ट्रियों के लिए निरंतर सुरक्षित थोक फ्यूल सप्लाई।</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                  <span className="flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#027318]" />
                    <span>Kushmahi, Rudrapur, Uttar Pradesh</span>
                  </span>
                  <span className="font-bold text-[#027318]">Production Hub</span>
                </div>

                {/* Active Action Buttons for Rudrapur Plant */}
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry("Plant Visit: Kushmahi Rudrapur")}
                    className="clay-btn-green flex-1 py-2.5 px-3.5 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs text-white"
                  >
                    <Factory className="w-3.5 h-3.5" />
                    <span>Schedule Plant Visit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry("Bulk Biomass Pellet Supply: Deo Enterprises")}
                    className="clay-btn-white flex-1 py-2.5 px-3.5 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Bulk Pellet Quote</span>
                    <ArrowRight className="w-3 h-3 text-[#027318]" />
                  </button>
                </div>

              </div>
            </div>

            {/* PILLAR 2: ONE FLAME (CLEANTECH BRAND) */}
            <div className="clay-card p-0 bg-white border-2 border-slate-200/90 rounded-3xl space-y-0 text-left shadow-xs flex flex-col justify-between overflow-hidden">
              <div className="h-1.5 w-full bg-[#f03e00]" />

              {/* Photo Banner with burner machine */}
              <div className="relative h-44 sm:h-52 w-full bg-slate-900 overflow-hidden">
                <img
                  src="/images/stove.png"
                  alt="One Flame Commercial Burner Bhatti"
                  className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#f03e00] text-[10px] sm:text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Commercial Energy Venture</span>
                </div>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/85 border border-white/10 text-white text-[10px] sm:text-xs font-mono font-bold">
                  Gorakhpur City
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                
                <div className="space-y-4">
                  {/* Logo and Name */}
                  <div className="flex items-center gap-3.5 pb-2 border-b border-slate-100">
                    <div className="w-16 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                      <img
                        src="/images/logo.png"
                        alt="One Flame Official Logo"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                        ONE FLAME
                      </h3>
                      <p className="text-xs text-[#f03e00] font-bold">
                        Commercial Burners &amp; Kitchen Heating
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    <strong>वन फ्लेम</strong> हमारा कमर्शियल ब्रांड है, जिसका संचालन <strong>ग्राउंड फ्लोर, वी.के. टॉवर, मोहाद्दीपुर (गोरखपुर)</strong> स्थित कॉर्पोरेट ऑफिस से होता है। यह हलवाई, नमकीन व कैटरिंग इकाइयों को ऑटोमैटिक पेलेट बर्नर भट्टी और ग्राहक सहायता प्रदान करता है।
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                      वन फ्लेम ऑपरेशन्स की मुख्य सेवाएं:
                    </p>
                    <ul className="space-y-2 text-xs text-slate-800 font-medium">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                        <span><strong>ऑटोमैटिक ऑगर भट्टी बर्नर्स:</strong> माइक्रो-कंट्रोलर पैनल से तापमान नियंत्रित और स्वचालित पेलेट फीडिंग।</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                        <span><strong>लाइव डेमो व किचन ऑडिट:</strong> आपकी वर्तमान गैस खपत के आधार पर सटीक 50% सेविंग्स का विश्लेषण।</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                        <span><strong>ऑन-साइट इंस्टॉलेशन व ट्रेनिंग:</strong> सर्टिफाइड तकनीशियन आपकी रसोई में आकर मशीन फिट और ऑपरेट करना सिखाते हैं।</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                        <span><strong>डोरस्टेप री-ऑर्डर व स्पेयर पार्ट्स:</strong> एक कॉल या व्हाट्सएप पर पेलेट बोरियों की सीधे प्रतिष्ठान तक डिलीवरी।</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                  <span className="flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#f03e00]" />
                    <span>V.K. Tower, Mohaddipur, Gorakhpur</span>
                  </span>
                  <span className="font-bold text-[#f03e00]">Customer Hub</span>
                </div>

                {/* Active Action Buttons for One Flame Mohaddipur Hub */}
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry("Live Bhatti Demo Booking: Mohaddipur Office")}
                    className="clay-btn-orange flex-1 py-2.5 px-3.5 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shadow-xs text-white"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Book Live Demo</span>
                  </button>
                  <a
                    href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                    className="clay-btn-white flex-1 py-2.5 px-3.5 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#f03e00]" />
                    <span>Call Office</span>
                  </a>
                </div>

              </div>
            </div>

          </div>

        </section>

        {/* ======================================================== */}
        {/* SECTION 3: THE CLEANTECH ENERGY PIPELINE (FARM TO FLAME) */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clay-card p-6 sm:p-8 bg-white border border-slate-200/90 rounded-3xl space-y-6 text-left shadow-xs">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-black text-[#027318] uppercase tracking-wider bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  HOW THE ECOSYSTEM WORKS
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  कच्चे कृषि अवशेषों से लेकर 1100°C की नीली लौ तक का सफर
                </h3>
              </div>

              <span className="px-3 py-1 rounded-full bg-slate-100 font-mono text-xs font-bold text-slate-700 shrink-0">
                4-Stage Cleantech Cycle
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-[10px] font-mono font-black text-[#027318] bg-emerald-100 px-2 py-0.5 rounded-md">
                  STAGE 01 • FARM
                </span>
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-1">
                  Agro Stubble Offtake
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  किसानों से पराली, भूसी व कृषि कचरा उचित मूल्य पर खरीदा जाता है, जिससे खेतों में आग नहीं जलती।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-[10px] font-mono font-black text-[#027318] bg-emerald-100 px-2 py-0.5 rounded-md">
                  STAGE 02 • RUDRAPUR
                </span>
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-1">
                  200 Bar Pelletization
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Deo Enterprises प्लांट में हाई-प्रेशर रिंग-डाई से बिना केमिकल के 8mm–10mm सॉलिड पेलेट्स बनते हैं।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-[10px] font-mono font-black text-[#f03e00] bg-orange-100 px-2 py-0.5 rounded-md">
                  STAGE 03 • MOHADDIPUR
                </span>
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-1">
                  Custom Sizing &amp; Demo
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  One Flame ऑफिस में आपकी भट्टी अनुसार सही बर्नर का चयन, लाइव टेस्टिंग और इंस्टालेशन शेड्यूल होता है।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-[10px] font-mono font-black text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                  STAGE 04 • KITCHEN
                </span>
                <p className="font-extrabold text-xs sm:text-sm text-slate-900 mt-1">
                  50% Monthly Savings
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  आपकी रसोई में धुआं-मुक्त 1100°C की कुकिंग लौ शुरू होती है और हर महीने ₹25,000+ की सीधी बचत होती है।
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 4: 4 CORE GUARANTEES (CLEANTECH VALUE PILLARS)  */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              OUR UNCOMPROMISING STANDARDS
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950">
              वे 4 मूल्य जो हमारी विश्वसनीयता का आधार हैं
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {guarantees.map((val, idx) => {
              const Icon = val.icon;
              const isOrange = val.color === "orange";
              return (
                <div
                  key={idx}
                  className="clay-card p-5 bg-white border border-slate-200/90 rounded-2xl flex flex-col justify-between space-y-3 group text-left hover:border-slate-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl ${
                        isOrange
                          ? "bg-orange-50 text-[#f03e00] border border-orange-200"
                          : "bg-green-50 text-[#027318] border border-green-200"
                      } flex items-center justify-center font-bold`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {val.highlight}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-950 leading-snug">
                      {val.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1 font-medium">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 5: READY TO CONNECT CTA BANNER                   */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="p-8 sm:p-12 bg-gradient-to-r from-[#027318] via-slate-950 to-[#0f172a] text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-left shadow-2xl border-2 border-emerald-600/30">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-bold text-amber-300">
                JOIN THE PURVANCHAL CLEANTECH REVOLUTION
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight">
                रुद्रपुर प्लांट विजिट करें या मोहाद्दीपुर में लाइव डेमो देखें
              </h3>
              <p className="text-xs sm:text-sm text-slate-100 max-w-xl font-medium">
                श्री बृजभूषण सिंह एवं उनकी टीम से सीधे जुड़कर अपनी रसोई का ईंधन खर्च 50% कम करने की योजना बनाएं।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenEnquiry("About Page Live Demo & Meeting with Brijbhushan Singh")}
                className="clay-btn-orange px-6 py-3 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer shadow-md text-white"
              >
                <span>Book Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="clay-btn-white px-5 py-3 text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Phone className="w-4 h-4 text-[#f03e00]" />
                <span>Call {COMPANY_DETAILS.phone}</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer onOpenEnquiry={handleOpenEnquiry} />

      {/* Mobile Floating Action Bar */}
      <MobileBottomBar onOpenEnquiry={() => handleOpenEnquiry()} />

      {/* Quick Quotation Popup Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productPrefill={prefilledProduct}
      />
    </div>
  );
}
