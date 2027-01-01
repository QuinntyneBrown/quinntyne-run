// How much of the hour is left. Usage: npm run clock -- 30   (30: the minute by which this step must be finished)
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const git = execFileSync('git', ['rev-parse', '--absolute-git-dir'], { encoding: 'utf8' }).trim();
const { startedAt } = JSON.parse(readFileSync(`${git}/prototype.json`, 'utf8'));
const used = (Date.now() - Date.parse(startedAt)) / 60_000;
const end = Number(process.argv[2] ?? 55);
const left = end - used;
console.log(`Minute ${used.toFixed(1)}. This step ends at minute ${end}: ${left.toFixed(1)} min left.`);
if (left <= 4) console.log('WRAP UP NOW: add nothing new. Make what is there work, commit, push, deploy and finish.');
