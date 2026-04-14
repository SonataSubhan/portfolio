"use client";

import { useEffect, useRef } from "react";

interface MouseReactiveBackgroundProps {
  className?: string;
}

export default function MouseReactiveBackground({
  className = "about-dotgrid",
}: MouseReactiveBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--gx", `${x}%`);
      el.style.setProperty("--gy", `${y}%`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`}
    />
  );
}
