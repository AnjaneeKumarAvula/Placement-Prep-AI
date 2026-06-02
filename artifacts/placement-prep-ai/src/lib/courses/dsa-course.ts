import type { Course } from "./types";
import { dsaPart1Topics } from "./dsa-part1";
import { dsaPart2Topics } from "./dsa-part2";

export const dsaCourse: Course = {
  id: "dsa",
  title: "Data Structures & Algorithms",
  description:
    "Crack placement interviews with confidence. Master arrays, trees, graphs, dynamic programming, sorting, and complexity analysis — the topics every top tech company tests.",
  icon: "GitBranch",
  level: "All Levels",
  totalTopics: 20,
  estimatedHours: 24,
  topics: [...dsaPart1Topics, ...dsaPart2Topics],
};
