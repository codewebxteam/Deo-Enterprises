"use client";

import React from "react";
import { Phone, MessageSquare, ArrowRight } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

interface MobileBottomBarProps {
  onOpenEnquiry?: () => void;
}

export default function MobileBottomBar({ onOpenEnquiry }: MobileBottomBarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl border-t-2 border-slate-200 px-3 py-2 shadow-2xl safe-area-pb">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        
        {/* Quick Phone Call Button */}
        <a
          href={`tel:${COMPANY_DETAILS.phoneRaw}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-200 text-slate-900 font-bold text-xs transition active:scale-95 text-center shadow-2xs"
        >
          <Phone className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
          <span>Call Factory</span>
        </a>

        {/* Quick WhatsApp Chat Button */}
        <a
          href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I need quotation for Biomass Burner & Fuel.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#25D366] hover:bg-[#1fb355] text-white font-bold text-xs transition shadow-md shadow-[#25D366]/20 active:scale-95 text-center"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        {/* Get Quotation Primary Action */}
        <button
          onClick={onOpenEnquiry}
          className="flex-[1.2] flex items-center justify-center gap-1 py-2.5 px-2.5 rounded-xl bg-gradient-to-r from-[#f03e00] to-[#fd7b02] text-white font-black text-xs transition shadow-md shadow-orange-500/25 active:scale-95 text-center cursor-pointer"
        >
          <span>Get Quote</span>
          <ArrowRight className="w-3 h-3 shrink-0" />
        </button>

      </div>
    </div>
  );
}