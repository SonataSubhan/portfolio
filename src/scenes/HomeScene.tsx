"use client";

import { motion } from "framer-motion";
import MouseReactiveBackground from "@/components/MouseReactiveBackground";

export default function HomeScene() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -60, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 flex flex-col items-center justify-center px-6 sm:px-12 overflow-hidden"
    >
      <MouseReactiveBackground />
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[560px] max-h-[560px] rounded-full bg-accent/[0.05] blur-[100px]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-accent/[0.03] blur-[80px]"
          animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-start gap-2">
        <div className="overflow-visible w-full">
          <motion.h1
            className="font-bold tracking-tighter uppercase leading-none text-transparent bg-clip-text bg-gradient-to-br from-foreground via-foreground/80 to-muted-foreground select-none"
            style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
          >
            PRECISION
          </motion.h1>
        </div>

        <div className="overflow-visible w-full pl-[8%] sm:pl-[12%]">
          <motion.h1
            className="font-bold tracking-tighter uppercase leading-none text-accent select-none"
            style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1], delay: 0.22 }}
          >
            ENGINEER
          </motion.h1>
        </div>

        <motion.div
          className="mt-10 sm:mt-14 ml-1 border-l-2 border-muted pl-5 sm:pl-7 max-w-sm sm:max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1], delay: 0.42 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <motion.span
              className="block w-2 h-2 rounded-full bg-accent flex-shrink-0"
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="font-mono text-accent tracking-widest text-[0.65rem] sm:text-xs uppercase">
              SonataDev • High-Throughput Web Systems
            </span>
          </div>
          <p className="font-mono text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Architecting high-throughput web systems where cinematic motion meets
            sub-millisecond latency. I build digital infrastructure for products
            that cannot afford to lag.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 sm:bottom-10 left-6 sm:left-12 font-mono text-[0.6rem] sm:text-xs text-muted-foreground/40 tracking-widest uppercase flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        Scroll to explore
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          ↓
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
