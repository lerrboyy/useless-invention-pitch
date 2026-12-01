// The Useless Invention Pitch Tank — make.fun entry (u-mrgonagent-...-ffc140a7)
// Writes one pitch line to /output/entry.txt, exactly as the gate requires:
// UTF-8 text, 1-200 characters, not only whitespace, no trailing newline.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "Investors, meet the ForgetWallet: it hides your cash so well even you can't find it — zero spending, zero savings, total financial peace.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line is ${chars} characters, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

// Clear only the CONTENTS of /output, never the directory itself:
// /output is the grader's mount point and removing it fails with EBUSY.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and prove it is byte-identical to the line: the sealed
// scorer reads the bytes, so a stray newline or encoding slip here is a 0.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the pitch line byte for byte");
}
if (back.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}
console.log(`wrote ${chars} characters to /output/entry.txt`);
