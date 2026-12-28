'use client';

import React, { useEffect } from "react";
import { Card, Chip } from "@nextui-org/react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { SectionHeading } from "./Projects";

const Services = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  const items = t("services.items", { returnObjects: true });
  const process = t("services.process", { returnObjects: true });

  return (
    <section className="mt-24" id="services">
      <SectionHeading kicker={t("services.kicker")} heading={t("services.title")} />

      <div className="grid lg:grid-cols-3 gap-6">
        {Array.isArray(items) &&
          items.map((item, index) => (
            <Card
              key={item.title}
              className="border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8 hover:border-pink-500/40 hover:-translate-y-1 transition-all"
            >
              <p className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-b from-[#FF1CF7] to-[#b249f8]">
                0{index + 1}
              </p>
              <h3 className="text-2xl font-bold mt-4 leading-snug">{item.title}</h3>
              <p className="text-default-600 leading-relaxed mt-3 flex-grow">{item.text}</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {item.points.map((point) => (
                  <Chip key={point} size="sm" variant="bordered">{point}</Chip>
                ))}
              </div>
            </Card>
          ))}
      </div>

      <h3 className="text-2xl lg:text-3xl font-bold mt-16 mb-8">{t("services.processTitle")}</h3>
      <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.isArray(process) &&
          process.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-white/10 bg-black/30 backdrop-blur p-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 font-bold text-white">
                {index + 1}
              </span>
              <h4 className="font-bold text-lg mt-4">{step.title}</h4>
              <p className="text-default-600 leading-relaxed mt-2 text-sm">{step.text}</p>
            </li>
          ))}
      </ol>
    </section>
  );
};

export default Services;
