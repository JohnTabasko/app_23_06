import type { Module } from "../../../renderer/types";
import { lesson17_1 } from "./lesson-17.1";
import { lesson17_2 } from "./lesson-17.2";
import { lesson17_3 } from "./lesson-17.3";
import { lesson17_4 } from "./lesson-17.4";

export const module17: Module = {
  id: 17,
  title: "Fundamenty QA i strategia testowania",
  description: "Teoria jakości, piramida testów, techniki projektowania przypadków, risk-based testing, exploratory testing i bug reporting",
  duration: "14-18 godzin",
  level: "beginner",
  icon: "🧭",
  order: 17,
  lessons: [lesson17_1, lesson17_2, lesson17_3, lesson17_4],
};
