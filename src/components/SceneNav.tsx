"use client";

import { motion } from "framer-motion";

export default function SceneNav(props: any) {
  const { currentScene, totalScenes, onNavigate } = props;
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {Array.from({ length: totalScenes }).map((_: any, i: number) => (
        <button
          key={i}
          onClick={() => onNavigate(i)}
          className="relative w-2 h-2 group"
          aria-label={`Go to scene ${i}`}
        >
          <div
            className={`absolute inset-0 rounded-full transition-all duration-500 ${
              i === currentScene
                ? "bg-accent scale-150"
                : "bg-muted hover:bg-muted-foreground"
            }`}
          />
          {i === currentScene && (
            <motion.div
              layoutId="nav-indicator"
              className="absolute -inset-2 rounded-full border border-accent"
              initial={false}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
