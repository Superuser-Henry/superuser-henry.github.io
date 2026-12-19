import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';
import { photos } from '../src/photo-catalog.mjs';

const html = await readFile('dist/index.html','utf8');
const embedded = html.match(/<script id="photo-catalog" type="application\/json">(.+?)<\/script>/)[1];
const source = await readFile('dist/assets/js/photos.js','utf8');
const script = new Script(source+'\n;({photoPolicy,portfolioPhotos});',{filename:'photos.js'});
const origin = 'https://portfolio.example';

function image(asset,slot,w,h) {
  return Object.assign(new EventTarget(),{
    dataset:{asset,slot}, clientWidth:w,clientHeight:h,style:{setProperty(){}}
  });
}

// Run the actual shipped loader against controllable browser signals.
function page({images=[],connection,dpr=2,reduced=false,entries=[],lazy=false}={}) {
  const window = Object.assign(new EventTarget(),{devicePixelRatio:dpr});
  const document = Object.assign(new EventTarget(),{
    getElementById:()=>({textContent:embedded}), querySelectorAll:()=>images, querySelector:()=>null
  });
  const net = connection && Object.assign(new EventTarget(),connection);
  const media = Object.assign(new EventTarget(),{matches:reduced});
  const context = {
    window,document,location:{origin},navigator:{connection:net},
    matchMedia:()=>media, requestAnimationFrame:fn=>fn(), setTimeout,clearTimeout,
    performance:{getEntriesByType:type=>entries.filter(entry=>entry.entryType===type)}
  };
  let observer;
  if (lazy) {
    window.IntersectionObserver=context.IntersectionObserver=class {
      constructor(callback) { observer=callback; }
      observe(){}
    };
  }
  const {photoPolicy,portfolioPhotos} = script.runInNewContext(context);
  return {
    policy:photoPolicy,set:portfolioPhotos.set,net,media,document,window,
    enter:img=>observer([{target:img,isIntersecting:true}]),
    leave:img=>observer([{target:img,isIntersecting:false}]),
    switchNetwork(data){Object.assign(net,data);net.dispatchEvent(new Event('change'));}
  };
}

test('Every embedded candidate is a local WebP with the declared width and aspect ratio',async()=>{
  assert.deepEqual(JSON.parse(embedded),photos);
  for (const [,id] of html.matchAll(/data-asset="([^"]+)"/g)) assert.ok(photos[id],id);
  for (const {files,width,height} of Object.values(photos)) {
    assert.ok(files[160] && files[540] && files[width]);
    assert.ok(width<=2560);
    for (const [w,file] of Object.entries(files)) {
      const data=await readFile('dist/assets/images/'+file);
      // The generator emits simple, lossy VP8 frames without metadata chunks.
      assert.equal(data.toString('ascii',8,16),'WEBPVP8 ',file);
      assert.equal(data.readUInt16LE(26)&0x3fff,Number(w),file);
      assert.ok(Math.abs((data.readUInt16LE(28)&0x3fff)-w*height/width)<=1,file);
      assert.ok(Number(w)<=width);
    }
  }
});

test('Screen density and network limits apply independently to each photo placement',()=>{
  const {policy} = page();
  const width = (slot,mode,dpr=3,w=1200)=>policy.select(photos.henry,slot,w,dpr,mode).width;
  for (const [mode,caps] of Object.entries({
    lite:[256,384,384,540],balanced:[384,800,800,1080],high:[800,1440,1440,2560]
  })) assert.deepEqual(['hero','card','reel','viewer'].map(slot=>width(slot,mode)),caps);
  assert.equal(width('hero','high',1,150),256);
  assert.equal(width('hero','high',2,150),384);
  assert.equal(width('hero','high',3,150),540);
  assert.equal(policy.select(photos.garage,'viewer',1300,3,'high').width,1179);
  assert.equal(policy.profile({effectiveType:'3g'},false,15),'balanced');
  assert.equal(policy.profile({effectiveType:'2g'},false,15),'lite');
  assert.equal(policy.profile(undefined,false,null),'balanced');
});

test('Data Saver takes priority over a fast link, including on 3× screens',()=>{
  for (const reduced of [true,false]) {
    const img=image('sax','hero',230,200);
    page({images:[img],connection:{effectiveType:'4g',downlink:15,saveData:!reduced},dpr:3,reduced});
    assert.match(img.src,/sax-256\.webp$/);
    assert.doesNotMatch(img.srcset,/384w|540w|800w/);
  }
});

test('Without network hints, genuine same-origin transfers set quality while cache hits do not',()=>{
  const entry = {entryType:'resource',name:origin+'/site.css',encodedBodySize:40000,
    transferSize:40300,requestStart:50,responseEnd:900};
  const choose = entries=>{
    const img=image('henry','viewer',1220,813);
    page({images:[img],entries});
    return img.src;
  };
  assert.match(choose([entry]),/henry-sm\.webp$/);
  assert.match(choose([{...entry,responseEnd:70}]),/henry\.webp$/);
  for (const extra of [{transferSize:0},{transferSize:300},{name:'https://third.example/site.css'},
    {encodedBodySize:900},{requestStart:0,responseEnd:0}]) {
    assert.match(choose([{...entry,...extra}]),/henry-1080\.webp$/);
  }
});

test('Only nearby photos load, visible photos upgrade and new slides use the current network',()=>{
  const thumb=image('sax','reel',445,333);
  const viewer=image(undefined,'viewer',830,553);
  const p=page({images:[thumb,viewer],connection:{downlink:.5},lazy:true});
  assert.equal(thumb.src,undefined);
  p.enter(thumb);
  assert.match(thumb.src,/sax-384\.webp$/);
  p.set(viewer,'sax');
  p.enter(viewer);
  assert.match(viewer.src,/sax-sm\.webp$/);
  p.document.querySelector=()=>({contains:img=>img===viewer});
  p.switchNetwork({downlink:12});
  assert.match(viewer.src,/sax-1920\.webp$/);
  assert.match(thumb.src,/sax-384\.webp$/);
  p.document.querySelector=()=>null;
  p.document.dispatchEvent(new Event('close'));
  assert.match(thumb.src,/sax-1080\.webp$/);
  p.switchNetwork({downlink:.3});
  assert.match(viewer.src,/sax-1920\.webp$/);
  p.set(viewer,'ride');
  assert.match(viewer.src,/ride-sm\.webp$/);
});

test('Jumping to the gallery skips project photos that scroll out of view',async()=>{
  const project=image('lake','card',510,320);
  const gallery=image('ride','reel',400,310);
  const p=page({images:[project,gallery],lazy:true});
  p.window.dispatchEvent(new Event('scroll'));
  p.enter(project);
  p.leave(project);
  p.enter(gallery);
  await new Promise(resolve=>setTimeout(resolve,125));
  assert.equal(project.src,undefined);
  assert.match(gallery.src,/ride-800\.webp$/);
});

test('A missing image retries a smaller candidate and can recover after reconnecting',()=>{
  const img=image('henry','hero',170,150);
  const p=page({images:[img],connection:{downlink:8}});
  assert.match(img.src,/henry-sm\.webp$/);
  img.currentSrc=origin+'/'+img.src;
  img.dispatchEvent(new Event('error'));
  assert.match(img.src,/henry-384\.webp$/);
  assert.ok(!img.srcset.includes('henry-sm.webp'));
  p.window.dispatchEvent(new Event('online'));
  assert.match(img.src,/henry-sm\.webp$/);
});
