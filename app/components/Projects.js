'use client';

import React, { useEffect, useRef, useState } from "react";
import { Card, CardHeader, CardFooter, Image, Chip, Button } from "@nextui-org/react";
import { button as buttonStyles } from "@nextui-org/theme";
import { GithubIcon } from "./Icons";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { title } from "../tailwind-config";

export const SectionHeading = ({ kicker, heading }) => (
  <div className="mb-10">
    <p className="uppercase tracking-[0.25em] text-xs text-pink-400 font-bold mb-3">{kicker}</p>
    <h2 className={`${title({ size: "md" })} relative inline-block`}>
      {heading}
      <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#FF1CF7] to-[#b249f8] rounded-full" />
    </h2>
  </div>
);

const Projects = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "fr";
    i18n.changeLanguage(savedLanguage);
  }, []);

  const items = t("projects.items", { returnObjects: true });

  const covers = {
    Kasa: "/assets/projets/kasa.webp",
    "Argent Bank": "/assets/projets/bank-tree.webp",
    "Sophie Bluel": "/assets/projets/sophie-bluel.webp",
    "Nina Carducci": "/assets/projets/nina.webp",
    OhMyFood: "/assets/projets/ohmyfood.webp",
    "Print It": "/assets/projets/colors.webp",
  };

  const [speaking, setSpeaking] = useState(false);
  const timerRef = useRef(null);

  const toggleListen = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const phrase = t("projects.voilonMockFr");
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = "fr-FR";
    utterance.rate = 0.92;
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang && v.lang.toLowerCase().startsWith("fr"));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSpeaking(false), 12000);
  };

  return (
    <section className="mt-24" id="portfolio">
      <SectionHeading kicker={t("projects.kicker")} heading={t("projects.title")} />

      {/* Voilon — featured case study */}
      <Card className="border border-pink-500/30 bg-gradient-to-br from-indigo-950/80 via-black/60 to-pink-950/50 backdrop-blur overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="p-6 sm:p-10">
            <Chip color="secondary" variant="shadow" className="mb-4">
              {t("projects.featuredLabel")}
            </Chip>
            <h3 className="text-3xl lg:text-4xl font-bold">{t("projects.voilonTitle")}</h3>
            <p className="text-xl text-pink-300 mt-2">{t("projects.voilonTagline")}</p>

            <h4 className="font-bold mt-8 mb-1">{t("projects.voilonProblemTitle")}</h4>
            <p className="text-default-600 leading-relaxed">{t("projects.voilonProblem")}</p>

            <h4 className="font-bold mt-6 mb-1">{t("projects.voilonBuiltTitle")}</h4>
            <p className="text-default-600 leading-relaxed">{t("projects.voilonBuilt")}</p>

            <h4 className="font-bold mt-6 mb-1">{t("projects.voilonRoleTitle")}</h4>
            <p className="text-default-600 leading-relaxed">{t("projects.voilonRole")}</p>

            <div className="flex flex-wrap gap-2 mt-6">
              {["Next.js", "React", "Tailwind CSS", "Supabase", "Vercel", "Web Speech API", "i18n FR / RU"].map((tech) => (
                <Chip key={tech} variant="bordered" size="sm">{tech}</Chip>
              ))}
            </div>

            <Button
              as="a"
              href="https://voilon.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              color="primary"
              radius="full"
              size="lg"
              variant="shadow"
              className="mt-8"
            >
              {t("projects.voilonButton")} ↗
            </Button>
          </div>

          {/* Mini lesson mock — what a Voilon lesson actually feels like */}
          <div className="p-6 sm:p-10 flex items-center bg-black/30">
            <div className="w-full rounded-3xl border border-white/15 bg-white/5 backdrop-blur p-6 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs uppercase tracking-widest text-default-500">Voilon · A1</span>
                <span className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                </span>
              </div>
              <p className="text-sm text-pink-300 font-semibold">{t("projects.voilonMockLesson")}</p>
              <p className="text-2xl font-bold leading-snug mt-3">{t("projects.voilonMockFr")}</p>
              <p className="text-default-500 mt-2">{t("projects.voilonMockRu")}</p>
              <div className="mt-5 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-pink-500/20 border border-white/10 px-4 py-3 text-sm">
                💡 {t("projects.voilonMockWhy")}
              </div>
              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={toggleListen}
                  aria-pressed={speaking}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF1CF7] to-[#b249f8] text-white px-5 py-2 font-semibold hover:opacity-90 active:scale-95 transition"
                >
                  {speaking ? "⏹" : "🔊"} {t("projects.voilonMockListen")}
                </button>
                <span className="text-sm text-default-500">170+ · A0 → C2 · FR / RU</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Real client */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <Card isFooterBlurred className="w-full h-[320px]">
          <CardHeader className="absolute bg-white/80 z-10 flex-col items-start text-left">
            <Chip size="sm" color="success" variant="flat" className="mb-1">{t("projects.clientLabel")}</Chip>
            <h4 className="text-black/90 font-bold text-xl">{t("projects.svetlanaTitle")}</h4>
            <p className="text-sm text-black/70">{t("projects.svetlanaDesc")}</p>
          </CardHeader>
          <Image
            removeWrapper
            alt={t("projects.svetlanaAlt")}
            className="z-0 w-full h-full object-cover"
            src="/assets/projets/sveta.webp"
          />
          <CardFooter className="absolute bg-black/40 bottom-0 z-10 border-t-1 border-default-600">
            <div className="flex flex-grow gap-2 items-center flex-wrap">
              <a
                href="https://github.com/ElenaTrif/svetlana-studio"
                className={`${buttonStyles({ variant: "bordered", radius: "full", size: "sm" })} border-white/60 text-white`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={18} /> {t("projects.github")}
              </a>
              <span className="text-white/80 text-xs">Next.js · SEO · Setmore</span>
            </div>
            <a
              href="https://svetlana-studio-5lvn.vercel.app"
              className={buttonStyles({ color: "primary", radius: "full", variant: "shadow", size: "sm" })}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("projects.demoSite")} ↗
            </a>
          </CardFooter>
        </Card>

        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8 flex flex-col justify-center">
          <h3 className="text-2xl font-bold">{t("projects.archiveTitle")}</h3>
          <p className="text-default-600 leading-relaxed mt-3">{t("projects.archiveText")}</p>
        </div>
      </div>

      {/* Formation archive */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {Array.isArray(items) &&
          items.map((project) => (
            <Card key={project.title} className="border border-white/10 bg-white/5 backdrop-blur overflow-hidden hover:border-pink-500/40 transition-colors">
              {covers[project.title] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={covers[project.title]}
                  alt={project.title}
                  loading="lazy"
                  className="block w-full object-cover"
                  style={{ aspectRatio: "16 / 10", height: "auto" }}
                />
              )}
              <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-bold text-xl">{project.title}</h4>
                <Chip size="sm" variant="bordered">{t("projects.formationBadge")}</Chip>
              </div>
              <p className="text-default-600 leading-relaxed mt-3 flex-grow">{project.desc}</p>
              <p className="text-xs uppercase tracking-wide text-pink-300 mt-4">{project.tech}</p>
              <div className="flex gap-2 mt-5 flex-wrap">
                <a
                  href={project.githubLink}
                  className={`${buttonStyles({ variant: "bordered", radius: "full", size: "sm" })} border-white/30`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={16} /> {t("projects.github")}
                </a>
                {project.websiteLink && (
                  <a
                    href={project.websiteLink}
                    className={buttonStyles({ color: "primary", radius: "full", variant: "shadow", size: "sm" })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("projects.demoSite")} ↗
                  </a>
                )}
              </div>
              </div>
            </Card>
          ))}
      </div>
    </section>
  );
};

export default Projects;
