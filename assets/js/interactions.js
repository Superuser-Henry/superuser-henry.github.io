(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const zh = document.documentElement.lang === 'zh-CN';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const scrollBehavior = () => reducedMotion.matches ? 'instant' : 'smooth';

  // Navigation and local time
  const header = $('.header');
  const menu = $('.main-nav');
  const hamburger = $('.hamburger');
  const toolMenu = $('.tool-menu');
  const desktopLayout = matchMedia('(min-width: 961px)');
  function setMobileMenu(open) {
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', zh ? (open ? '关闭菜单' : '打开菜单') : open ? 'Close menu' : 'Open menu');
    header.classList.toggle('menu-open', open);
    if (!open) toolMenu.open = false;
  }
  hamburger.addEventListener('click', () => {
    const open = !header.classList.contains('menu-open');
    setMobileMenu(open);
    if (open) $('a',menu).focus({preventScroll:true});
  });
  desktopLayout.addEventListener('change', () => setMobileMenu(false));
  document.addEventListener('click', event => {
    if (!event.target.closest('.tool-menu')) toolMenu.open = false;
    if (!header.contains(event.target) || event.target.closest('a')) setMobileMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMobileMenu(false);
    else if (event.relatedTarget && !toolMenu.contains(event.relatedTarget)) toolMenu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || $('dialog[open]')) return;
    if (toolMenu.open) {
      toolMenu.open = false;
      $('summary', toolMenu).focus();
    } else if (header.classList.contains('menu-open')) {
      setMobileMenu(false);
      hamburger.focus();
    }
  });
  const sections = all('a[href^="#"]', menu).map(link => [link, $(link.hash)]);
  let pending = false;
  function updateHeader() {
    pending = false;
    header.classList.toggle('scrolled', window.scrollY > 10);
    const at = Math.max(115, innerHeight * .34);
    for (const [link, section] of sections) {
      const {top, bottom} = section.getBoundingClientRect();
      if (top <= at && bottom > at) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', () => {
    if (!pending) requestAnimationFrame(updateHeader);
    pending = true;
  }, {passive:true});
  updateHeader();
  const clock = $('#local-time');
  const formatter = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-US', {timeZone:'America/Chicago',hour:'numeric',minute:'2-digit'});
  function tick() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = formatter.format(now);
    setTimeout(tick, 60010 - Date.now() % 60000);
  }
  tick();

  // Fieldnotes-style filters share one copy of each project.
  const tabs = all('[data-filter]');
  const cards = all('.project-card');
  const showAll = $('.show-all');
  function selectTab(tab, remember = true) {
    const key = tab.dataset.filter;
    for (const t of tabs) t.setAttribute('aria-pressed', String(t === tab));
    let count = 0;
    cards.forEach(card => {
      card.hidden = !(key === 'all' || key === card.dataset.group || (key === 'featured' && card.hasAttribute('data-featured')));
      if (card.hidden) return;
      if (remember && !reducedMotion.matches) {
        card.animate([{opacity:.3,translate:'0 12px'},{opacity:1,translate:'0 0'}],
          {duration:330,delay:Math.min(count,4)*40,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});
      }
      count++;
    });
    showAll.hidden = key !== 'featured';
    $('#filter-status').textContent = zh ? '显示 ' + count + ' 个项目' : count + ' projects shown';
    if (remember) {
      const url = new URL(location.href);
      if (key === 'featured') url.searchParams.delete('filter');
      else url.searchParams.set('filter', key);
      url.hash = 'projects';
      if (/^https?:$/.test(url.protocol)) history.replaceState(null, '', url);
    }
  }
  function readTab() {
    const filter = new URLSearchParams(location.search).get('filter');
    selectTab(tabs.find(tab => tab.dataset.filter === filter) || tabs[0], false);
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const indices = {ArrowRight:(index+1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
      if (!(event.key in indices)) return;
      event.preventDefault();
      const next = tabs[indices[event.key]];
      next.focus({preventScroll:true});
      selectTab(next);
    });
  });
  showAll.addEventListener('click', () => {
    const allTab = tabs.find(tab => tab.dataset.filter === 'all');
    selectTab(allTab);
    const firstNew = cards.find(card => !card.hasAttribute('data-featured'));
    firstNew.tabIndex = -1;
    ($('a,button',firstNew) || firstNew).focus({preventScroll:true});
    firstNew.scrollIntoView({behavior:scrollBehavior(), block:'start'});
  });
  readTab();
  window.addEventListener('popstate', readTab);

  // A taller entry closing above the selection can pull its title behind the header.
  const entries = all('.entry');
  let alignEntry;
  for (const entry of entries) {
    $('summary', entry).addEventListener('click', () => {
      clearTimeout(alignEntry);
      if (entry.open) return;
      for (const other of entries) if (other !== entry) other.open = false;
      alignEntry = setTimeout(() => {
        if (!entry.open) return;
        const top = entry.getBoundingClientRect().top;
        if (top < header.offsetHeight || top > innerHeight * .55) {
          entry.scrollIntoView({block:'start', behavior:scrollBehavior()});
        }
      }, reducedMotion.matches ? 0 : 360);
    });
  }

  // Native dialogs handle focus restoration, escape and the modal focus trap.
  for (const dialog of all('dialog')) {
    $('[data-close]',dialog).addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
  for (const trigger of all('[data-resume]')) {
    trigger.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const preview = $('#resume');
      const page = $('img',preview);
      if (!page.hasAttribute('src')) page.src = page.dataset.src;
      preview.showModal();
      preview.scrollTop = 0;
    });
  }
  for (const trigger of all('[data-project-dialog]')) {
    const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.addEventListener('click', () => {
      for (const page of dialog.querySelectorAll('img[data-src]:not([src])')) page.src = page.dataset.src;
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }

  const reel = $('.reel');
  const slides = all('[data-photo]', reel);
  const photos = slides.map(slide => ({
    id: slide.dataset.photo, title:$('.caption span',slide).textContent,
    alt:$('img',slide).alt
  }));
  const photoById = new Map(photos.map(photo=>[photo.id,photo]));
  const viewer = $('.viewer');
  const frame = $('.viewer-image img');
  const description = $('#lightbox-label');
  // Keep the clicked thumbnail visible while its larger version arrives.
  // A previous slide can otherwise stay onscreen with the next caption.
  frame.addEventListener('load',()=>{
    frame.classList.remove('pending');
    frame.parentElement.style.backgroundImage = '';
  });
  let collection=photos;
  let current = 0;
  function view(index, thumbnail) {
    current = (index + collection.length) % collection.length;
    const {id,title,alt} = collection[current];
    const number = document.createElement('span');
    number.textContent = String(current+1).padStart(2,'0') + ' / ' + collection.length;
    description.replaceChildren(number,title);
    frame.alt = alt;
    if (!viewer.open) viewer.showModal();
    if (id!==frame.dataset.asset) {
      const preview = thumbnail || $('img',slides.find(slide=>slide.dataset.photo===id));
      frame.parentElement.style.backgroundImage = preview.complete && preview.naturalWidth>1 && preview.currentSrc
        ? 'url("'+preview.currentSrc+'")' : '';
      frame.classList.add('pending');
    }
    portfolioPhotos.set(frame,id);
  }
  let suppressClick = false;
  for (const btn of all('[data-photo]')) {
    btn.addEventListener('click', event => {
      if (suppressClick && event.detail > 0 && reel.contains(btn)) return;
      collection=reel.contains(btn) ? photos.filter((_,i)=>!slides[i].hidden) : photos;
      view(collection.findIndex(photo=>photo.id === btn.dataset.photo), $('img',btn));
    });
  }
  all('[data-next]').forEach(btn=>btn.addEventListener('click',()=>view(current+Number(btn.dataset.next))));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') view(current+1);
    if (event.key === 'ArrowLeft') view(current-1);
  });
  let finger;
  frame.addEventListener('touchstart',e=>{ finger = e.touches.length === 1 ? e.touches[0] : null; },{passive:true});
  frame.addEventListener('touchend',e=>{
    if (!finger) return;
    const dx = e.changedTouches[0].clientX - finger.clientX;
    const dy = e.changedTouches[0].clientY - finger.clientY;
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.4) view(current+(dx<0?1:-1));
    finger = null;
  },{passive:true});

  // Scroll snapping works natively on touch and trackpads. Support mouse drags too.
  const [previous, next] = all('[data-slide]');
  // During smooth scrolling, count clicks from the requested destination.
  let destination = null;
  function updateArrows() {
    if (destination !== null && Math.abs(reel.scrollLeft - destination) < 2) destination = null;
    const left = destination ?? reel.scrollLeft;
    previous.disabled = left < 2;
    next.disabled = left + reel.clientWidth >= reel.scrollWidth - 2;
  }
  function releaseDestination() {
    destination = null;
    updateArrows();
  }
  function move(direction) {
    const limit = Math.max(0, reel.scrollWidth - reel.clientWidth);
    const active = slides.filter(slide => !slide.hidden);
    if (!active.length || !limit) return;
    const origin = active[0].getBoundingClientRect().left;
    const positions = active.map(slide => Math.min(slide.getBoundingClientRect().left - origin, limit));
    const left = destination ?? reel.scrollLeft;
    destination = direction > 0
      ? positions.find(x => x > left + 2) ?? limit
      : positions.reverse().find(x => x < left - 2) ?? 0;
    reel.scrollTo({left:destination, behavior:scrollBehavior()});
    updateArrows();
  }
  reel.addEventListener('pointerdown', releaseDestination, {passive:true});
  reel.addEventListener('wheel', releaseDestination, {passive:true});
  reel.addEventListener('keydown', releaseDestination);
  const categories=all('[data-category]');
  for (const button of categories) button.addEventListener('click',()=>{
    for (const item of categories) item.setAttribute('aria-pressed',String(item===button));
    const category=button.dataset.category;
    let count=0;
    for (const slide of slides) {
      slide.hidden=category!=='all' && slide.dataset.kind!==category;
      if (!slide.hidden) $('.caption small',slide).textContent=String(++count).padStart(2,'0');
    }
    reel.scrollTo({left:0,behavior:'instant'});
    releaseDestination();
  });
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  reel.addEventListener('scroll',updateArrows,{passive:true});
  new ResizeObserver(releaseDestination).observe(reel);
  updateArrows();
  let drag;
  reel.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressClick = false;
    drag = {x:event.clientX, origin:reel.scrollLeft};
  });
  reel.addEventListener('pointermove',event=>{
    if (!drag) return;
    const delta = event.clientX - drag.x;
    if (!suppressClick && Math.abs(delta) <= 5) return;
    if (!suppressClick) {
      reel.setPointerCapture(event.pointerId);
      reel.classList.add('dragging');
      suppressClick = true;
    }
    reel.scrollLeft = drag.origin-delta;
  });
  function finishDrag() {
    if (!drag) return;
    drag = null;
    reel.classList.remove('dragging');
    setTimeout(()=>{suppressClick = false},0);
  }
  window.addEventListener('pointerup',finishDrag);
  window.addEventListener('pointercancel',finishDrag);

  const portraits=slides.filter(slide=>slide.dataset.kind==='portrait').map(slide=>slide.dataset.photo);
  const cardsOnStage=all('.postcard');
  function shuffle() {
    const shown=cardsOnStage.map(card=>$('button',card).dataset.photo);
    const available=portraits.filter(id=>!shown.includes(id));
    cardsOnStage.forEach((card,i)=>{
      const btn=$('button',card);
      const img=$('img',card);
      const [id]=available.splice(Math.floor(Math.random()*available.length),1);
      const photo=photoById.get(id);
      btn.dataset.photo = photo.id;
      btn.setAttribute('aria-label',(zh ? '查看照片 · ' : 'View photo — ') + photo.title);
      img.alt = photo.alt;
      portfolioPhotos.set(img,photo.id);
      if (!reducedMotion.matches) {
        card.animate([{transform:'scale(.88) rotate(9deg)',opacity:.36},
          {transform:'scale(1.035) rotate(-2deg)',offset:.68},{transform:'none',opacity:1}],
          {duration:480,easing:'ease-out',delay:38*i,fill:'backwards'});
      }
    });
  }
  const auto=$('.autoplay');
  let paused=reducedMotion.matches;
  let timer;
  function schedule() {
    clearTimeout(timer);
    auto.textContent=paused?'▶':'Ⅱ';
    auto.title=zh ? (paused ? '恢复自动换图' : '暂停自动换图') : paused?'Resume automatic shuffle':'Pause automatic shuffle';
    auto.setAttribute('aria-label',auto.title);
    if (paused || document.hidden || $('dialog[open]')) return;
    timer=setTimeout(()=>{
      if ($('.hero-stage').getBoundingClientRect().bottom>100 && !$('.postcard button:focus-visible') && !$('dialog[open]')) shuffle();
      schedule();
    },15000);
  }
  auto.addEventListener('click',()=>{paused=!paused;schedule();});
  $('.shuffle').addEventListener('click',()=>{shuffle();schedule();});
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('close',schedule,true);
  reducedMotion.addEventListener('change',()=>{paused=reducedMotion.matches;schedule();});
  schedule();

  const copy = $('.copy');
  let clearStatus;
  copy.addEventListener('click', async () => {
    const status = $('.copy-status');
    clearTimeout(clearStatus);
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      status.textContent = zh ? '邮箱地址已复制' : 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('.email a'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = zh ? '已选中邮箱地址，请复制。' : 'Address selected. Copy to save it.';
    }
    clearStatus = setTimeout(()=>{ status.textContent = ''; },2500);
  });
})();
