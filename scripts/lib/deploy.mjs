// Starts the deploy script for this computer: deploy-local.ps1 on Windows, deploy-local on a Mac.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const args = process.argv.slice(2);
const { status, error } =
  process.platform === 'win32'
    ? spawnSync(
        'pwsh',
        ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script('deploy-local.ps1'), ...args.map((a) => a.replace(/^--/, '-'))],
        { stdio: 'inherit' },
      )
    : spawnSync(script('deploy-local'), args, { stdio: 'inherit' });
if (error) console.error(`deploy-local: ${error.message}`);
process.exit(status ?? 1);
