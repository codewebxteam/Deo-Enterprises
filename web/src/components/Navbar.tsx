"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, ArrowRight, Menu, X, ShieldCheck, MessageSquare, ChevronRight, MapPin, Flame } from "lucide-react";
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
    <header className="sticky top-0 z-50 bg-[#060b17]/95 backdrop-blur-xl border-b border-slate-800 transition-all">
      {/* 1. TOP MICRO ANNOUNCEMENT BAR (Slim & neat) */}
      <div className="bg-gradient-to-r from-[#030712] via-[#0d162b] to-[#030712] border-b border-slate-800/80 py-0.5 sm:py-1 px-3 sm:px-8 text-[9px] sm:text-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          
          <div className="flex items-center gap-2 text-slate-300 truncate">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ff5500] animate-pulse shrink-0"></span>
            <span className="truncate text-slate-300 font-medium">
              <span className="hidden sm:inline">Direct Manufacturing Plant • </span>Baikunthpur, Gorakhpur (U.P.)
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-slate-300">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="hover:text-[#ff5500] font-semibold flex items-center gap-1.5 transition text-slate-200"
            >
              <Phone className="w-3 h-3 text-[#ff5500]" />
              <span className="font-mono">{COMPANY_DETAILS.phone}</span>
            </a>
          </div>

        </div>
      </div>

      {/* 2. MAIN HEADER NAVIGATION BAR (Ultra-slim in phone view: h-12 sm:h-16 lg:h-20) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 sm:h-16 lg:h-20">
          
          {/* One Flame Logo Brand */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="relative p-1 rounded-xl bg-white/5 border border-slate-700/60 group-hover:border-[#ff5500]/50 transition-all shadow-xs">
              <img
                src="/images/oneflame-icon.png"
                alt="ONE FLAME"
                className="h-7 sm:h-9 lg:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-sm sm:text-lg lg:text-xl font-display font-extrabold tracking-tight text-white leading-none">
                  ONE
                </span>
                <span className="text-sm sm:text-lg lg:text-xl font-display font-black tracking-tight bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] bg-clip-text text-transparent leading-none">
                  FLAME
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-semibold tracking-wider text-emerald-400 uppercase mt-0.5 hidden sm:inline">
                Bio Energy Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Center Links (Pill Style) */}
          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-slate-900/60 border border-slate-800 backdrop-blur-md text-sm font-medium text-slate-200">
            <Link
              href="/"
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-bold shadow-md shadow-orange-500/25 transition"
            >
              Home
            </Link>
            <Link href="/#about" className="px-3.5 py-1.5 rounded-full hover:text-[#ff5500] hover:bg-white/5 transition text-slate-300">
              About
            </Link>
            <Link href="/#products" className="px-3.5 py-1.5 rounded-full hover:text-[#ff5500] hover:bg-white/5 transition text-slate-300">
              Products
            </Link>
            <Link href="/#technology" className="px-3.5 py-1.5 rounded-full hover:text-[#ff5500] hover:bg-white/5 transition text-slate-300">
              Technology
            </Link>
            <Link href="/#comparison" className="px-3.5 py-1.5 rounded-full hover:text-[#ff5500] hover:bg-white/5 transition text-slate-300">
              Savings
            </Link>
            <Link href="/#applications" className="px-3.5 py-1.5 rounded-full hover:text-[#ff5500] hover:bg-white/5 transition text-slate-300">
              Applications
            </Link>
            <Link href="/#contact" className="px-3.5 py-1.5 rounded-full hover:text-[#ff5500] hover:bg-white/5 transition text-slate-300">
              Contact
            </Link>
          </nav>

          {/* Desktop Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-slate-700 hover:border-[#ff5500]/50 text-xs text-slate-200 transition font-mono font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse"></span>
              <span>{COMPANY_DETAILS.phone}</span>
            </a>

            <button
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] hover:from-[#ea580c] hover:to-[#ff5500] text-white font-black text-xs sm:text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition active:scale-95 cursor-pointer"
            >
              <span>Get Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Right Controls: Hamburger Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg bg-white/5 border border-slate-700 text-white hover:text-[#ff5500] hover:bg-white/10 active:scale-95 transition cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#ff5500]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* 3. MOBILE FULL-SCREEN SLIDE DRAWER & BACKDROP */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[68px] sm:top-[86px] z-50 lg:hidden flex flex-col bg-[#060b17]/98 backdrop-blur-2xl border-t border-slate-800 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
            
            {/* Navigation Links with Icons & Touch Friendly Targets */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 px-3 block mb-1.5">
                Navigation Menu
              </span>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-[#ff5500]/15 border border-slate-800 hover:border-[#ff5500]/40 text-slate-200 hover:text-[#ff5500] font-semibold text-sm transition active:scale-[0.99]"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </Link>
              ))}
            </div>

            {/* Quick Mobile Action Buttons */}
            <div className="pt-3 border-t border-slate-800 space-y-2.5">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 px-1 block">
                Instant Factory Contact
              </span>

              {/* Direct WhatsApp Chat */}
              <a
                href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I want quotation for Biomass Pellet Burner & Fuel.")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#25D366]/20 transition active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </a>

              {/* Direct Phone Call */}
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-slate-700 text-white font-bold text-xs sm:text-sm transition active:scale-95"
              >
                <Phone className="w-4 h-4 text-[#ff5500]" />
                <span className="font-mono">Call: {COMPANY_DETAILS.phone}</span>
              </a>

              {/* Get Quotation Primary CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry?.();
                }}
                className="flex items-center justify-center gap-1.5 w-full py-3 rounded-xl bg-gradient-to-r from-[#ff5500] via-[#ea580c] to-[#f59e0b] text-white font-black text-xs sm:text-sm shadow-lg shadow-orange-500/30 transition active:scale-95 cursor-pointer"
              >
                <span>Request Custom Quotation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Plant Location Mini Badge */}
              <div className="pt-2 flex items-center justify-center gap-2 text-slate-400 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-[#ff5500]" />
                <span>Baikunthpur, Gorakhpur (U.P.) • 273202</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
