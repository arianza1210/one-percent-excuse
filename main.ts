// A working entry for make.fun's "The One Percent Excuse" (Node 22, standard library only).
//
// The entry is one line: the excuse a laptop gives for dying at one percent battery. The line lives in
// excuse.txt beside this file, so a new line is a new commit and nothing else. The gate takes UTF-8 text of 1
// to 200 characters that is not only white space; this program refuses anything else instead of sending it.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 200;

const raw = readFileSync(new URL('./excuse.txt', import.meta.url), 'utf8');
const line = raw.replace(/\r\n/g, '\n').trim();
const chars = [...line].length;

const refusals: string[] = [];
if (chars < 1) refusals.push('text: excuse.txt is empty, and the gate wants 1 to 200 characters');
if (chars > MAX_CHARS) refusals.push(`text: ${chars} characters, past the gate's ${MAX_CHARS}`);
if (line === '') refusals.push('text: excuse.txt is only white space, which the gate refuses');
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(line)) refusals.push('text: control characters the gate may read as not text');

if (refusals.length > 0) {
  for (const line of refusals) console.error(line);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), line + '\n');
  console.error(`${chars} characters written to ${join(out, 'entry.txt')}`);
}
