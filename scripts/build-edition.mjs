#!/usr/bin/env node
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rawEdition = (process.argv[2] || 'standard').toLowerCase();
const shouldPackage = process.argv.includes('--package');

const validEditions = ['standard', 'lite', 'beta'];
if (!validEditions.includes(rawEdition)) {
  console.error(`Edición inválida "${rawEdition}". Usa: standard | lite | beta`);
  process.exit(1);
}

const env = {
  ...process.env,
  STREAMDAEMON_EDITION: rawEdition,
  VITE_EDITION: rawEdition,
};

function run(cmd, cwd = rootDir) {
  console.log(`\n▶ [${rawEdition.toUpperCase()}] ${cmd}`);
  execSync(cmd, { cwd, env, stdio: 'inherit' });
}

console.log(`\n═══════════════════════════════════════════════════`);
console.log(`  StreamDaemon Build Pipeline · Edition: ${rawEdition.toUpperCase()}`);
console.log(`═══════════════════════════════════════════════════`);

run('npm run build -w packages/shared');
run('npm run build -w packages/frontend');
run('npm run build -w packages/backend');
run('npm run build -w packages/desktop');

// Sync frontend dist + prisma client into packages/desktop/extra
const desktopDir = path.join(rootDir, 'packages/desktop');
const extraDir = path.join(desktopDir, 'extra');
const frontendDist = path.join(rootDir, 'packages/frontend/dist');
const targetFrontendDist = path.join(extraDir, 'frontend/dist');

fs.rmSync(extraDir, { recursive: true, force: true });
fs.cpSync(frontendDist, targetFrontendDist, {
  recursive: true,
  force: true,
  filter: (src) => {
    if (src.includes('.tmp')) return false;
    // Lite excludes heavy 2D avatar sprites (5.27 MB)
    if (rawEdition === 'lite' && src.replace(/\\/g, '/').includes('/sprites')) return false;
    return true;
  },
});

const backendEnv = path.join(rootDir, 'packages/backend/.env');
if (fs.existsSync(backendEnv)) {
  fs.cpSync(backendEnv, path.join(extraDir, 'backend.env'), { force: true });
}

const prismaClientDir = path.join(rootDir, 'node_modules/.prisma/client');
if (fs.existsSync(prismaClientDir)) {
  fs.cpSync(prismaClientDir, path.join(extraDir, '.prisma/client'), {
    recursive: true,
    force: true,
    filter: (s) => !s.includes('.tmp'),
  });
}

// Persist edition marker inside extra so packaged Electron knows its exact edition at runtime
fs.writeFileSync(path.join(extraDir, 'edition.txt'), rawEdition, 'utf-8');

if (shouldPackage) {
  run(`npx electron-builder --win --x64 --config electron-builder.${rawEdition}.json`, desktopDir);
}

console.log(`\n✅ Build de StreamDaemon [${rawEdition.toUpperCase()}] completado.`);
