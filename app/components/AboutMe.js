'use client';

import React, { useEffect } from "react";
import { Card } from "@nextui-org/react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { SectionHeading } from "./Projects";

const AboutMe = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  const steps = t("aboutme.steps", { returnObjects: true });

  return (
    <section className="mt-24" id="about">
      <SectionHeading kicker={t("aboutme.kicker")} heading={t("aboutme.title")} />
      <p className="text-lg lg:text-xl text-default-600 leading-relaxed max-w-3xl">{t("aboutme.intro")}</p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {Array.isArray(steps) &&
          steps.map((step, index) => (
            <Card
              key={step.title}
              className={`border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8 ${index % 2 === 1 ? "md:translate-y-8" : ""}`}
            >
              <p className="text-sm font-bold uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-b from-[#FF1CF7] to-[#b249f8]">
                {step.period}
              </p>
              <h3 className="text-2xl font-bold mt-2">{step.title}</h3>
              <p className="text-default-600 leading-relaxed mt-3">{step.text}</p>
            </Card>
          ))}
      </div>

      <div className="mt-16 md:mt-24 grid lg:grid-cols-[1fr_360px] gap-8 items-stretch">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600/40 to-pink-600/40 border border-white/15 backdrop-blur p-6 sm:p-10 flex flex-col justify-center">
          <h3 className="text-2xl font-bold">{t("aboutme.principleTitle")}</h3>
          <p className="text-lg lg:text-xl leading-relaxed mt-3">{t("aboutme.principle")}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/elena-nice.webp"
          alt={t("header.niceAlt")}
          width={960}
          height={1200}
          className="block w-full max-w-md lg:max-w-none mx-auto lg:h-full object-cover object-[50%_25%] rounded-3xl border border-white/20"
          style={{ aspectRatio: "5 / 6" }}
        />
      </div>
    </section>
  );
};

export default AboutMe;
