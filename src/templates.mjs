import { filters, tools, work } from './projects.mjs';
import { email, experience, gallery, portraits, resume, socials } from './content.mjs';
import { icon, mark, smile, underline, scribbles, props } from './graphics.mjs';
import { artwork } from './artwork.mjs';
import { picture } from './photo.mjs';
import { photos } from './photo-catalog.mjs';

const nav = [['projects', 'Projects'], ['experience', 'Experience'], ['about', 'About'], ['gallery', 'Gallery']];
const navLinks = nav.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('');
const logo = `<a href="#home" class="wordmark" aria-label="Henry Huang home">${mark}<span>Henry Huang</span></a>`;
const resumeLink = label => `<a class="resume-link" data-resume href="${resume}" aria-haspopup="dialog">${label} ${icon('upRight',15)}</a>`;
const close = label => `<button class="round close" data-close aria-label="Close ${label}">${icon('close',20)}</button>`;
const heading = label => `<h2 data-symbols>${label}</h2>`;
const external = 'target="_blank" rel="noopener noreferrer"';
const arrows = (kind, unit) => `<div class="arrows"><button class="round" data-${kind}="-1" aria-label="Previous ${unit}">${icon('left',21)}</button><button class="round" data-${kind}="1" aria-label="Next ${unit}">${icon('right',21)}</button></div>`;

function header() {
  const toolsMenu = `<details class="tool-menu">
    <summary>Tools ${icon('chevron',14)}</summary>
    <div class="tool-links">${tools.filter(t => !t.unavailable).map(t => `<a href="${t.slug}/"><i>${icon(t.icon,20)}</i><span>${t.title}<small>${t.label}</small></span>${icon('upRight',15)}</a>`).join('')}
      <div class="language-picker" role="group" aria-label="Language / 语言">
        <span>Language · 语言</span>
        <button type="button" data-language="zh" lang="zh-CN" aria-label="中文">中</button>
        <span aria-hidden="true">/</span>
        <button type="button" data-language="en" lang="en" aria-label="English">EN</button>
      </div>
    </div>
  </details>`;
  return `<a class="skip" href="#main">Skip to main content</a>
  <header class="header">
    <div class="nav-inner shell">
      ${logo}
      <nav class="main-nav" aria-label="Main navigation" id="navigation">${navLinks}${toolsMenu}<a class="mobile-contact" href="#contact">Get in touch</a></nav>
      <div class="utilities">${resumeLink('Résumé')}<a class="pill contact-btn" href="#contact">Get in touch ${icon('upRight',15)}</a>
        <button class="hamburger" aria-label="Open menu" aria-controls="navigation" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

function postcard(id,i) {
  if (!portraits.has(id)) throw Error('Only portraits belong in the hero');
  const slot = ['henry','sax','ecu','ride'][i];
  const [,caption,alt] = gallery.find(([key]) => key === id);
  return `<div class="postcard p-${slot}">
    <button type="button" data-photo="${id}" aria-label="View photo — ${caption}" aria-haspopup="dialog">
      <span class="print">${picture(id,alt,'hero')}<span class="photo-hover">${icon('expand',16)}</span></span>
    </button>${scribbles[slot]}
  </div>`;
}

function hero() {
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-stage">
      <div class="hero-copy">
        <h1 id="hero-title" aria-label="Hi, I’m Henry Huang.">
          <span class="hello"><span data-symbols>Hi, I’m</span>${smile}</span>
          <span class="name"><span class="signed"><span data-symbols>Henry</span>${underline}</span> <span data-symbols>Huang.</span></span>
        </h1>
        <p>Electrical &amp; Computer Engineering student at SMU.<br>Saxophonist, cyclist, and student pilot.</p>
        <div class="hero-links">
          <a class="pill primary" href="#projects">Explore my work ${icon('down',18)}</a>
          <a class="pill secondary" href="#about">About me ${icon('upRight',17)}</a>
        </div>
      </div>
      <div class="scattered">${['henry','sax','rest','plane'].map(postcard).join('')}</div>
    </div>
    <div class="hero-meta shell">
      <span>${icon('pin',16)} Dallas, TX <span class="dot"></span> <time id="local-time" aria-label="Local time in Dallas"></time></span>
      <span class="shuffle-controls"><button type="button" class="autoplay" aria-label="Pause automatic shuffle" title="Pause automatic shuffle">Ⅱ</button><button class="shuffle" type="button">${icon('shuffle',17)} Shuffle photos</button></span>
    </div>
  </section>`;
}

