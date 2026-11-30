"use client";

import React from "react";
import { Star, Building2, ChefHat, Home, CheckCircle2, Quote, Sparkles, Flame } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Gupta",
      business: "Shyam Namkeen & Snacks",
      role: "Factory Owner",
      location: "Sahjanwa Industrial Area, Gorakhpur",
      icon: Building2,
      savingMetric: "Saved ₹38,000 / Month",
      review: "ONE FLAME ka burner lagane ke baad hamara monthly fuel kharcha lagbhag 45% kam ho gaya hai. Pehle LPG cylinder rate badhne se chinta rehti thi, ab fixed pellet supply milti hai. Bahut badhiya service hai!",
      rating: 5
    },
    {
      name: "Chef Mahesh Kumar",
      business: "Royal Heritage Banquets & Hotel",
      role: "Head Chef & Caterer",
      location: "Deoria Road, Gorakhpur",
      icon: ChefHat,
      savingMetric: "100% Smoke-Free Kitchen",
      review: "Large size kadhai me continuous frying ke liye temperature bilkul constant rehta hai. Na koi kala dhuan hai aur na bartan kaale hote hain. Catering aur hotel kitchens ke liye best technology hai.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      business: "Annapurna Bhojanalaya & Catering",
      role: "Kitchen Operations Incharge",
      location: "Baikunthpur, Gorakhpur",
      icon: Home,
      savingMetric: "On-Time Doorstep Delivery",
      review: "One Flame pellet fuel mangwana behad aasan hai. Phone ya WhatsApp par order karte hi doorstep delivery mil jati hai. Auto auger feeder se fuel daalne ka koi jhanjhat nahi rehta.",
      rating: 5
    }
  ];

  return (
    <section className="py-10 sm:py-16 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#f03e00] border-2 border-orange-200 shadow-2xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span>ONE FLAME Verified Stories • संतुष्ट ग्राहकों के अनुभव</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            What Commercial Kitchen & Factory Owners Say
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            गोरखपुर और पूर्वांचल के नमकीन निर्माता, हलवाई, कैटरर्स और शेफ का अटूट विश्वास।
          </p>
        </div>

        {/* 3 Review Cards with Permanent 2px Borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 border-2 border-slate-200 flex flex-col justify-between shadow-2xs hover:border-[#fd7b02] hover:shadow-md transition-all relative overflow-hidden group"
              >
                {/* Top colored indicator */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-slate-200 group-hover:bg-[#fd7b02] transition-colors" />

                <div className="space-y-3.5">
                  {/* Rating Stars & Verified Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-[#027318] bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Buyer</span>
                    </span>
                  </div>

                  {/* Saving metric chip */}
                  <div className="text-[11px] font-bold text-slate-900 bg-white border-2 border-orange-200 px-2.5 py-1 rounded-xl inline-block shadow-2xs">
                    ⚡ {item.savingMetric}
                  </div>

                  {/* Review Text */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                    "{item.review}"
                  </p>
                </div>

                {/* Author Info Footer */}
                <div className="pt-4 mt-4 border-t-2 border-slate-200/80 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#f03e00] border-2 border-orange-200 flex items-center justify-center font-bold shrink-0 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">{item.name}</h3>
                    <p className="text-[11px] text-[#f03e00] font-bold">{item.business}</p>
                    <p className="text-[10px] text-slate-500">{item.location}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}