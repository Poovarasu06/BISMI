import { access, copyFile, cp, rm, writeFile } from 'node:fs/promises';

const repo = new URL('../', import.meta.url);
const output = new URL('dist/', repo);

for (const name of ['assets', 'models', 'photos']) {
  const source = new URL(name, output);
  const target = new URL(name, repo);
  const exists = await access(source).then(() => true, (error) => {
    if (error.code === 'ENOENT') return false;
    throw error;
  });

  // These directories contain only the generated files published by Pages.
  await rm(target, { recursive: true, force: true });
  if (exists) await cp(source, target, { recursive: true });
}

await copyFile(new URL('index.html', output), new URL('index.html', repo));
await writeFile(new URL('.nojekyll', repo), '');
