"use client";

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
  LayoutGrid,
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

const stack = [
  { name: "C#", icon: Code2 },
  { name: ".NET", icon: Server },
  { name: "SQL", icon: Database },
  { name: "Next.js", icon: Globe },
];

const projects = [
  {
    title: "Sistema de Gestión",
    description: "CRUD y reportes con .NET y SQL Server",
    icon: FolderKanban,
  },
  {
    title: "App de Finanzas",
    description: "Control de gastos e ingresos con React",
    icon: Wallet,
  },
  {
    title: "Portfolio Bento",
    description: "Diseño responsive con Next.js y Framer Motion",
    icon: LayoutGrid,
  },
];

const connectLinks = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4"
          style={{
            gridAutoRows: "minmax(140px, auto)",
          }}
        >
          {/* Hero — grande */}
          <motion.article
            variants={item}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:scale-[1.05] hover:border-zinc-600 hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.08)] sm:col-span-2 sm:row-span-2 sm:p-8"
          >
            <div className="flex h-full flex-col justify-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-zinc-400">
                Developer
              </p>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-4xl lg:text-5xl">
                Hola, soy{" "}
                <span className="text-zinc-100">Tu Nombre</span>, Junior .NET
                Developer.
              </h1>
              <p className="mt-4 max-w-md text-zinc-400">
                Construyo aplicaciones con C#, .NET y SQL. Explorando Next.js y
                el ecosistema moderno del frontend.
              </p>
            </div>
          </motion.article>

          {/* Stack — mediana */}
          <motion.article
            variants={item}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:scale-[1.05] hover:border-zinc-600 hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.08)] sm:col-span-2 sm:p-6"
          >
            <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-400">
              Stack
            </h2>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {stack.map(({ name, icon: Icon }) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-2 text-zinc-400 transition-colors group-hover:text-zinc-100"
                >
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 transition-colors group-hover:border-zinc-600">
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-medium sm:text-sm">{name}</span>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Proyectos */}
          {projects.map(({ title, description, icon: Icon }) => (
            <motion.article
              key={title}
              variants={item}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 hover:scale-[1.05] hover:border-zinc-600 hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.08)] sm:p-6"
            >
              <Icon className="mb-3 h-8 w-8 text-zinc-500 transition-colors group-hover:text-zinc-300" />
              <h3 className="font-semibold text-zinc-100">{title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{description}</p>
            </motion.article>
          ))}

          {/* Connect — pequeña */}
          <motion.article
            variants={item}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 hover:scale-[1.05] hover:border-zinc-600 hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.08)] sm:col-span-2 sm:p-6 lg:col-span-1"
          >
            <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-400">
              Connect
            </h2>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-3 lg:flex-col">
              {connectLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-medium text-zinc-100 transition-all hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-50"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              ))}
            </div>
          </motion.article>
        </motion.div>
      </div>
    </div>
  );
}
