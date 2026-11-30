"use client";

import React from "react";
import {
  Wheat,
  Sprout,
  Nut,
  Trees,
  Sparkles,
  Axe,
  Leaf,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export default function RawMaterialsSection() {
  // Single, unified list of 8 certified raw materials in colorful horizontal cards
  const rawMaterials = [
    {
      name: "Straw / Parali",
      nameHindi: "पराली एवं फसल अवशेष",
      category: "Agro Residue",
      calorific: "3,500–3,800 Kcal/kg",
      tag: "Zero Stubble Burning",
      description: "पराली जलाने के प्रदूषण से मुक्ति — किसानों को फसल अवशेष से अतिरिक्त नकद आय।",
      icon: Wheat,
      theme: {
        bg: "bg-amber-50/70",
        border: "border-amber-200",
        iconBg: "bg-amber-100 text-amber-700 border-amber-300",
        pill: "bg-amber-100/90 text-amber-800 border-amber-200",
        tagText: "text-amber-700",
        titleHindi: "text-amber-700",
      },
    },
    {
      name: "Rice Husk",
      nameHindi: "धान की भूसी (छिलका)",
      category: "Mill Byproduct",
      calorific: "3,400–3,600 Kcal/kg",
      tag: "High Silica Heat",
      description: "राइस मिलों से प्राप्त सूखा अवशेष — कम नमी, नियंत्रित व लंबे समय तक स्थिर आंच।",
      icon: Sprout,
      theme: {
        bg: "bg-emerald-50/70",
        border: "border-emerald-200",
        iconBg: "bg-emerald-100 text-emerald-700 border-emerald-300",
        pill: "bg-emerald-100/90 text-emerald-800 border-emerald-200",
        tagText: "text-emerald-700",
        titleHindi: "text-emerald-700",
      },
    },
    {
      name: "Peanut Shells",
      nameHindi: "मूंगफली के छिलके",
      category: "Oil Seed Waste",
      calorific: "4,200–4,500 Kcal/kg",
      tag: "High Thermal Energy",
      description: "प्राकृतिक ऑयल कंटेंट से युक्त — तुरंत तेज फ्लेम इग्निशन और अधिकतम हीट आउटपुट।",
      icon: Nut,
      theme: {
        bg: "bg-orange-50/70",
        border: "border-orange-200",
        iconBg: "bg-orange-100 text-[#f03e00] border-orange-300",
        pill: "bg-orange-100/90 text-[#f03e00] border-orange-200",
        tagText: "text-[#f03e00]",
        titleHindi: "text-[#f03e00]",
      },
    },
    {
      name: "Sawdust & Shavings",
      nameHindi: "लकड़ी का बुरादा व छिलन",
      category: "Timber Byproduct",
      calorific: "4,400–4,800 Kcal/kg",
      tag: "< 1% Near Zero Ash",
      description: "आरा मशीनों का सघन सूखा बुरादा — उच्च दबाव संपीड़न और 1% से भी कम राख।",
      icon: Trees,
      theme: {
        bg: "bg-lime-50/70",
        border: "border-lime-200",
        iconBg: "bg-lime-100 text-lime-700 border-lime-300",
        pill: "bg-lime-100/90 text-lime-800 border-lime-200",
        tagText: "text-lime-700",
        titleHindi: "text-lime-700",
      },
    },
    {
      name: "Sugarcane Bagasse",
      nameHindi: "गन्ने की खोई",
      category: "Sugar Mill Fiber",
      calorific: "3,800–4,200 Kcal/kg",
      tag: "Clean Organic Fiber",
      description: "चीनी मिलों का प्राकृतिक सूखा फाइबर — स्वच्छ भट्टी व स्टीम बॉयलर उत्पादन हेतु श्रेष्ठ।",
      icon: Sparkles,
      theme: {
        bg: "bg-teal-50/70",
        border: "border-teal-200",
        iconBg: "bg-teal-100 text-teal-700 border-teal-300",
        pill: "bg-teal-100/90 text-teal-800 border-teal-200",
        tagText: "text-teal-700",
        titleHindi: "text-teal-700",
      },
    },
    {
      name: "Waste Wood & Branches",
      nameHindi: "वेस्ट वुड व टहनियाँ",
      category: "Forest Biomass",
      calorific: "4,300–4,600 Kcal/kg",
      tag: "Heavy Calorie Density",
      description: "सूखी टहनियाँ व छंटाई की लकड़ी — दीर्घकालिक उच्च तापमान और भारी कैलोरी ऊर्जा।",
      icon: Axe,
      theme: {
        bg: "bg-rose-50/70",
        border: "border-rose-200",
        iconBg: "bg-rose-100 text-rose-700 border-rose-300",
        pill: "bg-rose-100/90 text-rose-800 border-rose-200",
        tagText: "text-rose-700",
        titleHindi: "text-rose-700",
      },
    },
    {
      name: "Mustard & Crop Stalk",
      nameHindi: "सरसों डंठल व घास के गट्ठे",
      category: "Farm Harvest",
      calorific: "3,600–3,900 Kcal/kg",
      tag: "Compressed Harvest",
      description: "फसल कटाई के बाद बचे सूखे डंठल व सूखी घास — बिना किसी केमिकल के सघन गोलियां।",
      icon: Wheat,
      theme: {
        bg: "bg-yellow-50/70",
        border: "border-yellow-200",
        iconBg: "bg-yellow-100 text-yellow-800 border-yellow-300",
        pill: "bg-yellow-100/90 text-yellow-800 border-yellow-200",
        tagText: "text-yellow-800",
        titleHindi: "text-yellow-800",
      },
    },
    {
      name: "Natural Forestry Residue",
      nameHindi: "वानिकी जैविक अवशेष",
      category: "100% Organic",
      calorific: "4,000–4,300 Kcal/kg",
      tag: "100% Chemical-Free",
      description: "जंगलों व बागानों का जैविक अपशिष्ट — बिना किसी बाइंडर या केमिकल के प्राकृतिक पेलेट्स।",
      icon: Leaf,
      theme: {
        bg: "bg-sky-50/70",
        border: "border-sky-200",
        iconBg: "bg-sky-100 text-sky-700 border-sky-300",
        pill: "bg-sky-100/90 text-sky-800 border-sky-200",
        tagText: "text-sky-700",
        titleHindi: "text-sky-700",
      },
    },
  ];

  return (
    <section id="raw-materials" className="py-8 sm:py-12 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white clay-pill shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#027318]">
              ONE FLAME Eco Sourcing
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Raw Materials: <span className="text-[#027318]">Clean Energy</span> From Farm Waste
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            पराली, धान की भूसी और कृषि अवशेषों से निर्मित 100% प्रदूषण-मुक्त, उच्च कैलोरी बायोमास पेलेट्स।
          </p>
        </div>

        {/* COLORFUL HORIZONTAL CARDS GRID (Single Unified List - Zero Duplication) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-6 sm:mb-8">
          {rawMaterials.map((mat, idx) => {
            const Icon = mat.icon;
            const theme = mat.theme;
            return (
              <div
                key={idx}
                className={`clay-card p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 transition-transform hover:translate-y-[-2px] border ${theme.border} ${theme.bg}`}
              >
                {/* Left Pod: Colorful 3D Icon + Calorie Badge */}
                <div className="flex sm:flex-col items-center justify-between sm:justify-center w-full sm:w-24 shrink-0 gap-2">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center border shadow-xs ${theme.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] font-black text-slate-900 bg-white/95 px-2 py-0.5 rounded-full border border-slate-200/80 shadow-2xs whitespace-nowrap">
                    {mat.calorific.split(" ")[0]}
                  </span>
                </div>

                {/* Right Area: Titles, Category, Description and Tag */}
                <div className="flex-1 space-y-1.5 w-full text-left">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <h3 className="text-xs sm:text-sm font-bold text-slate-950 leading-tight">
                        {mat.name}
                      </h3>
                      <span className={`text-[11px] font-bold ${theme.titleHindi}`}>
                        • {mat.nameHindi}
                      </span>
                    </div>

                    <span
                      className={`clay-pill text-[9px] sm:text-[10px] font-black px-2 py-0.5 border shrink-0 ${theme.pill}`}
                    >
                      {mat.category}
                    </span>
                  </div>

                  <p className="text-[11px] sm:text-xs text-slate-600 leading-normal line-clamp-2">
                    {mat.description}
                  </p>

                  <div className="pt-1 border-t border-slate-200/60 flex items-center justify-between text-[10px]">
                    <span className={`flex items-center gap-1 font-bold ${theme.tagText}`}>
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      <span>{mat.tag}</span>
                    </span>
                    <span className="text-slate-500 font-medium">100% Carbon Neutral</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Eco-Impact Ribbon */}
        <div className="clay-card p-4 sm:p-5 bg-[#f8faf8] border border-green-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-green-50 text-[#027318] border border-green-200 flex items-center justify-center font-black shrink-0 shadow-2xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-950">
                Direct Farmer Empowerment in Gorakhpur Division
              </h4>
              <p className="text-[11px] text-slate-600">
                पूर्वांचल और बिहार के किसानों को पराली व कृषि अवशेषों का सीधा उचित मूल्य भुगतान।
              </p>
            </div>
          </div>

          <div className="clay-pill px-3.5 py-1.5 bg-green-50 text-[#027318] font-black text-xs border border-green-200 shrink-0">
            Zero Stubble Burning • 100% Eco
          </div>
        </div>

      </div>
    </section>
  );
}
