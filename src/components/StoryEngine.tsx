"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import HomeScene from "@/scenes/HomeScene";
import AboutScene from "@/scenes/AboutScene";
import ProjectsScene from "@/scenes/ProjectsScene";
import WritingScene from "@/scenes/WritingScene";
import ContactScene from "@/scenes/ContactScene";
import SceneNav from "./SceneNav";
import CustomCursor from "./CustomCursor";

const SCENES = [
  { id: "home", component: HomeScene },
  { id: "about", component: AboutScene },
  { id: "projects", component: ProjectsScene },
  { id: "writing", component: WritingScene },
  { id: "contact", component: ContactScene },
];

export default function StoryEngine() {
  const [currentScene, setCurrentScene] = useState(0);
  const isTransitioning = useRef(false);
  const touchStartY = useRef(0);

  const changeScene = (next: number) => {
    if (isTransitioning.current) return;
    if (next < 0 || next >= SCENES.length) return;
    isTransitioning.current = true;
    setCurrentScene(next);
    setTimeout(() => {
      isTransitioning.current = false;
    }, 1300);
  };

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) < 30) return;
    if (e.deltaY > 0) changeScene(currentScene + 1);
    else changeScene(currentScene - 1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStartY.current - e.changedTouches[0].clientY;
    if (delta > 50) changeScene(currentScene + 1);
    else if (delta < -50) changeScene(currentScene - 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown")
        changeScene(currentScene + 1);
      else if (e.key === "ArrowUp" || e.key === "PageUp")
        changeScene(currentScene - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentScene]);

  return (
    <>
      <CustomCursor />
      <div
        className="h-screen w-full overflow-hidden relative bg-background text-foreground"
        onWheel={onWheel}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence mode="wait">
          {SCENES.map((scene, index) => {
            if (index !== currentScene) return null;
            const SceneComponent = scene.component;
            return (
              <SceneComponent
                key={scene.id}
                isActive={index === currentScene}
              />
            );
          })}
        </AnimatePresence>

        <SceneNav
          currentScene={currentScene}
          totalScenes={SCENES.length}
          onNavigate={changeScene}
        />
      </div>
    </>
  );
}
