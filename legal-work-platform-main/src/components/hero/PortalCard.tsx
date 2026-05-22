"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { PortalCardProps } from "@/lib/types";

export function PortalCard({
  name,
  message,
  matterId,
  timeAgo,
  avatarUrl = "/avatars/john-doe.svg",
  className,
  style,
  delay = 0,
}: PortalCardProps) {
  return (
    <motion.div
      data-testid="portal-card"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className={cn("absolute max-w-[min(100%,320px)] will-change-transform", className)}
      style={style}
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 5 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "overflow-hidden rounded-2xl shadow-[0_12px_40px_rgba(93,92,141,0.14)]",
          "bg-[#A5B4FC] dark:bg-[#1E293B]/95 dark:shadow-[0_16px_48px_rgba(0,0,0,0.45)]",
          "dark:ring-1 dark:ring-white/10 dark:backdrop-blur-md",
        )}
      >
        <div className="flex">
          <div className="w-1.5 shrink-0 bg-[#F97316]" aria-hidden />
          <div className="flex flex-1 items-start gap-3 px-4 py-4">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-white/80 dark:ring-slate-600">
              <Image
                src={avatarUrl}
                alt={`${name} avatar`}
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#2D2F45] dark:text-slate-100">
                {name}
              </p>
              <p className="mt-1 text-sm leading-snug text-[#4B4E6D]/90 dark:text-slate-300">
                {message}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-wide text-[#4B4E6D]/60 dark:text-slate-500">
                {matterId} · {timeAgo}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
