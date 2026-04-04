"use client";

import { DollarSign, Truck, Banknote, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const features = [
  { icon: DollarSign, titleKey: "why.high_prices", descKey: "why.high_prices_desc" },
  { icon: Truck, titleKey: "why.transport", descKey: "why.transport_desc" },
  { icon: Banknote, titleKey: "why.cash", descKey: "why.cash_desc" },
  { icon: MapPin, titleKey: "why.area", descKey: "why.area_desc" },
];

const WhyChooseUs = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-[#f1f0f0]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A3D] text-center mb-2">{t("why.title")}</h2>
        <div className="w-24 h-1 bg-accent mx-auto mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.titleKey} className="bg-card rounded-xl shadow-md p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <f.icon size={28} className="text-white" />
              </div>
              <h3 className="font-bold text-[#2D5A3D] text-lg mb-2">{t(f.titleKey)}</h3>
              <p className="text-muted-foreground text-sm">{t(f.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
