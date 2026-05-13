import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = './data';
const MANIFEST_FILE = path.join(DATA_DIR, 'manifest.json');

const fileNamePattern = /^\d{4}-\d{2}\.json$/;

const files = await fs.readdir(DATA_DIR);

const months = files
  .filter(file => fileNamePattern.test(file))
  .map(file => file.replace('.json', ''))
  .sort()
  .reverse();

await fs.writeFile(
  MANIFEST_FILE,
  JSON.stringify(months, null, 2)
);

console.log(`Created ${MANIFEST_FILE}`);
console.log(`Added ${months.length} month files:`);
console.log(months.join('\n'));