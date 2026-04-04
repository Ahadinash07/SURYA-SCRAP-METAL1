"use client";

import { MessageCircle, Phone } from "lucide-react";

const FloatingButtons = () => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
    <a
      href="https://wa.me/60102938379"
      target="_blank"
      rel="noopener noreferrer"
      className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle size={28} className="text-secondary-foreground" />
    </a>
    <a
      href="tel:+60102938379"
      className="w-14 h-14 bg-cta-yellow rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <Phone size={28} className="text-accent-foreground" />
    </a>
  </div>
);

export default FloatingButtons;