const projectCard = ({art, title, group, label, text, featured, stats, href, dialog, unavailable}) => {
  const action = href
    ? `<a href="${href}" ${href.startsWith('https:') || href.endsWith('.pdf') ? external : ''}>`
    : `<button type="button" data-project-dialog aria-controls="${dialog}" aria-haspopup="dialog">`;
  const heading = unavailable ? title : `${action}${title}<span>${icon(href ? 'upRight' : 'expand',21)}</span>${href ? '</a>' : '</button>'}`;
  return `<article class="project-card" data-group="${group}" ${featured ? 'data-featured' : ''}>
    <div class="project-visual art-${art}" aria-hidden="true">${artwork(art)}</div>
    <div class="project-caption">
      <h3>${heading}</h3>
      ${unavailable ? '<span class="notice">Temporarily unavailable</span>' : `<span class="label">${label}</span>`}
    </div>
    <p>${text}</p>
    ${stats ? `<small class="project-stats">${stats}</small>` : ''}
  </article>`;
};

function projects() {
  return `<section class="projects-section section shell" id="projects" aria-label="Projects and research" data-filter-tabs>
    <div class="section-head">${heading('Selected work')}
      <div class="filters" role="group" aria-label="Filter projects">${filters.map(([key,name,symbol],i) => `<button class="tab" data-filter="${key}" aria-pressed="${i===0}" aria-controls="works">${icon(symbol,16)}${name}${key==='all' ? `<sup>${work.length}</sup>` : ''}</button>`).join('')}</div>
    </div>
    <span class="sr-only" role="status" id="filter-status"></span>
    <div class="projects" id="works">${work.map(projectCard).join('')}</div>
    <button class="show-all pill secondary" type="button" hidden>View all ${work.length} projects ${icon('down')}</button>
  </section>`;
}

function history() {
  return `<section class="history section" id="experience"><div class="shell history-grid">
    <div class="history-heading">${heading('Experience')}${resumeLink('View résumé')}</div>
    <div class="rows">${experience.map(({when,title,role,body,notes,photo,link}, i) =>
      `<details class="entry" name="experience" ${!i ? 'open' : ''}>
        <summary><span class="when">${when}</span><h3>${title}</h3><span class="role">${role}</span><span aria-hidden="true" class="toggle"></span></summary>
        <div class="entry-body"><p>${body}</p>
          ${notes ? `<dl>${notes.map(([heading,text])=>`<div><dt>${heading}</dt><dd>${text}</dd></div>`).join('')}</dl>` : ''}
          ${photo ? picture(...photo) : ''}
          ${link && !tools.some(tool=>tool.unavailable && link[1]===tool.slug+'/') ? `<a class="underlink" href="${link[1]}">${link[0]} ${icon('upRight',16)}</a>` : ''}
        </div>
      </details>`).join('')}</div>
  </div></section>`;
}

function about() {
  return `<section class="about section shell" id="about">
    <button class="about-photo" data-photo="band" aria-label="View Mustang Band photo" aria-haspopup="dialog">${picture('band','Henry playing saxophone with the Mustang Band')}<span class="photo-hover">${icon('expand')}</span></button>
    <div class="about-copy">${heading('About me')}
      <p>I’m Shenqiu Huang. My friends call me Henry. I grew up in Shanghai and now live in Dallas, where I study electrical and computer engineering at Southern Methodist University and minor in saxophone performance.</p>
      <p>I fell in love with aviation when I started studying ECE. In the lab, I learned how devices talk to each other by tracing signals on an oscilloscope. When I started flying, I found myself just as fascinated by the Garmin display in the cockpit.</p>
      <p>I could spend hours studying how one screen brings pitch, bank angle, and altitude together. To me, the art of avionics is turning analog signals into a digital picture a pilot can read at a glance. That’s the kind of precision I want to bring to my own work.</p>
      <p>Away from my work at Safran and the lab at SMU, you’ll find me cycling around White Rock Lake, learning to fly a Cessna 172 at KHQZ, or planning a trip to visit friends.</p>
      <a class="underlink" href="#contact">Say hello ${icon('down')}</a>
    </div>
  </section>
  <section class="gallery section" id="gallery" aria-label="Photo gallery">
    <div class="section-head shell">${heading('Life in frames')}${arrows('slide','photo')}</div>
    <div class="shell filters gallery-filters" role="group" aria-label="Filter photos">
      ${[['all','All'],['portrait','Portraits'],['other','Other']].map(([key,label])=>`<button class="pill tab" type="button" data-category="${key}" aria-pressed="${key==='all'}">${label}</button>`).join('')}
    </div>
    <div class="reel">${gallery.map(([key,title,alt],i) =>
      `<button data-kind="${portraits.has(key) ? 'portrait' : 'other'}" data-photo="${key}" aria-label="View photo — ${title}" aria-haspopup="dialog">
        <span class="frame">${picture(key,alt,'reel')}<span class="photo-hover">${icon('expand',18)}</span></span>
        <span class="caption"><span>${title}</span><small>${String(i+1).padStart(2,'0')}</small></span>
      </button>`).join('')}</div>
  </section>`;
}
function footer() {
  return `<footer id="contact">
    <div class="contact">
      <div class="contact-copy">
        ${heading('Get in touch')}
        <div class="email"><a href="mailto:${email}">${email} ${icon('upRight',20)}</a>
          <button class="round copy" aria-label="Copy email address" data-email="${email}">${icon('copy',17)}</button>
          <span role="status" class="copy-status"></span>
        </div>
      </div>
      <svg class="floor" viewBox="0 0 1600 338" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${props}</svg>
    </div>
    <div class="end"><div class="shell">
      <a href="#home" class="end-brand">${mark} © 2026 Shenqiu (Henry) Huang</a>
      <nav aria-label="Social profiles">${socials.map(([label,link])=>`<a href="${link}" ${external}>${label} ${icon('upRight',13)}</a>`).join('')}</nav>
      <a class="round" href="#home" aria-label="Back to top">${icon('up')}</a>
    </div></div>
  </footer>`;
}

