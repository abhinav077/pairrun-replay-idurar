// In some versions one settings file holds a single setting instead of a list, and the app's own
// setup refuses it. Put in a list, it is the same setting.
const { readdirSync, readFileSync, writeFileSync } = require('node:fs');

const folder = `${__dirname}/src/setup/defaultSettings`;
for (const name of readdirSync(folder)) {
  if (!name.endsWith('.json')) continue;
  const settings = JSON.parse(readFileSync(`${folder}/${name}`, 'utf8'));
  if (!Array.isArray(settings)) writeFileSync(`${folder}/${name}`, JSON.stringify([settings]));
}
