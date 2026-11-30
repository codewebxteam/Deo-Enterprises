"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Leaf,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function RawMaterialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);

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

  // Measure max scrollable track width
  useEffect(() => {
    const updateDimensions = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const maxT = Math.max(0, trackWidth - viewportWidth + 36);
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

      const topOffset = window.innerWidth < 640 ? 64 : 80;
      const scrolled = -(rect.top - topOffset);
      const progress = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Jump to specific card index
  const scrollToCard = (index: number) => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const targetScroll = (scrollableDistance / (rawMaterials.length - 1)) * index;
    const rect = sectionRef.current.getBoundingClientRect();
    const topOffset = window.innerWidth < 640 ? 64 : 80;
    const currentAbsoluteTop = window.scrollY + rect.top - topOffset;
    window.scrollTo({ top: currentAbsoluteTop + targetScroll, behavior: "smooth" });
  };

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

  // Touch Swipe Handlers for mobile horizontal dragging
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || !sectionRef.current) return;
    const currentX = e.touches[0].clientX;
    const diffX = touchStartXRef.current - currentX;

    if (Math.abs(diffX) > 8) {
      const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
      const ratio = maxTranslate > 0 ? scrollableDistance / maxTranslate : 1;
      window.scrollBy({ top: diffX * ratio * 0.45, behavior: "auto" });
      touchStartXRef.current = currentX;
    }
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
  };

  const currentTranslateX = scrollProgress * maxTranslate;
  const currentCardIndex = Math.min(
    Math.round(scrollProgress * (rawMaterials.length - 1)),
    rawMaterials.length - 1
  );

  return (
    // Outer scroll driver section
    <section
      id="raw-materials"
      ref={sectionRef}
      className="relative bg-slate-100/70 border-b-2 border-slate-200 h-[260vh] sm:h-[300vh]"
    >
      {/* Sticky Viewport Container: Centered, balanced, no giant whitespace */}
      <div className="sticky top-16 sm:top-20 h-[calc(100vh-4.5rem)] sm:h-[calc(100vh-5.5rem)] max-h-[720px] flex flex-col justify-center gap-2 sm:gap-3 py-2 sm:py-3 overflow-hidden">
        
        {/* 1. Header (Compact, Zero Text Gradient, High Contrast) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-1 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#027318]">
              Clean Energy From Farm Waste
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            8 Certified Raw Materials • <span className="text-[#027318]">100% Eco Biomass</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-medium hidden sm:block">
            नीचे स्क्रॉल करें — सभी 8 सामग्रियां सॉलिड कलरफुल क्ले कार्ड्स में (दाएं से बाएं) स्लाइड होंगी।
          </p>
        </div>

        {/* 2. THE HORIZONTAL PINNED CAROUSEL TRACK */}
        <div
          className="w-full overflow-hidden py-1 sm:py-2 shrink-0 cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={trackRef}
            className="flex items-center gap-3.5 sm:gap-5 px-4 sm:px-10 will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: `translateX(-${currentTranslateX}px)` }}
          >
            {rawMaterials.map((mat) => (
              <div
                key={mat.id}
                style={{
                  backgroundColor: mat.solidHex,
                  borderColor: mat.borderHex,
                }}
                className="clay-card-solid p-3.5 sm:p-4 w-[275px] sm:w-[320px] h-[375px] sm:h-[415px] shrink-0 flex flex-col justify-between text-white relative group overflow-hidden select-none"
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

        {/* 3. BOTTOM CAROUSEL CONTROLS & PROGRESS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0">
          <div className="clay-card p-2 sm:p-2.5 bg-white flex flex-col gap-1.5 sm:gap-2">
            
            <div className="flex items-center justify-between gap-3 text-xs">
              {/* Active Card Indicator */}
              <div className="flex items-center gap-2 truncate">
                <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse shrink-0" />
                <span className="font-mono font-bold text-slate-900 text-xs truncate">
                  Material {currentCardIndex + 1} of 8:{" "}
                  <strong className="text-[#027318]">
                    {rawMaterials[currentCardIndex].name}
                  </strong>
                </span>
              </div>

              {/* Manual Navigation Arrows */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={scrollProgress <= 0.05}
                  className="clay-btn-white p-1.5 sm:p-2 text-slate-700 hover:text-[#f03e00] disabled:opacity-30 cursor-pointer shadow-xs transition"
                  aria-label="Previous Material"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={scrollProgress >= 0.95}
                  className="clay-btn-orange p-1.5 sm:p-2 text-white disabled:opacity-30 cursor-pointer shadow-xs transition"
                  aria-label="Next Material"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clickable 8 Pagination Dots */}
            <div className="flex items-center justify-center gap-1.5 pt-0.5">
              {rawMaterials.map((mat, idx) => (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentCardIndex
                      ? "w-6 bg-[#f03e00]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Jump to ${mat.name}`}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
