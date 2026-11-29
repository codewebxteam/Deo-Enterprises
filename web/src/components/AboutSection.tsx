"use client";

import React from "react";
import Link from "next/link";
import { Leaf, Zap, ShieldCheck, Award, ArrowRight, CheckCircle2, Factory } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      title: "100%",
      label: "Renewable Energy",
      desc: "पराली व कृषि कचरे से निर्मित 100% प्राकृतिक सॉलिड फ्यूल।",
      icon: Leaf,
      highlight: "Zero Coal",
    },
    {
      title: "40%-50%",
      label: "Lower Running Cost",
      desc: "कमर्शियल LPG व डीजल की तुलना में भारी मासिक ईंधन बचत।",
      icon: Zap,
      highlight: "Save Money",
    },
    {
      title: "~1% Ash",
      label: "Eco-Friendly & Clean",
      desc: "न्यूनतम राख और शून्य काला धुआं — स्वच्छ किचन व वातावरण।",
      icon: Award,
      highlight: "Smoke-Free",
    },
    {
      title: "24/7",
      label: "Reliable Support",
      desc: "ऑटोमैटिक ऑगर फीडिंग भट्टी एवं आजीवन फ्यूल री-ऑर्डर सुविधा।",
      icon: ShieldCheck,
      highlight: "Heavy Duty",
    },
  ];

  return (
    <section id="about" className="py-10 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Hindi Subheading, Trust Points & CTA */}
          <div className="lg:col-span-6 space-y-4 text-left">
            
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
              <Factory className="w-3.5 h-3.5 text-[#5c9914]" />
              <span>About DEO Enterprise • Gorakhpur</span>
            </div>

            {/* Display Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Innovative Biomass<br />
              <span className="text-[#5c9914]">Energy Solutions</span>
            </h2>

            {/* Eloquent Hindi Sub-heading */}
            <div className="space-y-2.5 pt-1">
              <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                हम <strong className="text-slate-950 font-bold">बैकुंठपुर (गोरखपुर, उ.प्र.)</strong> स्थित अपने अत्याधुनिक मैन्युफैक्चरिंग प्लांट में पराली, धान की भूसी व लकड़ी के बुरादे जैसे कृषि अवशेषों से <strong className="text-[#5c9914] font-bold">हाई-कैलोरी बायोमास पेलेट्स</strong> और <strong className="text-slate-950 font-bold">ऑटोमैटिक पेलेट बर्नर भट्टियों</strong> का निर्माण करते हैं।
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                हमारा उद्देश्य पारंपरिक कोयले और महंगे कमर्शियल गैस का एक 100% पर्यावरण-अनुकूल, धुआं-रहित और <strong className="text-[#5c9914] font-bold">40% से 50% सस्ता संपूर्ण ऊर्जा इकोसिस्टम</strong> उपलब्ध कराना है — ताकि हलवाई, नमकीन फैक्ट्री, कैटरिंग व उद्योगों को बिना किसी झंझट के किफायती व निरंतर ईंधन मिल सके।
              </p>
            </div>

            {/* 2 Quick Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <span>100% पराली व कृषि कचरे का सदुपयोग</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <span>मासिक ₹25,000+ ईंधन खर्च में बचत</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black text-xs sm:text-sm shadow-md shadow-[#74bf1a]/25 transition transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <span>Know More Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#comparison"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <span>Compare Savings</span>
              </a>
            </div>

          </div>

          {/* Right Column: 4 Clean Feature Metric Cards with Permanent Borders */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {cards.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#74bf1a] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#ecf8d9] text-[#5c9914] flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-2xs">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 font-mono">
                        {c.highlight}
                      </span>
                    </div>

                    <div>
                      <div className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-[#5c9914] transition font-mono">
                        {c.title}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug mt-0.5">
                        {c.label}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                        {c.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Plant Trust Strip */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#74bf1a]" />
                <span>Gorakhpur Plant Certified</span>
              </span>
              <span className="text-[#5c9914] font-bold">100% Eco Fuel</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
