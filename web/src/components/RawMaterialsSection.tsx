"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Wheat,
  Sprout,
  Nut,
  Trees,
  Sparkles,
  Axe,
  Leaf,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShieldCheck,
} from "lucide-react";

export default function RawMaterialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);

  // 8 Certified Organic Raw Materials in Solid Colorful Cards with Official Images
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
      solidColor: "bg-[#b45309]", // Solid Warm Amber Gold
      shadowColor: "shadow-[8px_16px_32px_rgba(180,83,9,0.38)]",
      borderColor: "border-amber-300/40",
      calorieHighlight: "text-amber-200",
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
      solidColor: "bg-[#047857]", // Solid Emerald Green
      shadowColor: "shadow-[8px_16px_32px_rgba(4,120,87,0.38)]",
      borderColor: "border-emerald-300/40",
      calorieHighlight: "text-emerald-200",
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
      solidColor: "bg-[#c2410c]", // Solid Flame Terracotta Orange
      shadowColor: "shadow-[8px_16px_32px_rgba(194,65,12,0.38)]",
      borderColor: "border-orange-300/40",
      calorieHighlight: "text-orange-200",
    },
    {
      id: 4,
      num: "04",
      name: "Sawdust & Shavings",
      nameHindi: "लकड़ी का बुरादा व छिलन",
      category: "Timber Byproduct",
      calorific: "4,800 Kcal/kg",
      tag: "< 1% Near Zero Ash",
      description: "आरा मशीनों का सूखा हार्डवुड बुरादा — उच्च दबाव संपीड़न और 1% से भी कम राख।",
      image: "/images/meterials/Sawdust-Shavings.png",
      solidColor: "bg-[#4d7c0f]", // Solid Olive Wood / Lime Green
      shadowColor: "shadow-[8px_16px_32px_rgba(77,124,15,0.38)]",
      borderColor: "border-lime-300/40",
      calorieHighlight: "text-lime-200",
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
      solidColor: "bg-[#0f766e]", // Solid Deep Ocean Teal
      shadowColor: "shadow-[8px_16px_32px_rgba(15,118,110,0.38)]",
      borderColor: "border-teal-300/40",
      calorieHighlight: "text-teal-200",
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
      solidColor: "bg-[#9f1239]", // Solid Crimson Rose / Cedar Wood
      shadowColor: "shadow-[8px_16px_32px_rgba(159,18,57,0.38)]",
      borderColor: "border-rose-300/40",
      calorieHighlight: "text-rose-200",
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
      solidColor: "bg-[#a16207]", // Solid Mustard Ochre
      shadowColor: "shadow-[8px_16px_32px_rgba(161,98,7,0.38)]",
      borderColor: "border-yellow-300/40",
      calorieHighlight: "text-yellow-200",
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
      solidColor: "bg-[#0369a1]", // Solid Azure Blue / Pine Forest
      shadowColor: "shadow-[8px_16px_32px_rgba(3,105,161,0.38)]",
      borderColor: "border-sky-300/40",
      calorieHighlight: "text-sky-200",
    },
  ];

  // Measure max scrollable track width
  useEffect(() => {
    const updateDimensions = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const windowWidth = window.innerWidth;
      const maxT = Math.max(0, trackWidth - windowWidth + 60);
      setMaxTranslate(maxT);
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Track scroll position of sectionRef to drive horizontal translation
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollableDistance = sectionRef.current.offsetHeight - windowHeight;

      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Manual Prev / Next Buttons
  const handleNext = () => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const step = scrollableDistance / (rawMaterials.length - 1);
    window.scrollBy({ top: step, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const step = scrollableDistance / (rawMaterials.length - 1);
    window.scrollBy({ top: -step, behavior: "smooth" });
  };

  const currentTranslateX = scrollProgress * maxTranslate;
  const currentCardIndex = Math.min(
    Math.round(scrollProgress * (rawMaterials.length - 1)),
    rawMaterials.length - 1
  );

  return (
    // Tall outer container providing vertical scroll distance to drive horizontal carousel
    <section
      id="raw-materials"
      ref={sectionRef}
      className="relative bg-slate-50 border-b-2 border-slate-200 h-[280vh] sm:h-[320vh]"
    >
      {/* Sticky Viewport Container: Stays pinned while scrolling through cards */}
      <div className="sticky top-12 sm:top-16 h-[calc(100vh-3rem)] sm:h-[calc(100vh-4rem)] flex flex-col justify-between py-3 sm:py-5 overflow-hidden">
        
        {/* 1. Header (Compact & Clear) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-1 sm:space-y-1.5 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#027318]">
              ONE FLAME Eco Sourcing • Horizontal Scroll
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Raw Materials: <span className="text-[#027318]">Clean Energy</span> From Farm Waste
          </h2>

          <p className="text-slate-600 text-xs max-w-xl mx-auto hidden sm:block">
            नीचे स्क्रॉल करें — सभी 8 सामग्रियां सॉलिड कलरफुल कार्ड्स में (Right to Left) स्लाइड होंगी।
          </p>
        </div>

        {/* 2. THE HORIZONTAL PINNED CAROUSEL TRACK */}
        <div className="w-full my-auto overflow-hidden py-2 sm:py-3">
          <div
            ref={trackRef}
            className="flex items-center gap-4 sm:gap-6 px-4 sm:px-12 will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: `translateX(-${currentTranslateX}px)` }}
          >
            {rawMaterials.map((mat) => (
              <div
                key={mat.id}
                className={`clay-card p-3.5 sm:p-4 w-[280px] sm:w-[320px] md:w-[330px] h-[430px] sm:h-[455px] shrink-0 flex flex-col justify-between ${mat.solidColor} ${mat.shadowColor} border-2 ${mat.borderColor} text-white relative group overflow-hidden`}
              >
                {/* 1. Raw Material Photo Container */}
                <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-black/20 shadow-inner">
                  <img
                    src={mat.image}
                    alt={mat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Top-Left Card Number Pill */}
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono font-black text-white shadow-xs">
                    {mat.num} / 08
                  </div>

                  {/* Top-Right Category Badge */}
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-black text-slate-900 shadow-xs">
                    {mat.category}
                  </div>
                </div>

                {/* 2. Titles Area */}
                <div className="space-y-0.5 text-left pt-1">
                  <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                    {mat.name}
                  </h3>
                  <p className="text-xs font-bold text-white/90">
                    {mat.nameHindi}
                  </p>
                </div>

                {/* 3. Calorie Output Recessed Pod */}
                <div className="bg-black/25 backdrop-blur-xs border border-white/20 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="text-white/80 font-medium text-[11px]">Calorific Output:</span>
                  <span className={`font-mono font-black text-xs sm:text-sm ${mat.calorieHighlight}`}>
                    {mat.calorific}
                  </span>
                </div>

                {/* 4. 1-Line Description */}
                <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed text-left line-clamp-2">
                  {mat.description}
                </p>

                {/* 5. Bottom Status Tag */}
                <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 font-bold text-white bg-black/30 px-2.5 py-1 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span>{mat.tag}</span>
                  </span>
                  <span className="text-white/70 font-mono text-[10px]">100% Eco</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. BOTTOM CAROUSEL CONTROLS & PROGRESS BAR */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0">
          <div className="clay-card p-2 sm:p-3 bg-white flex items-center justify-between gap-3 text-xs">
            
            {/* Active Card Indicator */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse" />
              <span className="font-mono font-bold text-slate-900 text-xs truncate max-w-[180px] sm:max-w-none">
                Material {currentCardIndex + 1} of 8:{" "}
                <strong className="text-[#027318]">
                  {rawMaterials[currentCardIndex].name}
                </strong>
              </span>
            </div>

            {/* Visual Scroll Meter Bar */}
            <div className="hidden sm:flex items-center gap-2 flex-1 max-w-xs mx-4">
              <div className="clay-inset w-full h-2 p-0.5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#027318] via-[#fd7b02] to-[#f03e00] transition-all duration-75"
                  style={{ width: `${Math.max(scrollProgress * 100, 10)}%` }}
                />
              </div>
            </div>

            {/* Manual Navigation Arrows */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                disabled={scrollProgress <= 0.05}
                className="clay-btn-white p-2 text-slate-700 hover:text-[#f03e00] disabled:opacity-40 cursor-pointer shadow-xs"
                aria-label="Previous Material"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={scrollProgress >= 0.95}
                className="clay-btn-orange p-2 text-white disabled:opacity-40 cursor-pointer shadow-xs"
                aria-label="Next Material"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}


