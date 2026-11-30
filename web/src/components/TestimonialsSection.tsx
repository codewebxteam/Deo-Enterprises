"use client";

import React, { useRef, useState } from "react";
import {
  Star,
  CheckCircle2,
  MapPin,
  Flame,
  Zap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface TestimonialsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function TestimonialsSection({ onOpenEnquiry }: TestimonialsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
    setActiveIndex(Math.min(Math.max(index, 0), testimonials.length - 1));
  };

  return (
    <section id="testimonials" className="py-8 sm:py-12 bg-slate-100/70 border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        
        {/* 1. Header (Compact, Zero Text Gradient, High Contrast) */}
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#f03e00]">
              Real Factory Proof • Gorakhpur (U.P.)
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            What Factory Owners &amp; Chefs <span className="text-[#f03e00]">Say</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            गोरखपुर और पूर्वांचल के नमकीन निर्माता, हलवाई और कैटरर्स का अटूट विश्वास।
          </p>
        </div>

        {/* 2. THE HARDWARE-ACCELERATED NATIVE SNAP CAROUSEL (Butter-smooth 60/120fps) */}
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar py-3 px-1"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="snap-center clay-card p-3.5 sm:p-4 w-[285px] sm:w-[335px] h-[400px] sm:h-[440px] shrink-0 flex flex-col justify-between bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.1)] rounded-3xl relative group overflow-hidden select-none hover:-translate-y-1 transition-all duration-300"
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

        {/* 3. MODERN TACTILE CAPSULE & STEPPER INDICATOR (REPLACES SCROLLBAR) */}
        <div className="clay-card p-2.5 sm:p-3 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          
          {/* Left: Active Item Counter & Business Name */}
          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
            <span className="px-2.5 py-1 rounded-full bg-[#f03e00] text-white font-mono font-black text-xs shadow-xs">
              {String(activeIndex + 1).padStart(2, '0')} / 06
            </span>
            <span className="font-bold text-slate-900 text-xs sm:text-sm truncate max-w-[200px] sm:max-w-xs">
              {testimonials[activeIndex].business}
            </span>
          </div>

          {/* Center: Sleek Sliding Capsule Track + Stepper Numbers */}
          <div className="flex-1 w-full max-w-xs sm:max-w-md mx-auto px-2 space-y-1.5">
            <div className="clay-inset h-2 sm:h-2.5 w-full rounded-full overflow-hidden p-0.5 bg-slate-200/80">
              <div
                className="h-full rounded-full bg-[#f03e00] transition-all duration-300 ease-out"
                style={{
                  width: `${100 / testimonials.length}%`,
                  transform: `translateX(${activeIndex * 100}%)`,
                }}
              />
            </div>
            
            {/* Numbered Step Buttons */}
            <div className="flex justify-between items-center px-0.5">
              {testimonials.map((test, idx) => (
                <button
                  key={test.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className={`text-[10px] font-mono font-black transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "text-[#f03e00] scale-125 underline decoration-2 underline-offset-2"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                  aria-label={`Go to ${test.business}`}
                >
                  {test.num}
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
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={activeIndex === testimonials.length - 1}
              className="clay-btn-orange p-2 text-white disabled:opacity-25 cursor-pointer shadow-xs transition"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
