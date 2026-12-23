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
  const skills: Score["skills"] = {};
  let correct = 0;

  for (const { expected, actual } of outcomes) {
    for (const name of [expected, actual]) {
      if (name !== "none") skills[name] ??= { missed: 0, falseFires: 0 };
    }
    if (expected === actual) {
      correct++;
      continue;
    }
    if (expected !== "none") skills[expected].missed++;
    if (actual !== "none") skills[actual].falseFires++;
  }
  return { accuracy: correct / outcomes.length, skills };
}
