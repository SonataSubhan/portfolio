"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MouseReactiveBackground from "@/components/MouseReactiveBackground";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";

const useCountUp = (target: number, isActive: boolean, duration = 1.5) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isActive, target, duration]);
  return value;
};

const techStack = [
  { icon: SiNextdotjs, name: "Next.js", label: "App Router, RSC" },
  { icon: SiReact, name: "React", label: "Hooks, Context, Suspense" },
  { icon: SiTypescript, name: "TypeScript", label: "Strict, Generics" },
  { icon: SiNodedotjs, name: "Node.js", label: "REST, GraphQL" },
  { icon: SiDocker, name: "Docker", label: "Compose, Swarm" },
  { icon: SiKubernetes, name: "Kubernetes", label: "K8s, Helm, Argo" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] },
  }),
};

const cardVariant = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      delay: 0.2 + i * 0.08,
    },
  }),
};

export default function AboutScene(props: any) {
  const { isActive } = props;
  const years = useCountUp(8, isActive);
  const projects = useCountUp(40, isActive, 1.8);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: {
      y: -80,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-0 flex items-center p-8 md:p-24 overflow-hidden"
    >
      <MouseReactiveBackground />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center relative z-10">
        <div className="space-y-8">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-mono text-accent text-xs tracking-widest uppercase"
          >
            [01] Subhan // SonataDev
          </motion.div>

          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]"
            data-cursor="READ"
          >
            SUBHAN // SONATADEV
          </motion.h2>

          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              I bridge the gap between high-fidelity visual design and
              deep-system architecture. With nearly a decade of experience, I
              specialize in Next.js environments where performance is the
              primary feature.
            </p>
            <p>
              My approach treats frontend development as a rigorous engineering
              discipline. Whether it&apos;s orchestrating complex React patterns
              or deploying containerized micro-frontends, my focus is on
              building scalable, production-grade systems that maintain 60fps
              fluidity under extreme data loads.
            </p>
          </motion.div>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex gap-12 pt-8 border-t border-muted"
          >
            <div>
              <div className="text-4xl font-bold text-foreground tabular-nums">
                {years}+
              </div>
              <div className="text-xs font-mono text-muted-foreground mt-2 uppercase tracking-widest">
                Years Exp
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-foreground tabular-nums">
                {projects}+
              </div>
              <div className="text-xs font-mono text-muted-foreground mt-2 uppercase tracking-widest">
                Projects
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">100%</div>
              <div className="text-xs font-mono text-muted-foreground mt-2 uppercase tracking-widest">
                Craft
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hidden md:grid grid-cols-2 gap-3 h-[60vh]">
          {techStack.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.04, borderColor: "hsl(195 100% 60% / 0.6)" }}
                whileTap={{ scale: 0.97 }}
                className="flex flex-col items-center justify-center p-6 bg-card border border-card-border rounded-lg group cursor-default"
                data-cursor="VIEW"
              >
                <Icon className="w-10 h-10 text-muted-foreground group-hover:text-accent transition-colors duration-400 mb-3" />
                <span className="font-mono text-xs text-foreground font-medium">
                  {tech.name}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground mt-1 text-center leading-tight">
                  {tech.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
