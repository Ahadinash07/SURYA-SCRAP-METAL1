"use client";

import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import heroBg from "@/assets/hero-bg.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center">
      <Image src={heroBg} alt="Scrap metal yard" className="absolute inset-0 w-full h-full object-cover" fill priority />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground mb-4 tracking-tight">
          {t("hero.title")}
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-2">
          {t("hero.subtitle")}
        </p>
        <p className="text-sm md:text-base text-primary-foreground/80 mb-8 max-w-lg mx-auto">
          {t("hero.desc")}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-cta-yellow text-accent-foreground font-semibold rounded-xl hover:brightness-110 transition"
          >
            <MapPin size={18} />
            {t("hero.visit")}
          </a>
          <a
            href="tel:+60102938379"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary-foreground text-foreground font-semibold rounded-xl hover:bg-primary-foreground/90 transition"
          >
            <Phone size={18} />
            {t("hero.call")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
