"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Çözümlerimiz", href: "#cozumler" },
  { label: "Yaklaşımımız", href: "#yaklasim" },
  { label: "Vaka Analizleri", href: "#metrikler" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0F1115]/95 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00B5D8] to-[#3182CE] rounded-lg opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-sm tracking-wider">V</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-[#00B5D8] to-[#3182CE] rounded-lg blur-md opacity-40 group-hover:opacity-60 transition-opacity -z-10" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg tracking-[0.08em] uppercase">
                  Vaviyen
                </span>
                <span className="text-[#8892A4] text-[9px] tracking-[0.2em] uppercase font-medium">
                  Mühendislik
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="animated-underline px-4 py-2 text-[#8892A4] hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#iletisim"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#iletisim");
                }}
                className="group flex items-center gap-2 bg-gradient-to-r from-[#DD6B20] to-[#F6AD55] hover:from-[#C05621] hover:to-[#DD6B20] text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-300 shadow-lg shadow-orange-900/20 hover:shadow-orange-800/30 hover:scale-105"
              >
                Sisteminizi İnceleyelim
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#8892A4] hover:text-white rounded-lg hover:bg-white/5 transition-all"
              aria-label="Menüyü aç"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#0F1115]/80 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative bg-[#1A202C] border-b border-white/[0.06] pt-20 pb-8 px-6">
              <nav className="flex flex-col gap-2 mb-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-[#C1C8D4] hover:text-white text-lg font-medium py-3 border-b border-white/[0.04] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <a
                href="#iletisim"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#iletisim");
                }}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#DD6B20] to-[#F6AD55] text-white font-semibold py-3.5 rounded-lg w-full"
              >
                Sisteminizi İnceleyelim
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
