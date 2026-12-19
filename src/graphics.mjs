const paths = {
  upRight: 'M5 19 19 5M6 5h13v13',
  right: 'M3 12h18m-8-8 8 8-8 8',
  down: 'M12 3v18m-8-8 8 8 8-8',
  up: 'M12 21V3m8 8-8-8-8 8',
  left: 'M21 12H3m8 8-8-8 8-8',
  chevron: 'm5 9 7 7 7-7',
  close: 'm5 5 14 14M5 19 19 5',
  expand: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 10 7 10-7',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  copy: 'M9 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2ZM4 16H3V3h12v2',
  check: 'm4 13 5 5L20 6',
  pin: 'M19.5 9c0 5.4-7.5 12.5-7.5 12.5S4.5 14.4 4.5 9a7.5 7.5 0 1 1 15 0Zm-5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  shuffle: 'M3 6h2c6 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.4-1.3 5-3.1M14 9.1C15.4 7 16.4 6 18 6h3m-3-3 3 3-3 3',
  star: 'M12 1.7c1.3 7.4 2.9 9 10.3 10.3-7.4 1.3-9 2.9-10.3 10.3C10.7 14.9 9.1 13.3 1.7 12 9.1 10.7 10.7 9.1 12 1.7Z',
  cpu: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  code: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  book: 'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2Zm0 0v15',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  photos: 'M8 3h13v16H8zM3 6v16h14M8 14l4-4 3 3 2-2 4 4M17 7v.2',
  wave: 'M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4',
  plane: 'm10 9 1-6q1-3 2 0l1 6 8 5v1l-8-2-1 6 3 3-4-1-4 1 3-3-1-6-8 2v-1z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'
};
export function icon(id, size = 18) {
  return `<svg aria-hidden="true" class="icon i-${id}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
}

// A simplified circuit H, based on Henry’s original favicon.
export const mark = `<svg class="mark" aria-hidden="true" viewBox="0 0 43 40" fill="currentColor"><path d="M2 1h10v14H2zM31 25h10v14H31zM2 18h12l7-7h4L13 23H2zM41 22H29l-7 7h-4l12-12h11z"/><path d="M2 19 8 13v4h4V8H2zm39 2-6 6v-4h-4v9h10zM2 26h12L31 9V1h10v13H29L12 31v8H2z"/><g fill="none" stroke="currentColor" stroke-width="3.2"><path d="m16 14 5-5V7m6 19-5 5v3"/><circle cx="21" cy="5" r="3"/><circle cx="22" cy="35" r="3"/></g></svg>`;

// Hand-drawn artwork is inline so the strokes can respond to the pointer.
export const smile = `<svg class="smile" viewBox="0 0 106 106" aria-hidden="true">
  <path fill="#ffce42" d="M53 13C62-5 76 2 75 21 96 10 101 26 87 39 109 40 108 58 90 62 107 79 92 91 76 82 77 106 57 107 51 89 39 109 24 100 29 82 8 93 2 78 16 64-6 61-3 44 16 41 0 25 15 14 30 24 27 5 42-2 53 13Z"/>
  <g fill="#1a1a19" transform="rotate(12 53 53)"><ellipse cx="44" cy="42" rx="3.6" ry="7.4"/><ellipse cx="62" cy="42" rx="3.6" ry="7.4"/>
  <path d="M31 55q6 17 22 17 15 0 22-17M28 57l5-3m40 0 5 3" fill="none" stroke="#1a1a19" stroke-width="4.2" stroke-linecap="round"/></g></svg>`;
export const underline = `<svg class="underline" viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true">
  <path fill="#a68aff" d="M3 19Q117-4 273 6l19 2q12 2 1 6C200 9 111 15 7 26Q0 26 3 19Z"/>
  <path fill="#a68aff" d="M21 23Q143 6 262 17l22 3q1 5-7 4C210 16 100 18 21 26Z"/></svg>`;
export const scribbles = {
  henry: `<span class="annotation" aria-hidden="true">That’s me!<svg viewBox="0 0 79 60"><path d="M74 48C35 72-1 40 12 6m-9 10L13 4l8 16"/></svg></span>`,
  sax: `<svg aria-hidden="true" class="music" viewBox="0 0 82 78"><path d="M13 52 8 23l32-19 5 34M10 33l30-18M69 57l-1-25q10 8 10 12"/><g stroke="none" fill="currentColor"><ellipse cx="7" cy="55" rx="9" ry="6" transform="rotate(-32 7 55)"/><ellipse cx="39" cy="40" rx="9" ry="6" transform="rotate(-32 39 40)"/><ellipse cx="63" cy="59" rx="9" ry="6" transform="rotate(-32 63 59)"/></g></svg>`,
  ecu: `<svg aria-hidden="true" class="sparks" viewBox="0 0 60 58"><path d="m10 2 10 17M2 36l15-1M39 10l-1 10" /></svg>`,
  ride: `<svg class="airplane" viewBox="0 0 165 106" aria-hidden="true"><path d="M4 94q49 17 76-9c18-17 1-37-14-20-16 19 16 40 53-15" stroke="#1a1a19" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6" fill="none"/><path fill="#76c1f5" stroke="#1a1a19" stroke-linejoin="round" stroke-width="2.2" d="m91 20 70-16-28 55-8-21-14 9 3-17Z"/><path d="m114 30 47-26-36 34-14 9Z" fill="#4489f5" stroke="#1a1a19" stroke-width="2" stroke-linejoin="round"/></svg>`
};

