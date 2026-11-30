"use client";

import React from "react";
import Link from "next/link";
import { Leaf, Zap, ShieldCheck, Award, ArrowRight, CheckCircle2, Factory, Flame } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      title: "100%",
      label: "Renewable Energy",
      desc: "पराली व कृषि कचरे से निर्मित 100% प्राकृतिक उच्च क्षमता सॉलिड फ्यूल।",
      icon: Leaf,
      highlight: "Zero Coal",
      color: "green",
    },
    {
      title: "40%-50%",
      label: "Lower Running Cost",
      desc: "कमर्शियल LPG व डीजल की तुलना में भारी मासिक ईंधन बचत।",
      icon: Zap,
      highlight: "Save Money",
      color: "orange",
    },
    {
      title: "~1% Ash",
      label: "Eco-Friendly & Clean",
      desc: "न्यूनतम राख और शून्य काला धुआं — स्वच्छ किचन व बर्तन।",
      icon: Award,
      highlight: "Smoke-Free",
      color: "green",
    },
    {
      title: "24/7",
      label: "Reliable Support",
      desc: "ऑटोमैटिक ऑगर फीडिंग भट्टी एवं आजीवन फ्यूल री-ऑर्डर सुविधा।",
      icon: ShieldCheck,
      highlight: "Heavy Duty",
      color: "orange",
    },
  ];

  return (
    <section id="about" className="py-10 sm:py-16 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Hindi Subheading, Trust Points & CTA */}
          <div className="lg:col-span-6 space-y-4 text-left">
            
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#f03e00] border-2 border-orange-200 shadow-2xs">
              <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
              <span>About ONE FLAME • Gorakhpur</span>
            </div>

            {/* Display Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-[1.12]">
              Innovative Biomass<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#027318] via-[#fd7b02] to-[#f03e00]">Energy Solutions</span>
            </h2>

            {/* Eloquent Hindi Sub-heading */}
            <div className="space-y-2.5 pt-1">
              <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                हम <strong className="text-slate-950 font-bold">बैकुंठपुर (गोरखपुर, उ.प्र.)</strong> स्थित अपने अत्याधुनिक मैन्युफैक्चरिंग प्लांट में पराली, धान की भूसी व लकड़ी के बुरादे जैसे कृषि अवशेषों से <strong className="text-[#027318] font-bold">One Flame हाई-कैलोरी बायोमास पेलेट्स</strong> और <strong className="text-[#f03e00] font-bold">ऑटोमैटिक पेलेट बर्नर भट्टियों</strong> का निर्माण करते हैं।
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                हमारा उद्देश्य पारंपरिक कोयले और महंगे कमर्शियल गैस का एक 100% पर्यावरण-अनुकूल, धुआं-रहित और <strong className="text-[#f03e00] font-bold">40% से 50% सस्ता संपूर्ण ऊर्जा इकोसिस्टम</strong> उपलब्ध कराना है — ताकि हलवाई, नमकीन फैक्ट्री, कैटरिंग व उद्योगों को बिना किसी झंझट के निरंतर व सुरक्षित ईंधन मिल सके।
              </p>
            </div>

            {/* 2 Quick Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-xs font-bold text-slate-800 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#027318] shrink-0" />
                <span>100% पराली व कृषि कचरे का सदुपयोग</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-xs font-bold text-slate-800 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#f03e00] shrink-0" />
                <span>मासिक ₹25,000+ ईंधन खर्च में सीधी बचत</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] hover:opacity-95 text-white font-black text-xs sm:text-sm shadow-md shadow-orange-500/25 transition transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <span>Know More Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#comparison"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-300 text-slate-800 font-bold text-xs sm:text-sm transition cursor-pointer shadow-2xs"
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
                const isOrange = c.color === "orange";
                return (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#fd7b02] shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${isOrange ? 'bg-orange-50 text-[#f03e00] border border-orange-200' : 'bg-green-50 text-[#027318] border border-green-200'} flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-2xs`}>
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-mono">
                        {c.highlight}
                      </span>
                    </div>

                    <div>
                      <div className={`text-2xl sm:text-3xl font-black text-slate-900 group-hover:${isOrange ? 'text-[#f03e00]' : 'text-[#027318]'} transition font-mono`}>
                        {c.title}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug mt-0.5">
                        {c.label}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                        {c.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Plant Trust Strip */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border-2 border-slate-200 flex items-center justify-between text-xs text-slate-700 font-medium">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#027318]" />
                <span>Gorakhpur Plant Certified</span>
              </span>
              <span className="text-[#f03e00] font-bold">100% Eco Fuel</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}