export type { HRQuestion, HRCategory } from "./hr-part1";

import { hrPart1 } from "./hr-part1";
import { hrPart2 } from "./hr-part2";
import { hrPart3 } from "./hr-part3";
import type { HRCategory } from "./hr-part1";

export const hrCategories: HRCategory[] = [
  ...hrPart1,
  ...hrPart2,
  ...hrPart3,
];

// Legacy export kept for any other pages that may import it
export const hrQuestions = hrCategories.flatMap((cat) =>
  cat.questions.map((q) => ({ ...q, category: cat.title }))
);
