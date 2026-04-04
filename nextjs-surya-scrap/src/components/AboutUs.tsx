"use client";

import aboutImg from "@/assets/about-img.jpg";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutUs = () => {
  const { t } = useLanguage();

  return (
    <section id="about-us" className="py-16 md:py-24 bg-section-gray">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A3D] mb-6">{t("about.title")}</h2>
            <p className="text-foreground mb-4 text-xl leading-relaxed">{t("about.p1")}</p>
            <p className="text-foreground mb-4 leading-relaxed">{t("about.p2")}</p>
            {/* <p className="text-foreground leading-relaxed">{t("about.p3")}</p> */}
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <Image src={aboutImg} alt="Scrap metal collection" loading="lazy" width={1280} height={960} className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
