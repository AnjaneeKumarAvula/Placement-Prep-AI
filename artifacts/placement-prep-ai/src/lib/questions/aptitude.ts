import { aptitudePart1 } from "./aptitude-part1";
import { aptitudePart2 } from "./aptitude-part2";

export type AptitudeCategory =
  | "Quantitative"
  | "Logical"
  | "Verbal"
  | "DataInterpretation"
  | "NumberSeries";

export type AptitudeQuestion = {
  category: AptitudeCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const aptitudeQuestions: AptitudeQuestion[] = [
  ...aptitudePart1,
  ...aptitudePart2,
];

/** Fisher-Yates shuffle — returns a new shuffled array */
export function shuffleQuestions<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Returns up to `count` randomly-picked questions for a given category */
export function getRandomQuestions(
  category: AptitudeCategory,
  count = 20
): AptitudeQuestion[] {
  const pool = aptitudeQuestions.filter((q) => q.category === category);
  return shuffleQuestions(pool).slice(0, count);
}
