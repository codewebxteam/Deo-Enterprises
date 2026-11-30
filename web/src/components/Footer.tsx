"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight, ShieldCheck, Flame } from "lucide-react";
import { COMPANY_DETAILS, BURNER_MODELS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-slate-100 text-slate-700 text-xs sm:text-sm border-t-2 border-slate-200">
      {/* Top Banner Callout in 3D Clay Surface */}
      <div className="border-b-2 border-slate-200 bg-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-2xl font-black text-slate-950">
              Ready to cut commercial fuel expenses by <span className="text-[#f03e00]">40% to 50%</span>?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              Switch from high-cost LPG & coal to ONE FLAME automated biomass pellet systems.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="clay-btn-orange flex-1 md:flex-initial px-6 py-3 font-black flex items-center justify-center gap-2 transition text-xs sm:text-sm shadow-md"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call Factory</span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn-green flex-1 md:flex-initial px-6 py-3 font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm shadow-md"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column (Span 2 on Desktop) */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-2xl bg-white clay-pill shadow-xs">
                <img
                  src="/images/oneflame-icon.png"
                  alt="ONE FLAME"
                  className="h-8 sm:h-10 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-black tracking-wide block leading-none font-display">
                  <span className="text-[#027318]">ONE</span> <span className="text-[#f03e00]">FLAME</span>
                </span>
                <span className="text-[10px] text-[#027318] font-bold">Bio Energy Solutions</span>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed text-xs max-w-sm">
              Biomass energy & automatic pellet burner manufacturing plant in Gorakhpur, UP. 100% clean burning renewable energy ecosystems.
            </p>
            <div className="text-[11px] text-slate-600 space-y-0.5 pt-1">
              <span className="text-[#f03e00] font-bold block">The Complete Biomass Ecosystem:</span>
              <span>Burner Manufacturing + Doorstep Fuel Supply + Factory Support</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[#f03e00] font-bold text-xs sm:text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><Link href="/about" className="hover:text-[#f03e00] transition">About Us (Company Story)</Link></li>
              <li><Link href="/#products" className="hover:text-[#f03e00] transition">Our Products</Link></li>
              <li><Link href="/#comparison" className="hover:text-[#f03e00] transition">Fuel Comparison</Link></li>
              <li><Link href="/#calculator" className="hover:text-[#f03e00] transition">Savings Calculator</Link></li>
              <li><Link href="/#applications" className="hover:text-[#f03e00] transition">Applications</Link></li>
            </ul>
          </div>

          {/* Our Products */}
          <div className="space-y-3">
            <h4 className="text-[#027318] font-bold text-xs sm:text-sm uppercase tracking-wider">
              Our Products
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><Link href="/#products" className="hover:text-[#027318] transition">Biomass Pellets</Link></li>
              <li><Link href="/#products" className="hover:text-[#027318] transition">Auto Burners</Link></li>
              {BURNER_MODELS.map((b) => (
                <li key={b.id}>
                  <Link href="/#products" className="hover:text-[#027318] transition flex items-center gap-1">
                    <span>{b.modelCode}</span>
                  </Link>
                </li>
              ))}
              <li><Link href="/#products" className="hover:text-[#027318] transition">Bulk Fuel Supply</Link></li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="space-y-3">
            <h4 className="text-[#f03e00] font-bold text-xs sm:text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="hover:text-[#f03e00] transition font-mono font-bold text-slate-900">
                  {COMPANY_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-[#f03e00] transition truncate">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
              <div className="flex items-start gap-2 text-[11px] text-slate-600 space-y-1">
                <MapPin className="w-3.5 h-3.5 text-[#f03e00] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>
                    <strong className="text-slate-800">Brand Operations:</strong> Ground Floor, V.K. Tower, Mohaddipur, Gorakhpur
                  </p>
                  <p>
                    <strong className="text-slate-800">Pellet Plant:</strong> Kushmahi, Near Cement Factory, Rudrapur (Deo Enterprises)
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/admin"
                  className="clay-btn-white inline-flex items-center gap-1.5 text-[11px] text-slate-800 hover:text-[#f03e00] px-3.5 py-1.5 font-bold"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#027318]" />
                  <span>Admin Panel</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 pt-4 border-t-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-500 text-[11px]">
          <div>
            © 2026 <strong>ONE FLAME BIO ENERGY</strong> • Commercial Brand of <strong>DEO ENTERPRISES</strong>. All Rights Reserved.
          </div>
          <div>
            Operating Office: Mohaddipur, Gorakhpur • Manufacturing Plant: Rudrapur (U.P.)
          </div>
        </div>
      </div>
    </footer>
  );
}