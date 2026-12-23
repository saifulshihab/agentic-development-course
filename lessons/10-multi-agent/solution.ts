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
  let draft = await write();
  for (let rounds = 1; ; rounds++) {
    const { pass, feedback } = await judge(draft);
    if (pass || rounds >= maxRounds) return { draft, passed: pass, rounds };
    draft = await write({ draft, feedback });
  }
}
