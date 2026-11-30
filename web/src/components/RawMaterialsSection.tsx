"use client";

import React, { useRef, useState } from "react";
import {
  Leaf,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function RawMaterialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // 8 Certified Organic Raw Materials in Solid Multicolor Clay Cards
  const rawMaterials = [
    {
      id: 1,
      num: "01",
      name: "Straw / Parali",
      nameHindi: "पराली एवं फसल अवशेष",
      category: "Agro Residue",
      calorific: "3,800 Kcal/kg",
      tag: "Zero Stubble Burning",
      description: "पराली जलाने के प्रदूषण से मुक्ति — किसानों को फसल अवशेष से अतिरिक्त नकद आय।",
      image: "/images/meterials/straw.png",
      solidHex: "#d97706", // Solid Warm Amber Gold
      borderHex: "rgba(253, 230, 138, 0.5)",
    },
    {
      id: 2,
      num: "02",
      name: "Rice Husk",
      nameHindi: "धान की भूसी (छिलका)",
      category: "Mill Byproduct",
      calorific: "3,600 Kcal/kg",
      tag: "High Silica Heat",
      description: "राइस मिलों से प्राप्त सूखा अपशिष्ट — कम नमी व लंबे समय तक स्थिर रहने वाली आंच।",
      image: "/images/meterials/ricehusk.png",
      solidHex: "#059669", // Solid Deep Bio Emerald
      borderHex: "rgba(167, 243, 208, 0.5)",
    },
    {
      id: 3,
      num: "03",
      name: "Peanut Shells",
      nameHindi: "मूंगफली के छिलके",
      category: "Oil Seed Waste",
      calorific: "4,500 Kcal/kg",
      tag: "High Thermal Output",
      description: "प्राकृतिक ऑयल्स से भरपूर — तुरंत तेज फ्लेम इग्निशन और अधिकतम कैलोरी हीट।",
      image: "/images/meterials/Peanut-Shells.png",
      solidHex: "#ea580c", // Solid Flame Terracotta Orange
      borderHex: "rgba(254, 215, 170, 0.5)",
    },
    {
      id: 4,
      num: "04",
      name: "Sawdust & Shavings",
      nameHindi: "लकड़ी का बुरादा व छिलन",
      category: "Timber Byproduct",
      calorific: "4,800 Kcal/kg",
      tag: "< 1% Near Zero Ash",
      description: "आरा मशीनों का सूखा हार्डवुड बुरादा — उच्च दबाव संपीड़न और 1% से कम राख।",
      image: "/images/meterials/Sawdust-Shavings.png",
      solidHex: "#65a30d", // Solid Fresh Olive Lime
      borderHex: "rgba(217, 249, 157, 0.5)",
    },
    {
      id: 5,
      num: "05",
      name: "Sugarcane Bagasse",
      nameHindi: "गन्ने की खोई (बगास)",
      category: "Sugar Mill Residue",
      calorific: "4,200 Kcal/kg",
      tag: "Clean Organic Fiber",
      description: "चीनी मिलों का जैविक सूखा रेशा — धुआं-मुक्त औद्योगिक भट्टी व बॉयलर स्टीम उत्पादन।",
      image: "/images/meterials/sugarcane.png",
      solidHex: "#0d9488", // Solid Deep Ocean Teal
      borderHex: "rgba(153, 246, 228, 0.5)",
    },
    {
      id: 6,
      num: "06",
      name: "Waste Wood & Branches",
      nameHindi: "वेस्ट वुड व टहनियाँ",
      category: "Forest Biomass",
      calorific: "4,600 Kcal/kg",
      tag: "Heavy Calorie Density",
      description: "पेड़ों की सूखी टहनियाँ व वेस्ट वुड — सघन थर्मल घनत्व और निरंतर उच्च आंच।",
      image: "/images/meterials/waste-wood.png",
      solidHex: "#e11d48", // Solid Deep Crimson Rose
      borderHex: "rgba(254, 205, 211, 0.5)",
    },
    {
      id: 7,
      num: "07",
      name: "Mustard & Crop Stalk",
      nameHindi: "सरसों डंठल व सूखी घास",
      category: "Farm Harvest",
      calorific: "3,900 Kcal/kg",
      tag: "Dense Farm Stalks",
      description: "सरसों व दलहन कटाई का सूखा डंठल — बिना केमिकल या बाइंडर के सघन पेलेट्स।",
      image: "/images/meterials/musteredwaste.png",
      solidHex: "#ca8a04", // Solid Harvest Mustard Gold
      borderHex: "rgba(254, 240, 138, 0.5)",
    },
    {
      id: 8,
      num: "08",
      name: "Forestry Residue",
      nameHindi: "वानिकी जैविक अवशेष",
      category: "100% Eco Biomass",
      calorific: "4,300 Kcal/kg",
      tag: "100% Chemical-Free",
      description: "प्राकृतिक वानिकी बायोमास — पर्यावरण के अनुकूल 100% कार्बन न्यूट्रल ईंधन।",
      image: "/images/meterials/Forestry-Residue.png",
      solidHex: "#0284c7", // Solid Deep Azure Sky
      borderHex: "rgba(186, 230, 253, 0.5)",
    },
  ];

  // Smooth Next / Prev button scroll
  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 290;
    const scrollAmount = (cardWidth + 16) * (direction === "left" ? -1 : 1);
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  // Jump to specific card dot
  const scrollToCard = (index: number) => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 290;
    scrollRef.current.scrollTo({ left: (cardWidth + 16) * index, behavior: "smooth" });
    setActiveIndex(index);
  };

  // Passive high-performance scroll observer (Zero Layout Thrashing)
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 290;
    const index = Math.round(scrollLeft / (cardWidth + 16));
    setActiveIndex(Math.min(Math.max(index, 0), rawMaterials.length - 1));
  };

  return (
    <section id="raw-materials" className="py-8 sm:py-12 bg-slate-100/70 border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        
        {/* 1. Header (Compact, Zero Text Gradient, High Contrast) */}
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#027318]">
              Clean Energy From Farm Waste
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            8 Certified Raw Materials • <span className="text-[#027318]">100% Eco Biomass</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            पराली, धान की भूसी व कृषि अवशेषों से निर्मित उच्च कैलोरी बायोमास पेलेट्स — 100% धुआं-मुक्त।
          </p>
        </div>

        {/* 2. THE HARDWARE-ACCELERATED NATIVE SNAP CAROUSEL (ZERO SCROLLBAR) */}
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar py-3 px-1"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {rawMaterials.map((mat) => (
              <div
                key={mat.id}
                style={{
                  backgroundColor: mat.solidHex,
                  borderColor: mat.borderHex,
                }}
                className="snap-center clay-card-solid p-3.5 sm:p-4 w-[280px] sm:w-[320px] h-[385px] sm:h-[415px] shrink-0 flex flex-col justify-between text-white relative group overflow-hidden select-none"
              >
                {/* 1. Photo Container */}
                <div className="relative h-36 sm:h-44 w-full rounded-2xl overflow-hidden bg-black/25 shadow-inner shrink-0">
                  <img
                    src={mat.image}
                    alt={mat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />

                  {/* Top-Left Card Number Pill */}
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-xs">
                    {mat.num} / 08
                  </div>

                  {/* Top-Right Category Badge */}
                  <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-black text-slate-900 shadow-xs">
                    {mat.category}
                  </div>
                </div>

                {/* 2. Titles Area */}
                <div className="space-y-0.5 text-left pt-1">
                  <h3 className="text-base sm:text-lg font-black text-white leading-tight drop-shadow-xs">
                    {mat.name}
                  </h3>
                  <p className="text-xs font-semibold text-white/90">
                    {mat.nameHindi}
                  </p>
                </div>

                {/* 3. Calorie Output Recessed Pod */}
                <div className="bg-black/25 backdrop-blur-xs border border-white/20 px-3 py-1.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="text-white/80 font-medium text-[11px]">Calorific Output:</span>
                  <span className="font-mono font-black text-xs sm:text-sm text-amber-200">
                    {mat.calorific}
                  </span>
                </div>

                {/* 4. 1-Line Description */}
                <p className="text-[11px] sm:text-xs text-white/90 leading-snug text-left line-clamp-2">
                  {mat.description}
                </p>

                {/* 5. Bottom Status Tag */}
                <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 font-bold text-white bg-black/30 px-2.5 py-1 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>{mat.tag}</span>
                  </span>
                  <span className="text-white/70 font-mono text-[10px]">100% Eco</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. MODERN TACTILE CAPSULE & STEPPER INDICATOR (REPLACES SCROLLBAR) */}
        <div className="clay-card p-2.5 sm:p-3 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          
          {/* Left: Active Item Counter & Name */}
          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
            <span className="px-2.5 py-1 rounded-full bg-[#027318] text-white font-mono font-black text-xs shadow-xs">
              {String(activeIndex + 1).padStart(2, '0')} / 08
            </span>
            <span className="font-bold text-slate-900 text-xs sm:text-sm truncate max-w-[200px] sm:max-w-xs">
              {rawMaterials[activeIndex].name}
            </span>
          </div>

          {/* Center: Sleek Sliding Capsule Track + Stepper Numbers */}
          <div className="flex-1 w-full max-w-xs sm:max-w-md mx-auto px-2 space-y-1.5">
            <div className="clay-inset h-2 sm:h-2.5 w-full rounded-full overflow-hidden p-0.5 bg-slate-200/80">
              <div
                className="h-full rounded-full bg-[#027318] transition-all duration-300 ease-out"
                style={{
                  width: `${100 / rawMaterials.length}%`,
                  transform: `translateX(${activeIndex * 100}%)`,
                }}
              />
            </div>
            
            {/* Numbered Step Buttons */}
            <div className="flex justify-between items-center px-0.5">
              {rawMaterials.map((mat, idx) => (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`text-[10px] font-mono font-black transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "text-[#027318] scale-125 underline decoration-2 underline-offset-2"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                  aria-label={`Go to ${mat.name}`}
                >
                  {mat.num}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Tactile Arrow Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={activeIndex === 0}
              className="clay-btn-white p-2 text-slate-700 hover:text-[#f03e00] disabled:opacity-25 cursor-pointer shadow-xs transition"
              aria-label="Previous Material"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={activeIndex === rawMaterials.length - 1}
              className="clay-btn-orange p-2 text-white disabled:opacity-25 cursor-pointer shadow-xs transition"
              aria-label="Next Material"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
