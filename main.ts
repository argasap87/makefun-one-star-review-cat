// One-Star Review, Written by the Cat — a make.fun entry.
// The joke: the human gets the fancy chair, the cat gets a cardboard box —
// so the cat claims the box, then shreds the meeting notes. Feline justice.
// Runs on Node 22 with the standard library only, and writes the review
// to /output/entry.txt (or MAKEFUN_OUTPUT_DIR when that is set).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "One star. He bought himself a fancy chair and gave me a cardboard box. I claimed the box, then shredded his meeting notes.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
// One review, no trailing newline: the gate counts 1-130 characters as written.
