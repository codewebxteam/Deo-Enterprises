"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ArrowRight,
  Clock,
  Flame,
  Factory,
  Building2,
  ExternalLink,
  ChevronRight,
  Zap,
  Leaf,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_DETAILS, BURNER_MODELS } from "@/lib/data";

interface FooterProps {
  onOpenEnquiry?: (productName?: string) => void;
}

export default function Footer({ onOpenEnquiry }: FooterProps) {
  const handleProductClick = (e: React.MouseEvent, productName: string) => {
    if (onOpenEnquiry) {
      e.preventDefault();
      onOpenEnquiry(productName);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 text-xs sm:text-sm border-t-2 border-slate-800 relative overflow-hidden">
      
      {/* ======================================================== */}
      {/* 1. TOP INTERACTIVE CTA STRIP (CLAYTACTILE EXECUTIVE BAR) */}
      {/* ======================================================== */}
      <div className="border-b border-slate-800 bg-[#0d1527] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 relative">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left relative z-10">
          
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-amber-400 text-[11px] font-mono font-bold">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>DIRECT FACTORY SAVINGS GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-white tracking-tight leading-snug">
              Ready to cut commercial fuel expenses by{" "}
              <span className="text-[#fd7b02]">40% to 50%</span>?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm font-medium">
              Switch from expensive LPG cylinders and coal bhattis to ONE FLAME automated biomass systems with guaranteed daily fuel supply from our Rudrapur plant.
            </p>
          </div>

          {/* Action Button Group */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto shrink-0">
            {/* Direct Phone Call */}
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="clay-btn-white flex-1 sm:flex-initial px-5 py-3 font-mono font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm text-slate-900 shadow-sm"
              title="Direct Call Factory"
            >
              <Phone className="w-4 h-4 text-[#f03e00] shrink-0" />
              <span>Call: {COMPANY_DETAILS.phone}</span>
            </a>

            {/* Direct WhatsApp Chat */}
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I want quotation and live demo discussion for Biomass Pellet Burner & Fuel.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn-green flex-1 sm:flex-initial px-5 py-3 font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm text-white shadow-md shadow-emerald-950/40"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp Us</span>
            </a>

            {/* Direct Quote Modal Trigger */}
            <button
              type="button"
              onClick={() => onOpenEnquiry?.()}
              className="clay-btn-orange w-full sm:w-auto px-6 py-3 font-black flex items-center justify-center gap-2 transition text-xs sm:text-sm text-white shadow-md cursor-pointer"
            >
              <span>Get Free Quotation</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. MAIN 4-COLUMN COMPREHENSIVE FOOTER DIRECTORY           */}
      {/* ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* ---------------------------------------------------- */}
          {/* COLUMN 1: CORPORATE IDENTITY & DUAL HIERARCHY (4 COLS)*/}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-4 space-y-4 text-left">
            
            {/* Brand Logo Header */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-2xl bg-white clay-pill shadow-xs shrink-0">
                <img
                  src="/images/oneflame-icon.png"
                  alt="ONE FLAME Official Logo"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black tracking-wide block leading-none font-display">
                  <span className="text-[#55b425]">ONE</span> <span className="text-[#fd7b02]">FLAME</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  Bio Energy Solutions
                </span>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm font-normal">
              <strong>Deo Enterprises</strong> के रुद्रपुर प्लांट से उच्च-गुणवत्ता बायोमास पेलेट्स और <strong>One Flame</strong> के मोहाद्दीपुर ऑफिस से ऑटोमैटिक बर्नर भट्टियों का संपूर्ण समाधान। पूर्वांचल के हलवाईयों व नमकीन निर्माताओं के लिए 50% मासिक ईंधन बचत।
            </p>

            {/* Dual Entity Recognition Card */}
            <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700/80 space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                <div className="flex items-center gap-2">
                  <Factory className="w-4 h-4 text-[#55b425]" />
                  <span className="font-extrabold text-white">DEO ENTERPRISES</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">
                  Parent Company
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Biomass Pellet Manufacturing Plant • Kushmahi, Rudrapur
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-slate-700/60">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#fd7b02]" />
                  <span className="font-extrabold text-white">ONE FLAME</span>
                </div>
                <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">
                  Cleantech Brand
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Brand Operations &amp; Customer Support • V.K. Tower, Mohaddipur
              </p>
            </div>

            {/* Founder Quote & About Page Link */}
            <div className="pt-1 flex items-center justify-between text-xs">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-white font-bold transition group"
              >
                <span>Founder's Story &amp; Plant Tour (Brijbhushan Singh)</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </Link>
            </div>

          </div>

          {/* ---------------------------------------------------- */}
          {/* COLUMN 2: QUICK EXPLORE LINKS (ACTIVE ANCHORS) (2 COLS)*/}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-2 space-y-3.5 text-left">
            <h4 className="text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Flame className="w-3.5 h-3.5 text-[#fd7b02]" />
              <span>Quick Links</span>
            </h4>
            
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li>
                <Link href="/" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span className="text-amber-300 font-bold">About Us &amp; Plant</span>
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Burners &amp; Pellets</span>
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Savings Calculator</span>
                </Link>
              </li>
              <li>
                <Link href="/#comparison" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>LPG vs Pellet Audit</span>
                </Link>
              </li>
              <li>
                <Link href="/#applications" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Applications (Halwai/Bhatti)</span>
                </Link>
              </li>
              <li>
                <Link href="/#raw-materials" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>12 Certified Raw Materials</span>
                </Link>
              </li>
              <li>
                <Link href="/#locations" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Operating &amp; Plant Hubs</span>
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Customer Reviews</span>
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition">
                  <ChevronRight className="w-3 h-3 text-[#fd7b02]" />
                  <span>Contact Factory</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* ---------------------------------------------------- */}
          {/* COLUMN 3: OUR PRODUCTS (ACTIVE ENQUIRY CLICKS) (3 COLS)*/}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-3.5 text-left">
            <h4 className="text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Leaf className="w-3.5 h-3.5 text-[#55b425]" />
              <span>Burner &amp; Fuel Range</span>
            </h4>

            <p className="text-[11px] text-slate-400">
              Click any model to request an instant factory quotation or schedule a live kitchen test:
            </p>
            
            <div className="space-y-2">
              {/* Pellet Burner BRV30-1 */}
              <Link
                href="/#products"
                onClick={(e) => handleProductClick(e, "Industrial Pellet Burner BRV30-1")}
                className="group p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-orange-500/50 block transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-amber-300 transition">
                    BRV30-1 Kcal
                  </span>
                  <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-950/60 px-1.5 py-0.5 rounded border border-orange-800/40">
                    Quote
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Single Bhatti • Namkeen &amp; Halwai Units
                </p>
              </Link>

              {/* Pellet Burner BRV50-1 */}
              <Link
                href="/#products"
                onClick={(e) => handleProductClick(e, "High-Heat Pellet Burner BRV50-1")}
                className="group p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-orange-500/50 block transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-amber-300 transition">
                    BRV50-1 Kcal
                  </span>
                  <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-950/60 px-1.5 py-0.5 rounded border border-orange-800/40">
                    Quote
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Industrial Workhorse • Large Bakeries &amp; Ovens
                </p>
              </Link>

              {/* Pellet Burner BRV50-2 */}
              <Link
                href="/#products"
                onClick={(e) => handleProductClick(e, "Heavy Industrial Pellet Burner BRV50-2")}
                className="group p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-orange-500/50 block transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-amber-300 transition">
                    BRV50-2 Kcal
                  </span>
                  <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-950/60 px-1.5 py-0.5 rounded border border-orange-800/40">
                    Quote
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  2,00,000 Kcal Output • Commercial Boilers &amp; Plants
                </p>
              </Link>

              {/* Standardized Biomass Pellets */}
              <Link
                href="/#products"
                onClick={(e) => handleProductClick(e, "Biomass Pellets (Standardized 8mm-10mm)")}
                className="group p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 block transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-emerald-300 transition">
                    Standardized 8mm–10mm Pellets
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">
                    Supply
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  High Calorific • &lt;1% Ash • 50 kg Bag &amp; Bulk
                </p>
              </Link>
            </div>
          </div>

          {/* ---------------------------------------------------- */}
          {/* COLUMN 4: VERIFIED HUBS & REAL CONTACT CLICKS (3 COLS)*/}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-3.5 text-left">
            <h4 className="text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <MapPin className="w-3.5 h-3.5 text-[#fd7b02]" />
              <span>Contact &amp; Plant Locations</span>
            </h4>

            {/* Direct Contact Numbers & Email */}
            <div className="space-y-2.5 text-xs">
              
              {/* Phone Line */}
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#fd7b02] shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Customer Support Line</span>
                    <a
                      href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                      className="font-mono font-extrabold text-white hover:text-amber-300 transition text-sm"
                    >
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                  className="px-2 py-1 rounded-md bg-slate-700 hover:bg-[#fd7b02] text-white text-[10px] font-bold transition"
                >
                  Call
                </a>
              </div>

              {/* Email Line */}
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div className="truncate">
                    <span className="text-[10px] text-slate-400 block font-medium">Official Quotation Email</span>
                    <a
                      href={`mailto:${COMPANY_DETAILS.email}`}
                      className="text-white hover:text-emerald-300 transition text-xs font-medium truncate block"
                    >
                      {COMPANY_DETAILS.email}
                    </a>
                  </div>
                </div>
                <a
                  href={`mailto:${COMPANY_DETAILS.email}`}
                  className="px-2 py-1 rounded-md bg-slate-700 hover:bg-[#55b425] text-white text-[10px] font-bold transition shrink-0"
                >
                  Email
                </a>
              </div>

              {/* Location 1: Mohaddipur Operating Office with Google Maps Navigation */}
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-orange-400 font-bold text-xs">
                    <Building2 className="w-3.5 h-3.5 text-[#fd7b02]" />
                    <span>One Flame Operating Hub</span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Ground+Floor+VK+Tower+Mohaddipur+Gorakhpur+273008"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-amber-300 hover:text-white flex items-center gap-0.5 font-bold transition"
                    title="Open in Google Maps"
                  >
                    <span>Maps</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Ground Floor, V.K. Tower, Mohaddipur, Gorakhpur (U.P.) – 273008
                </p>
              </div>

              {/* Location 2: Rudrapur Manufacturing Plant with Google Maps Navigation */}
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                    <Factory className="w-3.5 h-3.5 text-[#55b425]" />
                    <span>Deo Enterprises Pellet Plant</span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Kushmahi+Near+Cement+Factory+Rudrapur+Uttar+Pradesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-emerald-300 hover:text-white flex items-center gap-0.5 font-bold transition"
                    title="Open in Google Maps"
                  >
                    <span>Maps</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Kushmahi (Near Cement Factory), Rudrapur, Uttar Pradesh
                </p>
              </div>

              {/* Official Office Working Hours Badge */}
              <div className="pt-1 flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-[11px] text-slate-300">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Working Hours:</span>
                </div>
                <span className="font-bold text-amber-300 font-mono">Mon – Sat: 9 AM – 7 PM</span>
              </div>

            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* 3. BOTTOM LEGAL & CORPORATE COPYRIGHT STRIP             */}
        {/* ======================================================== */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-[11px] text-center md:text-left">
          
          <div className="space-y-0.5">
            <p>
              © 2026 <strong>ONE FLAME BIO ENERGY</strong> • Commercial Cleantech Brand of <strong>DEO ENTERPRISES</strong>. All Rights Reserved.
            </p>
            <p className="text-slate-500">
              Founder &amp; Managing Director: <strong>Brijbhushan Singh</strong> • 100% In-House Biomass Pelletization &amp; Burner Engineering.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
            <Link href="/about" className="hover:text-white transition">
              About Deo Enterprises &amp; One Flame
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="/#products" className="hover:text-white transition">
              Products
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="/#calculator" className="hover:text-white transition">
              Savings Calculator
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="/#contact" className="hover:text-white transition">
              Contact Factory
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
