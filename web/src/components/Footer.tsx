import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight, ShieldCheck, Heart } from "lucide-react";
import { COMPANY_DETAILS, BURNER_MODELS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#0a1128] text-slate-300 text-sm border-t-2 border-[#1e2f5b]">
      {/* Top Banner Callout */}
      <div className="border-b-2 border-[#1e2f5b] bg-gradient-to-r from-[#070c1e] via-[#0f1c3f] to-[#070c1e] py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left space-y-1.5">
            <h3 className="text-lg sm:text-2xl font-black text-white">
              Ready to cut your commercial fuel expenses by <span className="text-[#74bf1a]">40% to 50%</span>?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Switch from polluting coal and expensive commercial LPG to Deo Enterprise automatic biomass pellet systems.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="px-5 py-3 rounded-full bg-[#74bf1a] hover:bg-[#64a914] text-slate-950 font-black flex items-center justify-center gap-2 transition shadow-lg shadow-[#74bf1a]/25 text-xs sm:text-sm active:scale-95"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call: {COMPANY_DETAILS.phone}</span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-[#0f1c3f] hover:bg-[#172b5c] text-[#74bf1a] border-2 border-[#1e2f5b] font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm active:scale-95"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          
          {/* Brand info with logo.png */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="DEO ENTERPRISE"
                className="h-11 sm:h-12 w-auto object-contain rounded-md"
              />
              <div>
                <span className="text-lg sm:text-xl font-black text-white tracking-wide block">
                  DEO <span className="text-[#74bf1a]">ENTERPRISE</span>
                </span>
                <span className="text-xs text-[#74bf1a] font-semibold">Green Energy, Better Tomorrow.</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs sm:text-sm pr-0 sm:pr-4">
              Leading biomass energy and automatic pellet burner manufacturing enterprise based in Gorakhpur, Uttar Pradesh. Transforming agricultural residues into high-density solid clean fuel and complete automated burning ecosystems.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="text-[#74bf1a] font-bold">The Complete Biomass Ecosystem:</p>
              <p>Stove Manufacturing + Fuel Supply + Reordering + Dedicated Factory Service</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><Link href="/#about" className="hover:text-[#74bf1a] transition">About Us</Link></li>
              <li><Link href="/#products" className="hover:text-[#74bf1a] transition">Our Products</Link></li>
              <li><Link href="/#technology" className="hover:text-[#74bf1a] transition">Burner Technology</Link></li>
              <li><Link href="/#comparison" className="hover:text-[#74bf1a] transition">Fuel Comparison</Link></li>
              <li><Link href="/#calculator" className="hover:text-[#74bf1a] transition">Savings Calculator</Link></li>
              <li><Link href="/#applications" className="hover:text-[#74bf1a] transition">Our Applications</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm sm:text-base">Our Products</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><Link href="/#products" className="hover:text-[#74bf1a] transition">Biomass Pellets (Fuel)</Link></li>
              <li><Link href="/#products" className="hover:text-[#74bf1a] transition">Biomass Pellet Burners</Link></li>
              {BURNER_MODELS.map((b) => (
                <li key={b.id}>
                  <Link href="/#products" className="hover:text-[#74bf1a] transition flex items-center gap-1 group">
                    <span>{b.modelCode}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition text-[#74bf1a]" />
                  </Link>
                </li>
              ))}
              <li><Link href="/#products" className="hover:text-[#74bf1a] transition">Industrial Bulk Solutions</Link></li>
            </ul>
          </div>

          {/* Factory Contact */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm sm:text-base">Contact Us</h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="hover:text-white transition font-mono font-bold text-slate-200">
                  {COMPANY_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#74bf1a] shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-white transition">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#74bf1a] shrink-0 mt-0.5" />
                <span>
                  Baikunthpur, Gorakhpur (U.P.) – 273202
                </span>
              </div>
              <div className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#74bf1a] transition bg-[#0f1c3f] border-2 border-[#1e2f5b] px-3 py-1.5 rounded-lg"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#74bf1a]" />
                  <span>Admin Management Panel</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 sm:mt-10 pt-6 border-t-2 border-[#1e2f5b] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center sm:text-left">
          <p>© 2026 DEO ENTERPRISE. All Rights Reserved. Gorakhpur, Uttar Pradesh.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-[#74bf1a] font-semibold flex items-center gap-1">
              <span>Made in Gorakhpur, Uttar Pradesh</span>
            </span>
            <span>•</span>
            <span>100% Green Energy Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
