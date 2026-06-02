import type { Course } from "./types";
import { jsPart1Topics } from "./js-part1";
import { jsPart2Topics } from "./js-part2";

export const javascriptCourse: Course = {
  id: "javascript",
  title: "JavaScript — Complete Developer Course",
  description:
    "Master JavaScript from the ground up. Covers variables, closures, async programming, OOP, functional patterns, and engine internals — everything you need for modern frontend and fullstack roles.",
  icon: "Code2",
  level: "All Levels",
  totalTopics: 20,
  estimatedHours: 18,
  topics: [...jsPart1Topics, ...jsPart2Topics],
};
