"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import aboutImg from "@/assets/about-img.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const images = [gallery1, gallery2, gallery3, heroBg, aboutImg];

const Gallery = () => {
  const [current, setCurrent] = useState(0);
  const { t } = useLanguage();

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 3000);

    return () => clearInterval(interval);
  }, [current]);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A3D] text-center mb-2">{t("gallery.title")}</h2>
        <div className="w-16 h-1 bg-accent mx-auto mb-12" />

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-xl">
            <Image
              src={images[current]}
              alt={`Gallery ${current + 1}`}
              loading="lazy"
              width={1920}
              height={1080}
              className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover transition-all duration-500"
            />
          </div>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }} 
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-foreground/50 hover:bg-foreground/70 rounded-full flex items-center justify-center text-primary-foreground transition z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              next();
            }} 
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-foreground/50 hover:bg-foreground/70 rounded-full flex items-center justify-center text-primary-foreground transition z-10"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-4">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-colors ${i === current ? "bg-foreground" : "bg-foreground/30"}`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