// Props live in SVG definitions until the matching floor tile is placed.
const keys = Array.from({length:14}, (_,i) => `<rect x="${i*10}" y="22" width="9" height="34" rx="1" fill="#fffdf3"/>`).join('');
const sharps = [1,2,4,5,6,8,9,11,12,13].map(i=>`<rect x="${i*10-3}" y="20" width="5.2" height="22" rx=".9" fill="#25232b"/>`).join('');
export const props = `<defs>
  <g data-seat="-3,2">
    <ellipse cx="3" cy="1" rx="90" ry="26" fill="#201749" opacity=".1"/>
    <path d="m-99-41 132 56 66-28v15L33 32-99-24Z" fill="#1c1b23"/>
    <path d="M33 15v17L99 2v-15Z" fill="#413e49"/>
    <path d="m-99-41 66-28 132 56-66 28Z" fill="#34303c"/>
    <g transform="matrix(.84 .36 -1 .43 -35 -66)">
      <rect width="140" height="56" fill="#1c1b24"/>
      <rect width="140" height="20" fill="#49464e"/>
      <rect x="54" y="3" width="28" height="12" rx="1" fill="#161419"/>
      <rect x="56" y="4" width="24" height="9" rx="1" fill="#93c6ff"/>
      <path d="M5 5h41M5 11h41" stroke="#b6a3ff" stroke-dasharray="5 3" stroke-width="4"/>
      <path d="M92 7h25" stroke="#ff843b" stroke-dasharray="4 2" stroke-width="8"/>
      <circle cx="129" cy="8" r="6" fill="#191921"/>
      ${keys}${sharps}
    </g>
    <g stroke="#282534" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path d="M6-81 1-111l24-13 4 28M3-104l23-13"/>
      <ellipse cx="2" cy="-79" rx="5" ry="3" fill="#282534"/><ellipse cx="25" cy="-94" rx="5" ry="3" fill="#282534"/>
    </g>
  </g>
  <g data-seat="0,2">
    <ellipse cx="2" cy="3" rx="69" ry="13" fill="#403b54" opacity=".13"/>
    <g transform="rotate(-7)">
      <path fill="#9068ec" d="M-62-70-7-110q7-5 14 0l55 40v74H-62Z"/>
      <rect fill="#fff" stroke="#302148" stroke-width="1.7" x="-50" y="-90" width="100" height="80" rx="6"/>
      <g transform="translate(-25 -86) scale(.48)">${smile.replace('class="smile"','width="106" height="106"')}</g>
      <path d="M-63-70 0-25l63-45V2q0 6-6 6H-57q-6 0-6-6Z" fill="#bea8ff" stroke="#452790" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-60 5-6-36q6-4 12 0L60 5q-1 3-5 3H-55q-4 0-5-3Z" fill="#a68aff" stroke="#452790" stroke-width="2" stroke-linejoin="round"/>
    </g>
    <path d="m-73-81-15-4m23-14-11-14m30 3-1-13" stroke="#ff6524" stroke-linecap="round" stroke-width="5"/>
  </g>
  <g data-seat="3,2">
    <ellipse rx="65" ry="15" fill="#403b54" opacity=".12"/>
    <path d="M-157 6q73 10 92-28c12-23-20-30-23-6s39 26 65-21" stroke="#393237" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 9" fill="none"/>
    <path fill="#76c1f5" stroke="#193154" stroke-width="2.6" stroke-linejoin="round" d="m-72-73 155-39L16 0-6-42-38-25l6-33Z"/>
    <path fill="#4489f5" stroke="#193154" stroke-width="2.6" stroke-linejoin="round" d="m-32-58 115-54L-6-42-38-25Z"/>
    <path fill="#193154" d="M-38-25-6-42-13-48Z"/>
  </g>
</defs>`;
