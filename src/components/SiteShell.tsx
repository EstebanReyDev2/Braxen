"use client";

import React, { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";

import Preloader from "./Preloader";
import Navbar from "./Navbar";
import ContactModal from "./ContactModal";
import FloatingContact from "./FloatingContact";
import StickyCTA from "./StickyCTA";
import SmoothScrollProvider from "./SmoothScrollProvider";

import HeroSection from "./sections/HeroSection";
import ServicesSection from "./sections/ServicesSection";
import ProcessSection from "./sections/ProcessSection";
import PortfolioSection from "./sections/PortfolioSection";
import TrustSection from "./sections/TrustSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import BlogSection from "./sections/BlogSection";
import FAQSection from "./sections/FAQSection";
import ContactSection from "./sections/ContactSection";
import FooterSection from "./sections/FooterSection";

export default function SiteShell() {
  // Start as false so SSR/SSG renders the full page content for Google.
  // The Preloader overlays on top and hides the content visually,
  // but the HTML is fully present for crawlers.
  const [showPreloader, setShowPreloader] = useState(true);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactInitialMessage, setContactInitialMessage] = useState("");

  const openContactModal = useCallback((message: string = "") => {
    setContactInitialMessage(message);
    setIsContactModalOpen(true);
  }, []);

  const closeContactModal = useCallback(() => {
    setIsContactModalOpen(false);
    setTimeout(() => setContactInitialMessage(""), 300);
  }, []);

  return (
    <SmoothScrollProvider>
      <>
        {/* Preloader: visual overlay only — content underneath is already in the DOM */}
        <AnimatePresence>
          {showPreloader && (
            <Preloader
              key="preloader"
              onComplete={() => setShowPreloader(false)}
            />
          )}
        </AnimatePresence>

        {/* Main content: always rendered in DOM (SEO-visible), hidden by preloader overlay */}
        <div
          className={`min-h-screen text-white bg-black font-sans antialiased relative ${
            showPreloader ? "overflow-hidden h-screen" : ""
          }`}
        >
          <Navbar onOpenContact={() => openContactModal()} />

          <HeroSection onOpenContact={() => openContactModal()} />

          <main className="relative z-10">
            <div className="bg-black border-t border-white/5">
              <ServicesSection />
              <ProcessSection />
            </div>

            <div className="bg-black border-t border-white/5 relative">
              <div className="absolute top-0 right-0 w-full h-[600px] bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.03),transparent_70%)] pointer-events-none" />
              <PortfolioSection onOpenContact={openContactModal} />
            </div>

            <div className="bg-black border-t border-white/5">
              <TrustSection />
              <TestimonialsSection />
              <BlogSection />
              <FAQSection />
              <ContactSection />
              <FooterSection />
            </div>
          </main>

          <FloatingContact />
          <StickyCTA onOpenContact={() => openContactModal()} />

          <ContactModal
            isOpen={isContactModalOpen}
            onClose={closeContactModal}
            initialMessage={contactInitialMessage}
          />
        </div>
      </>
    </SmoothScrollProvider>
  );
}
