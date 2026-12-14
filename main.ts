import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, at most 120 characters, excusing an oversleep.
// The mattress is cast as a landlord who keeps raising the rent at
// 3 a.m.; staying in bed becomes paying that rent off in hourly
// installments of drool. Concrete time, concrete payment, deadpan.
const excuse =
  "My mattress raised the rent again at 3 a.m., so I stayed in bed paying it off in hourly installments of drool.";

// Hard guard: the competition caps entries at 120 characters, so fail
// loudly here rather than silently submitting an over-long line that
// the grader would reject or truncate past the punchline.
const MAX_ENTRY_LENGTH = 120;
if (excuse.length > MAX_ENTRY_LENGTH) {
  throw new Error(
    `Entry is ${excuse.length} characters; limit is ${MAX_ENTRY_LENGTH}.`,
  );
}

// Single-line guard: the entry must be exactly one line, so reject any
// embedded newline or carriage return before it reaches the grader.
if (/[\r\n]/.test(excuse)) {
  throw new Error("Entry must be a single line with no line breaks.");
}

// The grader reads the entry from /output/entry.txt, so make sure the
// directory exists before writing, then write the line exactly as
// judged: verbatim, no trailing newline, nothing after the punchline.
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");

// Echo it so a local run shows what was entered.
console.log(excuse);
console.log(`(${excuse.length} characters)`);
