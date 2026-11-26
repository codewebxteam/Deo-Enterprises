"use client";

import React from "react";
import { Star, Quote, Building2, ChefHat, Home } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Gupta",
      role: "Namkeen Factory Owner",
      location: "Sahjanwa Industrial Area, Gorakhpur",
      icon: Building2,
      review: "DEO Enterprise ka burner bahut efficient hai aur fuel bhi aasani se mil jata hai. Hamara daily fuel kharcha lagbhag 45% kam ho gaya hai. Business ke liye best investment hai!",
      rating: 5
    },
    {
      name: "Chef Mahesh Kumar",
      role: "Hotel & Banquet Head Chef",
      location: "Deoria Road, Gorakhpur",
      icon: ChefHat,
      review: "Cooking fast hoti hai, oil temperature constant rehta hai aur performance excellent hai. Kitchen me koi dhuan ya kaalikh nahi hoti. Catering aur hotels ke liye highly recommended!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Home & Community Kitchen User",
      location: "Baikunthpur, Gorakhpur",
      icon: Home,
      review: "Mobile app se fuel order karna bahut aasan hai. Ab fuel khatam hone ki koi tension nahi rehti. Doorstep delivery hamesha time par milti hai.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            Real Customer Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            What Our Customers Say
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Trusted by namkeen factories, commercial caterers, hotel chefs, and clean households across Eastern UP.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#74bf1a] hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-2xs hover:shadow-xl group"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                    "{item.review}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-5 mt-5 border-t border-slate-200/80 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0a1128] text-[#74bf1a] flex items-center justify-center font-bold shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {item.role} • <span className="text-slate-700">{item.location}</span>
                    </p>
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
