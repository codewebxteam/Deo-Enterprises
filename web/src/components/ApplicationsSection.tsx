"use client";

import React, { useRef, useState } from "react";
import {
  Flame,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

interface ApplicationsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function ApplicationsSection({ onOpenEnquiry }: ApplicationsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
    setActiveIndex(Math.min(Math.max(index, 0), industries.length - 1));
  };

  return (
    <section id="applications" className="py-8 sm:py-12 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        
        {/* 1. Header (Compact, Zero Text Gradient, High Contrast) */}
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#f03e00]">
              Commercial Heat Applications
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Serving Multiple <span className="text-[#f03e00]">Industries</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            कोयले और LPG का सुरक्षित विकल्प — 40% से 50% प्रत्यक्ष ईंधन बचत।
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
            {industries.map((ind) => (
              <div
                key={ind.id}
                className="snap-center clay-card p-3.5 sm:p-4 w-[280px] sm:w-[330px] h-[395px] sm:h-[430px] shrink-0 flex flex-col justify-between bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.1)] rounded-3xl relative group overflow-hidden select-none hover:-translate-y-1 transition-all duration-300"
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

        {/* 3. MODERN TACTILE CAPSULE & STEPPER INDICATOR (REPLACES SCROLLBAR) */}
        <div className="clay-card p-2.5 sm:p-3 bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          
          {/* Left: Active Item Counter & Name */}
          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
            <span className="px-2.5 py-1 rounded-full bg-[#f03e00] text-white font-mono font-black text-xs shadow-xs">
              {String(activeIndex + 1).padStart(2, '0')} / 06
            </span>
            <span className="font-bold text-slate-900 text-xs sm:text-sm truncate max-w-[200px] sm:max-w-xs">
              {industries[activeIndex].name}
            </span>
          </div>

          {/* Center: Sleek Sliding Capsule Track + Stepper Numbers */}
          <div className="flex-1 w-full max-w-xs sm:max-w-md mx-auto px-2 space-y-1.5">
            <div className="clay-inset h-2 sm:h-2.5 w-full rounded-full overflow-hidden p-0.5 bg-slate-200/80">
              <div
                className="h-full rounded-full bg-[#f03e00] transition-all duration-300 ease-out"
                style={{
                  width: `${100 / industries.length}%`,
                  transform: `translateX(${activeIndex * 100}%)`,
                }}
              />
            </div>
            
            {/* Numbered Step Buttons */}
            <div className="flex justify-between items-center px-0.5">
              {industries.map((ind, idx) => (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`text-[10px] font-mono font-black transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "text-[#f03e00] scale-125 underline decoration-2 underline-offset-2"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                  aria-label={`Go to ${ind.name}`}
                >
                  {ind.num}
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
              aria-label="Previous Industry"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={activeIndex === industries.length - 1}
              className="clay-btn-orange p-2 text-white disabled:opacity-25 cursor-pointer shadow-xs transition"
              aria-label="Next Industry"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
