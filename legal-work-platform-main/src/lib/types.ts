import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

export type FloatingCardColor = "blue" | "orange" | "dark";

export interface FloatingCardProps {
  color: FloatingCardColor;
  rotation: number;
  icon: LucideIcon;
  label: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}

export interface PortalCardProps {
  name: string;
  message: string;
  matterId: string;
  timeAgo: string;
  avatarUrl?: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}

export interface FloatingCardConfig {
  id: string;
  type: "pill";
  color: FloatingCardColor;
  rotation: number;
  label: string;
  iconName: "Receipt" | "Gavel" | "CheckSquare" | "FileText";
  position: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  delay: number;
}

export interface PortalCardConfig {
  id: string;
  type: "portal";
  name: string;
  message: string;
  matterId: string;
  timeAgo: string;
  position: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  delay: number;
}

export type VisualizationItem = FloatingCardConfig | PortalCardConfig;
