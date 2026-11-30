"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import CorporateLocationsSection from "@/components/CorporateLocationsSection";
import EnquirySection from "@/components/EnquirySection";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import MobileBottomBar from "@/components/MobileBottomBar";

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenEnquiry = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col pb-16 lg:pb-0">
      {/* Navigation */}
      <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

      <main className="flex-grow">
        {/* Full About Section: Deo Enterprises & One Flame Equal Priority + Director Vision */}
        <AboutSection />

        {/* Corporate Dual-Hub: Brand Operating Office & Pellet Manufacturing Plant */}
        <CorporateLocationsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Contact & Enquiry */}
        <EnquirySection initialProduct={prefilledProduct} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Floating Action Bar */}
      <MobileBottomBar onOpenEnquiry={() => handleOpenEnquiry()} />

      {/* Quick Quotation Popup Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productPrefill={prefilledProduct}
      />
    </div>
  );
}
