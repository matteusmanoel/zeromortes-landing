// src/app/page.tsx
"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Manifesto from "@/components/Manifesto";
import InfoCards from "@/components/InfoCards";
import ReportSection from "@/components/ReportSection";
import ContributeSection from "@/components/ContributeSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <InfoCards />
        <Manifesto />
        <ReportSection />
        <ContributeSection />
      </main>
      <Footer />
    </div>
  );
}
