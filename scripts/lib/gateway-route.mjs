// Adds run.local to, or removes it from, the shared gateway's file. Prints "changed" or "unchanged".
//   node gateway-route.mjs add|remove <gateway.mjs>
import { readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';

const [, , action, file] = process.argv;
const BLOCK = `  // >>> quinntyne-run
  let routeQuinntyneRun;
  try {
    const run = await import('../Quinntyne Run/route.mjs');
    httpsServer.addContext('run.local',{
      cert:read('../Tutti/tls/run.local.pem'),
      key:read('../Tutti/tls/run.local-key.pem')
    });
    routeQuinntyneRun = run.routeQuinntyneRun;
  } catch (error) {console.error('Quinntyne Run route unavailable:', error.message)}
  // <<< quinntyne-run
`;
const CALL = '    if (routeQuinntyneRun?.(req,res)) return;\n';
const SETUP = "  httpsServer.off('request',gateway.handleRequest);\n";
const HANDLER = "  httpsServer.on('request',(req,res)=>{\n";

const before = readFileSync(file, 'utf8');
let after = before.replace(BLOCK, '').replace(CALL, '');
if (action === 'add') {
  for (const anchor of [SETUP, HANDLER])
    if (after.split(anchor).length !== 2) {
      console.error(`The gateway has changed: cannot find ${anchor.trim()} once in ${file}`);
      process.exit(1);
    }
  after = after.replace(SETUP, () => BLOCK + SETUP).replace(HANDLER, () => HANDLER + CALL);
}
if (after === before) console.log('unchanged');
else {
  writeFileSync(`${file}.new`, after, { mode: statSync(file).mode });
  renameSync(`${file}.new`, file);
  console.log('changed');
}
