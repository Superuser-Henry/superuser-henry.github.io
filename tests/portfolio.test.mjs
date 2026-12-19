import { test } from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { Script } from 'node:vm';
import { filters, work, tools } from '../src/projects.mjs';
import { gallery, resume, experience } from '../src/content.mjs';

const root = 'dist';
const html = await readFile('dist/index.html', 'utf8');
const attr = name => [...html.matchAll(new RegExp('(?:\\s|<)'+name+'="([^"]+)"','g'))].map(m=>m[1]);

test('English page retains the original sections and accessible names', () => {
  const ids = attr('id');
  assert.equal(ids.length,new Set(ids).size);
  assert.match(html,/<html lang="en">/);
  assert.equal(html.match(/<h1\b/g).length,1);
  for (const id of ['home','projects','experience','about','gallery','contact',...attr('aria-controls'),...attr('aria-labelledby')]) {
    assert.ok(ids.includes(id),'Missing '+id);
  }
  assert.ok(!html.includes('undefined'));
  assert.equal(html.match(/<details class="entry"/g).length,experience.length);
});
test('Homepage links, assets and downloadable files resolve locally', async () => {
  const ids = new Set(attr('id'));
  for (const file of [...attr('href'), ...attr('src'), ...attr('data-src')]) {
    if (/^(https:|mailto:|data:image\/gif;base64,)/.test(file)) continue;
    if (file.startsWith('#')) assert.ok(ids.has(file.slice(1)),file);
    else await access(join(root,decodeURIComponent(file),file.endsWith('/')?'index.html':''));
  }
  assert.ok(html.includes('href="'+resume+'" download'));
  for (const name of ['geist','caveat']) await access('dist/assets/fonts/'+name+'.woff2');
});
test('All project groups have cards and gallery images have preview and full sizes', async () => {
  assert.equal(html.match(/<article class="project-card"/g).length,work.length);
  assert.ok(work.some(item=>item.featured));
  for(const [value] of filters) {
    if(!['all','featured'].includes(value)) assert.ok(work.some(item=>item.group===value));
  }
  const ids = gallery.map(row=>row[0]);
  assert.equal(ids.length,new Set(ids).size);
  for(const key of attr('data-photo')) assert.ok(ids.includes(key));
  for(const key of ids) {
    await access('dist/assets/images/'+key+'.webp');
    await access('dist/assets/images/'+key+'-sm.webp');
  }
});
test('Homepage scripts parse independently', async () => {
  for(const file of ['interactions.js','play.js','photos.js']) {
    new Script(await readFile('dist/assets/js/'+file,'utf8'),{filename:file});
  }
});
for(const {folder,slug} of tools) {
  test('Identical static files on /'+slug+'/ and /tools/'+folder+'/',async()=>{
    const original = folder==='whisper-desk' ? 'tools/whisper-desk/dist' : join('tools',folder);
    const entries = await readdir(original,{recursive:true,withFileTypes:true});
    await access(join(original,'index.html'));
    const listing = (await readdir(original,{recursive:true})).sort();
    for(const base of ['tools/'+folder,slug]) {
      assert.deepEqual((await readdir(join(root,base),{recursive:true})).sort(),listing);
    }
    for(const entry of entries) {
      if (!entry.isFile()) continue;
      const src = join(entry.parentPath ?? entry.path,entry.name);
      const path = src.slice(original.length+1);
      const data = await readFile(src);
      for(const base of ['tools/'+folder,slug]) {
        assert.ok((await readFile(join(root,base,path))).equals(data),base+'/'+path);
      }
    }
  });
}

test('Navigation only links to available tools',()=>{
  const links = attr('href');
  for (const tool of tools) {
    assert.equal(links.includes(tool.slug + '/'), !tool.unavailable);
  }
  assert.ok(!/href="(\/|\.\/)?assets\/.*?\.tsx"/.test(html));
});
