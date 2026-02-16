"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Globe,
  Github,
  Linkedin,
  FolderKanban,
  Wallet,
  Music,
  FileDown,
  Store,
  Box,
  Table,
  GitBranch,
  Cloud,
  Bot,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const cardBase =
  "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl backdrop-blur-md transition-shadow duration-300 hover:border-white/50";

const content = {
  es: {
    hero: {
      location: "📍 México",
      subtitle: "Junior .NET Developer",
      description:
        "Especializado en el desarrollo de arquitecturas robustas con C# y .NET. Construyendo soluciones escalables y explorando el frontend moderno.",
      downloadCv: "Descargar CV",
    },
    stackTitle: "Stack",
    projects: [
      {
        title: "Sistema de Gestión",
        description: "Administración integral con .NET Core y SQL Server.",
      },
      {
        title: "App de Finanzas",
        description: "Control de gastos personales (React/Next.js).",
      },
      {
        title: "Save Your Chair",
        description:
          "PWA multijugador. Lógica de audio en tiempo real, pausas aleatorias y sincronización de dispositivos.",
      },
      {
        title: "Local Disponible",
        description: "",
      },
    ],
    connectTitle: "Conectar",
  },
  en: {
    hero: {
      location: "📍 Mexico",
      subtitle: "Junior .NET Developer",
      description:
        "Specialized in building robust architectures with C# and .NET. Delivering scalable solutions and exploring modern frontend.",
      downloadCv: "Download CV",
    },
    stackTitle: "Stack",
    projects: [
      {
        title: "Management System",
        description: "Full administration with .NET Core and SQL Server.",
      },
      {
        title: "Finance App",
        description: "Personal expense tracking (React/Next.js).",
      },
      {
        title: "Save Your Chair",
        description:
          "Multiplayer PWA. Real-time audio logic, random pauses, and device synchronization.",
      },
      {
        title: "Space for Lease",
        description: "",
      }
    ],
    connectTitle: "Connect",
  },
} as const;

const stack = [
  { name: "C#", icon: Code2 },
  { name: ".NET", icon: Box },
  { name: "SQL Server", icon: Database },
  { name: "EF Core", icon: Table },
  { name: "Git & GitHub", icon: GitBranch },
  { name: "Azure", icon: Cloud },
  { name: "Next.js", icon: Globe },
  { name: "AI Workflow", icon: Bot },
];

const projectIcons = [FolderKanban, Wallet, Music];

const connectLinks = [
  { href: "https://github.com/alfredopereda", label: "GitHub", icon: Github },
  {
    href: "https://linkedin.com/in/alfredopereda",
    label: "LinkedIn",
    icon: Linkedin,
  },
];

