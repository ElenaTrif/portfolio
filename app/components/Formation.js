'use client';

import React, { useEffect } from "react";
import { Card, CardHeader, CardBody, CardFooter, Divider, Image } from "@nextui-org/react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

const Formation = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  return (
    <section className="mt-16" id="formation">
      <a href="/assets/diplome.pdf" target="_blank" rel="noopener noreferrer" className="block max-w-[520px]">
        <Card className="border border-white/10 bg-white/5 backdrop-blur hover:border-pink-500/40 transition-colors">
          <CardHeader className="flex gap-3">
            <Image alt={t("formation.openclassroomsAlt")} height={40} radius="sm" src="/assets/skills/openclassrooms.png" width={40} />
            <div className="flex flex-col">
              <p className="text-md font-bold">{t("formation.integrateur")}</p>
              <p className="text-small text-default-500">{t("formation.openclassrooms")}</p>
            </div>
          </CardHeader>
          <Divider />
          <CardBody>
            <p>{t("formation.description")}</p>
          </CardBody>
          <Divider />
          <CardFooter>
            <p>{t("formation.dates")}</p>
          </CardFooter>
        </Card>
      </a>
    </section>
  );
};

export default Formation;
