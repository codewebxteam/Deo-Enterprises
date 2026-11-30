"use client";

import React from "react";
import Link from "next/link";
import { Leaf, Zap, ShieldCheck, Award, ArrowRight, CheckCircle2, Flame } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      title: "100%",
      label: "Renewable Energy",
      desc: "पराली व कृषि कचरे से निर्मित उच्च क्षमता सॉलिड फ्यूल।",
      icon: Leaf,
      highlight: "Zero Coal",
      color: "green",
    },
    {
      title: "40%-50%",
      label: "Lower Running Cost",
      desc: "LPG व डीजल की तुलना में भारी मासिक ईंधन बचत।",
      icon: Zap,
      highlight: "Save Money",
      color: "orange",
    },
    {
      title: "~1% Ash",
      label: "Eco-Friendly & Clean",
      desc: "न्यूनतम राख और शून्य काला धुआं — स्वच्छ बर्तन।",
      icon: Award,
      highlight: "Smoke-Free",
      color: "green",
    },
    {
      title: "24/7",
      label: "Reliable Support",
      desc: "ऑटोमैटिक ऑगर भट्टी एवं निरंतर फ्यूल री-ऑर्डर सुविधा।",
      icon: ShieldCheck,
      highlight: "Heavy Duty",
      color: "orange",
    },
  ];

  return (
    <section id="about" className="py-8 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading, Hindi Subheading & CTA */}
          <div className="lg:col-span-6 space-y-4 text-left">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
              <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
              <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">About ONE FLAME</span>
            </div>

            {/* Display Heading - SOLID COLOR (NO GRADIENT) */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
              Innovative Biomass <span className="text-[#f03e00]">Energy Solutions</span>
            </h2>

            {/* Concise Hindi Sub-heading */}
            <div className="space-y-2 pt-0.5">
              <p className="text-sm text-slate-800 leading-relaxed font-medium">
                हम <strong>बैकुंठपुर (गोरखपुर)</strong> स्थित अपने प्लांट में पराली व कृषि कचरे से <strong>One Flame हाई-कैलोरी बायोमास पेलेट्स</strong> और <strong>ऑटोमैटिक पेलेट बर्नर भट्टियों</strong> का निर्माण करते हैं।
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                पारंपरिक कोयले और महंगी कमर्शियल गैस का 100% पर्यावरण-अनुकूल और <strong>40% से 50% सस्ता विकल्प</strong>।
              </p>
            </div>

            {/* 2 Quick Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="clay-card p-2.5 flex items-center gap-2 text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                <span>100% पराली व कृषि कचरे का उपयोग</span>
              </div>
              <div className="clay-card p-2.5 flex items-center gap-2 text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                <span>मासिक ₹25,000+ ईंधन खर्च बचत</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/#products"
                className="clay-btn-orange px-6 py-2.5 font-black text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Our Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href="#comparison"
                className="clay-btn-white px-5 py-2.5 text-slate-800 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <span>Compare Savings</span>
              </a>
            </div>

          </div>

          {/* Right Column: 4 Clean Clay Metric Cards */}
          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {cards.map((c, i) => {
                const Icon = c.icon;
                const isOrange = c.color === "orange";
                return (
                  <div
                    key={i}
                    className="clay-card p-4 sm:p-5 flex flex-col justify-between space-y-2.5 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-9 h-9 rounded-xl ${isOrange ? 'bg-orange-50 text-[#f03e00] border border-orange-200' : 'bg-green-50 text-[#027318] border border-green-200'} flex items-center justify-center font-bold`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="clay-pill text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 font-mono">
                        {c.highlight}
                      </span>
                    </div>

                    <div>
                      <div className={`text-xl sm:text-2xl font-black text-slate-900 group-hover:${isOrange ? 'text-[#f03e00]' : 'text-[#027318]'} transition font-mono`}>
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

            <div className="clay-inset p-3 flex items-center justify-between text-xs text-slate-700 font-medium">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#027318]" />
                <span>Gorakhpur Plant Certified</span>
              </span>
              <span className="clay-pill px-2.5 py-0.5 bg-white font-black text-[#f03e00] text-[10px]">100% Eco Fuel</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}