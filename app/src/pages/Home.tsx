"use client";

import { useLenis } from "../hooks/useLenis";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DrinksCarousel from "../components/DrinksCarousel";
import QualitySection from "../components/QualitySection";
import PopularGrid from "../components/PopularGrid";
import BranchesSection from "../components/BranchesSection";
import MembershipSection from "../components/MembershipSection";
import AppSection from "../components/AppSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import FeaturedCup from "../components/FeaturedCup";
import FloatingBeans from "../components/FloatingBeans";

export default function Home() {
  useLenis();

  return (
    <main className="relative bg-emerald-950">
      {/* Global floating elements */}
      <FloatingBeans />
      <FeaturedCup />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <HeroSection />
      <DrinksCarousel />
      <QualitySection />
      <PopularGrid />
      <BranchesSection />
      <MembershipSection />
      <AppSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
