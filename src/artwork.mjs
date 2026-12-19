// The project covers use real portfolio photos or custom illustrations.
import {picture as photo} from "./photo.mjs";
const series = (n, fn) => Array.from({ length:n }, (_,i) => fn(i)).join('');

function controller() {
  // One side of the package, repeated around the die.
  const pins = series(22, i => {
    const x = (i-10.5) * 9;
    const y = 154 + ((i*13)%5)*15;
    return `<path d="M${x} -136v-${y-136}l${x*1.35} ${-Math.abs(x)*1.35}v-250" stroke="#7149aa" opacity=".54" stroke-width="2.4"/>
      <path d="M${x} -111v-26" stroke="url(#metal)" stroke-width="5.8"/>
      <path d="M${x} -111v-26" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>`;
  });
  return `<svg class="chip-art" viewBox="-400 -250 800 500" preserveAspectRatio="xMidYMid slice" fill="none">
    <defs>
      <linearGradient id="metal" x1="0" y1="-111" x2="0" y2="-137" gradientUnits="userSpaceOnUse">
        <stop stop-color="#332456"/><stop offset=".2" stop-color="#ececff"/><stop offset=".5" stop-color="#726585"/><stop offset=".8" stop-color="white"/><stop offset="1" stop-color="#594775"/>
      </linearGradient>
      <linearGradient id="die" x2="1" y2="1"><stop stop-color="#494552"/><stop offset="1" stop-color="#131118"/></linearGradient>
      <pattern id="pads" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="17" cy="17" r="2.6" stroke="#603c96" stroke-width="1"/></pattern>
      <g id="pins">${pins}</g>
    </defs>
    <g transform="rotate(-17) scale(1.14)">
      <rect x="-500" y="-500" width="1000" height="1000" fill="url(#pads)" opacity=".6"/>
      ${series(4,i=>`<use href="#pins" transform="rotate(${90*i})"/>`)}
      <rect x="-113" y="-108" width="226" height="226" rx="11" fill="#170f23"/>
      <rect x="-113" y="-113" width="226" height="226" rx="9" fill="url(#die)" stroke="#665976" stroke-width="2.5"/>
      <rect x="-108" y="-108" width="216" height="216" rx="7" stroke="#c9bade" opacity=".3"/>
      <circle cx="-92" cy="-92" r="5" fill="#121116"/>
      <g fill="#ece7f6" font-family="Geist, sans-serif" text-anchor="middle">
        <path d="M-27-49h15v-14H2v14h12v-14h12" stroke="#b8a0f6" stroke-width="3" fill="none"/>
        <text font-size="33" y="8" font-weight="550" letter-spacing="-1.4">ARINC 429</text>
        <text font-size="10" y="30" letter-spacing="3.5" fill="#c3bad3">ATPG / LBIST</text>
        <path d="M-33 65h66" stroke="#b8a0f6" stroke-width="11" stroke-dasharray="2 1 3 4 1 2 4 1"/>
      </g>
    </g>
  </svg>`;
}

function audio() {
  return `<div class="audio-art">
    <div class="play-wave">${series(86, i=>{
      const value = 8 + Math.abs(Math.sin(i/3.7)*Math.cos(i*.43) + .3*Math.cos(i)) * 69;
      return `<i style="height:${value.toFixed(1)}%;animation-delay:-${(i*.07).toFixed(2)}s"></i>`;
    })}</div>
    <div class="audio-title">Whisper Desk</div></div>`;
}

function scope() {
  return `<svg viewBox="0 0 800 500" fill="none" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M0 113H170v54h124v-54h62v54h186v-54h258" stroke="#9af9ca"/>
    <path d="M0 277H120${series(9,()=> 'v-54h31v54h31')}H800" stroke="#b199ff"/>
    <path d="M0 340H100v54h95v-54h126v54h63v-54h189v54h63v-54H800" stroke="#ffbc83"/>
  </svg>`;
}

function flightPath() {
  return `<svg viewBox="0 0 800 500" fill="none">
    <g stroke="#d2e4ed" opacity=".43" stroke-width="1">
      ${series(6,i=>`<circle cx="400" cy="250" r="${68*i+32}"/>`)}
      ${series(12,i=>`<path d="M-100 250h1000" transform="rotate(${i*15} 400 250)"/>`)}
    </g>
    <path d="M0 415C156 410 217 235 312 265s81 148 150 32l78-141" stroke="#ffdf60" stroke-width="4" stroke-dasharray="9 6"/>
    <path transform="translate(541 146) rotate(30)" fill="#fff" d="M-6-10v-30q6-21 12 0v30L53 9v7L6 8 4 37l15 8v5L0 47l-19 3v-5l15-8-2-29-47 8V9Z"/>
  </svg>`;
}

export function artwork(art) {
  switch (art) {
    case 'arinc': return controller();
    case 'instax': return `<span class="film-print">${photo('lake')}</span><span class="film-print">${photo('tokyo')}</span>`;
    case 'miata': return photo('ecu');
    case 'whisper': return audio();
    case 'bike': return photo('lake');
    case 'protocols': return scope();
    case 'adsb': return flightPath();
    case 'echoes': return `<div class="record"></div><div class="sleeve">${photo('dusk')}<span>Echoes<br>of Change</span></div>`;
    case 'balance': return `<div class="balance-art"><i></i><i></i><i></i></div>`;
    default: throw new Error('Unknown project art ' + art);
  }
}
