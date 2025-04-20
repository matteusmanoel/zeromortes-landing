"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import AnimatedSection from "@/ui/AnimatedSectionProps ";
import { AnimatePresence } from "framer-motion";

export default function Header() {
  const [showHeader, setShowHeader] = useState(true);
  const [isOutsideHero, setIsOutsideHero] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const outside = !entry.isIntersecting;
        setIsOutsideHero(outside);

        if (isMobile) {
          setShowHeader(true);
        } else {
          setShowHeader(!outside);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [isMobile]);

  const handleMouseEnter = () => {
    if (!isMobile && isOutsideHero) {
      setShowHeader(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile && isOutsideHero) {
      setShowHeader(false);
    }
  };

  return (
    <>
      {!isMobile && isOutsideHero && (
        <div
          className="fixed top-0 left-0 w-full h-20 z-40"
          onMouseEnter={handleMouseEnter}
        />
      )}

      <header
        className={`fixed top-0 left-0 w-full z-50 bg-gray-100 text-black px-6 shadow-md transition-transform duration-500 ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4">
          <a href="#">
            <img
              src="/images/logo2.svg"
              alt="ZeroMortes Logo"
              className="h-10 w-auto sm:h-12"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-20 font-medium">
            <a href="#manifest" className="hover:text-amber-400 transition">
              Sobre
            </a>
            <a href="#reports" className="hover:text-amber-400 transition">
              Notícias
            </a>
            <a href="#contribute" className="hover:text-amber-400 transition">
              Contribua
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden z-50 text-black"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {menuOpen && (
            <AnimatedSection
              key="mobile-menu"
              direction="down"
              alwaysVisible={true}
              className="md:hidden absolute top-full left-0 w-full bg-white shadow-md z-40 px-6 py-4 flex flex-col space-y-6 text-sm font-medium"
            >
              <a
                href="#manifest"
                className="hover:text-amber-400"
                onClick={() => setMenuOpen(false)}
              >
                Sobre
              </a>
              <a
                href="#reports"
                className="hover:text-amber-400"
                onClick={() => setMenuOpen(false)}
              >
                Notícias
              </a>
              <a
                href="#contribute"
                className="hover:text-amber-400"
                onClick={() => setMenuOpen(false)}
              >
                Contribua
              </a>
            </AnimatedSection>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
