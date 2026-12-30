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

const coSkill = 'skills/daily-problem-co-planner/SKILL.md';
const coPlay = 'playbooks/04-daily-problem-co-planner/README.md';
if (files.includes(coSkill) && files.includes(coPlay)) {
  const skillText = readFileSync(coSkill, 'utf8');
  const playText = readFileSync(coPlay, 'utf8');
  const descMatch = skillText.match(/^description:\s*"(.*)"\s*$/m);
  if (!descMatch) problems.push(`${coSkill}: missing quoted description`);
  else if (descMatch[1].length > 1024) problems.push(`${coSkill}: description is ${descMatch[1].length} characters; Claude upload limit is 1024`);
  const promptMatch = playText.match(/## The copy-paste prompt[\s\S]*?```text\n([\s\S]*?)```/);
  if (!promptMatch) problems.push(`${coPlay}: missing copy-paste prompt block`);
  else {
    const prompt = promptMatch[1];
    if (prompt.includes('references/')) problems.push(`${coPlay}: copy-paste prompt depends on references/`);
    const aligned = [
      'parent types or speaks',
      'decides what to ask',
      'Do we even need the bot',
      'just make my plan for me',
      'overwhelmed',
      'Show Your Work',
      '5 to 6',
      '7 to 8',
      '9 to 10',
      '11 to 12',
      'Pre-send',
      'AGE BAND',
    ];
    const skillLower = skillText.toLowerCase();
    const promptLower = prompt.toLowerCase();
    for (const phrase of aligned) {
      const needle = phrase.toLowerCase();
      if (!skillLower.includes(needle)) problems.push(`${coSkill}: missing aligned phrase "${phrase}"`);
      if (!promptLower.includes(needle)) problems.push(`${coPlay}: copy-paste prompt missing aligned phrase "${phrase}"`);
    }
  }
}

if (problems.length) {
  console.error('Hygiene check failed:');
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`Hygiene check passed: ${files.length} tracked files scanned.`);