function researchDialog({dialog, title, label, pdf, summary, details}) {
  return `<dialog class="research" id="${dialog}" aria-labelledby="${dialog}-title">
    <div class="dialog-bar"><h2 id="${dialog}-title">${title}</h2>${close('project')}</div>
    <a class="spread art-${dialog}" href="${pdf}" ${external} aria-label="Open ${title} PDF">
      ${[1,2].map(page => `<img data-src="assets/images/${dialog}-${page}.webp" alt="">`).join('')}
    </a>
    <div class="repair-story">
      <div><small>${label}</small>
        <p>${summary}</p>
        <footer>
          <a class="pdf-link" href="${pdf}" ${external}>Open PDF ${icon('upRight',14)}</a>
          <a class="pdf-link" href="${pdf}" download>Download ${icon('download',16)}</a>
          ${details ? `<a class="pdf-link" href="${details}">Project details ${icon('right',16)}</a>` : ''}
        </footer>
      </div>
    </div>
  </dialog>`;
}

function dialogs() {
  return `<dialog class="viewer" aria-labelledby="lightbox-label">
    <div class="viewer-image"><img data-slot="viewer" alt="" decoding="async" fetchpriority="high">${close('photo')}</div>
    <div class="viewer-nav"><p id="lightbox-label" aria-live="polite"></p>${arrows('next','image')}</div>
  </dialog>
  <dialog id="resume" aria-labelledby="resume-title">
    <div class="dialog-bar">
      <h2 id="resume-title">Résumé</h2>
      <a class="pdf-link" href="${resume}" ${external}>Open PDF ${icon('upRight',14)}</a>
      <a class="pdf-link" href="${resume}" download>Download ${icon('download',16)}</a>
      ${close('résumé')}
    </div>
    <div class="paper"><a href="${resume}" aria-label="Open original résumé PDF" ${external}>
      <img alt="One-page résumé for Shenqiu (Henry) Huang. Open the PDF for the full text." data-src="assets/images/resume.webp">
    </a></div>
  </dialog>
  ${work.filter(item => item.pdf).map(researchDialog).join('')}
  <dialog id="repair" aria-labelledby="repair-title">
    <div class="dialog-bar"><h2 id="repair-title">Miata ECU Repair</h2>${close('project')}</div>
    <div class="repair-story">
      ${picture('ecu','The open ECU and multimeter on my workbench')}
      <div><small>Summer 2025 · Electronics</small>
        <p>When a friend’s 1995 Mazda Miata needed an ECU repair, I took the engine controller to my workbench. I traced the faults on the board, replaced the failed components, and checked that the controller worked again.</p>
      </div>
    </div>
  </dialog>`;
}

export function documentPage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Henry Huang — Engineering &amp; Music</title>
  <meta name="description" content="Shenqiu (Henry) Huang, electrical and computer engineering student at SMU, saxophonist, cyclist, and student pilot based in Dallas. Explore my projects, research, and photography.">
  <meta name="theme-color" content="#f8f8f8">
  <link rel="icon" href="assets/icons/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="assets/icons/favicon-dark-32.png" media="(prefers-color-scheme: dark)">
  <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="site.webmanifest">
  <link rel="preload" as="font" href="assets/fonts/geist.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/styles.css">
  <script>document.documentElement.className = 'js'</script>
  <script id="photo-catalog" type="application/json">${JSON.stringify(photos)}</script>
  <script defer src="assets/js/language.js"></script>
  <script defer src="assets/js/photos.js"></script>
  <script defer src="assets/js/interactions.js"></script>
  <script defer src="assets/js/play.js"></script>
</head>
<body id="home">
  ${header()}
  <main id="main">${hero()}${projects()}${history()}${about()}</main>
  ${footer()}${dialogs()}
</body>
</html>`;
}
