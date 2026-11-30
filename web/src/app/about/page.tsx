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
  HelpCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CorporateLocationsSection from "@/components/CorporateLocationsSection";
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

  const coreValues = [
    {
      title: "100% Renewable Stubble",
      desc: "स्थानीय किसानों से सीधे पराली, धान की भूसी व लकड़ी की छीलन खरीदकर उच्च-कैलोरी सॉलिड ईंधन का निर्माण।",
      icon: Leaf,
      color: "green",
    },
    {
      title: "50% Fuel Cost Reduction",
      desc: "महंगे कमर्शियल एलपीजी सिलेंडर और डीजल के मुकाबले मासिक 40% से 50% ईंधन खर्च में सीधी बचत।",
      icon: Zap,
      color: "orange",
    },
    {
      title: "~1% Ash & Zero Black Smoke",
      desc: "बिना जहरीले धुएं की 1100°C स्थिर नीली लौ, जिससे रसोई की हवा साफ और बर्तन बिना कालिख के चमकदार रहें।",
      icon: Award,
      color: "green",
    },
    {
      title: "Guaranteed Daily Fuel Supply",
      desc: "रुद्रपुर के केंद्रीय उत्पादन प्लांट से पूर्वांचल की सभी फैक्ट्रियों व होटलों के लिए निरंतर पेलेट डिलीवरी।",
      icon: Truck,
      color: "orange",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col pb-16 lg:pb-0">
      
      {/* 1. Header Navbar */}
      <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

      <main className="flex-grow space-y-12 sm:space-y-16">
        
        {/* ======================================================== */}
        {/* HERO BANNER: THE SPECIAL ABOUT STORY                     */}
        {/* ======================================================== */}
        <section className="relative pt-10 sm:pt-16 pb-12 sm:pb-20 bg-gradient-to-b from-white via-slate-50 to-[#f8faf8] border-b-2 border-slate-200 overflow-hidden">
          
          {/* Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
            
            {/* Top Category Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#027318]" />
              <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                OUR CORPORATE STORY • PURVANCHAL CLEANTECH REVOLUTION
              </span>
              <span className="w-2 h-2 rounded-full bg-[#f03e00]" />
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-[1.15]">
              Engineered by <span className="text-[#027318]">Deo Enterprises</span>, Powered as{" "}
              <span className="text-[#f03e00]">One Flame</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
              पूर्वांचल की पहली पूर्णतः एकीकृत स्वच्छ बायोमास एनर्जी प्रणाली — जहां रुद्रपुर का आधुनिक मैन्युफैक्चरिंग प्लांट और मोहाद्दीपुर का ऑटोमैटिक बर्नर इनोवेशन हब मिलकर प्रदूषणकारी कोयले और महंगे गैस सिलेंडरों का स्थायी विकल्प प्रदान करते हैं।
            </p>

            {/* Dual Logo Crest (Side-by-Side Equality) */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              
              {/* Parent Logo Container */}
              <div className="clay-card p-3 sm:p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-16 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
                  <img
                    src="/images/deo-enterprise-logo.png"
                    alt="Deo Enterprises Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                    DEO ENTERPRISES
                  </p>
                  <p className="text-[11px] font-bold text-[#027318]">
                    Parent Company • Manufacturing Plant
                  </p>
                </div>
              </div>

              {/* Plus Divider */}
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-black text-slate-600 text-xs shadow-inner">
                +
              </div>

              {/* Brand Logo Container */}
              <div className="clay-card p-3 sm:p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-16 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
                  <img
                    src="/images/logo.png"
                    alt="One Flame Logo"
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
        {/* SECTION 1: THE DUAL PROBLEM WE SET OUT TO SOLVE          */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clay-card p-6 sm:p-10 bg-white border-2 border-slate-200/90 rounded-3xl space-y-6 text-left shadow-xs">
            
            <div className="space-y-2">
              <span className="text-xs font-mono font-black text-[#f03e00] uppercase tracking-wider">
                THE CHALLENGE &amp; OUR PURPOSE
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950">
                पूर्वांचल में हमने यह क्रांति क्यों शुरू की?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-700 leading-relaxed font-medium">
              <div className="p-4 sm:p-5 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-2">
                <div className="flex items-center gap-2 font-black text-base text-[#f03e00]">
                  <Flame className="w-5 h-5 shrink-0" />
                  <span>समस्या 1: महंगी गैस और जहरीला काला कोयला</span>
                </div>
                <p>
                  हमारे पूर्वांचल के नमकीन निर्माता, हलवाई और कैटरर्स भाई हर महीने ₹30,000 से लेकर ₹1,00,000+ तक का भारी खर्च कमर्शियल एलपीजी सिलेंडरों और काले पत्थर कोयले पर कर रहे थे। कोयला जलाने से रसोई में काला धुआं भर जाता था, जिससे कारीगरों के फेफड़े खराब होते थे और बर्तनों पर काली कालिख जमती थी।
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                <div className="flex items-center gap-2 font-black text-base text-[#027318]">
                  <Leaf className="w-5 h-5 shrink-0" />
                  <span>समस्या 2: खेतों में पराली व कृषि कचरा जलना</span>
                </div>
                <p>
                  दूसरी ओर, फसल कटाई के बाद खेतों में हजारों टन धान की पराली, सरसों के डंठल और गन्ने की पत्तियां जलाई जाती थीं, जिससे हवा में भयानक धुंध फैलती थी और मिट्टी की उर्वरा शक्ति नष्ट होती थी। किसानों को इस कृषि अवशेष से कोई आर्थिक लाभ नहीं मिल पाता था।
                </p>
              </div>
            </div>

            {/* Shared Solution Summary Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 text-white text-xs sm:text-sm font-medium flex items-center gap-3 border border-slate-800 shadow-sm">
              <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-[#55b425] flex items-center justify-center shrink-0 font-bold">
                ✓
              </span>
              <span className="leading-relaxed text-slate-100">
                <strong className="text-emerald-400 font-extrabold">हमारा साझा समाधान:</strong> देव एंटरप्राइजेज ने रुद्रपुर में पराली से उच्च-कैलोरी बायोमास पेलेट्स बनाने का प्लांट लगाया, और वन फ्लेम ने मोहाद्दीपुर से ऑटोमैटिक पेलेट बर्नर भट्टी विकसित की। आज रसोई का <strong className="text-orange-400 font-extrabold">50% खर्च बचता है</strong> और वातावरण 100% धुआं-मुक्त रहता है।
              </span>
            </div>

          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 2: DETAILED IN-DEPTH PROFILES OF BOTH COMPANIES  */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              TWO PILLARS, ONE ECOSYSTEM
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950">
              मैन्युफैक्चरिंग एवं ब्रांड ऑपरेशन्स का विस्तृत परिचय
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* 1. DEO ENTERPRISES DETAILED PROFILE */}
            <div className="clay-card p-6 sm:p-8 bg-white border-2 border-slate-200/90 rounded-3xl space-y-5 text-left shadow-xs flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#027318]" />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#027318] text-xs font-black uppercase tracking-wider">
                    <Factory className="w-4 h-4" />
                    <span>Parent Company</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    Rudrapur Plant
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-16 sm:w-20 h-14 rounded-2xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src="/images/deo-enterprise-logo.png"
                      alt="Deo Enterprise Logo"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 leading-tight">
                      DEO ENTERPRISES
                    </h3>
                    <p className="text-xs font-bold text-[#027318]">
                      Biomass Pellet Manufacturing Backbone
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  <strong>देव एंटरप्राइजेज</strong> हमारी मूल पैरेंट कंपनी है, जिसका विशाल उत्पादन प्लांट <strong>कुशमही (सीमेंट फैक्ट्री के पास), रुद्रपुर</strong> में स्थित है। यह यूनिट भारी इंडस्ट्रियल स्तर पर प्रतिदिन टनों कृषि अवशेषों को प्रोसेस करके मानकीकृत बायोमास पेलेट्स तैयार करती है।
                </p>

                <div className="space-y-2 pt-2">
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    रुद्रपुर प्लांट की मुख्य विशेषताएं:
                  </p>
                  <ul className="space-y-2 text-xs text-slate-800 font-medium">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                      <span><strong>8+ सर्टिफाइड कच्चा माल:</strong> पराली, सरसों डंठल, चावल की भूसी, मूंगफली छिलके व लकड़ी की छीलन का संकलन।</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                      <span><strong>200 Bar कम्प्रेशन रिंग-डाई:</strong> बिना किसी केमिकल के प्राकृतिक लिग्निन बाइंडिंग से 8mm–10mm गोल उच्च-घनत्व पेलेट्स।</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                      <span><strong>सख्त लैब क्वालिटी कंट्रोल:</strong> &lt;10% नमी और 4200+ Kcal/kg हीट कैपेसिटी की हर बैच में अनिवार्य जांच।</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                      <span><strong>सेंट्रल डिपो व थोक लॉजिस्टिक्स:</strong> पूर्वांचल, देवरिया, बस्ती व गोरखपुर के लिए निरंतर सुरक्षित फ्यूल सप्लाई।</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                <span>प्लांट लोकेशन: कुशमही, रुद्रपुर (देवरिया/गोरखपुर लिंक)</span>
                <span className="font-bold text-[#027318]">100% In-House</span>
              </div>
            </div>

            {/* 2. ONE FLAME DETAILED PROFILE */}
            <div className="clay-card p-6 sm:p-8 bg-white border-2 border-slate-200/90 rounded-3xl space-y-5 text-left shadow-xs flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#f03e00]" />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#f03e00] text-xs font-black uppercase tracking-wider">
                    <Building2 className="w-4 h-4" />
                    <span>Clean-Tech Brand</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    Mohaddipur Hub
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-16 sm:w-20 h-14 rounded-2xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src="/images/logo.png"
                      alt="One Flame Brand Logo"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 leading-tight">
                      ONE FLAME
                    </h3>
                    <p className="text-xs font-bold text-[#f03e00]">
                      Commercial Bio Energy Solutions
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  <strong>वन फ्लेम</strong> हमारा कमर्शियल ब्रांड है, जिसका संचालन <strong>ग्राउंड फ्लोर, वी.के. टॉवर, मोहाद्दीपुर (गोरखपुर)</strong> स्थित कॉर्पोरेट ऑफिस से किया जाता है। यह हलवाई, नमकीन व कैटरिंग इकाइयों को ऑटोमैटिक पेलेट बर्नर टेक्नोलॉजी और ग्राहक सहायता प्रदान करता है।
                </p>

                <div className="space-y-2 pt-2">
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
                      <span><strong>लाइव डेमो व किचन ऑडिट:</strong> आपके बर्तन, भट्टी व दैनिक गैस खपत के आधार पर सटीक सेविंग्स का विश्लेषण।</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                      <span><strong>ऑन-साइट इंस्टॉलेशन व ट्रेनिंग:</strong> हमारे सर्टिफाइड तकनीशियन आपकी रसोई में आकर मशीन फिट और ऑपरेट करना सिखाते हैं।</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                      <span><strong>डोरस्टेप री-ऑर्डर व स्पेयर पार्ट्स:</strong> एक कॉल या व्हाट्सएप पर पेलेट बोरियों की सीधे आपके प्रतिष्ठान तक डिलीवरी।</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                <span>ब्रांड ऑफिस: ग्राउंड फ्लोर, वी.के. टॉवर, मोहाद्दीपुर</span>
                <span className="font-bold text-[#f03e00]">Customer Hub</span>
              </div>
            </div>

          </div>

        </section>

        {/* ======================================================== */}
        {/* SECTION 3: MANAGING DIRECTOR'S VISION & PROFILE          */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 lg:p-12 bg-[#090d16] text-white rounded-3xl shadow-[0_24px_50px_rgba(0,0,0,0.5)] relative overflow-hidden border-2 border-slate-800">
            
            {/* Ambient Background Glows */}
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-orange-600/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center relative z-10">
              
              {/* Director Photo in Clean 3D Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[300px] sm:max-w-[340px]">
                  <div className="absolute -inset-2 bg-gradient-to-r from-[#027318] to-[#f03e00] rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500" />
                  
                  <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 bg-slate-800 shadow-2xl">
                    <div className="relative w-full h-[360px] sm:h-[420px] overflow-hidden">
                      <img
                        src="/images/director-image.png"
                        alt="Managing Director - Deo Enterprises & One Flame"
                        className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                      
                      <div className="absolute bottom-4 left-4 right-4 text-left p-3 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 shadow-lg">
                        <p className="font-extrabold text-base sm:text-lg text-white leading-tight">
                          Managing Director
                        </p>
                        <p className="text-xs text-amber-300 font-semibold mt-0.5">
                          Deo Enterprises &amp; One Flame Bio Energy
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Director Message & Philosophy */}
              <div className="lg:col-span-7 space-y-5 text-left">
                
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-white text-xs font-mono font-bold shadow-xs">
                  <Quote className="w-3.5 h-3.5 text-amber-400" />
                  <span>DIRECTOR'S STATEMENT &amp; VISION</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-white tracking-tight leading-snug">
                  "हमारा उद्देश्य केवल मशीनें बेचना नहीं, बल्कि पूर्वांचल के हर किचन को स्वावलंबी और प्रदूषण-मुक्त बनाना है।"
                </h3>

                <div className="space-y-3.5 text-xs sm:text-sm text-slate-100 leading-relaxed font-normal">
                  <p>
                    "जब हमने उत्तर प्रदेश के ग्रामीण और अर्ध-शहरी इलाकों में देखा कि किसान पराली जलाने को मजबूर हैं और दूसरी ओर हमारे छोटे-बड़े व्यवसायी भाई हर महीने एलपीजी और कोयले के बढ़े बिलों से जूझ रहे हैं, तो हमने तय किया कि इसका समाधान स्थानीय स्तर पर ही तैयार करना होगा।"
                  </p>
                  <p>
                    "देव एंटरप्राइजेज (रुद्रपुर) के माध्यम से हमने स्थानीय किसानों से कृषि कचरा खरीदने का सशक्त नेटवर्क बनाया, जिससे किसानों की जेब में अतिरिक्त पैसा आया। और वन फ्लेम (मोहाद्दीपुर) के माध्यम से हमने ऐसी आधुनिक ऑटोमैटिक बर्नर भट्टियां तैयार कीं, जो हलवाईयों और फैक्ट्री मालिकों के मासिक खर्च को 50% तक घटा देती हैं।"
                  </p>
                  <p className="text-amber-200 font-semibold">
                    "आज हम गर्व के साथ कह सकते हैं कि हमारे रुद्रपुर प्लांट का प्रत्येक पेलेट और मोहाद्दीपुर का प्रत्येक बर्नर 'मेक इन पूर्वांचल, मेक फॉर इंडिया' के संकल्प को साकार कर रहा है।"
                  </p>
                </div>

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
        </section>

        {/* ======================================================== */}
        {/* SECTION 4: THE DUAL-HUB INFRASTRUCTURE COMPONENT         */}
        {/* ======================================================== */}
        <CorporateLocationsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* ======================================================== */}
        {/* SECTION 5: 4 CORE VALUES & FOUNDATION PILLARS            */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              OUR PROMISES &amp; STANDARDS
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950">
              वे मूल्य जो हमारी पहचान हैं
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              const isOrange = val.color === "orange";
              return (
                <div
                  key={idx}
                  className="clay-card p-5 bg-white border border-slate-200/90 rounded-2xl flex flex-col justify-between space-y-3 group text-left hover:border-slate-300 transition"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${
                      isOrange
                        ? "bg-orange-50 text-[#f03e00] border border-orange-200"
                        : "bg-green-50 text-[#027318] border border-green-200"
                    } flex items-center justify-center font-bold`}
                  >
                    <Icon className="w-5 h-5" />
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
        {/* SECTION 6: READY TO JOIN THE REVOLUTION CTA BANNER       */}
        {/* ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="p-8 sm:p-10 bg-gradient-to-r from-[#027318] via-slate-950 to-[#0f172a] text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-left shadow-2xl border-2 border-emerald-600/30">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-bold text-amber-300">
                TAKE THE NEXT STEP
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight">
                रुद्रपुर प्लांट विजिट करें या मोहाद्दीपुर में लाइव डेमो देखें
              </h3>
              <p className="text-xs sm:text-sm text-slate-100 max-w-xl font-medium">
                अपनी रसोई का ईंधन खर्च 50% कम करने के लिए हमारे एक्सपर्ट्स से सीधा संपर्क करें।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenEnquiry("About Page Factory Visit & Demo")}
                className="clay-btn-orange px-6 py-3 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer shadow-md text-white"
              >
                <span>Book Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/#products"
                className="clay-btn-white px-5 py-3 text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>View Products</span>
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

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
