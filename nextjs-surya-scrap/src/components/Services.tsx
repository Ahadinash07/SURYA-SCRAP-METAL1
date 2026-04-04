"use client";

import { MessageCircle } from "lucide-react";
import { Layers, Grid3X3, Shield, Construction, Battery, Settings } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const services = [
  { icon: Layers, nameKey: "services.copper", descKey: "services.copper_desc" },
  { icon: Grid3X3, nameKey: "services.aluminium", descKey: "services.aluminium_desc" },
  { icon: Shield, nameKey: "services.steel", descKey: "services.steel_desc" },
  { icon: Construction, nameKey: "services.zinc", descKey: "services.zinc_desc" },
  { icon: Battery, nameKey: "services.battery", descKey: "services.battery_desc" },
  { icon: Settings, nameKey: "services.brass", descKey: "services.brass_desc" },
];

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A3D] text-center mb-2">{t("services.title")}</h2>
        <p className="text-center text-muted-foreground mb-12">{t("services.subtitle")}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.nameKey} className="bg-card rounded-xl shadow-md p-6 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <s.icon size={32} className="text-accent" />
              </div>
              <h3 className="font-bold text-[#2D5A3D] text-lg mb-2">{t(s.nameKey)}</h3>
              <p className="text-muted-foreground text-sm mb-6 flex-1">{t(s.descKey)}</p>
              <a
                href="https://wa.me/60102938379"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-3 rounded-lg font-semibold hover:brightness-110 transition w-full"
              >
                <MessageCircle size={18} />
                {t("services.sell")}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
