// One-Star Review, Written by the Cat — make.fun entry.
// Cat review: fancy chair vs cardboard box — the cat claims the box and shreds the meeting notes.
// Node 22, standard library only. Writes the entry to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR when set).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "One star. He bought himself a fancy chair and gave me a cardboard box. I claimed the box, then shredded his meeting notes.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
