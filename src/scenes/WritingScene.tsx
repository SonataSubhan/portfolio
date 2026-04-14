"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ARTICLES } from "@/data/articles";
import MouseReactiveBackground from "@/components/MouseReactiveBackground";

const ScanLinesBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
    <motion.div
      className="absolute inset-0 scan-lines-bg"
      animate={{ y: [0, 8] }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
  </div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 1, 0.5, 1] },
  }),
};

export default function WritingScene() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(0);
  const [isCompactWidth, setIsCompactWidth] = useState(false);

  const featured = ARTICLES.find((a) => a.featured)!;
  const regular = ARTICLES.filter((a) => !a.featured);
  const articlesPerPage = isCompactWidth ? 1 : 2;
  const totalPages = Math.max(1, Math.ceil(regular.length / articlesPerPage));
  const paginatedRegular = regular.slice(
    currentPage * articlesPerPage,
    (currentPage + 1) * articlesPerPage
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const applyLayoutDensity = () => setIsCompactWidth(mediaQuery.matches);

    applyLayoutDensity();
    mediaQuery.addEventListener("change", applyLayoutDensity);
    return () => mediaQuery.removeEventListener("change", applyLayoutDensity);
  }, []);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages - 1));
  }, [totalPages]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { x: 80, opacity: 0, transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-0 flex flex-col p-4 sm:p-8 md:p-12 lg:p-24 overflow-hidden"
    >
      <MouseReactiveBackground />
      <ScanLinesBackground />

      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="font-mono text-accent text-xs tracking-widest uppercase mb-6 md:mb-10 relative z-10"
      >
        [03] Writing
      </motion.div>

      <div className="w-full max-w-7xl mx-auto flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 lg:gap-20 relative z-10">
        
        {/* Featured - Mobilde tam genişlik, daha iyi başlık ve aspect oranı */}
        <motion.button
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          onClick={() => router.push(`/writing/${featured.slug}`)}
          className="lg:col-span-7 group text-left"
          data-cursor="READ"
          whileHover={{ scale: 1.01 }} // hafif scale mobilde de güzel durur
          whileTap={{ scale: 0.985 }}
        >
          <div className="border-t border-border pt-6 md:pt-8">
            <div className="flex flex-wrap gap-3 md:gap-4 font-mono text-xs text-muted-foreground mb-6">
              <span>{featured.date}</span>
              <span>—</span>
              <span>{featured.readTime}</span>
              <span>—</span>
              <span className="text-accent">{featured.category}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-[2.8vw] lg:text-[3.2vw] font-bold tracking-tight leading-[1.1] group-hover:text-accent transition-colors duration-500">
              {featured.title}
            </h2>

            <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl text-sm md:text-base line-clamp-3 md:line-clamp-none">
              {featured.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-accent">
              <span>Read article</span>
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </div>

            {/* Aspect oranı mobilde daha dik olsun */}
            <div className="mt-6 overflow-hidden aspect-[16/9] sm:aspect-[16/7] md:aspect-[16/7] relative rounded-lg border border-border group-hover:border-accent/30 transition-colors duration-500">
              <div className="absolute inset-0 bg-card flex items-center justify-center overflow-hidden">
                {/* placeholder animasyonların aynı kalabilir */}
                <motion.div
                  className="w-32 h-32 border border-muted/40 rotate-45"
                  animate={{ rotate: [45, 90, 45] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute w-16 h-16 border border-accent/30 rotate-12"
                  animate={{ rotate: [12, -20, 12], scale: [1, 1.15, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-xs text-muted-foreground/40 uppercase tracking-widest">
                Featured
              </div>
            </div>
          </div>
        </motion.button>

        {/* Regular articles - daha iyi gap ve başlık boyutu */}
        <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8 lg:gap-10">
          {paginatedRegular.map((article, i) => (
            <motion.button
              key={article.slug}
              custom={i + 2 + currentPage * articlesPerPage}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              whileHover={{ x: 6 }}           // mobilde de hafif kayma güzel durur
              whileTap={{ x: 2, scale: 0.985 }}
              onClick={() => router.push(`/writing/${article.slug}`)}
              className="group text-left border-t border-border pt-6 w-full"
              data-cursor="READ"
            >
              <div className="flex gap-3 font-mono text-xs text-muted-foreground mb-3">
                <span>{article.date}</span>
                <span>—</span>
                <span>{article.readTime}</span>
                <span>—</span>
                <span className="text-accent">{article.category}</span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold tracking-tight leading-snug group-hover:text-accent transition-colors duration-300">
                {article.title}
              </h3>

              <p className="mt-2 text-muted-foreground text-sm leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-2">
                {article.excerpt}
              </p>

              <div className="mt-4 font-mono text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Read →
              </div>
            </motion.button>
          ))}

          <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-border pt-4">
            <span className="font-mono text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground">
              Page {currentPage + 1} / {totalPages}
            </span>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                disabled={currentPage === 0}
                className="flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-widest border border-border rounded-md text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:border-accent/60 transition-colors"
                data-cursor="PREV"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={currentPage === totalPages - 1}
                className="flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-widest border border-border rounded-md text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:border-accent/60 transition-colors"
                data-cursor="NEXT"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}