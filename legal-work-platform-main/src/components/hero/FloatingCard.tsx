"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { FloatingCardColor, FloatingCardProps } from "@/lib/types";

const colorStyles: Record<
  FloatingCardColor,
  { container: string; iconWrap: string; icon: string; label: string }
> = {
  blue: {
    container:
      "bg-[#2563EB] shadow-[0_10px_32px_rgba(37,99,235,0.28)] dark:shadow-[0_12px_48px_rgba(37,99,235,0.45)]",
    iconWrap: "bg-white/20",
    icon: "text-white",
    label: "text-white",
  },
  orange: {
    container:
      "bg-[#E67E22] shadow-[0_10px_32px_rgba(230,126,34,0.28)] dark:bg-[#EA580C] dark:shadow-[0_12px_48px_rgba(234,88,12,0.45)]",
    iconWrap: "bg-white/20",
    icon: "text-white",
    label: "text-white",
  },
  dark: {
    container:
      "bg-[#2D263D] shadow-[0_10px_32px_rgba(45,38,61,0.35)] dark:bg-[#1E1B35]/90 dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)] dark:ring-1 dark:ring-white/5",
    iconWrap: "bg-[#F97316]/15",
    icon: "text-[#F97316]",
    label: "text-[#F97316]",
  },
};

export function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
  className,
  style,
  delay = 0,
}: FloatingCardProps) {
  const styles = colorStyles[color];

  return (
    <motion.div
      data-testid={`floating-card-${label.toLowerCase()}`}
      initial={{ opacity: 0, y: 24, rotate: rotation - 6 }}
      animate={{ opacity: 1, y: 0, rotate: rotation }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        scale: 1.05,
        rotate: rotation + 2,
        transition: { duration: 0.25 },
      }}
      className={cn("absolute will-change-transform", className)}
      style={style}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "flex items-center gap-3 rounded-full px-5 py-3.5 sm:px-6 sm:py-4",
          styles.container,
        )}
      >
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11",
            styles.iconWrap,
          )}
        >
          <Icon className={cn("h-5 w-5 sm:h-[22px] sm:w-[22px]", styles.icon)} />
        </span>
        <span
          className={cn(
            "whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg",
            styles.label,
          )}
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

export type { LucideIcon };
