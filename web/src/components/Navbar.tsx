"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, ArrowRight, Menu, X, MessageSquare, ChevronRight, MapPin, Flame } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface NavbarProps {
  onOpenEnquiry?: () => void;
}

export default function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on ESC or window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Products", href: "/#products" },
    { label: "Technology", href: "/#technology" },
    { label: "Savings", href: "/#comparison" },
    { label: "Applications", href: "/#applications" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-slate-200 transition-all shadow-xs">
      {/* 1. TOP MICRO ANNOUNCEMENT BAR (Clean Light) */}
      <div className="bg-slate-50 border-b border-slate-200 py-0.5 sm:py-1 px-3 sm:px-8 text-[9px] sm:text-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          
          <div className="flex items-center gap-2 text-slate-700 truncate">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#fd7b02] animate-pulse shrink-0"></span>
            <span className="truncate font-medium">
              <span className="hidden sm:inline">Direct Manufacturing Plant • </span>Baikunthpur, Gorakhpur (U.P.)
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-slate-700">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="hover:text-[#f03e00] font-semibold flex items-center gap-1.5 transition text-slate-800"
            >
              <Phone className="w-3 h-3 text-[#f03e00]" />
              <span className="font-mono">{COMPANY_DETAILS.phone}</span>
            </a>
          </div>

        </div>
      </div>

      {/* 2. MAIN HEADER NAVIGATION BAR (Ultra-slim in phone view: h-12 sm:h-16 lg:h-20) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 sm:h-16 lg:h-20">
          
          {/* One Flame Logo Brand in Exact Logo Colors */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="relative p-1.5 rounded-2xl bg-white clay-pill group-hover:scale-105 transition-all">
              <img
                src="/images/oneflame-icon.png"
                alt="ONE FLAME"
                className="h-7 sm:h-9 lg:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-base sm:text-xl lg:text-2xl font-display font-black tracking-tight text-[#027318] leading-none">
                  One
                </span>
                <span className="text-base sm:text-xl lg:text-2xl font-display font-black tracking-tight text-[#f03e00] leading-none">
                  Flame
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-wider text-[#027318] uppercase mt-0.5 hidden sm:inline">
                Bio Energy Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Center Links (Tactile Clay Inset Style) */}
          <nav className="hidden lg:flex items-center gap-1 p-1.5 clay-inset text-sm font-semibold text-slate-700">
            <Link
              href="/"
              className="clay-btn-orange px-4 py-1.5 text-xs font-black shadow-sm"
            >
              Home
            </Link>
            <Link href="/#about" className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700 font-bold text-xs">
              About
            </Link>
            <Link href="/#products" className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700 font-bold text-xs">
              Products
            </Link>
            <Link href="/#technology" className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700 font-bold text-xs">
              Technology
            </Link>
            <Link href="/#comparison" className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700 font-bold text-xs">
              Savings
            </Link>
            <Link href="/#applications" className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700 font-bold text-xs">
              Applications
            </Link>
            <Link href="/#contact" className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700 font-bold text-xs">
              Contact
            </Link>
          </nav>

          {/* Desktop Right Action CTAs in Clay Style */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="clay-btn-white flex items-center gap-2 px-4 py-2 text-xs text-slate-800 font-mono font-bold"
            >
              <span className="w-2 h-2 rounded-full bg-[#f03e00] animate-pulse"></span>
              <span>{COMPANY_DETAILS.phone}</span>
            </a>

            <button
              onClick={onOpenEnquiry}
              className="clay-btn-orange inline-flex items-center gap-2 px-5 py-2.5 font-black text-xs sm:text-sm cursor-pointer"
            >
              <span>Get Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Right Controls: Hamburger Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="clay-btn-white p-2 text-slate-900 hover:text-[#f03e00] active:scale-95 transition cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#f03e00]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* 3. MOBILE FULL-SCREEN SLIDE DRAWER & BACKDROP (Light Theme) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[68px] sm:top-[86px] z-50 lg:hidden flex flex-col bg-white border-t-2 border-slate-200 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200 shadow-2xl">
          <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
            
            {/* Navigation Links with Icons */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500 px-3 block mb-1.5">
                Navigation Menu
              </span>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 border-2 border-slate-200 hover:border-[#fd7b02] text-slate-800 hover:text-[#f03e00] font-bold text-sm transition active:scale-[0.99]"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}
            </div>

            {/* Quick Mobile Action Buttons */}
            <div className="pt-3 border-t-2 border-slate-200 space-y-2.5">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500 px-1 block">
                Instant Factory Contact
              </span>

              {/* Direct WhatsApp Chat */}
              <a
                href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I want quotation for Biomass Pellet Burner & Fuel.")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb355] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#25D366]/20 transition active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </a>

              {/* Direct Phone Call */}
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-200 text-slate-900 font-bold text-xs sm:text-sm transition active:scale-95"
              >
                <Phone className="w-4 h-4 text-[#f03e00]" />
                <span className="font-mono">Call: {COMPANY_DETAILS.phone}</span>
              </a>

              {/* Get Quotation Primary CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry?.();
                }}
                className="flex items-center justify-center gap-1.5 w-full py-3 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-black text-xs sm:text-sm shadow-md shadow-orange-500/25 transition active:scale-95 cursor-pointer"
              >
                <span>Request Custom Quotation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Plant Location Mini Badge */}
              <div className="pt-2 flex items-center justify-center gap-2 text-slate-600 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-[#f03e00]" />
                <span>Baikunthpur, Gorakhpur (U.P.) • 273202</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
