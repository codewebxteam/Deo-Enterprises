"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Flame,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  TrendingUp,
  Zap,
  Factory,
} from "lucide-react";

interface ApplicationsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function ApplicationsSection({ onOpenEnquiry }: ApplicationsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);

  // 6 Verified Commercial Industries with High-Impact Data
  const industries = [
    {
      id: 1,
      num: "01",
      name: "Namkeen & Farsan",
      nameHindi: "नमकीन एवं स्नैक्स निर्माण इकाइयाँ",
      category: "Food Frying",
      savings: "40% – 55% vs LPG",
      burner: "BRV30-1 & BRV50-1",
      description: "निरंतर फ्राइंग के लिए सटीक स्थिर तेल तापमान — तेल में कालिख या राख गिरने की कोई समस्या नहीं।",
      image: "/images/serve-for/namkeenfactory.png",
      tag: "Zero Oil Contamination",
      accentColor: "#f03e00",
    },
    {
      id: 2,
      num: "02",
      name: "Caterers & Banquets",
      nameHindi: "शादी-समारोह कैटरर्स एवं बैंक्वेट",
      category: "Events & Catering",
      savings: "Save ₹25k / Event",
      burner: "BRV30-1 & BRV50-2",
      description: "बड़ी हलवाई कढ़ाइयों के लिए त्वरित तेज आंच — बिना धुएं के 500 से 5,000 मेहमानों का स्वादिष्ट खाना।",
      image: "/images/serve-for/wedding.png",
      tag: "Instant High Heat",
      accentColor: "#fd7b02",
    },
    {
      id: 3,
      num: "03",
      name: "Halwai & Sweet Shops",
      nameHindi: "हलवाई व मिष्ठान निर्माण भंडार",
      category: "Dairy & Sweets",
      savings: "Up to 45% Monthly",
      burner: "BRV30-1 & BRV20-1",
      description: "दूध मावा, खोया और चाशनी पकाने के लिए एकसमान स्थिर आंच — मिठाई जलने का कोई डर नहीं।",
      image: "/images/serve-for/sweetehouse.png",
      tag: "Even Milk Boiling",
      accentColor: "#f03e00",
    },
    {
      id: 4,
      num: "04",
      name: "Commercial Bakeries",
      nameHindi: "कमर्शियल बेकरी व रस्क ओवन",
      category: "Bakery & Ovens",
      savings: "50% vs Diesel/LPG",
      burner: "BRV50-1 & BRV100-1",
      description: "रोटरी रैक ओवन और बिस्किट भट्टियों के लिए 250°C स्वच्छ गर्म हवा — शून्य कार्बन गंध।",
      image: "/images/serve-for/bakries.png",
      tag: "Clean Hot Air",
      accentColor: "#ca8a04",
    },
    {
      id: 5,
      num: "05",
      name: "Steam Boilers & Plants",
      nameHindi: "स्टीम बॉयलर्स व फूड प्रोसेसिंग",
      category: "Industrial Steam",
      savings: "35% – 45% vs Coal",
      burner: "BRV100-1 Industrial",
      description: "औद्योगिक स्टीम बॉयलर्स में प्रदूषण-मुक्त कोयले का 100% विकल्प — 1% से कम राख और ऑटो-फीडिंग।",
      image: "/images/serve-for/foodprocess.png",
      tag: "< 1% Ash Boiler Firing",
      accentColor: "#027318",
    },
    {
      id: 6,
      num: "06",
      name: "Community Kitchens",
      nameHindi: "हॉस्टल मेस व लंगर रसोई",
      category: "Institutional",
      savings: "Safe Clean Cooking",
      burner: "BRV20-1 & Stoves",
      description: "सैकड़ों लोगों के भोजन के लिए सुरक्षित, स्वच्छ व किफायती बायोमास कुकिंग — एलपीजी सिलेंडर लीकेज से मुक्ति।",
      image: "/images/serve-for/communitykitchen.png",
      tag: "100% Fire-Safe Kitchen",
      accentColor: "#0f766e",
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
    const targetScroll = (scrollableDistance / (industries.length - 1)) * index;
    const rect = sectionRef.current.getBoundingClientRect();
    const topOffset = window.innerWidth < 640 ? 64 : 80;
    const currentAbsoluteTop = window.scrollY + rect.top - topOffset;
    window.scrollTo({ top: currentAbsoluteTop + targetScroll, behavior: "smooth" });
  };

  // Manual Prev / Next Buttons
  const handleNext = () => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const step = scrollableDistance / (industries.length - 1);
    window.scrollBy({ top: step, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const step = scrollableDistance / (industries.length - 1);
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
    Math.round(scrollProgress * (industries.length - 1)),
    industries.length - 1
  );

  return (
    // Outer scroll driver section
    <section
      id="applications"
      ref={sectionRef}
      className="relative bg-slate-100/70 border-b-2 border-slate-200 h-[240vh] sm:h-[280vh]"
    >
      {/* Sticky Viewport Container: Centered, balanced, zero giant whitespace */}
      <div className="sticky top-16 sm:top-20 h-[calc(100vh-4.5rem)] sm:h-[calc(100vh-5.5rem)] max-h-[720px] flex flex-col justify-center gap-2 sm:gap-3 py-2 sm:py-3 overflow-hidden">
        
        {/* 1. Header (Compact, Zero Text Gradient, High Contrast) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-1 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#f03e00]">
              Commercial Heat Applications
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Serving Multiple <span className="text-[#f03e00]">Industries</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-medium hidden sm:block">
            नीचे स्क्रॉल करें — सभी 6 उद्योग कार्ड्स (दाएं से बाएं) स्लाइड होंगे।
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
            {industries.map((ind) => (
              <div
                key={ind.id}
                className="clay-card p-3.5 sm:p-4 w-[280px] sm:w-[330px] h-[395px] sm:h-[435px] shrink-0 flex flex-col justify-between bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.1)] rounded-3xl relative group overflow-hidden select-none hover:-translate-y-1 transition-all duration-300"
              >
                {/* 1. High-Res Photo Container */}
                <div className="relative h-36 sm:h-44 w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner shrink-0">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />

                  {/* Top-Left Card Number Pill */}
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-xs">
                    {ind.num} / 06
                  </div>

                  {/* Top-Right Savings Pill */}
                  <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-[#f03e00] text-white font-mono font-black text-[10px] sm:text-xs shadow-xs">
                    {ind.savings}
                  </div>

                  {/* Bottom-Left Category Badge */}
                  <div className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-black text-slate-900 shadow-xs">
                    {ind.category}
                  </div>
                </div>

                {/* 2. Titles Area */}
                <div className="space-y-0.5 text-left pt-1">
                  <h3 className="text-base sm:text-lg font-black text-slate-950 leading-tight group-hover:text-[#f03e00] transition">
                    {ind.name}
                  </h3>
                  <p className="text-xs font-bold text-[#027318]">
                    {ind.nameHindi}
                  </p>
                </div>

                {/* 3. Recessed Spec Pod */}
                <div className="clay-inset p-2 sm:p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium text-[11px]">Recommended:</span>
                  <span className="font-mono font-bold text-[11px] sm:text-xs text-slate-900">
                    {ind.burner}
                  </span>
                </div>

                {/* 4. 1-Line Description */}
                <p className="text-[11px] sm:text-xs text-slate-600 leading-snug text-left line-clamp-2">
                  {ind.description}
                </p>

                {/* 5. Bottom Status Tag & Get Quote Button */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-[#027318] truncate">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{ind.tag}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenEnquiry && onOpenEnquiry(`Industry: ${ind.name}`)}
                    className="clay-btn-orange py-1.5 px-3 font-black text-[11px] sm:text-xs flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. BOTTOM CAROUSEL CONTROLS & PROGRESS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0">
          <div className="clay-card p-2 sm:p-2.5 bg-white flex flex-col gap-1.5 sm:gap-2">
            
            <div className="flex items-center justify-between gap-3 text-xs">
              {/* Active Industry Indicator */}
              <div className="flex items-center gap-2 truncate">
                <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse shrink-0" />
                <span className="font-mono font-bold text-slate-900 text-xs truncate">
                  Industry {currentCardIndex + 1} of 6:{" "}
                  <strong className="text-[#f03e00]">
                    {industries[currentCardIndex].name}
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
                  aria-label="Previous Industry"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={scrollProgress >= 0.95}
                  className="clay-btn-orange p-1.5 sm:p-2 text-white disabled:opacity-30 cursor-pointer shadow-xs transition"
                  aria-label="Next Industry"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clickable 6 Pagination Dots */}
            <div className="flex items-center justify-center gap-1.5 pt-0.5">
              {industries.map((ind, idx) => (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentCardIndex
                      ? "w-6 bg-[#f03e00]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Jump to ${ind.name}`}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
