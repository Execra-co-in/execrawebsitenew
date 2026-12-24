import { execSync } from 'node:child_process';
import fs from 'node:fs';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

run('npx vite build');
run('npx vite build --ssr scripts/prerender.mjs --outDir .ssr-temp');
run('node .ssr-temp/prerender.js');
fs.rmSync('.ssr-temp', { recursive: true, force: true });
