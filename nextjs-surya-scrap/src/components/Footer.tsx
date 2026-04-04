"use client";

import { MessageCircle, Mail, MapPin, Facebook, Youtube } from "lucide-react";
import Image from "next/image";
import logo from "@/assets/logo1.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#333333] text-footer-foreground">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Image src={logo} alt="Surya Wealth" className="h-16 w-16 rounded-full mb-3" loading="lazy" width={64} height={64} />
            <p className="text-sm leading-relaxed">
              Surya Wealth Sdn. Bhd. (201801006823) (1266837-W)
            </p>
            <div className="flex items-start gap-2 mt-4 text-sm">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <p>No.23, Jalan 4/32A, Mukim Batu, Business Industrial Park, Batu 6 1/2, Off Jalan Kepong, 55200 Kuala Lumpur</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-primary-foreground mb-4">{t("footer.contact_title")}</h3>
            <div className="flex items-center gap-2 text-sm mb-3">
              <MessageCircle size={16} />
              <span>WhatsApp: 010-293 8379</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail size={16} />
              <span>Email: suryawealthmetals@gmail.com</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-primary-foreground mb-4">{t("footer.follow")}</h3>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full border border-footer-foreground/30 flex items-center justify-center hover:border-accent transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-footer-foreground/30 flex items-center justify-center hover:border-accent transition">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-footer-foreground/30 flex items-center justify-center hover:border-accent transition">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-primary-foreground mb-4">{t("footer.disclaimer")}</h3>
            <div className="border border-footer-foreground/20 rounded-lg p-3">
              <p className="text-sm">{t("footer.disclaimer_text")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-footer-foreground/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-center text-sm text-footer-foreground/60">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
