'use client';

import React, { useEffect } from "react";
import { Chip } from "@nextui-org/react";
import { title } from "../tailwind-config";
import { Link } from "@nextui-org/link";
import { button as buttonStyles } from "@nextui-org/theme";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

const Header = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  const stats = t("header.stats", { returnObjects: true });

  return (
    <header className="pt-10 lg:pt-16">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        <div className="lg:w-[55%] text-center lg:text-left z-10">
          <Chip
            variant="shadow"
            classNames={{
              base: "bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30 mb-6 h-auto max-w-full whitespace-normal py-1.5 px-3",
              content: "drop-shadow shadow-black text-white text-xs sm:text-sm whitespace-normal text-center leading-snug",
            }}
          >
            {t("header.eyebrow")}
          </Chip>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
            {t("header.title1")}
            <span className={title({ color: "violet", size: "lg" })}>{t("header.title2")}</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-default-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {t("header.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-3 mt-8">
            <Link
              isExternal
              href="https://voilon.vercel.app"
              className={`${buttonStyles({ color: "primary", radius: "full", variant: "shadow", size: "lg" })} min-w-[220px]`}
            >
              {t("header.projectsButton")} ↗
            </Link>
            <Link
              href="#contact"
              className={`${buttonStyles({ variant: "bordered", radius: "full", size: "lg" })} border-primary-500 min-w-[220px]`}
            >
              {t("header.contactButton")}
            </Link>
          </div>
        </div>

        <div className="lg:w-[45%] w-full max-w-md lg:max-w-none mx-auto relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="block w-full object-cover object-[50%_22%] rounded-[2rem] border border-white/20 shadow-2xl"
            style={{ aspectRatio: "5 / 6", height: "auto" }}
            alt={t("header.imageAlt")}
            src="/assets/elena-hero.webp"
            width={1008}
            height={1260}
          />
          <div className="absolute -bottom-4 left-4 z-20 rounded-full bg-black/70 backdrop-blur px-4 py-2 text-sm border border-white/20">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
            Voilon · {t("header.badge")}
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
        {Array.isArray(stats) &&
          stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur px-5 py-4 text-center lg:text-left"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#FF1CF7] to-[#b249f8]">
                {stat.value}
              </dd>
              <dd className="text-sm text-default-500 mt-1">{stat.label}</dd>
            </div>
          ))}
      </dl>
    </header>
  );
};

export default Header;
