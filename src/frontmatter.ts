import { parse } from "yaml";

/** Splits a markdown file into its YAML frontmatter and body. */
export function parseFrontmatter(text: string): { data: Record<string, unknown>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(text);
  if (!match) throw new Error("the file must start with a --- block");
  return { data: parse(match[1]) ?? {}, body: match[2] };
}
