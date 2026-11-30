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
  ArrowRight,
  Flame,
  ShieldCheck,
} from "lucide-react";

export default function RawMaterialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);

  // 8 Certified Organic Raw Materials in Distinct Multicolor Themes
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
      icon: Wheat,
      colorName: "Golden Amber",
      cardStyles: {
        bg: "bg-gradient-to-b from-amber-50 via-white to-amber-50/50",
        border: "border-2 border-amber-300",
        iconCircle: "bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-amber-500/30",
        pill: "bg-amber-100 text-amber-900 border-amber-300",
        accentText: "text-amber-700",
        badgeBg: "bg-amber-500",
      },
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
      icon: Sprout,
      colorName: "Emerald Green",
      cardStyles: {
        bg: "bg-gradient-to-b from-emerald-50 via-white to-emerald-50/50",
        border: "border-2 border-emerald-300",
        iconCircle: "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-emerald-500/30",
        pill: "bg-emerald-100 text-emerald-900 border-emerald-300",
        accentText: "text-emerald-700",
        badgeBg: "bg-emerald-600",
      },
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
      icon: Nut,
      colorName: "Flame Orange",
      cardStyles: {
        bg: "bg-gradient-to-b from-orange-50 via-white to-orange-50/50",
        border: "border-2 border-orange-300",
        iconCircle: "bg-gradient-to-br from-[#f03e00] to-[#fd7b02] text-white shadow-orange-500/30",
        pill: "bg-orange-100 text-[#f03e00] border-orange-300",
        accentText: "text-[#f03e00]",
        badgeBg: "bg-[#f03e00]",
      },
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
      icon: Trees,
      colorName: "Lime Fresh",
      cardStyles: {
        bg: "bg-gradient-to-b from-lime-50 via-white to-lime-50/50",
        border: "border-2 border-lime-300",
        iconCircle: "bg-gradient-to-br from-lime-500 to-lime-700 text-white shadow-lime-500/30",
        pill: "bg-lime-100 text-lime-900 border-lime-300",
        accentText: "text-lime-700",
        badgeBg: "bg-lime-600",
      },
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
      icon: Sparkles,
      colorName: "Ocean Teal",
      cardStyles: {
        bg: "bg-gradient-to-b from-teal-50 via-white to-teal-50/50",
        border: "border-2 border-teal-300",
        iconCircle: "bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-teal-500/30",
        pill: "bg-teal-100 text-teal-900 border-teal-300",
        accentText: "text-teal-700",
        badgeBg: "bg-teal-600",
      },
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
      icon: Axe,
      colorName: "Coral Rose",
      cardStyles: {
        bg: "bg-gradient-to-b from-rose-50 via-white to-rose-50/50",
        border: "border-2 border-rose-300",
        iconCircle: "bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-rose-500/30",
        pill: "bg-rose-100 text-rose-900 border-rose-300",
        accentText: "text-rose-700",
        badgeBg: "bg-rose-600",
      },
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
      icon: Wheat,
      colorName: "Sun Yellow",
      cardStyles: {
        bg: "bg-gradient-to-b from-yellow-50 via-white to-yellow-50/50",
        border: "border-2 border-yellow-300",
        iconCircle: "bg-gradient-to-br from-yellow-500 to-yellow-700 text-white shadow-yellow-500/30",
        pill: "bg-yellow-100 text-yellow-900 border-yellow-300",
        accentText: "text-yellow-800",
        badgeBg: "bg-yellow-600",
      },
    },
    {
      id: 8,
      num: "08",
      name: "Forestry Residue",
      nameHindi: "वानिकी जैविक अवशेष",
      category: "100% Eco Fiber",
      calorific: "4,300 Kcal/kg",
      tag: "100% Chemical-Free",
      description: "प्राकृतिक वानिकी बायोमास — पर्यावरण के अनुकूल 100% कार्बन न्यूट्रल ईंधन।",
      icon: Leaf,
      colorName: "Azure Sky",
      cardStyles: {
        bg: "bg-gradient-to-b from-sky-50 via-white to-sky-50/50",
        border: "border-2 border-sky-300",
        iconCircle: "bg-gradient-to-br from-sky-500 to-sky-700 text-white shadow-sky-500/30",
        pill: "bg-sky-100 text-sky-900 border-sky-300",
        accentText: "text-sky-700",
        badgeBg: "bg-sky-600",
      },
    },
  ];

  // Measure max scrollable track width
  useEffect(() => {
    const updateDimensions = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const windowWidth = window.innerWidth;
      // maxTranslate allows track to slide completely from first card to last card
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

      // Scrolled distance from top of section
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Manual Prev / Next Buttons (scrolls the page smoothly to drive the carousel)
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
    // Tall outer container that creates the vertical scroll room to drive horizontal movement
    <section
      id="raw-materials"
      ref={sectionRef}
      className="relative bg-slate-50 border-b-2 border-slate-200 h-[260vh] sm:h-[300vh]"
    >
      {/* Sticky Viewport Container: Stays pinned while scrolling through cards */}
      <div className="sticky top-12 sm:top-16 h-[calc(100vh-3rem)] sm:h-[calc(100vh-4rem)] flex flex-col justify-between py-3 sm:py-5 overflow-hidden">
        
        {/* 1. Header (Compact, Breathing space) */}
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
            नीचे स्क्रॉल करें — सभी 8 सामग्रियां क्षैतिज रूप से (Right to Left) स्लाइड होंगी।
          </p>
        </div>

        {/* 2. THE HORIZONTAL PINNED CAROUSEL TRACK */}
        <div className="w-full my-auto overflow-hidden py-2 sm:py-3">
          <div
            ref={trackRef}
            className="flex items-center gap-4 sm:gap-6 px-4 sm:px-12 will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: `translateX(-${currentTranslateX}px)` }}
          >
            {rawMaterials.map((mat) => {
              const Icon = mat.icon;
              const s = mat.cardStyles;
              return (
                <div
                  key={mat.id}
                  className={`clay-card p-4 sm:p-5 w-[260px] sm:w-[300px] md:w-[320px] h-[350px] sm:h-[390px] shrink-0 flex flex-col justify-between ${s.bg} ${s.border} shadow-lg relative group`}
                >
                  {/* Top Bar: Card Number & Category */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-black text-slate-400 group-hover:text-slate-700 transition">
                      {mat.num} / 08
                    </span>
                    <span
                      className={`clay-pill text-[10px] font-black px-2.5 py-0.5 border shadow-2xs ${s.pill}`}
                    >
                      {mat.category}
                    </span>
                  </div>

                  {/* Center: 3D Multicolor Icon Sphere */}
                  <div className="flex flex-col items-center text-center space-y-2 py-2">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center shadow-md ${s.iconCircle} transition-transform group-hover:scale-105 duration-300`}
                    >
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-950 leading-tight">
                        {mat.name}
                      </h3>
                      <p className={`text-xs font-bold mt-0.5 ${s.accentText}`}>
                        {mat.nameHindi}
                      </p>
                    </div>
                  </div>

                  {/* Calorie Output Pod */}
                  <div className="clay-inset p-2 rounded-xl flex items-center justify-between text-xs bg-white/70">
                    <span className="text-[11px] font-bold text-slate-600">Calorific Output:</span>
                    <span className="font-mono font-black text-slate-900">
                      {mat.calorific}
                    </span>
                  </div>

                  {/* 1-Line Description */}
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-normal line-clamp-2 text-center">
                    {mat.description}
                  </p>

                  {/* Bottom Tag */}
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px]">
                    <span className={`flex items-center gap-1 font-bold ${s.accentText}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{mat.tag}</span>
                    </span>
                    <span className="text-slate-500 font-medium font-mono">100% Eco</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. BOTTOM CAROUSEL CONTROLS & PROGRESS BAR */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0">
          <div className="clay-card p-2 sm:p-3 bg-white flex items-center justify-between gap-3 text-xs">
            
            {/* Active Card Indicator */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse" />
              <span className="font-mono font-bold text-slate-900 text-xs">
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

