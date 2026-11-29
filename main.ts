// Sunday 29 November 2026, in one image — the runner.
//
// This repository carries the finished front page for 29 November 2026
// (entry.png: a 1024x1024 JPEG poster of the day's world news, six
// illustrated panels under a single masthead) and the program that hands
// it to the grader. The program runs offline: it reads the poster from
// beside this file, sniffs its format, measures it, checks it against
// the size gates, copies it byte-for-byte to entry.png in the output
// directory, and proves the copy by reading it back.
//
// To try it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ONE_MIB = 1024 * 1024;
const EDGE = 1024;

const JPEG_HEAD = Buffer.from([0xff, 0xd8, 0xff]);
const PNG_HEAD = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function sniffFormat(bytes: Buffer): 'JPEG' | 'PNG' | null {
  if (bytes.subarray(0, 3).equals(JPEG_HEAD)) return 'JPEG';
  if (bytes.subarray(0, 8).equals(PNG_HEAD)) return 'PNG';
  return null;
}

function measurePng(bytes: Buffer): [number, number] {
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

function measureJpeg(bytes: Buffer): [number, number] {
  // Step through the marker segments; a frame marker holds the size.
  let cursor = 2;
  while (cursor + 9 < bytes.length) {
    if (bytes[cursor] !== 0xff) {
      throw new Error('JPEG markers break at byte ' + cursor);
    }
    const code = bytes[cursor + 1];
    if (code === 0xd8 || code === 0x01 || (code >= 0xd0 && code <= 0xd7)) {
      cursor += 2;
      continue;
    }
    const span = bytes.readUInt16BE(cursor + 2);
    const isFrame =
      code >= 0xc0 && code <= 0xcf && code !== 0xc4 && code !== 0xc8 && code !== 0xcc;
    if (isFrame) {
      return [bytes.readUInt16BE(cursor + 7), bytes.readUInt16BE(cursor + 5)];
    }
    cursor += 2 + span;
  }
  throw new Error('this JPEG has no frame marker');
}

function fingerprint(bytes: Buffer): string {
  // SHA-256 over the exact bytes, so the delivery proof is not a
  // metadata guess — the file that lands is the file that was read.
  return createHash('sha256').update(bytes).digest('hex');
}

async function handOver(): Promise<void> {
  const base = dirname(fileURLToPath(import.meta.url));
  const poster = await readFile(join(base, 'entry.png'));

  const format = sniffFormat(poster);
  if (format === null) {
    throw new Error('entry.png is neither JPEG nor PNG');
  }
  if (poster.length > ONE_MIB) {
    throw new Error('entry.png is ' + poster.length + ' bytes, over the 1 MiB limit');
  }
  const [wide, tall] = format === 'PNG' ? measurePng(poster) : measureJpeg(poster);
  if (wide !== EDGE || tall !== EDGE) {
    throw new Error('entry.png measures ' + wide + 'x' + tall + ', wanted 1024x1024');
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const dest = join(outDir, 'entry.png');
  await mkdir(outDir, { recursive: true });
  await writeFile(dest, poster);

  const back = await readFile(dest);
  if ((await stat(dest)).size !== poster.length) {
    throw new Error('the delivered file is the wrong size');
  }
  if (sniffFormat(back) !== format) {
    throw new Error('the delivered file changed format');
  }
  if (fingerprint(back) !== fingerprint(poster)) {
    throw new Error('the delivered file differs from the poster');
  }
  console.log(
    'delivered entry.png — ' + format + ', ' + wide + 'x' + tall + ', ' +
    poster.length + ' bytes, sha256 ' + fingerprint(poster),
  );
}

await handOver();
