// Turn raw outcomes into numbers that tell you what to fix.
//
// accuracy   Share of outcomes where actual equals expected.
// skills     For every skill that was expected or chosen (never "none"):
//   missed     how often it should have fired but didn't
//   falseFires how often it fired but shouldn't have
export interface Outcome {
  request: string;
  expected: string;
  actual: string;
}

export interface Score {
  accuracy: number;
  skills: Record<string, { missed: number; falseFires: number }>;
}

export function score(outcomes: Outcome[]): Score {
  throw new Error("TODO");
}
