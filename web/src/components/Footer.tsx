import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight, ShieldCheck, Flame } from "lucide-react";
import { COMPANY_DETAILS, BURNER_MODELS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#060b17] text-slate-300 text-xs sm:text-sm border-t-2 border-slate-800">
      {/* Top Banner Callout - Slim & Compact */}
      <div className="border-b-2 border-slate-800 bg-gradient-to-r from-[#030712] via-[#0d162b] to-[#030712] py-3.5 sm:py-5 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-center md:text-left">
          <div className="space-y-0.5">
            <h3 className="text-base sm:text-xl font-black text-white">
              Ready to cut commercial fuel expenses by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b]">40% to 50%</span>?
            </h3>
            <p className="text-slate-300 text-[11px] sm:text-xs">
              Switch from high-cost LPG & coal to ONE FLAME automated biomass pellet systems.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 w-full md:w-auto shrink-0">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="flex-1 md:flex-initial px-4 py-2 rounded-full bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-black flex items-center justify-center gap-1.5 transition text-xs active:scale-95 shadow-md shadow-orange-500/25"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>Call Factory</span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial px-4 py-2 rounded-full bg-[#080d1a] hover:bg-[#121c38] text-orange-400 border-2 border-slate-800 font-bold flex items-center justify-center gap-1.5 transition text-xs active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content - Compact 2-column mobile layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-8">
          
          {/* Brand Column (Span 2 on Desktop) */}
          <div className="lg:col-span-2 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/oneflame-icon.png"
                alt="ONE FLAME"
                className="h-8 sm:h-10 w-auto object-contain"
              />
              <div>
                <span className="text-base sm:text-lg font-black text-white tracking-wide block leading-none font-display">
                  ONE <span className="bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] bg-clip-text text-transparent">FLAME</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold">Bio Energy Solutions</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Biomass energy & automatic pellet burner manufacturing plant in Gorakhpur, UP. 100% clean burning ecosystems.
            </p>
            <div className="hidden sm:block text-[11px] text-slate-400 space-y-0.5 pt-1">
              <span className="text-[#ff5500] font-bold block">The Complete Biomass Ecosystem:</span>
              <span>Burner Manufacturing + Doorstep Fuel Supply + Factory Support</span>
            </div>
          </div>

          {/* Quick Links & Products Side-by-Side in 2 Columns on Mobile! */}
          <div className="grid grid-cols-2 gap-4 lg:contents">
            
            {/* Quick Links */}
            <div className="space-y-2">
              <h4 className="text-[#ff5500] font-bold text-xs sm:text-sm uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><Link href="/#about" className="hover:text-[#ff5500] transition">About Us</Link></li>
                <li><Link href="/#products" className="hover:text-[#ff5500] transition">Our Products</Link></li>
                <li><Link href="/#technology" className="hover:text-[#ff5500] transition">Technology</Link></li>
                <li><Link href="/#comparison" className="hover:text-[#ff5500] transition">Fuel Comparison</Link></li>
                <li><Link href="/#calculator" className="hover:text-[#ff5500] transition">Savings Calc</Link></li>
                <li><Link href="/#applications" className="hover:text-[#ff5500] transition">Applications</Link></li>
              </ul>
            </div>

            {/* Our Products */}
            <div className="space-y-2">
              <h4 className="text-[#ff5500] font-bold text-xs sm:text-sm uppercase tracking-wider">
                Our Products
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><Link href="/#products" className="hover:text-[#ff5500] transition">Biomass Pellets</Link></li>
                <li><Link href="/#products" className="hover:text-[#ff5500] transition">Auto Burners</Link></li>
                {BURNER_MODELS.map((b) => (
                  <li key={b.id}>
                    <Link href="/#products" className="hover:text-[#ff5500] transition flex items-center gap-1">
                      <span>{b.modelCode}</span>
                    </Link>
                  </li>
                ))}
                <li><Link href="/#products" className="hover:text-[#ff5500] transition">Bulk Fuel Supply</Link></li>
              </ul>
            </div>

          </div>

          {/* Contact Us Column */}
          <div className="space-y-2 pt-2 md:pt-0 border-t border-slate-800 md:border-t-0">
            <h4 className="text-[#ff5500] font-bold text-xs sm:text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#ff5500] shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="hover:text-white transition font-mono font-bold text-slate-200">
                  {COMPANY_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#ff5500] shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-white transition truncate">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#ff5500] shrink-0 mt-0.5" />
                <span className="leading-tight text-[11px]">
                  Baikunthpur, Gorakhpur (U.P.) – 273202
                </span>
              </div>
              <div className="pt-1">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-[#ff5500] transition bg-[#0c1427] border border-slate-800 px-2.5 py-1 rounded-lg"
                >
                  <ShieldCheck className="w-3 h-3 text-[#ff5500]" />
                  <span>Admin Panel</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright - Slim & Compact */}
        <div className="mt-5 pt-3.5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-1.5 text-center sm:text-left">
          <p>© 2026 ONE FLAME. All Rights Reserved.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="text-[#ff5500] font-medium">Made in Gorakhpur, UP</span>
            <span>•</span>
            <span className="text-emerald-400 font-medium">Clean Bio Energy India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
