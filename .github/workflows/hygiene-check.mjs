// Repo hygiene check. Scans tracked markdown and text files.
// Patterns are built from pieces so this file never contains the strings it looks for.
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const files = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean);
const textExt = /\.(md|txt|markdown|yml|yaml|json)$/i;
const problems = [];

const emDash = String.fromCharCode(0x2014);
const enDash = String.fromCharCode(0x2013);
const privateDir = ['field', 'notes', 'private'].join('-');
const doNotPublish = ['DO', 'NOT', 'PUBLISH'].join(' ');
const previewHost = ['pages', 'dev'].join('.');
const privateHost = ['choi', 'storybook'].join('-');

const tokenPatterns = [
  ['GitHub token', new RegExp('\\b' + 'gh' + 'p_[A-Za-z0-9]{20,}')],
  ['GitHub fine-grained token', new RegExp('\\b' + 'github' + '_pat_[A-Za-z0-9_]{20,}')],
  ['API secret key', new RegExp('(^|[^A-Za-z0-9])' + 's' + 'k-[A-Za-z0-9_-]{20,}')],
  ['AWS access key', new RegExp('\\b' + 'AK' + 'IA[0-9A-Z]{16}\\b')],
];

if (existsSync(privateDir) || files.some((f) => f === privateDir || f.startsWith(privateDir + '/'))) {
  problems.push(`private notes folder present: ${privateDir}/`);
}

for (const f of files) {
  if (f === privateDir || f.startsWith(privateDir + '/')) problems.push(`${f}: inside private notes folder`);
  if (!textExt.test(f) && f !== 'LICENSE') continue;
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const at = `${f}:${i + 1}`;
    if (line.includes(emDash)) problems.push(`${at}: em dash`);
    if (line.includes(enDash)) problems.push(`${at}: en dash`);
    if (line.toLowerCase().includes(doNotPublish.toLowerCase()) && /do not publish/i.test(line) && line.toLowerCase().includes('(' + doNotPublish.toLowerCase() + ')')) {
    if (/\(\s*do not publish\s*\)/i.test(line)) problems.push(`${at}: private marker`);
    }
    if (line.includes(previewHost)) problems.push(`${at}: preview host`);
    if (line.includes(privateHost)) problems.push(`${at}: private host`);
    for (const [label, re] of tokenPatterns) if (re.test(line)) problems.push(`${at}: possible ${label}`);
  });
}

if (problems.length) {
  console.error('Hygiene check failed:');
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`Hygiene check passed: ${files.length} tracked files scanned.`);
