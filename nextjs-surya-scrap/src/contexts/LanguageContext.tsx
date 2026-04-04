"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "bm";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.home": { en: "Home", bm: "Halaman Utama" },
  "nav.about": { en: "About Us", bm: "Tentang Kami" },
  "nav.services": { en: "Services", bm: "Servis" },
  "nav.gallery": { en: "Gallery", bm: "Galeri" },
  "nav.contact": { en: "Contact", bm: "Hubungi" },

  // Hero
  "hero.title": { en: "SURYA SCRAP METAL", bm: "BESI BURUK SURYA" },
  "hero.subtitle": { en: "Your Scrap Metal is Our Treasure at Surya Wealth", bm: "Besi Buruk Anda Ialah Harta Kami Di Surya Wealth" },
  "hero.desc": {
    en: "Sell your scrap metal at BESI BURUK SURYA, We buy your scrap at high prices for all types of metals!",
    bm: "Jual besi buruk anda di BESI BURUK SURYA, Kami membeli besi buruk anda dengan harga yang tinggi untuk semua jenis logam!",
  },
  "hero.visit": { en: "Visit Surya KL", bm: "Visit Surya KL" },
  "hero.call": { en: "Call Us", bm: "Call Kami" },

  // Why Choose Us
  "why.title": { en: "WHY CHOOSE US?", bm: "MENGAPA PILIH KAMI?" },
  "why.high_prices": { en: "HIGH PRICES", bm: "HARGA TINGGI" },
  "why.high_prices_desc": {
    en: "We offer competitive and transparent prices for all types of scrap metal.",
    bm: "Kami membeli besi buruk anda dengan harga yang kompetitif dan telus.",
  },
  "why.transport": { en: "FREE TRANSPORTATION", bm: "PENGANGKUTAN DISEDIAKAN" },
  "why.transport_desc": {
    en: "We provide free transportation for your scrap metal.",
    bm: "Kami menyediakan pengangkutan percuma ke lokasi anda.",
  },
  "why.cash": { en: "INSTANT CASH", bm: "BAYARAN TUNAI" },
  "why.cash_desc": {
    en: "Instant cash or bank transfer upon collection (COD).",
    bm: "Bayaran tunai terus atau melalui bank semasa pengambilan (COD).",
  },
  "why.area": { en: "SERVICE AREA", bm: "KAWASAN LIPUTAN" },
  "why.area_desc": {
    en: "We operate across Kuala Lumpur & Selangor.",
    bm: "Kami beroperasi di Kuala Lumpur & Selangor.",
  },

  // About Us
  "about.title": { en: "About Us", bm: "Tentang Kami" },
  "about.p1": {
    en: "Besi Buruk Surya is a trusted licensed scrap metal buyer in Malaysia, powered by Surya Wealth Sdn. Bhd.",
    bm: "Besi Buruk Surya adalah pembeli besi buruk berlesen yang dipercayai di Malaysia, dikendalikan oleh Surya Wealth Sdn. Bhd.",
  },
  "about.p2": {
    en: "We provide transparent, fast, and honest scrap collection services with PDRM & CIDB licenses.",
    bm: "Kami menyediakan perkhidmatan kutipan besi buruk yang telus, pantas dan jujur dengan lesen PDRM & CIDB.",
  },
  "about.p3": {
    en: "With years of experience in the scrap metal industry, we have built a reputation for offering the best prices and most reliable service in the Kuala Lumpur and Selangor region.",
    bm: "Dengan pengalaman bertahun-tahun dalam industri besi buruk, kami telah membina reputasi untuk menawarkan harga terbaik dan perkhidmatan paling dipercayai di kawasan Kuala Lumpur dan Selangor.",
  },

  // Services
  "services.title": { en: "Our Services", bm: "Servis Kami" },
  "services.subtitle": {
    en: "We purchase all types of metals at competitive prices.",
    bm: "Kami membeli semua jenis logam dengan harga yang berpatutan.",
  },
  "services.copper": { en: "Copper", bm: "Kuprum" },
  "services.copper_desc": { en: "We buy copper scraps, wires, and parts.", bm: "Kami beli kuprum lama, wayar dan sisa tembaga." },
  "services.aluminium": { en: "Aluminium", bm: "Aluminium" },
  "services.aluminium_desc": { en: "We buy aluminium from factories and vehicles.", bm: "Kami beli aluminium daripada kilang & kenderaan." },
  "services.steel": { en: "Stainless Steel", bm: "Stainless Steel" },
  "services.steel_desc": { en: "We buy stainless steel and industrial metals.", bm: "Kami beli besi tahan karat dan bahan logam industri." },
  "services.zinc": { en: "Zinc", bm: "Zink" },
  "services.zinc_desc": { en: "We buy old roofing and zinc materials.", bm: "Kami terima sisa atap dan zink lama." },
  "services.battery": { en: "Battery", bm: "Bateri" },
  "services.battery_desc": { en: "We buy used car and gen-set batteries.", bm: "Kami beli bateri kereta dan generator terpakai." },
  "services.brass": { en: "Brass", bm: "Loyang" },
  "services.brass_desc": { en: "We buy brass from old fixtures and industrial use.", bm: "Kami beli loyang industri & perhiasan lama." },
  "services.sell": { en: "Sell Now", bm: "Jual Sekarang" },

  // Gallery
  "gallery.title": { en: "Gallery", bm: "Galeri" },

  // Contact
  "contact.title": { en: "Contact Us", bm: "Hubungi Kami" },
  "contact.whatsapp": { en: "WhatsApp Us", bm: "WhatsApp Kami" },
  "contact.call": { en: "Call Us", bm: "Hubungi Kami" },
  "contact.name": { en: "Name *", bm: "Nama *" },
  "contact.phone": { en: "Phone *", bm: "Telefon *" },
  "contact.message": { en: "Message *", bm: "Mesej *" },
  "contact.send": { en: "Send Message", bm: "Hantar Mesej" },

  // Footer
  "footer.contact_title": { en: "Contact Us", bm: "Hubungi Kami" },
  "footer.follow": { en: "Follow Us", bm: "Ikuti Kami" },
  "footer.disclaimer": { en: "Disclaimer", bm: "Penafian" },
  "footer.disclaimer_text": {
    en: "We do not buy stolen goods or items without proof of ownership.",
    bm: "Kami tidak membeli barangan curi atau tanpa bukti pemilikan.",
  },
  "footer.copyright": {
    en: "© 2026 Besi Buruk Surya - Surya Wealth Sdn. Bhd. All rights reserved.",
    bm: "© 2026 Besi Buruk Surya - Surya Wealth Sdn. Bhd. Hak cipta terpelihara.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("bm");

  const toggleLang = () => setLang((prev) => (prev === "en" ? "bm" : "en"));

  const t = (key: string): string => translations[key]?.[lang] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
