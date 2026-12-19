import { photos } from './photo-catalog.mjs';

// Keep a native responsive fallback when scripting is disabled. For scripted
// visits reserve the exact aspect ratio before the first network decision.
const placeholder = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const sizes = {
  hero:'(max-width: 760px) 29vw, (max-width: 960px) 20vw, min(17vw, 248px)',
  reel:'(max-width: 760px) min(78vw, 420px), clamp(290px, 30vw, 588px)',
  card:'(max-width: 760px) 90vw, min(46vw, 715px)'
};

export function picture(id, alt='', slot='card') {
  const {width,height,files} = photos[id];
  const common = `width="${width}" height="${height}" alt="${alt}" decoding="async" draggable="false"`;
  const priority = slot==='hero' ? 'fetchpriority="high"' : 'loading="lazy"';
  const list = Object.entries(files).filter(([w])=>Number(w)<= (slot==='hero' ? 800 : 1440))
    .map(([w,file])=>`assets/images/${file} ${w}w`).join(', ');
  const ratio = slot==='card' ? ` style="aspect-ratio:${width}/${height}"` : '';
  return `<img data-asset="${id}" data-slot="${slot}" src="${placeholder}"${ratio} ${common} ${priority}><noscript><img ${common} ${priority} src="assets/images/${files[540]}" srcset="${list}" sizes="${sizes[slot]}"></noscript>`;
}
