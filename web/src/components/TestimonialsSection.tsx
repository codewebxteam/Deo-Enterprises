"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Star,
  CheckCircle2,
  MapPin,
  Flame,
  Zap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Factory,
} from "lucide-react";

interface TestimonialsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function TestimonialsSection({ onOpenEnquiry }: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);

  // 6 Verified Customer Stories from Gorakhpur & Purvanchal
  const testimonials = [
    {
      id: 1,
      num: "01",
      name: "Rajesh Gupta",
      business: "Shyam Namkeen & Snacks",
      role: "Factory Owner",
      location: "Sahjanwa Industrial Area (GIDA), Gorakhpur",
      image: "/images/serve-for/namkeenfactory.png",
      installedMachine: "BRV50-1 Automated Bhatti",
      savingMetric: "Saved ₹38,000 / Month (45% vs LPG)",
      metricColor: "text-[#f03e00]",
      review:
        "पहले महीने में ही हमारा ₹38,000 का खर्च बच गया। लगातार 10 घंटे फ्राइंग के बाद भी तेल में एक कण भी कालिख नहीं गिरती और तेल का तापमान एकदम स्थिर रहता है। नमकीन की क्वालिटी बहुत क्रिस्पी हो गई है।",
      rating: 5,
      tag: "Zero Oil Contamination",
      category: "Namkeen Factory",
    },
    {
      id: 2,
      num: "02",
      name: "Chef Mahesh Kumar",
      business: "Royal Heritage Banquets & Caterers",
      role: "Head Chef & Banquet Caterer",
      location: "Deoria Road, Gorakhpur",
      image: "/images/serve-for/wedding.png",
      installedMachine: "Dual Heavy Burner Unit",
      savingMetric: "Save ₹25,000+ Per Big Event",
      metricColor: "text-[#027318]",
      review:
        "शादी में 5 बड़ी कढ़ाइयों पर लगातार 12 घंटे खाना बनता है। पहले कोयले के धुएं से कारीगर परेशान रहते थे और बर्तन काले हो जाते थे। वन फ्लेम बर्नर से 100% धुआं-मुक्त काम होता है और बर्तन काले नहीं होते।",
      rating: 5,
      tag: "Zero Utensil Soot",
      category: "Wedding Catering",
    },
    {
      id: 3,
      num: "03",
      name: "Pramod Madheshiya",
      business: "Annapurna Sweets & Dairy",
      role: "Sweet Manufacturing Incharge",
      location: "Medical College Road, Gorakhpur",
      image: "/images/serve-for/sweetehouse.png",
      installedMachine: "BRV30-1 Commercial Bhatti",
      savingMetric: "Zero Milk & Mawa Burning",
      metricColor: "text-[#ca8a04]",
      review:
        "दूध मावा, खोया और चाशनी पकाने में पहले आंच तेज होने पर नीचे लगने का खतरा रहता था। वन फ्लेम के डिजिटल तापमान सेंसर से टेम्परेचर सेट कर दो, कभी भी मिठाई नहीं जलती। पेलेट्स की डिलीवरी भी समय पर मिल जाती है।",
      rating: 5,
      tag: "Even Heat Sensor",
      category: "Halwai & Sweets",
    },
    {
      id: 4,
      num: "04",
      name: "Sunil Vishwakarma",
      business: "Shree Balaji Bakery & Rusk",
      role: "Bakery Operations Head",
      location: "GIDA Industrial Area, Gorakhpur",
      image: "/images/serve-for/bakries.png",
      installedMachine: "BRV100-1 Steam & Oven Burner",
      savingMetric: "50% Cheaper than Diesel",
      metricColor: "text-[#027318]",
      review:
        "रोटरी रैक ओवन में हीट 250°C पर स्थिर रहती है। डीजल और कमर्शियल एलपीजी के मुकाबले महीने का 50% खर्च कम हुआ है। बिना कार्बन गंध के ब्रेड और रस्क की बेकिंग क्वालिटी बहुत शानदार आती है।",
      rating: 5,
      tag: "Clean 250°C Oven Air",
      category: "Commercial Bakery",
    },
    {
      id: 5,
      num: "05",
      name: "Rameshwar Tiwari",
      business: "Maa Durga Bhojanalaya & Mess",
      role: "Canteen Operations Head",
      location: "Baikunthpur, Gorakhpur",
      image: "/images/serve-for/communitykitchen.png",
      installedMachine: "BRV20-1 Commercial Stove",
      savingMetric: "Safe & Clean Mess Cooking",
      metricColor: "text-[#0f766e]",
      review:
        "रोजाना 400 लोगों का खाना बनता है। पहले एलपीजी सिलेंडर खत्म होने और लीकेज का डर बना रहता था। बायोमास पेलेट्स से कुकिंग सुरक्षित, सस्ती और बेहद आसान हो गई है। सिलेंडर का झंझट खत्म।",
      rating: 5,
      tag: "100% Fire-Safe Kitchen",
      category: "Community Mess",
    },
    {
      id: 6,
      num: "06",
      name: "Vikram Singh",
      business: "Purvanchal Agro & Food Processing",
      role: "Plant Director",
      location: "Khalilabad, Sant Kabir Nagar",
      image: "/images/serve-for/foodprocess.png",
      installedMachine: "BRV150-1 Boiler Firing Unit",
      savingMetric: "38% Steam Boiler Fuel Saving",
      metricColor: "text-[#027318]",
      review:
        "स्टीम बॉयलर में पहले पत्थर कोयला इस्तेमाल करते थे, जिससे बहुत काला धुआं और भारी राख निकलती थी। वन फ्लेम बायोमास पेलेट्स से 1% से कम राख और पॉल्यूशन-फ्री स्टीम मिल रही है।",
      rating: 5,
      tag: "< 1% Ash Boiler Firing",
      category: "Steam Boilers",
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
    const targetScroll = (scrollableDistance / (testimonials.length - 1)) * index;
    const rect = sectionRef.current.getBoundingClientRect();
    const topOffset = window.innerWidth < 640 ? 64 : 80;
    const currentAbsoluteTop = window.scrollY + rect.top - topOffset;
    window.scrollTo({ top: currentAbsoluteTop + targetScroll, behavior: "smooth" });
  };

  // Manual Prev / Next Buttons
  const handleNext = () => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const step = scrollableDistance / (testimonials.length - 1);
    window.scrollBy({ top: step, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (!sectionRef.current) return;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const step = scrollableDistance / (testimonials.length - 1);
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
    Math.round(scrollProgress * (testimonials.length - 1)),
    testimonials.length - 1
  );

  return (
    // Outer scroll driver section
    <section
      id="testimonials"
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
              Real Factory Proof • Gorakhpur (U.P.)
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            What Factory Owners &amp; Chefs <span className="text-[#f03e00]">Say</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-medium hidden sm:block">
            गोरखपुर और पूर्वांचल के नमकीन निर्माता, हलवाई और कैटरर्स का अटूट विश्वास।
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
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="clay-card p-3.5 sm:p-4 w-[285px] sm:w-[335px] h-[400px] sm:h-[440px] shrink-0 flex flex-col justify-between bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.1)] rounded-3xl relative group overflow-hidden select-none hover:-translate-y-1 transition-all duration-300"
              >
                {/* 1. Factory / Business Photo Container */}
                <div className="relative h-36 sm:h-44 w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner shrink-0">
                  <img
                    src={item.image}
                    alt={item.business}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />

                  {/* Top-Left Card Number Pill */}
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-xs">
                    {item.num} / 06
                  </div>

                  {/* Top-Right Star Rating Badge */}
                  <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-bold text-slate-900 shadow-xs flex items-center gap-1">
                    <div className="flex items-center gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="font-mono text-[9px] text-[#027318] font-black">Verified</span>
                  </div>

                  {/* Bottom-Left Category Tag */}
                  <div className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-black text-white shadow-xs">
                    {item.category}
                  </div>
                </div>

                {/* 2. Customer Profile Details */}
                <div className="space-y-0.5 text-left pt-1">
                  <h3 className="text-base sm:text-lg font-black text-slate-950 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs font-bold text-[#f03e00]">
                    {item.business}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 flex items-center gap-1 font-medium truncate">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                </div>

                {/* 3. Recessed Savings Metric Pod */}
                <div className="clay-inset p-2 sm:p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Zap className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                    <span className={`font-mono font-black text-[11px] sm:text-xs ${item.metricColor}`}>
                      {item.savingMetric}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-700 bg-white/80 px-2 py-0.5 rounded-md shadow-2xs">
                    {item.installedMachine.split(" ")[0]}
                  </span>
                </div>

                {/* 4. Customer Review Quote */}
                <p className="text-[11px] sm:text-xs text-slate-700 leading-snug text-left line-clamp-3 font-medium">
                  "{item.review}"
                </p>

                {/* 5. Bottom Verified Status & Live Setup CTA */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-[#027318] truncate">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.tag}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenEnquiry && onOpenEnquiry(`Customer Plant Inquiry: ${item.business}`)}
                    className="clay-btn-orange py-1.5 px-3 font-black text-[11px] sm:text-xs flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
                  >
                    <span>View Setup</span>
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
              {/* Active Review Indicator */}
              <div className="flex items-center gap-2 truncate">
                <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse shrink-0" />
                <span className="font-mono font-bold text-slate-900 text-xs truncate">
                  Story {currentCardIndex + 1} of 6:{" "}
                  <strong className="text-[#f03e00]">
                    {testimonials[currentCardIndex].business}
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
                  aria-label="Previous Story"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={scrollProgress >= 0.95}
                  className="clay-btn-orange p-1.5 sm:p-2 text-white disabled:opacity-30 cursor-pointer shadow-xs transition"
                  aria-label="Next Story"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clickable 6 Pagination Dots */}
            <div className="flex items-center justify-center gap-1.5 pt-0.5">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentCardIndex
                      ? "w-6 bg-[#f03e00]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Jump to ${item.business}`}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
