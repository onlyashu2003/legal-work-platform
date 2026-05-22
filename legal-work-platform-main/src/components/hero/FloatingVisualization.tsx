"use client";

import {
  CheckSquare,
  FileText,
  Gavel,
  Receipt,
} from "lucide-react";
import { FLOATING_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { FloatingCard } from "./FloatingCard";
import { PortalCard } from "./PortalCard";

const iconMap = {
  Receipt,
  Gavel,
  CheckSquare,
  FileText,
} as const;

interface FloatingVisualizationProps {
  className?: string;
}

export function FloatingVisualization({ className }: FloatingVisualizationProps) {
  return (
    <div
      data-testid="floating-visualization"
      className={cn(
        "relative mx-auto aspect-[4/3] w-full max-w-xl lg:max-w-none lg:aspect-auto lg:h-[520px]",
        className,
      )}
      aria-label="Platform feature visualization"
    >
      {FLOATING_ITEMS.map((item) => {
        const positionStyle = {
          top: item.position.top,
          right: item.position.right,
          bottom: item.position.bottom,
          left: item.position.left,
        };

        if (item.type === "portal") {
          return (
            <PortalCard
              key={item.id}
              name={item.name}
              message={item.message}
              matterId={item.matterId}
              timeAgo={item.timeAgo}
              delay={item.delay}
              className="z-20"
              style={positionStyle}
            />
          );
        }

        const Icon = iconMap[item.iconName];

        return (
          <FloatingCard
            key={item.id}
            color={item.color}
            rotation={item.rotation}
            icon={Icon}
            label={item.label}
            delay={item.delay}
            className="z-10"
            style={positionStyle}
          />
        );
      })}
    </div>
  );
}
