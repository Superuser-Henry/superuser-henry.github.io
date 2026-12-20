// Interaction studies based on Animorio’s Plnty walkthrough.
// All enhancements keep the layout and the real click targets stationary.
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, limit) => Math.max(-limit,Math.min(limit,value));
  const random = list => list[Math.floor(Math.random()*list.length)];

  function symbols() {
    const tag = document.createElement('span');
    tag.className = 'you';
    tag.setAttribute('aria-hidden','true');
    tag.textContent = document.documentElement.lang === 'zh-CN' ? '你' : 'You';
    document.body.append(tag);

    const ink = ['#744cf6','#ff5004','#2089df','#eb5190','#07a07c'];
    const marks = Array.from('!@#$%&*<>?+~');
    const measure = document.createElement('canvas').getContext('2d');
    const titles = [document.querySelector('h1'),...document.querySelectorAll('h2[data-symbols]')];
    let x0 = -Infinity, y0 = -Infinity, active = null, resetTimer;
    const records = new Map();
    for (const title of titles) {
      const cells = [];
      title.setAttribute('aria-label',title.getAttribute('aria-label') || title.textContent);
      const fragments = title.matches('[data-symbols]') ? [title] : title.querySelectorAll('[data-symbols]');
      for (const scope of fragments) {
        const wrap = document.createElement('span');
        wrap.setAttribute('aria-hidden','true');
        Array.from(scope.textContent).forEach(ch => {
          if (/\s/.test(ch)) { wrap.append(' ');return; }
          const el = document.createElement('span');
          el.textContent = ch;
          el.className = 'char';
          wrap.append(el);
          cells.push({el,ch,hot:false,timer:0});
        });
        scope.replaceChildren(wrap);
      }
      records.set(title,cells);
      // Measure once when the pointer enters instead of reflowing on every move.
      function locate() {
        const style = getComputedStyle(title);
        measure.font = style.fontWeight + ' 100px ' + style.fontFamily;
        const widths = marks.map(mark => ({mark,width:measure.measureText(mark).width}));
        const size = parseFloat(style.fontSize);
        cells.forEach(cell => {
          const r = cell.el.getBoundingClientRect();
          cell.x = r.left + r.width/2;
          cell.y = r.top + r.height/2;
          cell.size = size;
          cell.width = measure.measureText(cell.ch).width;
          cell.candidates = [...widths].sort((a,b)=>Math.abs(cell.width-a.width)-Math.abs(cell.width-b.width));
        });
      }
      function refresh(event) {
        if (reduced.matches) return;
        clearTimeout(resetTimer);
        if (active !== title) {
          clear();
          active = title;
          locate();
        }
        const x = event.clientX, y = event.clientY;
        if (event.pointerType === 'mouse') {
          const tilt = clamp((x - x0)*.35,7);
          tag.style.transform = 'translate3d('+Math.min(x+17,innerWidth-58)+'px,'+(y+19)+'px,0) rotate('+tilt+'deg)';
          tag.classList.add('visible');
        }
        if (Math.hypot(x-x0,y-y0)<15) return;
        x0 = x; y0 = y;
        const distance = (cell,rx,ry) => ((x-cell.x)/(rx*cell.size))**2 + ((y-cell.y)/(ry*cell.size))**2;
        const over = cells.some(c=>distance(c,.6,.54)<1);
        let lastMark, lastTint;
        cells.forEach(cell => {
          const hot = over && distance(cell,1.28,.66)<1;
          if (!hot && !cell.hot) return;
          cell.hot = hot;
          clearTimeout(cell.timer);
          if (!hot) {
            cell.timer = setTimeout(()=>cell.el.classList.remove('on'),Math.random()*105);
            return;
          }
          const symbol = random(cell.candidates.slice(0,cell.width<36 ? 2 : 5).filter(s=>s.mark!==lastMark));
          const color = random(ink.filter(tint=>tint!==lastTint));
          lastMark = symbol.mark;
          lastTint = color;
          cell.timer = setTimeout(() => {
            cell.el.style.setProperty('--tint',color);
            cell.el.style.setProperty('--s',Math.min(1,cell.width*1.04/symbol.width));
            cell.el.dataset.symbol = symbol.mark;
            cell.el.classList.add('on');
          },Math.random()*50);
        });
      }
      title.addEventListener('pointermove', e=>{ if(e.pointerType === 'mouse') refresh(e); });
      title.addEventListener('pointerdown', e=>{
        if (e.pointerType === 'mouse' || reduced.matches) return;
        refresh(e);
        resetTimer = setTimeout(clear,530);
      });
      title.addEventListener('pointerleave', e=>{if(e.pointerType==='mouse') clear();});
    }
    function clear() {
      if (!active) return;
      tag.classList.remove('visible');
      for (const cell of records.get(active)) {
        clearTimeout(cell.timer);
        cell.hot = false;
        cell.timer = setTimeout(()=>cell.el.classList.remove('on'),reduced.matches ? 0 : Math.random()*115);
      }
      active = null;
      x0 = y0 = -Infinity;
    }
    window.addEventListener('scroll',clear,{passive:true});
    window.addEventListener('resize',clear);
    window.addEventListener('blur',clear);
    reduced.addEventListener('change',clear);
  }

  function toss() {
    let last;
    const running = new Set();
    window.addEventListener('pointermove',e=>{
      if (e.pointerType === 'mouse') last = {x:e.clientX,y:e.clientY,t:e.timeStamp};
    },{passive:true});
    for (const button of document.querySelectorAll('.postcard button')) {
      const print = button.querySelector('.print');
      let motion;
      button.addEventListener('pointerenter', e=>{
        if (reduced.matches || !print.animate) return;
        const mouse = e.pointerType === 'mouse';
        const dt = last && mouse ? e.timeStamp-last.t : Infinity;
        const fast = dt>=0 && dt<96;
        const factor = fast ? 46/Math.max(10,dt) : 0;
        const dx = fast ? clamp((e.clientX-last.x)*factor,52) : (Math.random()-.5)*22;
        const dy = fast ? clamp((e.clientY-last.y)*factor,40) - 6 : -14;
        const tilt = clamp(dx*.14+Math.sign(dx || 1)*3,12);
        const offset = k => 'translate('+dx*k+'px,'+dy*k+'px) rotate('+tilt*k+'deg)';
        motion?.cancel();
        motion = print.animate([
          {transform:'none',easing:'cubic-bezier(.1,.66,.35,1)'},
          {transform:offset(1),offset:.27,easing:'cubic-bezier(.5,0,.38,1)'},
          {transform:offset(-.19),offset:.67,easing:'ease-out'},
          {transform:offset(.045),offset:.85,easing:'ease-out'},
          {transform:'none'}
        ],{duration:mouse ? 680 : 440});
        running.add(motion);
        motion.onfinish = motion.oncancel = event=>running.delete(event.target);
      });
    }
    reduced.addEventListener('change',()=>{ if (reduced.matches) running.forEach(animation=>animation.cancel()); });
  }

  function floor() {
    const surface = document.querySelector('.floor');
    const ns = 'http://www.w3.org/2000/svg';
    const tiles = [];
    const foreground = [];
    const make = (tag,attributes) => {
      const shape = document.createElementNS(ns,tag);
      for (const [name,value] of Object.entries(attributes)) shape.setAttribute(name,value);
      return shape;
    };
    const diamond = 'M-73-3L-6-32Q0-35 6-32L73-3Q80 0 73 3L6 32Q0 35-6 32L-73 3Q-80 0-73-3Z';
    for (let row=0; row<6; row++) {
      for (let col=-6; col<=6; col++) {
        const x = 800+col*160, y = row*72+43;
        if (x < -80 || x>1680) continue;
        const layer = make('g',{transform:'translate('+x+' '+y+')'});
        const tile = make('g',{class:'tile'});
        // Side panels stretch around a fixed base when the top rises.
        const edge = make('g',{class:'edge'});
        edge.append(make('rect',{x:-75,y:-40,width:75,height:40,fill:'#d4d1ca'}));
        edge.append(make('rect',{x:0,y:-40,width:75,height:40,fill:'#c2beb7'}));
        layer.append(edge);
        tile.append(make('path',{d:diamond,fill:'var(--tile)'}));
        const ornament = surface.querySelector('[data-seat="'+col+','+row+'"]');
        let prop;
        if (ornament) {
          const anchor = make('g',{transform:layer.getAttribute('transform')});
          prop = make('g',{class:'tile'});
          prop.append(ornament);
          anchor.append(prop);
          foreground.push(anchor);
        }
        layer.append(tile);
        surface.append(layer);
        tiles.push({x,y,tile,edge,prop,previous:0});
      }
    }
    surface.append(...foreground);
    let pointer, ripple, raf;
    function paint(t) {
      raf = null;
      const radius = ripple ? (t - ripple.time)*.94 : 0;
      if (radius > 1800) ripple = null;
      for (const item of tiles) {
        const d = point=>Math.hypot(item.x-point.x,(item.y-point.y)*1.75);
        const lift = pointer ? Math.max(0,1-d(pointer)/196)**2*39 : 0;
        const wave = ripple ? Math.max(0,1-Math.abs(d(ripple)-radius)/150)**2*29*(1-radius/1800) : 0;
        const height = Math.round(Math.max(lift,wave));
        if (height!==item.previous) {
          item.tile.style.transform = 'translateY('+ -height+'px)';
          if (item.prop) item.prop.style.transform = item.tile.style.transform;
          item.edge.style.setProperty('--lift',height/40);
          item.previous = height;
        }
      }
      if (ripple) queue();
    }
    function point(e) {
      return new DOMPoint(e.clientX,e.clientY).matrixTransform(surface.getScreenCTM().inverse());
    }
    function queue() {
      if (!raf) raf = requestAnimationFrame(paint);
    }
    function update(e) {
      if (reduced.matches) return;
      pointer = point(e);
      queue();
    }
    function clear() {
      pointer = null;
      queue();
    }
    surface.addEventListener('pointermove',update);
    surface.addEventListener('pointerdown',update);
    surface.addEventListener('pointerleave',clear);
    surface.addEventListener('pointercancel',clear);
    surface.addEventListener('pointerup',e=>{ if(e.pointerType !== 'mouse') clear(); });
    surface.addEventListener('click',e=>{
      if (reduced.matches) return;
      ripple = point(e);
      ripple.time = performance.now();
      queue();
    });
    reduced.addEventListener('change',()=>{ripple = null;clear()});
  }

  if (document.fonts) document.fonts.ready.then(symbols);
  else symbols();
  toss();
  floor();
})();
