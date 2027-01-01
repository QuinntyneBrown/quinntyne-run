// Serves https://run.local on Windows, from the files of the last deploy. Installed beside route.mjs and wwwroot
// by scripts/deploy-local.ps1. Tutti's gateway has 127.0.0.1, so this listens on 127.0.0.2, which is also only
// this computer.
import http from 'node:http';
import https from 'node:https';
import { readFileSync } from 'node:fs';
import { routeQuinntyneRun } from './route.mjs';

const ADDRESS = '127.0.0.2';
const read = (name) => readFileSync(new URL(name, import.meta.url));

https
  .createServer({ cert: read('./tls/run.local.pem'), key: read('./tls/run.local-key.pem') }, (req, res) => {
    if (!routeQuinntyneRun(req, res)) res.writeHead(421).end();
  })
  .listen(443, ADDRESS);

http.createServer((req, res) => res.writeHead(308, { Location: `https://run.local${req.url}` }).end()).listen(80, ADDRESS);
