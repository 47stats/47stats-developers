import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(rootDir, '.env');

const env = { ...process.env };

if (fs.existsSync(envFile)) {
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const equalIndex = trimmed.indexOf('=');
    if (equalIndex === -1) continue;

    const key = trimmed.slice(0, equalIndex).trim();
    let value = trimmed.slice(equalIndex + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    env[key] = value;
  }
}

const target = process.argv[2];
if (!target) {
  console.log('Loaded environment variables from .env');
  console.log(`STATS_API_URL=${env.STATS_API_URL ?? ''}`);
  console.log(`STATS_API_KEY=${env.STATS_API_KEY ? '[set]' : '[not set]'}`);
  process.exit(0);
}

const scriptPath = path.join(rootDir, target);
const result = spawnSync(process.execPath, [scriptPath], {
  stdio: 'inherit',
  env,
  shell: false,
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 0);
