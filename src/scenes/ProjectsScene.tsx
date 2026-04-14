"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Github, ExternalLink } from "lucide-react";
import MouseReactiveBackground from "@/components/MouseReactiveBackground";

const PROJECTS = [
  {
    id: 1,
    title: "NEXUS",
    subtitle: "High-Frequency Trading Dashboard",
    problem:
      "Real-time financial data visualization required sub-10ms rendering updates without main thread blocking.",
    thinking:
      "Implemented a custom WebGL charting engine bridged with React, using Next.js for server-side initial state injection to eliminate hydration layout shift.",
    solution:
      "A 60fps locked dashboard rendering 50k+ data points per second with zero UI stutter.",
    tech: ["Next.js", "WebGL", "TypeScript", "WebSockets"],
    accent: "195 100% 60%",
  },
  {
    id: 2,
    title: "OMNI",
    subtitle: "Enterprise Headless E-commerce",
    problem:
      "Legacy monolith struggled with global CDN distribution and complex variant state management.",
    thinking:
      "Decoupled the frontend using Next.js App Router, implementing advanced caching strategies and edge compute for dynamic pricing.",
    solution:
      "Sub-second LCP globally, 40% increase in conversion, completely edge-rendered architecture.",
    tech: ["Next.js App Router", "GraphQL", "Redis Edge", "Tailwind"],
    accent: "270 80% 65%",
  },
  {
    id: 3,
    title: "AURA",
    subtitle: "Generative AI Creative Suite",
    problem:
      "Complex multi-step AI generation pipelines required real-time progress visualization and robust error recovery.",
    thinking:
      "Architected a durable state machine using server actions and optimistic updates to keep the UI fluid during heavy inference tasks.",
    solution:
      "A cinematic, deeply interactive generative canvas that masks 30-second processing times behind beautiful fluid motion.",
    tech: ["React Server Components", "Framer Motion", "PostgreSQL", "OpenAI"],
    accent: "25 100% 60%",
  },
];

