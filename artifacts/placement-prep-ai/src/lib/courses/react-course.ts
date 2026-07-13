import type { Course } from "./types";
import { reactPart1Topics } from "./react-part1";
import { reactPart2Topics } from "./react-part2";

export const reactCourse: Course = {
  id: "react",
  title: "React — Complete Developer Course",
  description:
    "Master React from components to advanced patterns. Covers hooks, state management, routing, performance, Context API, and real-world patterns used in production applications.",
  icon: "Atom",
  level: "Intermediate",
  totalTopics: 13,
  estimatedHours: 16,
  topics: [...reactPart1Topics, ...reactPart2Topics],
};
