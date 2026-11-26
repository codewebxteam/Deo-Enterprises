"use client";

import React from "react";
import Link from "next/link";
import { Leaf, Zap, ShieldCheck, Award, ArrowRight } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      title: "100%",
      label: "Renewable Energy",
      desc: "Zero coal dependency utilizing agricultural waste & parali.",
      icon: Leaf,
    },
    {
      title: "40%",
      label: "Lower Running Cost",
      desc: "Massive savings compared to commercial LPG & diesel.",
      icon: Zap,
    },
    {
      title: "Eco-Friendly",
      label: "& Sustainable",
      desc: "Clean burning producing ~1% ash with zero black soot.",
      icon: Award,
    },
    {
      title: "Reliable",
      label: "Performance",
      desc: "Heavy industrial automated auger feeding and temp control.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading, Description & Action */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30 inline-block">
              About DEO Enterprise
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Innovative Biomass<br />Energy Solutions
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              We manufacture high-quality Biomass Pellets and advanced Pellet Burners in Baikunthpur (Gorakhpur, UP) to provide a clean, efficient and cost-effective alternative to conventional fuels.
            </p>

            <div className="pt-2">
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-bold text-sm shadow-md shadow-[#74bf1a]/20 transition"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Clean Square Cards as in Reference */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {cards.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#74bf1a] hover:bg-white transition-all duration-300 text-center flex flex-col items-center justify-center space-y-3 shadow-2xs hover:shadow-xl group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#ecf8d9] text-[#5c9914] flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-[#5c9914] transition font-mono">
                      {c.title}
                    </div>
                    <div className="text-xs font-bold text-slate-700 leading-snug">
                      {c.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
