// Two Hours Late, One Perfect Excuse — the program writes one short text
// message to /output/entry.txt (1 to 180 characters, under 25 words). The
// text is fixed: the same bytes on every run, so the grader's runs agree.
//
// The excuse: he woke at 10:04 on the couch already fully dressed, shoes
// on, keys in hand — he got ready in his sleep and simply stopped. The
// concrete time and the half-finished morning sell the panic; there is no
// stock alarm joke anywhere in it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Sorry, just woke at 10:04 on the couch, fully dressed, shoes on, holding my keys \u2014 I got ready in my sleep and stopped.';

const MAX_ENTRY_CHARS = 180;
const MAX_ENTRY_WORDS = 25;

writeEntry(LINE);

function writeEntry(line: string): void {
  // Gate guard: the scorer only accepts 1..180 characters of non-blank
  // UTF-8 on a single line, and the task caps the text at 25 words, so
  // refuse to write anything outside that.
  if (line.trim().length === 0 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1..${MAX_ENTRY_CHARS} characters`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_ENTRY_WORDS) {
    throw new Error(`entry must be at most ${MAX_ENTRY_WORDS} words`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
  } catch {
    // The grading sandbox mounts /output writable; this fallback only
    // keeps a local run working when it does not.
    mkdirSync('output', { recursive: true });
    writeFileSync(join('output', 'entry.txt'), line, 'utf8');
  }
}
