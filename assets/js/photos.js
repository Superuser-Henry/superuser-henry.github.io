// The browser never has to download a test file. Only real navigation and
// same-origin resource transfers count, not cache hits or loose file:// reads.
const photoPolicy = (() => {
  const limits = {
    lite:     { hero:256, reel:384, card:384, viewer:540,  density:1 },
    balanced: { hero:384, reel:800, card:800, viewer:1080, density:1.5 },
    high:     { hero:800, reel:1440,card:1440,viewer:2560, density:3 }
  };

  function sample(entry) {
    if (!(entry.transferSize > 300 && entry.encodedBodySize >= 10000 &&
          entry.responseEnd > entry.requestStart)) return null;
    const duration = entry.responseEnd - entry.requestStart;
    return entry.encodedBodySize * 8 / duration / 1000; // Mbps, including server latency
  }

  function profile(connection, save, observed) {
    const {saveData,effectiveType,downlink,rtt} = connection || {};
    if (save || saveData || ['slow-2g','2g'].includes(effectiveType) ||
        (downlink > 0 && downlink <= 1) || rtt >= 650) return 'lite';
    if (observed !== null && observed < .75) return 'lite';
    if (effectiveType==='3g' || (downlink>0 && downlink<4) || rtt>=300) return 'balanced';
    if (observed !== null) return observed>=3 ? 'high' : 'balanced';
    return effectiveType==='4g' || downlink>=4 ? 'high' : 'balanced';
  }

  function select(photo,slot,cssWidth,dpr,mode) {
    const preset = limits[mode];
    const minDensity = mode==='high' ? (slot==='hero' ? 1.5 : 1.2) : 1;
    const density = Math.min(preset.density,Math.max(minDensity,dpr));
    const goal = Math.ceil(cssWidth*density);
    const options = Object.keys(photo.files).map(Number).filter(w=>w<=preset[slot]);
    const width = options.find(w=>w>=goal) || options.at(-1);
    return { width, goal, sizes:Math.max(1,Math.ceil(Math.min(width,goal)/dpr))+'px' };
  }

  return {sample,profile,select};
})();

