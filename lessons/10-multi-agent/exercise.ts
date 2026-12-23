// Evaluator-optimizer: one agent writes, another judges, and the feedback goes
// back to the writer until the work passes or the rounds run out.
//
// - Round 1 calls write() with no arguments. Later rounds pass the previous
//   draft and the feedback on it.
// - Stop as soon as a draft passes, or after `maxRounds` drafts.
// - Return the last draft, whether it passed, and how many drafts were written.
export interface Verdict {
  pass: boolean;
  feedback: string;
}

export interface Result {
  draft: string;
  passed: boolean;
  rounds: number;
}

export async function refine(
  write: (previous?: { draft: string; feedback: string }) => Promise<string>,
  judge: (draft: string) => Promise<Verdict>,
  maxRounds = 3,
): Promise<Result> {
  throw new Error("TODO");
}
