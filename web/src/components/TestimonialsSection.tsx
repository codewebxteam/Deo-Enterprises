"use client";

import React from "react";
import {
  Star,
  CheckCircle2,
  MapPin,
  Flame,
  Zap,
  ArrowRight,
  Phone,
  Factory,
  Quote,
  Building2,
  Calendar,
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface TestimonialsSectionProps {
  onOpenEnquiry?: (category?: string) => void;
}

export default function TestimonialsSection({ onOpenEnquiry }: TestimonialsSectionProps) {
  // 4 Authentic Verified Customer Stories from Gorakhpur & Purvanchal
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Gupta",
      business: "Shyam Namkeen & Snacks",
      role: "Factory Owner",
      location: "Sahjanwa Industrial Area (GIDA), Gorakhpur",
      image: "/images/serve-for/namkeenfactory.png",
      installedMachine: "BRV50-1 Automated Bhatti",
      savingMetric: "Saved ₹38,000 / Month (45% vs LPG)",
      metricColor: "text-[#f03e00]",
      review:
        "पहले महीने में ही हमारा ₹38,000 का खर्च बच गया। लगातार 10 घंटे फ्राइंग के बाद भी तेल में एक कण भी कालिख नहीं गिरती और तेल का तापमान एकदम स्थिर रहता है। नमkeen की क्वालिटी पहले से काफी क्रिस्पी हो गई है।",
      rating: 5,
      tag: "Zero Oil Contamination",
    },
    {
      id: 2,
      name: "Chef Mahesh Kumar",
      business: "Royal Heritage Banquets & Caterers",
      role: "Head Chef & Banquet Caterer",
      location: "Deoria Road, Gorakhpur",
      image: "/images/serve-for/wedding.png",
      installedMachine: "Dual Heavy Burner Unit",
      savingMetric: "Save ₹25,000+ Per Big Event",
      metricColor: "text-[#027318]",
      review:
        "शादी में 5 बड़ी कढ़ाइयों पर लगातार 12 घंटे खाना बनता है। पहले कोयले के धुएं से कारीगर परेशान रहते थे और बर्तन काले हो जाते थे। वन फ्लेम बर्नर से 100% धुआं-मुक्त काम होता है और आंच तुरंत तेज मिलती है।",
      rating: 5,
      tag: "Zero Utensil Soot",
    },
    {
      id: 3,
      name: "Pramod Madheshiya",
      business: "Annapurna Sweets & Dairy",
      role: "Sweet Manufacturing Incharge",
      location: "Medical College Road, Gorakhpur",
      image: "/images/serve-for/sweetehouse.png",
      installedMachine: "BRV30-1 Commercial Bhatti",
      savingMetric: "Zero Milk & Mawa Burning",
      metricColor: "text-[#ca8a04]",
      review:
        "दूध मावा, खोया और चाशनी पकाने में पहले आंच तेज होने पर नीचे लगने का खतरा रहता था। वन फ्लेम के डिजिटल तापमान सेंसर से टेम्परेचर सेट कर दो, कभी भी मिठाई नहीं जलती। पेलेट्स की डिलीवरी भी समय पर घर पहुंच जाती है।",
      rating: 5,
      tag: "Even Heat Sensor",
    },
    {
      id: 4,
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
    },
  ];

  return (
    <section className="py-8 sm:py-14 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. SECTION HEADER (Clean Typography, Zero Text Gradient) */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#f03e00]">
              Real Factory Proof • Gorakhpur (U.P.)
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            What Factory Owners &amp; Chefs <span className="text-[#f03e00]">Say</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-medium">
            गोरखपुर और पूर्वांचल के नमकीन निर्माता, हलवाई और कैटरर्स का अटूट विश्वास।
          </p>
        </div>

        {/* 2. PROOF COUNTERS TICKER STRIP (Instant Trust) */}
        <div className="clay-card p-3 sm:p-4 bg-slate-50 border border-slate-200/90 mb-6 sm:mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
            
            <div className="p-1 sm:p-2 space-y-0.5">
              <div className="text-lg sm:text-2xl font-black text-[#f03e00] font-mono">
                500+
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Active Bhattis Running</div>
              <div className="text-[10px] text-slate-500 font-medium">Gorakhpur, UP &amp; Bihar</div>
            </div>

            <div className="p-1 sm:p-2 space-y-0.5 pt-2 md:pt-1">
              <div className="text-lg sm:text-2xl font-black text-[#027318] font-mono">
                40% – 50%
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Guaranteed Fuel Savings</div>
              <div className="text-[10px] text-slate-500 font-medium">Direct Cash Reduction</div>
            </div>

            <div className="p-1 sm:p-2 space-y-0.5 pt-2 md:pt-1">
              <div className="text-lg sm:text-2xl font-black text-[#f03e00] font-mono">
                4.9 / 5.0
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Customer Satisfaction</div>
              <div className="text-[10px] text-slate-500 font-medium">180+ Commercial Reviews</div>
            </div>

            <div className="p-1 sm:p-2 space-y-0.5 pt-2 md:pt-1">
              <div className="text-lg sm:text-2xl font-black text-[#027318] font-mono">
                &lt; 24 Hours
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-900">Doorstep Pellet Supply</div>
              <div className="text-[10px] text-slate-500 font-medium">Guaranteed Fuel Delivery</div>
            </div>

          </div>
        </div>

        {/* 3. VERIFIED CUSTOMER STORIES GRID (2x2 High-Impact Clay Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="clay-card p-4 sm:p-5 bg-white border-2 border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.08)] rounded-3xl flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Watermark Quote Icon */}
              <Quote className="w-16 h-16 text-slate-100 absolute -top-2 -right-2 pointer-events-none -rotate-12" />

              <div className="space-y-3 relative z-10">
                
                {/* Header: Photo + Profile + Stars */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Factory / Business Photo Thumbnail */}
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner shrink-0">
                      <img
                        src={item.image}
                        alt={item.business}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Name, Business & Location */}
                    <div className="text-left">
                      <h3 className="text-xs sm:text-sm font-black text-slate-950 leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-[11px] sm:text-xs font-bold text-[#f03e00]">
                        {item.business}
                      </p>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 flex items-center gap-1 font-medium mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[180px] sm:max-w-none">{item.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Rating Stars & Verified Pill */}
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-0.5 justify-end">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3 sm:w-3.5 h-3 sm:h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-[#027318] bg-green-50 border border-green-200 px-2 py-0.5 rounded-full mt-1 shadow-2xs">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      <span>Verified Plant</span>
                    </span>
                  </div>
                </div>

                {/* Savings Callout Pod (Recessed Clay Inset) */}
                <div className="clay-inset p-2 sm:p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Zap className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                    <span className={`font-mono font-black ${item.metricColor}`}>
                      {item.savingMetric}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded-md shadow-2xs">
                    {item.installedMachine}
                  </span>
                </div>

                {/* Natural Review Quote Text */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium text-left">
                  "{item.review}"
                </p>

              </div>

              {/* Bottom Tag */}
              <div className="pt-2.5 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1 font-bold text-[#027318]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{item.tag}</span>
                </span>
                <span className="text-slate-500 font-mono text-[10px]">
                  Continuous Firing Tested
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* 4. LIVE FACTORY VISIT INVITATION CARD */}
        <div className="mt-8 clay-card p-4 sm:p-6 bg-slate-50 border-2 border-slate-200/90 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#027318] text-white flex items-center justify-center font-black shrink-0 shadow-md">
              <Factory className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-950 leading-tight">
                गोरखपुर में लाइव रनिंग भट्टी देखकर संतुष्ट हों
              </h4>
              <p className="text-xs text-slate-600 mt-0.5 font-medium">
                सहजनवां या देवरिया रोड पर हमारे कस्टमर प्लांट्स में लाइव फायरिंग डेमो देखें।
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto justify-center">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="clay-btn-white py-2.5 px-4 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs text-slate-800"
            >
              <Phone className="w-3.5 h-3.5 text-[#f03e00]" />
              <span>Call Expert</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenEnquiry && onOpenEnquiry("Live Factory Visit Booking")}
              className="clay-btn-orange py-2.5 px-5 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Plant Visit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