const MockVisual = ({ project }: { project: (typeof PROJECTS)[0] }) => (
  <motion.div
    key={project.id}
    initial={{
      opacity: 0,
      clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
    }}
    animate={{
      opacity: 1,
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    }}
    exit={{
      opacity: 0,
      clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
    }}
    transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
    className="absolute inset-0 rounded-xl overflow-hidden border border-muted/30 flex items-center justify-center"
    style={{ backgroundColor: `hsl(${project.accent} / 0.04)` }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40" />

    <div
      className="relative w-3/4 h-3/4 rounded-lg overflow-hidden shadow-2xl border"
      style={{ borderColor: `hsl(${project.accent} / 0.3)` }}
    >
      <div
        className="h-8 border-b flex items-center px-4 gap-2"
        style={{
          backgroundColor: `hsl(${project.accent} / 0.08)`,
          borderColor: `hsl(${project.accent} / 0.2)`,
        }}
      >
        <div className="w-2 h-2 rounded-full bg-red-500/60" />
        <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
        <div className="w-2 h-2 rounded-full bg-green-400/60" />
        <span
          className="ml-auto font-mono text-[10px] uppercase tracking-widest"
          style={{ color: `hsl(${project.accent})` }}
        >
          {project.title}.dev
        </span>
      </div>
      <div className="p-4 sm:p-6 flex flex-col gap-3 bg-background/80">
        <motion.div
          className="h-3 rounded-full"
          style={{
            width: "40%",
            backgroundColor: `hsl(${project.accent} / 0.4)`,
          }}
          animate={{ width: ["30%", "50%", "40%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="h-2 w-2/3 bg-muted/40 rounded-full" />
        <motion.div
          className="mt-2 rounded-lg"
          style={{
            height: 60,
            backgroundColor: `hsl(${project.accent} / 0.08)`,
            borderColor: `hsl(${project.accent} / 0.2)`,
            borderWidth: 1,
            borderStyle: "solid",
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <div className="flex gap-2 sm:gap-3 mt-1">
          {[1, 2, 3].map((k) => (
            <div key={k} className="h-8 sm:h-10 flex-1 bg-muted/20 rounded" />
          ))}
        </div>
      </div>
    </div>

    <motion.div
      className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest"
      style={{ color: `hsl(${project.accent} / 0.5)` }}
      animate={{ opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {project.tech[0]}
    </motion.div>
  </motion.div>
);

export default function ProjectsScene() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () =>
    setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
  const prevProject = () =>
    setCurrentIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);

  const project = PROJECTS[currentIndex];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: {
      scale: 1.08,
      opacity: 0,
      filter: "blur(12px)",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-0 flex items-start lg:items-center p-4 sm:p-8 md:p-12 lg:p-16 xl:p-24 overflow-hidden"
    >
      <MouseReactiveBackground />
      {/* Background radial gradient */}
      <motion.div
        key={project.id}
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1.5 }}
        style={{
          background: `radial-gradient(ellipse at 70% 50%, hsl(${project.accent} / 0.8) 0%, transparent 60%)`,
        }}
      />

      <div className="w-full h-full max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center py-2 sm:py-4 lg:py-0">
        {/* ── LEFT PANEL ── */}
        <div className="lg:col-span-5 min-h-0 space-y-5 sm:space-y-7">
          {/* Section label */}
          <div className="font-mono text-xs tracking-widest uppercase flex items-center gap-3">
            <span style={{ color: `hsl(${project.accent})` }}>
              [02] Case Logs
            </span>
            <span className="text-muted-foreground">
              — Case Logs {currentIndex + 1}/{PROJECTS.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
              className="min-h-0 space-y-4 sm:space-y-5"
            >
              {/* Title block */}
              <div data-cursor="VIEW">
                <h2
                  className="text-3xl sm:text-5xl lg:text-[4.5vw] xl:text-[4vw] font-bold tracking-tighter leading-none"
                  style={{ color: `hsl(${project.accent})` }}
                >
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground mt-2">
                  {project.subtitle}
                </p>
              </div>

              {/* Problem / Thinking / Solution */}
              <div
                className="space-y-3 border-l-2 pl-4 sm:pl-6 ml-1 sm:ml-2"
                style={{ borderColor: `hsl(${project.accent} / 0.3)` }}
              >
                {[
                  { label: "Problem", text: project.problem, accent: false },
                  { label: "Thinking", text: project.thinking, accent: false },
                  { label: "Solution", text: project.solution, accent: true },
                ].map(({ label, text, accent }) => (
                  <div key={label}>
                    <span
                      className="block mb-1 font-mono text-[10px] uppercase tracking-widest"
                      style={accent ? { color: `hsl(${project.accent})` } : {}}
                    >
                      {label}
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-foreground line-clamp-2 sm:line-clamp-3 lg:line-clamp-none">
                      {text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 border rounded-full text-xs font-mono text-muted-foreground"
                    style={{ borderColor: `hsl(${project.accent} / 0.3)` }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA links */}
              <div className="flex flex-wrap gap-4 sm:gap-6 pt-1 sm:pt-2">
                <motion.button
                  whileHover={{ scale: 1.05, x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
                  data-cursor="CODE"
                >
                  <Github className="w-4 h-4" /> INSPECT REGISTRY
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
                  data-cursor="OPEN"
                >
                  <ExternalLink className="w-4 h-4" /> VIEW INSTANCE
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── RIGHT PANEL – Mock Visual ── */}
        <div className="lg:col-span-7 h-[28vh] sm:h-[34vh] md:h-[42vh] lg:h-[65vh] relative flex items-center justify-center pb-10 lg:pb-0">
          <AnimatePresence mode="wait">
            <MockVisual project={project} key={project.id} />
          </AnimatePresence>

          <div className="absolute bottom-0 right-0 flex gap-3 z-20">
            <motion.button
              onClick={prevProject}
              whileHover={{
                scale: 1.1,
                borderColor: `hsl(${project.accent})`,
              }}
              whileTap={{ scale: 0.92 }}
              className="p-3 sm:p-4 bg-background border border-border text-foreground rounded-full transition-colors"
              data-cursor="PREV"
              aria-label="Previous project"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
            <motion.button
              onClick={nextProject}
              whileHover={{
                scale: 1.1,
                borderColor: `hsl(${project.accent})`,
              }}
              whileTap={{ scale: 0.92 }}
              className="p-3 sm:p-4 bg-background border border-border text-foreground rounded-full transition-colors"
              data-cursor="NEXT"
              aria-label="Next project"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}