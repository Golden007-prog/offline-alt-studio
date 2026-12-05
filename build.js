const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const names = fs.readdirSync(path.join(root, 'examples')).filter(name => name.endsWith('.json')).sort();
if (!names.length) throw new Error('Add at least one example.');
const ids = new Set();
const entries = names.map(name => {
  const entry = JSON.parse(fs.readFileSync(path.join(root, 'examples', name), 'utf8'));
  require('./core.js').validate(entry);
  if (name !== entry.id + '.json' || ids.has(entry.id)) throw new Error('Invalid or duplicate id in ' + name);
  ids.add(entry.id);
  return entry;
});
const bundle = 'globalThis.EXAMPLES = ' + JSON.stringify(entries, null, 2) + ';\n';
const output = path.join(root, 'examples.js');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(output, 'utf8') !== bundle) throw new Error('Run node build.js to refresh examples.js');
} else fs.writeFileSync(output, bundle);
console.log(entries.length + ' examples verified.');
