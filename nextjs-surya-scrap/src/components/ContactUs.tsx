"use client";

import { useState } from "react";
import { MessageCircle, Phone, User, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactUs = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/60102938379?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-section-gray">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A3D] text-center mb-2">{t("contact.title")}</h2>
        <div className="w-16 h-1 bg-accent mx-auto mb-10" />

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="https://wa.me/60102938379"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:brightness-110 transition"
          >
            <MessageCircle size={18} />
            {t("contact.whatsapp")}
          </a>
          <a
            href="tel:+60102938379"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:brightness-110 transition"
          >
            <Phone size={18} />
            {t("contact.call")}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-xl shadow-md p-6 md:p-10 space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t("contact.name")}</label>
            <div className="flex items-center border-b border-border pb-2">
              <User size={18} className="text-muted-foreground mr-3" />
              <input
                type="text"
                required
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                placeholder={t("contact.name")}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t("contact.phone")}</label>
            <div className="flex items-center border-b border-border pb-2">
              <Phone size={18} className="text-muted-foreground mr-3" />
              <input
                type="tel"
                required
                id="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                placeholder={t("contact.phone")}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t("contact.message")}</label>
            <div className="flex items-start border-b border-border pb-2">
              <MessageCircle size={18} className="text-muted-foreground mr-3 mt-1" />
              <textarea
                required
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground resize-none"
                placeholder={t("contact.message")}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:brightness-110 transition"
          >
            <Send size={18} />
            {t("contact.send")}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
