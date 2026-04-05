"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { useLanguage } from "@/contexts/LanguageContext";

const navKeys = [
  { key: "nav.home", id: "home" },
  { key: "nav.about", id: "about-us" },
  { key: "nav.services", id: "services" },
  { key: "nav.gallery", id: "gallery" },
  { key: "nav.contact", id: "contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[rgba(247,242,242,0.7)]">
      <div className="max-w-7xl mx-auto px-8 py-4 sm:px-4 lg:px-2 flex items-center justify-between md:h-20">
        <Image src={logo} alt="Surya Wealth" className="h-12 w-12 md:h-12 md:w-12 rounded-full" width={48} height={48} />

        <div className="hidden md:flex items-center gap-12">
          {navKeys.map((link) => (
            <button
              key={link.key}
              onClick={() => scrollTo(link.id)}
              className="text-black text-base font-bold hover:text-accent transition-colors"
            >
              {t(link.key)}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 text-sm">
          <span className={`font-medium ${lang === "bm" ? "text-accent" : "text-[#333333]/70"}`} aria-label="Malay language selected">BM</span>
          <button
            onClick={toggleLang}
            className="w-12 h-6 bg-secondary rounded-full relative transition-colors"
            aria-label="Toggle language between English and Malay"
          >
            <div
              className={`absolute top-0.5 w-5 h-5 bg-background rounded-full transition-all duration-300 ${
                lang === "en" ? "right-0.5" : "left-0.5"
              }`}
            />
          </button>
          <span className={`font-medium ${lang === "en" ? "text-accent" : "text-navbar-foreground/70"}`} aria-label="English language selected">EN</span>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-[#333333]" aria-label="Toggle mobile menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu - overlay, not pushing content */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-background z-50 shadow-lg px-4 pb-6 pt-4">
          {navKeys.map((link) => (
            <button
              key={link.key}
              onClick={() => scrollTo(link.id)}
              className="block w-full text-left py-4 text-[#333333] text-lg font-bold hover:text-accent transition-colors"
            >
              {t(link.key)}
            </button>
          ))}
          <div className="flex items-center gap-2 text-sm mt-4 pt-4 border-t border-border">
            <span className={`font-medium ${lang === "bm" ? "text-accent" : "text-muted-foreground"}`}>BM</span>
            <button
              onClick={toggleLang}
              className="w-12 h-6 bg-secondary rounded-full relative transition-colors"
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-background rounded-full transition-all duration-300 ${
                  lang === "en" ? "right-0.5" : "left-0.5"
                }`}
              />
            </button>
            <span className={`font-medium ${lang === "en" ? "text-accent" : "text-muted-foreground"}`}>EN</span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
