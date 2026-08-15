import { mkdir, copyFile } from 'node:fs/promises';

const source = new URL('../public/_redirects', import.meta.url);
const targetDir = new URL('../dist/', import.meta.url);
const target = new URL('../dist/_redirects', import.meta.url);

await mkdir(targetDir, { recursive: true });
await copyFile(source, target);
