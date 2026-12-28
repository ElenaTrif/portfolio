'use client';

import React, { useEffect } from "react";
import { FaEnvelope, FaGithub, FaPhone, FaWhatsapp, FaTelegram } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { SectionHeading } from "./Projects";

const ContactForm = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  const channels = [
    { icon: FaWhatsapp, label: t("contact.whatsapp"), value: "+33 6 58 36 68 70", href: "https://wa.me/33658366870" },
    { icon: FaTelegram, label: t("contact.telegram"), value: "@eletrifa", href: "https://t.me/eletrifa" },
    { icon: FaEnvelope, label: t("contact.email"), value: "novicovalena@yahoo.fr", href: "mailto:novicovalena@yahoo.fr" },
    { icon: FaPhone, label: "+33 6 58 36 68 70", value: "Nice · FR / RU", href: "tel:+33658366870" },
    { icon: FaGithub, label: t("contact.github"), value: "github.com/ElenaTrif", href: "https://github.com/ElenaTrif" },
  ];

  return (
    <section className="mt-24 mb-10" id="contact">
      <div className="rounded-[2rem] bg-gradient-to-br from-indigo-600/50 via-black/50 to-pink-600/50 border border-white/15 backdrop-blur p-6 sm:p-10 lg:p-14">
        <SectionHeading kicker={t("contact.kicker")} heading={t("contact.title")} />
        <p className="text-lg text-default-600 leading-relaxed max-w-3xl -mt-4">{t("contact.text")}</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/15 bg-black/40 px-5 py-4 hover:border-pink-400/60 hover:-translate-y-0.5 transition-all"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 text-white text-xl">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block font-bold">{label}</span>
                <span className="block text-sm text-default-500 truncate">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
