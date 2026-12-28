'use client';

import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

const Footer = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  return (
    <footer className="relative z-10 bg-black/80 backdrop-blur text-white py-8 px-8 text-center">
      <p className="font-bold">NovikovaWeb · Elena Novikova</p>
      <p className="text-default-500 mt-1">{t("footer.made")}</p>
      <p className="text-default-500 text-sm mt-3">
        © {new Date().getFullYear()} NovikovaWeb. {t("footer.rightsReserved")}{" "}
        <a href="https://voilon.vercel.app" target="_blank" rel="noopener noreferrer" className="underline decoration-pink-500 underline-offset-4">
          Voilon ↗
        </a>
      </p>
    </footer>
  );
};

export default Footer;
