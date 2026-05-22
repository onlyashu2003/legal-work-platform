import type { VisualizationItem } from "./types";

export const HERO_HEADLINE = {
  part1: "A single platform to ",
  emphasis1: "manage",
  part2: " every part of your ",
  emphasis2: "legal work",
} as const;

export const HERO_SUBTEXT =
  "Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.";

export const FLOATING_ITEMS: VisualizationItem[] = [
  {
    id: "billing",
    type: "pill",
    color: "blue",
    rotation: -8,
    label: "Billing",
    iconName: "Receipt",
    position: { top: "8%", left: "4%" },
    delay: 0.1,
  },
  {
    id: "matters",
    type: "pill",
    color: "orange",
    rotation: 12,
    label: "Matters",
    iconName: "Gavel",
    position: { top: "6%", right: "8%" },
    delay: 0.2,
  },
  {
    id: "portal",
    type: "portal",
    name: "John Doe - Portal",
    message: "Hey! Could you please review a document for me?",
    matterId: "MAT-2233",
    timeAgo: "2 h ago",
    position: { top: "32%", left: "12%" },
    delay: 0.35,
  },
  {
    id: "documents",
    type: "pill",
    color: "dark",
    rotation: -14,
    label: "Documents",
    iconName: "FileText",
    position: { bottom: "18%", left: "6%" },
    delay: 0.45,
  },
  {
    id: "tasks",
    type: "pill",
    color: "dark",
    rotation: 10,
    label: "Tasks",
    iconName: "CheckSquare",
    position: { bottom: "12%", right: "10%" },
    delay: 0.55,
  },
];
