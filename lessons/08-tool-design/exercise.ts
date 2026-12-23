// Write the body of a read_file tool that is safe and helpful.
//
// - Only files inside `root` may be read. "../secrets", absolute paths and
//   symlinks that lead outside must throw an Error containing "outside".
// - A missing file throws an Error that lists the files that do exist in
//   `root`, so Claude can correct itself in one step.
// - Output over `maxChars` is cut, ending with a note that contains the word
//   "truncated" and the file's full length.
export function readFileTool(root: string, path: string, maxChars = 10_000): string {
  throw new Error("TODO");
}
