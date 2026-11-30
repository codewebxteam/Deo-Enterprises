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
      <div className="max-w-md mx-auto flex items-center justify-between gap-2.5">
        
        {/* Quick Phone Call Button */}
        <a
          href={`tel:${COMPANY_DETAILS.phoneRaw}`}
          className="clay-btn-white flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 font-bold text-xs text-center shadow-xs"
        >
          <Phone className="w-3.5 h-3.5 text-[#f03e00] shrink-0" />
          <span>Call</span>
        </a>

        {/* Quick WhatsApp Chat Button */}
        <a
          href={`https://wa.me/${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent("Hello ONE FLAME, I need quotation for Biomass Burner & Fuel.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="clay-btn-green flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 font-bold text-xs text-center shadow-md"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        {/* Get Quotation Primary Action */}
        <button
          onClick={onOpenEnquiry}
          className="clay-btn-orange flex-[1.2] flex items-center justify-center gap-1 py-2.5 px-3 font-black text-xs text-center cursor-pointer shadow-md"
        >
          <span>Get Quote</span>
          <ArrowRight className="w-3 h-3 shrink-0" />
        </button>

      </div>
    </div>
  );
}