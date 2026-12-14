import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, at most 120 characters, excusing an oversleep.
// The mattress is cast as a landlord who keeps raising the rent at
// 3 a.m.; staying in bed becomes paying that rent off in hourly
// installments of drool. Concrete time, concrete payment, deadpan.
const excuse =
  "My mattress raised the rent again at 3 a.m., so I stayed in bed paying it off in hourly installments of drool.";

// The grader reads the entry from /output/entry.txt, so make sure the
// directory exists before writing, then write the line exactly as
// judged: no trailing newline, nothing after the punchline.
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");

// Echo it so a local run shows what was entered.
console.log(excuse);
console.log(`(${excuse.length} characters)`);