export default function Home() {
  const [lang, setLang] = useState<"es" | "en">("en");

  useEffect(() => {
    const browserLang = navigator.language?.toLowerCase() ?? "";
    setLang(browserLang.startsWith("es") ? "es" : "en");
  }, []);

  const t = content[lang];
  const proj3 = t.projects[2];
  const Proj3Icon = projectIcons[2];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden overflow-y-auto bg-zinc-950 text-zinc-100 font-sans">
      {/* Selector de idioma — esquina superior derecha */}
      <div className="fixed right-2 top-2 z-30 flex rounded-lg border border-white/10 bg-white/5 backdrop-blur-md sm:right-4 sm:top-4 sm:rounded-xl">
        <button
          type="button"
          onClick={() => setLang("es")}
          className={`px-2 py-1.5 text-xs font-medium transition-colors rounded-l-lg sm:px-3 sm:py-2 sm:text-sm sm:rounded-l-xl ${
            lang === "es"
              ? "bg-white/20 text-zinc-100"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          ES
        </button>
        <button
          type="button"
          onClick={() => setLang("en")}
          className={`px-2 py-1.5 text-xs font-medium transition-colors rounded-r-lg sm:px-3 sm:py-2 sm:text-sm sm:rounded-r-xl ${
            lang === "en"
              ? "bg-white/20 text-zinc-100"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          EN
        </button>
      </div>

      {/* Fondo con profundidad: spotlight púrpura/azul en la parte superior */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(88, 28, 135, 0.25) 0%, rgba(30, 27, 75, 0.12) 40%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 md:py-12 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 md:grid-cols-4 auto-rows-auto md:auto-rows-[180px]"
        >
          {/* Hero — 2x2 en desktop */}
          <motion.article
            key={`hero-${lang}`}
            variants={item}
            initial="hidden"
            animate="show"
            className={`${cardBase} h-auto min-h-[300px] p-5 md:col-span-2 md:row-span-2 md:min-h-0 md:p-8`}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex h-full flex-col justify-center">
              <p
                key={`hero-location-${lang}`}
                className="mb-2 text-xs font-medium uppercase tracking-widest text-zinc-400 sm:text-sm"
              >
                {t.hero.location}
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-100 md:text-6xl">
                <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                  Alfredo Pereda
                </span>
              </h1>
              <p
                key={`hero-subtitle-${lang}`}
                className="mt-1 text-base font-medium text-zinc-300 sm:text-lg"
              >
                {t.hero.subtitle}
              </p>
              <p
                key={`hero-description-${lang}`}
                className="mt-3 text-sm text-zinc-400 sm:mt-4 sm:text-base md:max-w-md"
              >
                {t.hero.description}
              </p>
              <a
                key={`hero-cv-${lang}`}
                href="/cv.pdf"
                download="Alfredo_Pereda_Junior_Dev.pdf"
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-zinc-100 transition-all hover:border-white/40 hover:bg-white/20 hover:text-white sm:mt-5 sm:px-4 sm:py-3 sm:text-sm"
              >
                <FileDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {t.hero.downloadCv}
              </a>
            </div>
          </motion.article>

          {/* Tech Stack — 1 col x 3 rows en desktop */}
          <motion.article
            key={`stack-${lang}`}
            variants={item}
            initial="hidden"
            animate="show"
            className={`${cardBase} h-auto p-5 md:col-span-1 md:row-span-3 md:p-6`}
            whileHover={{ scale: 1.02 }}
          >
            <h2
              key={`stack-title-${lang}`}
              className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-400 sm:mb-4 sm:text-sm"
            >
              {t.stackTitle}
            </h2>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {stack.map(({ name, icon: Icon }) => (
                <div
                  key={name}
                  className="flex flex-col items-center justify-center text-zinc-400 transition-colors group-hover:text-zinc-100"
                >
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm transition-colors group-hover:border-white/20 flex items-center justify-center">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8" strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] md:text-xs text-center h-8 flex items-center justify-center leading-tight mt-2 font-medium">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Proyectos 1 y 2 — columna 4, una celda cada uno */}
          {t.projects.slice(0, 2).map((proj, i) => {
            const Icon = projectIcons[i];
            return (
              <motion.article
                key={`project-${i}-${lang}`}
                variants={item}
                initial="hidden"
                animate="show"
                className={`${cardBase} h-auto p-4 md:col-span-1 md:p-6`}
                whileHover={{ scale: 1.02 }}
              >
                <Icon className="mb-2 h-7 w-7 text-zinc-500 transition-colors group-hover:text-zinc-300 sm:mb-3 sm:h-8 sm:w-8" />
                <h3
                  key={`project-title-${i}-${lang}`}
                  className="text-sm font-semibold text-zinc-100 sm:text-base"
                >
                  {proj.title}
                </h3>
                <p
                  key={`project-desc-${i}-${lang}`}
                  className="mt-1 text-xs text-zinc-400 sm:text-sm"
                >
                  {proj.description}
                </p>
              </motion.article>
            );
          })}

          {/* Proyecto 3 — fila 3, 1 columna */}
          <motion.article
            key={`project-3-${lang}`}
            variants={item}
            initial="hidden"
            animate="show"
            className={`${cardBase} h-auto p-4 md:col-span-1 md:p-6`}
            whileHover={{ scale: 1.02 }}
          >
            <Proj3Icon className="mb-2 h-7 w-7 text-zinc-500 transition-colors group-hover:text-zinc-300 sm:mb-3 sm:h-8 sm:w-8" />
            <h3
              key={`project-3-title-${lang}`}
              className="text-sm font-semibold text-zinc-100 sm:text-base"
            >
              {proj3.title}
            </h3>
            <p
              key={`project-3-desc-${lang}`}
              className="mt-1 text-xs text-zinc-400 sm:text-sm"
            >
              {proj3.description}
            </p>
          </motion.article>

            {/* --- Tarjeta Especial: Local en Renta --- */}
            <motion.article
              key={`rent-space-${lang}`}
              variants={item}
              initial="hidden"
              animate="show"
              className={`${cardBase} h-auto p-4 md:col-span-1 md:row-span-1 flex flex-col justify-center items-center text-center border-2 border-dashed border-white/5 hover:border-white/20 transition-all`}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative mb-3">
                <Store className="text-zinc-600 group-hover:text-zinc-400 transition-colors" size={32} strokeWidth={1.5} />
              </div>
              <h3
                key={`rent-space-title-${lang}`}
                className="text-sm font-semibold text-zinc-100 sm:text-base"
              >
                {t.projects[3].title}
              </h3>
            </motion.article>

          {/* Connect — fila 3, 3 columnas */}
          <motion.article
            key={`connect-${lang}`}
            variants={item}
            initial="hidden"
            animate="show"
            className={`${cardBase} h-auto p-4 md:col-span-3 md:p-6`}
            whileHover={{ scale: 1.02 }}
          >
            <h2
              key={`connect-title-${lang}`}
              className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-400 sm:mb-4 sm:text-sm"
            >
              {t.connectTitle}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/alfredopereda"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-medium text-zinc-100 backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10 hover:text-zinc-50 sm:text-sm"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/alfredopereda"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-medium text-zinc-100 backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10 hover:text-zinc-50 sm:text-sm"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="mailto:[TU CORREO]"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-medium text-zinc-100 backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10 hover:text-zinc-50 sm:text-sm"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href="https://wa.me/[TU NUMERO]"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-medium text-zinc-100 backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10 hover:text-zinc-50 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </div>
  );
}