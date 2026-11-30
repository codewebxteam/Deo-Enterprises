"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import ApplicationsSection from "@/components/ApplicationsSection";
import FuelComparisonSection from "@/components/FuelComparisonSection";
import RawMaterialsSection from "@/components/RawMaterialsSection";
import SavingsCalculator from "@/components/SavingsCalculator";
import EcosystemJourney from "@/components/EcosystemJourney";
import CorporateLocationsSection from "@/components/CorporateLocationsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import EnquirySection from "@/components/EnquirySection";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import MobileBottomBar from "@/components/MobileBottomBar";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenEnquiry = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col pb-16 lg:pb-0">
      {/* Navigation with official logo.png & Deep Navy */}
      <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section with hero.png, "Turning Agricultural Waste Into Powerful Energy" & Badges */}
        <Hero onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* About ONE FLAME - Innovative Biomass Energy Solutions & 4 Highlight Cards */}
        <AboutSection />

        {/* Our Products: Biomass Pellets, Pellet Burners & Why Choose Us Card */}
        <ProductsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Our Applications: Serving Multiple Industries (Namkeen, Catering, Hotels, Bakeries, Boilers) */}
        <ApplicationsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Fuel Comparison: Conventional Fuel ₹250/hr vs Biomass Pellet ₹150/hr with 40-50% Cost Saving */}
        <FuelComparisonSection />

        {/* 12 Raw Materials (Parali, Rice Husk, Sawdust, Bagasse, etc.) */}
        <RawMaterialsSection />

        {/* Interactive ROI & Fuel Savings Calculator */}
        <SavingsCalculator />

        {/* How It Works (4 Simple Steps) & Ready to Go Green Banner */}
        <EcosystemJourney onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Corporate Dual-Hub: One Flame Operating Office & Deo Enterprises Manufacturing Plant */}
        <CorporateLocationsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* What Our Customers Say (Social Proof from Namkeen owner, Chef, Home user) */}
        <TestimonialsSection />

        {/* Contact & Enquiry Form with Direct WhatsApp and Firebase Storage */}
        <EnquirySection initialProduct={prefilledProduct} />
      </main>

      {/* Footer with logo.png, Green Energy Better Tomorrow, Links and Factory Address */}
      <Footer />

      {/* Sticky Mobile Floating Action Bar for Phone View */}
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
