// Reapply after updating the static bundles. App roots stay independent.
import {readFile,writeFile} from 'node:fs/promises';
import {mark,icon,smile,underline} from '../src/graphics.mjs';
import {tools} from '../src/projects.mjs';

const art={
  adsb:`<path d="M8 100 Q100 138 106 76T65 74 Q66 129 183 54" fill="none" stroke="#744cf6" stroke-width="3" stroke-dasharray="7 7"/><g transform="translate(142 30) rotate(35 42 42)">${icon('plane',84)}</g><path d="m203 19 4-12m8 18 13-8m-9 19 17 1" stroke="#ff5004" stroke-width="4" stroke-linecap="round"/>`,
  instax:`<g transform="translate(52 21) rotate(-12 43 54)"><rect width="87" height="109" rx="3" fill="white"/><path fill="#a68aff" d="M7 7h73v74H7z"/><circle cx="30" cy="29" r="11" fill="#ffce42"/><path fill="#47146e" d="M7 81V65l23-19 19 12 31-28v51Z"/></g><g transform="translate(126 18) rotate(12 43 54)"><rect width="87" height="109" rx="3" fill="white"/><rect x="7" y="7" width="73" height="74" fill="#bce4ff"/><g transform="translate(14 15) scale(.55)">${smile.replace('<svg','<svg width="106" height="106"')}</g></g>`,
  whisper:[20,42,66,38,84,115,68,31,52,94,60,30,17].map((h,i)=>`<rect x="${12+i*18}" y="${72-h/2}" width="11" height="${h}" rx="6" fill="${['#1a1a19','#a68aff','#ff5004','#ffce42'][Math.floor(i/4)]}"/>`).join('')
};
for(const tool of tools.filter(t=>art[t.slug])){
  const path='tools/'+tool.folder+'/index.html';
  const html=(await readFile(path,'utf8')).replace(/<!-- portfolio -->[\s\S]*?<!-- end portfolio -->/g,'');
  const nav=tools.filter(t=>art[t.slug]).map(t=>`<a href="/${t.slug}/" ${t===tool?'aria-current="page"':''}>${t.title}</a>`).join('');
  const heading=`<div class="tool-top"><a class="tool-logo" href="/">${mark}Henry Huang</a>
    <nav aria-label="Switch tools">${nav}</nav>
    <a class="tool-back" href="/?filter=tools#projects">All tools ${icon('upRight',16)}</a></div>
    <div class="tool-intro"><div><h1>${tool.title}${underline}</h1>
    <p>${({instax:'Fit two Instax Mini photos on a 4 × 6 print. Crop and export right in your browser.',adsb:'Find flights in an ADS-B CSV and explore each route in 3D. Your data stays on this device.',whisper:'Turn audio into a transcript with your own API key.'})[tool.slug]}</p></div>
    <svg class="tool-art" viewBox="0 0 250 145" aria-hidden="true">${art[tool.slug]}</svg></div>`;
  await writeFile(path,html.replace('</head>','<!-- portfolio --><link rel="stylesheet" href="/assets/css/tools.css"><!-- end portfolio --></head>').replace('<body>',`<body><!-- portfolio --><div class="tool-banner" data-tool="${tool.slug}">${heading}</div><!-- end portfolio -->`));
}