const portfolioPhotos = (() => {
  'use strict';
  const catalog = JSON.parse(document.getElementById('photo-catalog').textContent);
  const net = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const save = matchMedia('(prefers-reduced-data: reduce)');
  const path = 'assets/images/';
  const visible = new Set();
  const states = new Map();
  const samples = [];
  const badFiles = new Set();
  const deferred = new Set();
  let scrollTimer;

  function measure(entry) {
    if (!entry.name.startsWith(location.origin+'/')) return false;
    if (entry.entryType==='resource' && !/\.(webp|woff2|css|js)(\?|$)/i.test(entry.name)) return false;
    const speed = photoPolicy.sample(entry);
    if (speed===null) return false;
    samples.push(speed);
    if (samples.length>5) samples.shift();
    return true;
  }

  function profile() {
    const sorted = [...samples].sort((a,b)=>a-b);
    const measured = sorted.length ? sorted[Math.floor(sorted.length/2)] : null;
    return photoPolicy.profile(net, save.matches, measured);
  }
  for (const type of ['navigation','resource']) {
    performance.getEntriesByType?.(type).forEach(measure);
  }
  let mode = profile();
  const url = (photo,w) => path + photo.files[w];

  function request(img,photo,state,width,sizes) {
    const list = Object.keys(photo.files).map(Number).filter(w=>w<=width && !badFiles.has(url(photo,w)));
    if (!list.length) return;
    state.width = list.at(-1);
    // Apply the slot and the allowed candidates together. No oversized
    // candidate is offered, even on a 3x screen with Data Saver enabled.
    img.sizes = sizes;
    img.srcset = list.map(w=>url(photo,w)+' '+w+'w').join(', ');
    img.src = url(photo,state.width);
  }

  function adapt(img) {
    const photo = catalog[img.dataset.asset];
    if (!photo || !img.clientWidth || !img.clientHeight) return;
    // Keep bandwidth for the open photo. Removing the scrollbar can slightly
    // resize the hidden page and would otherwise trigger upgrades behind it.
    const modal = document.querySelector('dialog[open]');
    if (modal && !modal.contains(img)) return;
    const state = states.get(img);
    const slot = img.dataset.slot;
    // The page scrolls smoothly between anchors. Skip pictures the visitor
    // only passes on the way, while keeping the horizontal reel responsive.
    if (!modal && scrollTimer && slot!=='viewer') {
      deferred.add(img);
      return;
    }
    // An object-fit:cover crop can need more pixels than the visible box.
    const size = Math.max(img.clientWidth,img.clientHeight*photo.width/photo.height);
    const {width,goal,sizes} = photoPolicy.select(photo,slot,size,window.devicePixelRatio || 1,mode);
    // A few pixels of layout jitter do not warrant a new download.
    if (state.width>=width || goal<=state.width*1.05 || state.failed) return;
    request(img,photo,state,width,sizes);
  }

  function set(img,id) {
    if (states.get(img)?.id !== id) {
      const photo = catalog[id];
      img.dataset.asset = id;
      img.width = photo.width;
      img.height = photo.height;
      if (img.dataset.slot==='viewer') img.style.setProperty('--ratio',photo.width/photo.height);
      states.set(img,{id,width:0,failed:false});
    }
    if (img.dataset.slot==='viewer' || visible.has(img)) adapt(img);
  }

  function retry(event) {
    const img = event.target;
    const state = states.get(img);
    if (!state || !state.width) return;
    const photo = catalog[state.id];
    const failed = Object.keys(photo.files).find(w=>img.currentSrc.endsWith('/'+url(photo,w)));
    if (!failed) return;
    state.failed = true;
    if (navigator.onLine===false) return;
    badFiles.add(url(photo,failed));
    request(img,photo,state,Number(failed)-1,img.sizes);
  }

  function refresh() {
    const next = profile();
    if (mode===next) return;
    mode = next;
    visible.forEach(adapt);
  }
  function connectionChanged() {
    samples.length = 0;
    refresh();
  }
  window.addEventListener('scroll',()=>{
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(()=>{
      scrollTimer = undefined;
      for (const img of deferred) if (visible.has(img)) adapt(img);
      deferred.clear();
    },100);
  },{passive:true});
  net?.addEventListener?.('change',connectionChanged);
  save.addEventListener?.('change',refresh);
  document.addEventListener('close',()=>requestAnimationFrame(()=>visible.forEach(adapt)),true);
  if (window.PerformanceObserver && PerformanceObserver.supportedEntryTypes?.includes('resource')) {
    new PerformanceObserver(list=>{
      list.getEntries().forEach(measure);
      refresh();
    }).observe({type:'resource'});
  }
  window.addEventListener('online',()=>{
    badFiles.clear();
    for (const [img,state] of states) {
      if (state.failed) {
        state.failed = false;
        state.width = 0;
        if (visible.has(img)) adapt(img);
      }
    }
  });

  const nearby = window.IntersectionObserver && new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (entry.isIntersecting) {
        visible.add(entry.target);
        adapt(entry.target);
      } else visible.delete(entry.target);
    }
  },{rootMargin:'160px 40px'});
  const resize = window.ResizeObserver && new ResizeObserver(entries=>{
    for (const {target} of entries) if (visible.has(target)) adapt(target);
  });
  let timer;
  window.addEventListener('resize',()=>{
    clearTimeout(timer);
    timer = setTimeout(()=>visible.forEach(adapt),160);
  },{passive:true});
  for (const img of document.querySelectorAll('img[data-slot]')) {
    img.addEventListener('error',retry);
    if (!nearby || (img.dataset.slot==='hero' && (!location.hash || location.hash==='#home'))) visible.add(img);
    if (img.dataset.asset) set(img,img.dataset.asset);
    nearby?.observe(img);
    resize?.observe(img);
  }
  return {set};
})();
