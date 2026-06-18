import type { Module } from "../../../renderer/types";
import { lesson15_1 } from "./lesson-15.1";
import { lesson15_2 } from "./lesson-15.2";
import { lesson15_3 } from "./lesson-15.3";
import { lesson15_4 } from "./lesson-15.4";

export const module15: Module = {
  id: 15, title: "Real-World Projects", duration: "30-40 godzin",
  description: "E-commerce project, SaaS dashboard, complete CI/CD setup, capstone project i certification",
  level: "expert", icon: "🏆", order: 15,
  lessons: [lesson15_1, lesson15_2, lesson15_3, lesson15_4],
};
