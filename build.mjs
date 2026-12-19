import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { documentPage } from './src/templates.mjs';
import { tools } from './src/projects.mjs';

// Do not unlink and recreate identical files in a synced Documents folder.
async function save(path, data) {
  try {
    if ((await readFile(path)).equals(data)) return;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  await writeFile(path, data);
}

async function copyTree(source, target) {
  await mkdir(target, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes:true })) {
    if (entry.name === '.DS_Store') continue;
    const src = join(source,entry.name);
    const dst = join(target,entry.name);
    if (entry.isDirectory()) await copyTree(src,dst);
    else if (entry.isFile()) await save(dst,await readFile(src));
  }
}

for (const dir of ['assets/css','assets/documents','assets/fonts','assets/icons','assets/js','projects']) {
  await copyTree(dir,join('dist',dir));
}
await mkdir('dist/assets/images',{recursive:true});
await mkdir('dist/tools',{recursive:true});
for (const file of ['site.webmanifest','tools/index.html']) await save(join('dist',file),await readFile(file));
for (const file of await readdir('assets/images')) {
  if (file.endsWith('.webp')) await save(join('dist/assets/images',file),await readFile(join('assets/images',file)));
}
const html = Buffer.from(documentPage().replace(/[ \t]+$/gm,''));
await save('index.html', html);
await save('dist/index.html', html);
await save('dist/.nojekyll', Buffer.alloc(0));

// GitHub Pages has no rewrite engine. Each app uses relative paths.
// Both URLs serve the same bundle, including its styles and worker scripts.
for (const { folder, slug } of tools) {
  const source = folder==='whisper-desk' ? 'tools/whisper-desk/dist' : join('tools',folder);
  await copyTree(source, join('dist/tools',folder));
  await copyTree(source, join('dist',slug));
}
console.log(`Built the homepage and ${tools.length} short tool URLs in dist/.`);
