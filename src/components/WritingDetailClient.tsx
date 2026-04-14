"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import CustomCursor from "./CustomCursor";
import type { Article } from "@/data/articles";

const renderContent = (content: string) => {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          className="text-2xl md:text-3xl font-bold tracking-tight mt-12 mb-4"
        >
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre
          key={i}
          className="bg-card border border-card-border rounded-lg p-6 my-6 overflow-x-auto font-mono text-sm text-muted-foreground leading-relaxed"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-4" />);
    } else {
      elements.push(
        <p
          key={i}
          className="text-muted-foreground leading-[1.8] text-base md:text-lg"
        >
          {line}
        </p>
      );
    }
    i++;
  }

  return elements;
};

export default function WritingDetailClient({ article }: { article: Article }) {
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = "auto";
    document.body.style.cursor = "none";
    return () => {
      document.body.style.overflow = "hidden";
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.button
              onClick={() => router.push("/")}
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-accent transition-colors uppercase tracking-widest mb-12"
              data-cursor="BACK"
            >
              <ArrowLeft className="w-3 h-3" />
              Back
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex flex-wrap gap-3 font-mono text-xs text-muted-foreground mb-6">
              <span className="text-accent">{article.category}</span>
              <span>—</span>
              <span>{article.date}</span>
              <span>—</span>
              <span>{article.readTime} read</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-6">
              {article.title}
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed border-l-2 border-accent/40 pl-6 mb-12">
              {article.excerpt}
            </p>

            <div className="h-px bg-muted mb-12" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="space-y-1"
          >
            {renderContent(article.content)}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 pt-12 border-t border-muted flex items-center justify-between"
          >
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-accent transition-colors uppercase tracking-widest"
              data-cursor="BACK"
            >
              <ArrowLeft className="w-3 h-3" /> Back to portfolio
            </button>
            <span className="font-mono text-xs text-muted-foreground/40">
              {article.date}
            </span>
          </motion.div>
        </div>
      </div>
    </>
  );
}
