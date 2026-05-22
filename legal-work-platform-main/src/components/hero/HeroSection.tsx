"use client";

import { motion } from "framer-motion";
import { HERO_HEADLINE, HERO_SUBTEXT } from "@/lib/constants";
import { BackgroundBlobs } from "./BackgroundBlobs";
import { FloatingVisualization } from "./FloatingVisualization";
import { ThemeToggle } from "./ThemeToggle";

export function HeroSection() {
  return (
    <section
      data-testid="hero-section"
      style={{ backgroundColor: "var(--page-bg)", color: "var(--page-text)" }}
      className="relative min-h-screen overflow-hidden transition-[background-color,color] duration-300"
    >
      <BackgroundBlobs />
      <ThemeToggle />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 lg:flex-row lg:items-center lg:gap-12 lg:px-10 xl:gap-16">
        <div className="z-10 flex-1 lg:max-w-xl xl:max-w-2xl">
          <motion.h1
            data-testid="hero-headline"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]"
          >
            {HERO_HEADLINE.part1}
            <span className="font-bold text-[var(--hero-accent)]">{HERO_HEADLINE.emphasis1}</span>
            {HERO_HEADLINE.part2}
            <span className="font-bold text-[var(--hero-accent)]">{HERO_HEADLINE.emphasis2}</span>
          </motion.h1>

          <motion.p
            data-testid="hero-subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[var(--hero-subtext)] sm:text-lg"
          >
            {HERO_SUBTEXT}
          </motion.p>
        </div>

        <div className="relative z-10 mt-14 flex flex-1 items-center justify-center lg:mt-0">
          <div className="hidden w-full md:block max-md:!hidden">
            <FloatingVisualization />
          </div>

          <div
            data-testid="mobile-floating-summary"
            className="flex w-full flex-wrap justify-center gap-3 md:hidden"
          >
            {["Billing", "Matters", "Tasks", "Documents"].map((label) => (
              <span
                key={label}
                className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[var(--page-text)] shadow-sm ring-1 ring-[var(--bg-pill)]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
