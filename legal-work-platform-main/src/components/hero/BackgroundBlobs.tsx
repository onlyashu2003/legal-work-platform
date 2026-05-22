"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface BackgroundBlobsProps {
  className?: string;
}

const lightPills = [
  { top: "18%", left: "-22%", width: "72%", height: "56px", rotate: "-1deg" },
  { top: "34%", right: "-18%", width: "68%", height: "52px", rotate: "1.5deg" },
  { top: "52%", left: "6%", width: "58%", height: "48px", rotate: "-0.5deg" },
  { top: "68%", right: "-8%", width: "62%", height: "50px", rotate: "1deg" },
];

const darkPills = [
  { top: "16%", left: "-20%", width: "74%", height: "58px", rotate: "-2deg" },
  { top: "32%", right: "-16%", width: "70%", height: "54px", rotate: "2deg" },
  { top: "50%", left: "4%", width: "60%", height: "50px", rotate: "-1.5deg" },
  { top: "66%", right: "-10%", width: "64%", height: "52px", rotate: "1.5deg" },
  { top: "82%", left: "-12%", width: "55%", height: "48px", rotate: "-1deg" },
];

export function BackgroundBlobs({ className }: BackgroundBlobsProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div className="theme-bg-light absolute inset-0">
        {lightPills.map((pill, index) => (
          <motion.div
            key={`light-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ duration: 0.8, delay: index * 0.08 }}
            className="absolute rounded-full bg-[#E0E7FF]"
            style={{
              top: pill.top,
              left: pill.left,
              right: pill.right,
              width: pill.width,
              height: pill.height,
              transform: `rotate(${pill.rotate})`,
            }}
          />
        ))}
      </div>

      <div className="theme-bg-dark absolute inset-0">
        <div className="absolute left-[42%] top-[6%] h-[260px] w-[260px] rounded-full bg-[#2563EB]/22 blur-[100px]" />
        <div className="absolute right-[6%] top-[2%] h-[220px] w-[220px] rounded-full bg-[#EA580C]/18 blur-[90px]" />
        {darkPills.map((pill, index) => (
          <motion.div
            key={`dark-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.08 }}
            className="absolute rounded-full bg-[#111827]"
            style={{
              top: pill.top,
              left: pill.left,
              right: pill.right,
              width: pill.width,
              height: pill.height,
              transform: `rotate(${pill.rotate})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
