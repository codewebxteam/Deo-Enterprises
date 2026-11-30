"use client";

import React from "react";
import { Star, Building2, ChefHat, Home, CheckCircle2, Quote, Flame, Zap } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Gupta",
      business: "Shyam Namkeen & Snacks",
      role: "Factory Owner",
      location: "Sahjanwa Industrial Area, Gorakhpur",
      icon: Building2,
      savingMetric: "Saved ₹38,000 / Month",
      review: "ONE FLAME ka burner lagane ke baad hamara monthly fuel kharcha 45% kam ho gaya. Continuous high flame aur zero black smoke.",
      rating: 5
    },
    {
      name: "Chef Mahesh Kumar",
      business: "Royal Heritage Banquets & Hotel",
      role: "Head Chef & Caterer",
      location: "Deoria Road, Gorakhpur",
      icon: ChefHat,
      savingMetric: "100% Smoke-Free Kitchen",
      review: "Large kadhai me frying ke liye temperature constant rehta hai. Bartan kaale nahi hote. Catering ke liye best technology hai.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      business: "Annapurna Bhojanalaya & Catering",
      role: "Kitchen Operations Incharge",
      location: "Baikunthpur, Gorakhpur",
      icon: Home,
      savingMetric: "On-Time Doorstep Delivery",
      review: "One Flame pellet fuel mangwana behad aasan hai. Phone par order karte hi doorstep delivery mil jati hai.",
      rating: 5
    }
  ];

  return (
    <section className="py-8 sm:py-12 bg-white border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with generous breathing room */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">ONE FLAME Verified Stories</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            What Factory Owners & Chefs <span className="text-[#f03e00]">Say</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            गोरखपुर और पूर्वांचल के नमकीन निर्माता, हलवाई और कैटरर्स का अटूट विश्वास।
          </p>
        </div>

        {/* 3 Review Cards in Claymorphism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="clay-card clay-card-hover p-4 sm:p-5 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {/* Rating Stars & Verified Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="clay-pill flex items-center gap-1 text-[10px] font-bold text-[#027318] bg-green-50 px-2 py-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Buyer</span>
                    </span>
                  </div>

                  {/* Saving metric chip */}
                  <div className="clay-pill text-xs font-bold text-slate-900 bg-white px-3 py-1 inline-flex items-center gap-1 shadow-2xs">
                    <Zap className="w-3 h-3 text-[#f03e00] shrink-0" />
                    <span>{item.savingMetric}</span>
                  </div>

                  {/* Review Text */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                    "{item.review}"
                  </p>
                </div>

                {/* Author Info Footer */}
                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#f03e00] border border-orange-200 flex items-center justify-center font-bold shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-[#f03e00] font-bold">{item.business}</p>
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