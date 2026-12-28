'use client';

import React, { useEffect } from "react";
import { Card } from "@nextui-org/react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { SectionHeading } from "./Projects";

const Skills = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  const groups = t("skills.groups", { returnObjects: true });

  return (
    <section className="mt-24" id="skills">
      <SectionHeading kicker={t("skills.kicker")} heading={t("skills.title")} />
      <div className="grid md:grid-cols-2 gap-6">
        {Array.isArray(groups) &&
          groups.map((group) => (
            <Card key={group.title} className="border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8">
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#FF1CF7] to-[#b249f8] inline-block">
                {group.title}
              </h3>
              <p className="text-default-600 leading-relaxed mt-3">{group.text}</p>
            </Card>
          ))}
      </div>
    </section>
  );
};

export default Skills;
