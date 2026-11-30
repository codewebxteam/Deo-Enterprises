"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  Phone,
  ArrowRight,
  Menu,
  X,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  MapPin,
  Flame,
  Leaf,
  Info,
  PhoneCall,
  Factory
} from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface NavbarProps {
  onOpenEnquiry?: () => void;
}

export default function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
    { label: "Products & Burners", href: "/#products" },
    { label: "Savings Calculator", href: "/#calculator" },
    { label: "Fuel Comparison", href: "/#comparison" },
    { label: "Industry Applications", href: "/#applications" },
    { label: "Raw Materials", href: "/#raw-materials" },
    { label: "About Us (Company & MD)", href: "/about" },
    { label: "Operating Hub & Plant", href: "/#locations" },
    { label: "Contact Us", href: "/#contact" },
  ];

  const dropdownItems = [
    {
      label: "Raw Materials",
      desc: "12 Certified agri-residues",
      href: "/#raw-materials",
      icon: Leaf,
    },
    {
      label: "About Us & Plant",
      desc: "Deo Enterprises & One Flame",
      href: "/about",
      icon: Info,
    },
    {
      label: "Contact Factory",
      desc: "Direct support & plant visit",
      href: "/#contact",
      icon: PhoneCall,
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-slate-200 transition-all shadow-xs">
      
      {/* 1. TOP MICRO ANNOUNCEMENT BAR (Clean & Compact) */}
      <div className="bg-slate-50 border-b border-slate-200 py-1 px-3 sm:px-8 text-[10px] sm:text-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          
          <div className="flex items-center gap-2 text-slate-700 truncate">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#f03e00] animate-pulse shrink-0" />
            <span className="truncate font-medium">
              <span className="hidden sm:inline">Brand Office: Mohaddipur, Gorakhpur • </span>Plant: Kushmahi, Rudrapur (Deo Enterprises)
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

      {/* 2. MAIN HEADER NAVIGATION BAR (Responsive on all screen sizes) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18">
          
          {/* One Flame Logo Brand */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <div className="relative p-1 rounded-2xl bg-white clay-pill group-hover:scale-105 transition-all">
              <img
                src="/images/oneflame-icon.png"
                alt="ONE FLAME"
                className="h-7 sm:h-8 lg:h-9 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-base sm:text-lg lg:text-xl font-display font-black tracking-tight text-[#027318] leading-none">
                  One
                </span>
                <span className="text-base sm:text-lg lg:text-xl font-display font-black tracking-tight text-[#f03e00] leading-none">
                  Flame
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-wider text-[#027318] uppercase mt-0.5 hidden sm:inline leading-none">
                Bio Energy Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Center Links: Compact 3 Primary Links + 1 "More" Dropdown */}
          <nav className="hidden lg:flex items-center gap-1 p-1 clay-inset text-xs font-bold text-slate-700">
            <Link
              href="/#products"
              className="px-3.5 py-1.5 rounded-full hover:text-[#027318] hover:bg-white transition text-slate-700"
            >
              Products
            </Link>

            <Link
              href="/#comparison"
              className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700"
            >
              Savings
            </Link>

            <Link
              href="/#applications"
              className="px-3.5 py-1.5 rounded-full hover:text-[#f03e00] hover:bg-white transition text-slate-700"
            >
              Applications
            </Link>

            {/* "More" Tactile Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`px-3 py-1.5 rounded-full flex items-center gap-1 transition cursor-pointer ${
                  dropdownOpen
                    ? "bg-white text-[#f03e00] shadow-2xs"
                    : "text-slate-700 hover:text-slate-950 hover:bg-white/70"
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-[#f03e00]" : "text-slate-400"
                  }`}
                />
              </button>

              {/* Dropdown Menu Box */}
              {dropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 w-64 clay-card p-2 bg-white shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="space-y-0.5">
                    {dropdownItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-200 text-[#f03e00] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 group-hover:text-[#f03e00] transition">
                              {item.label}
                            </div>
                            <div className="text-[10px] text-slate-500 font-medium">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Phone button visible only on wide screens (>= 1280px) to prevent crowded navbars */}
            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="hidden xl:flex clay-btn-white items-center gap-1.5 px-3 py-2 text-xs text-slate-800 font-mono font-bold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#f03e00] animate-pulse" />
              <span>{COMPANY_DETAILS.phone}</span>
            </a>

            {/* Primary Get Quotation CTA */}
            <button
              onClick={onOpenEnquiry}
              className="clay-btn-orange inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 font-black text-xs sm:text-sm cursor-pointer shadow-sm"
            >
              <span>Get Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Right Controls: Quick Quote CTA + Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenEnquiry}
              className="clay-btn-orange sm:hidden px-3 py-1.5 font-black text-[11px] cursor-pointer"
            >
              Quote
            </button>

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

      {/* 3. MOBILE FULL-SCREEN SLIDE DRAWER (Portaled to document.body to avoid header backdrop-filter/z-index clipping) */}
      {mounted && mobileMenuOpen && typeof document !== "undefined" && createPortal(
        <div 
          className="fixed inset-0 z-[9999] lg:hidden flex flex-col bg-white h-[100dvh] w-full overflow-hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          {/* Top Header of the Fullscreen Mobile Drawer */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b-2 border-slate-200 bg-white shrink-0">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <div className="p-1 rounded-xl bg-slate-50 border border-slate-200">
                <img
                  src="/images/oneflame-icon.png"
                  alt="ONE FLAME"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 leading-none">
                  <span className="text-base font-display font-black text-[#027318]">One</span>
                  <span className="text-base font-display font-black text-[#f03e00]">Flame</span>
                </div>
                <span className="text-[9px] font-bold text-[#027318] uppercase tracking-wider mt-0.5">
                  Bio Energy Solutions
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="clay-btn-white p-2 text-slate-800 flex items-center justify-center rounded-xl"
                aria-label="Call Factory"
              >
                <Phone className="w-4 h-4 text-[#f03e00]" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 active:scale-95 transition cursor-pointer"
                aria-label="Close Navigation Menu"
              >
                <X className="w-6 h-6 text-slate-900" />
              </button>
            </div>
          </div>

          {/* Scrollable Navigation Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 overscroll-contain">
            <div className="space-y-1.5">
              <span className="text-[10px] font-black tracking-wider uppercase text-slate-400 px-1 block mb-1">
                Navigation Menu
              </span>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-200/90 text-slate-800 hover:text-[#f03e00] font-bold text-sm transition active:scale-[0.99]"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}
            </div>

            {/* Quick Mobile Action Buttons */}
            <div className="pt-3 border-t-2 border-slate-200 space-y-2.5">
              <span className="text-[10px] font-black tracking-wider uppercase text-slate-400 px-1 block">
                Instant Factory Contact
              </span>

              {/* Request Quotation Primary CTA */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry?.();
                }}
                className="clay-btn-orange flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-black text-sm shadow-md transition active:scale-98 cursor-pointer"
              >
                <span>Request Custom Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* WhatsApp Chat */}
              <a
                href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I want quotation for Biomass Pellet Burner & Fuel.")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-[#25D366] hover:bg-[#1fb355] text-white font-bold text-sm shadow-sm transition active:scale-98"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </a>

              {/* Direct Phone Call */}
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-900 font-bold text-sm transition active:scale-98 shadow-2xs"
              >
                <Phone className="w-4 h-4 text-[#f03e00]" />
                <span className="font-mono">Call: {COMPANY_DETAILS.phone}</span>
              </a>

              {/* Plant & Office Mini Card */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2 text-left">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#f03e00] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">One Flame Operating Office</p>
                    <p className="text-[11px] text-slate-600">Ground Floor, V.K. Tower, Mohaddipur, Gorakhpur</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 pt-1 border-t border-slate-200/80">
                  <Factory className="w-4 h-4 text-[#027318] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Deo Enterprises Pellet Plant</p>
                    <p className="text-[11px] text-slate-600">Kushmahi (Near Cement Factory), Rudrapur</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}

