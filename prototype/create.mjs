// Starts a new game prototype: a Git repository with the skills, the issue tracker and a page that is already live at
// https://<name>.local, pushed to GitHub. The Tutti workflow "Prototype Development" runs this as its first step.
//   node prototype/create.mjs --name sky-hopper --title "Sky Hopper" --idea idea.md [--visibility private|public|none]
// Running it again with the same name and idea goes on where it stopped. It never touches a folder it did not make.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const began = Date.now();
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, '..');
const { values: o } = parseArgs({
  options: {
    name: { type: 'string' },
    title: { type: 'string' },
    idea: { type: 'string' },
    visibility: { type: 'string', default: 'private' },
    projects: { type: 'string', default: join(homedir(), 'projects') },
    'no-install': { type: 'boolean', default: false }, // for trying the scaffold alone
  },
});

const stop = (why) => {
  console.error(`create: ${why}`);
  process.exit(1);
};
const say = (what) => console.log(`create: ${what} (${Math.round((Date.now() - began) / 1000)} s)`);
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(o.name ?? '') || o.name.length > 40) stop('--name must be lowercase words joined by hyphens, up to 40 characters');
if (!/^[A-Za-z0-9][A-Za-z0-9 ]{0,39}$/.test(o.title ?? '')) stop('--title must be letters, digits and spaces, up to 40 characters');
if (!['private', 'public', 'none'].includes(o.visibility)) stop('--visibility must be private, public or none');
if (!o.idea || !existsSync(o.idea)) stop('--idea must be a file that holds the idea');

const idea = readFileSync(o.idea, 'utf8').trim();
const host = `${o.name}.local`;
const dir = join(o.projects, o.name);
const marker = join(dir, '.git', 'prototype.json');
const run = (command, args, options = {}) => execFileSync(command, args, { cwd: dir, stdio: 'inherit', ...options });
const read = (command, args) => {
  try {
    return execFileSync(command, args, { cwd: existsSync(dir) ? dir : source, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
};

const resuming = existsSync(marker) && JSON.parse(readFileSync(marker, 'utf8')).idea === idea;
const owner = o.visibility === 'none' ? null : read('gh', ['api', 'user', '-q', '.login']);
if (o.visibility !== 'none' && !owner) stop('GitHub is not signed in on this computer. Run "gh auth login", or use --visibility none');

if (!resuming) {
  const support = join(homedir(), 'Library', 'Application Support');
  const gateway = join(support, 'Baton', 'gateway.mjs');
  if (existsSync(dir)) stop(`${dir} already exists. Choose another name`);
  if (existsSync(join(support, o.title))) stop(`"${o.title}" is already the name of an installed app. Choose another title`);
  if (existsSync(gateway) && readFileSync(gateway, 'utf8').includes(`'${host}'`)) stop(`https://${host} is already in use. Choose another name`);
  if (owner && read('gh', ['repo', 'view', `${owner}/${o.name}`, '--json', 'name'])) stop(`GitHub already has ${owner}/${o.name}. Choose another name`);

  mkdirSync(dir, { recursive: true });
  run('git', ['init', '-q', '-b', 'main']);
  writeFileSync(marker, JSON.stringify({ idea, startedAt: new Date(began).toISOString() }));
}

// The first commit holds everything that is the same for every prototype.
if (!read('git', ['rev-parse', '--verify', 'HEAD'])) {
  const own = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8'));
  const words = o.name.split('-');
  const names = [
    ['__NAME__', o.name],
    ['__TITLE__', o.title],
    ['__HOST__', host],
    ['__VITE__', own.devDependencies.vite],
    ['__TYPESCRIPT__', own.devDependencies.typescript],
  ];
  // This app's own installer, under the prototype's name.
  const installer = [
    ['run\\.local', host.replaceAll('.', '\\.')],
    ['run.local', host],
    ['Quinntyne Run', o.title],
    ['QUINNTYNE_RUN', words.join('_').toUpperCase()],
    ['QuinntyneRun', words.map((w) => w[0].toUpperCase() + w.slice(1)).join('')],
    ['quinntyne-run', o.name],
  ];
  const rewrite = (path, pairs) => {
    if (statSync(path).isDirectory()) return readdirSync(path).forEach((name) => rewrite(join(path, name), pairs));
    const before = readFileSync(path, 'utf8');
    const after = pairs.reduce((text, [from, to]) => text.replaceAll(from, to), before);
    if (after !== before) writeFileSync(path, after);
  };
  const copy = (from, to = from) => cpSync(join(source, from), join(dir, to), { recursive: true });

  for (const path of ['scripts', '.githooks', 'docs/local-hosting.md', 'tools/issues-viewer']) {
    copy(path);
    rewrite(join(dir, path), installer);
  }
  for (const path of ['.claude/skills', '.agents/skills', 'docs/issues/TEMPLATE.md', 'docs/issues/README.md', 'CLAUDE.md', '.gitignore', 'tsconfig.json']) copy(path);
  cpSync(join(here, 'starter'), dir, { recursive: true });
  for (const path of readdirSync(join(here, 'starter'), { recursive: true, withFileTypes: true }))
    if (path.isFile()) rewrite(join(dir, join(path.parentPath, path.name).slice(join(here, 'starter').length)), names);
  cpSync(join(dir, '.claude/skills/building-game-prototypes'), join(dir, '.agents/skills/building-game-prototypes'), { recursive: true });
  const index = join(dir, 'docs/issues/README.md');
  writeFileSync(index, readFileSync(index, 'utf8').replace(/(## Index\n)[\s\S]*$/, '$1'));
  writeFileSync(join(dir, 'docs/idea.md'), `# ${o.title}: the idea\n\n${idea}\n`);
  say(`wrote ${dir}`);
  if (o['no-install']) process.exit(0);

  run('npm', ['install', '--no-audit', '--no-fund', '--silent']);
  run('npm', ['run', '--silent', 'build', '--', '--logLevel', 'warn']);
  run('git', ['add', '-A']);
  run('git', ['commit', '-q', '-m', `Start ${o.title} with skills, issue tracking and local hosting`]);
  say('built and committed');
}

if (owner && !read('git', ['remote', 'get-url', 'origin'])) {
  run('gh', ['repo', 'create', `${owner}/${o.name}`, `--${o.visibility}`, '--source', '.', '--remote', 'origin', '--description', `${o.title}, a playable prototype`]);
}
if (owner) {
  run('git', ['push', '-q', '-u', 'origin', 'main']);
  const tip = read('git', ['ls-remote', 'origin', 'refs/heads/main'])?.split('\t')[0];
  if (tip !== read('git', ['rev-parse', 'HEAD'])) stop('GitHub does not have the last commit');
  say(`pushed to https://github.com/${owner}/${o.name} (${o.visibility})`);
}
run('scripts/deploy-local', []);
say(`live at https://${host}`);
