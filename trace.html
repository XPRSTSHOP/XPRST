/* ══════════════════════════════════════════════════════════════
   XPRST TRACE ENGINE  — v2 (contour assembler fixed)

   FIXES vs v1:
   1. contours() — v1 emitted only horizontal run edges, so shape
      corners were dead ends and NO loops ever formed ("Nothing
      traced" on every image). v2 emits all 4 boundary edges per
      pixel and walks them with turn preference.
   2. maskFromLum() — dark pixels are now the art by default
      (was: light pixels, which traced the background).
   3. Otsu boundary — pixels exactly at the threshold are included.
   4. Speck filter uses bounding-box area (robust to diagonal
      merges; better at killing noise specks).

   No dependencies. No WASM. No build step.
   ══════════════════════════════════════════════════════════════ */

const TRACE = (function(){

  /* ─────────────── image prep ─────────────── */

  function toImageData(img, maxDim){
    const sw = img.naturalWidth, sh = img.naturalHeight;
    const scale = Math.min(1, maxDim / Math.max(sw, sh));
    const w = Math.max(1, Math.round(sw * scale));
    const h = Math.max(1, Math.round(sh * scale));

    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const cx = c.getContext('2d', { willReadFrequently:true });
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(img, 0, 0, w, h);
    return cx.getImageData(0, 0, w, h);
  }

  function luminance(d){
    const out = new Float32Array(d.length >> 2);
    for(let i=0, p=0; p<d.length; i+=4, p++){
      const a = d[i+3] / 255;
      out[p] = (0.299*d[i] + 0.587*d[i+1] + 0.114*d[i+2]) * a + 255*(1-a);
    }
    return out;
  }

  /* Otsu's method — threshold that best separates image into
     two classes. Returns boundary t: dark class is [0..t]. */
  function otsu(lum){
    const hist = new Uint32Array(256);
    for(let i=0;i<lum.length;i++) hist[Math.max(0,Math.min(255,Math.round(lum[i])))]++;
    const total = lum.length;
    let sum = 0;
    for(let i=0;i<256;i++) sum += i*hist[i];

    let sumB=0, wB=0, best=0, bestT=128;
    for(let t=0;t<256;t++){
      wB += hist[t];
      if(!wB) continue;
      const wF = total - wB;
      if(!wF) break;
      sumB += t*hist[t];
      const mB = sumB/wB, mF = (sum - sumB)/wF;
      const between = wB*wF*(mB-mF)*(mB-mF);
      if(between > best){ best = between; bestT = t; }
    }
    return bestT;
  }

  /* FIX: dark = art by default (ink on paper, logo on white).
     "<=" so pixels exactly at the Otsu boundary are included. */
  function maskFromLum(lum, t, invert){
    const m = new Uint8Array(lum.length);
    for(let i=0;i<lum.length;i++){
      const on = invert ? lum[i] >= t : lum[i] <= t;
      m[i] = on ? 1 : 0;
    }
    return m;
  }

  /* ─────────────── palette quantize (color mode) ─────────────── */

  function palette(data, k){
    const buckets = new Map();
    for(let i=0;i<data.length;i+=4){
      if(data[i+3] < 128) continue;
      const key = ((data[i]>>4)<<8) | ((data[i+1]>>4)<<4) | (data[i+2]>>4);
      let b = buckets.get(key);
      if(!b){ b = {s:[0,0,0], n:0}; buckets.set(key,b); }
      b.s[0]+=data[i]; b.s[1]+=data[i+1]; b.s[2]+=data[i+2]; b.n++;
    }
    const top = [...buckets.entries()]
      .sort((a,b)=>b[1].n - a[1].n)
      .slice(0, Math.max(1,k))
      .map(([,b])=>({
        rgb: [
          Math.round(b.s[0]/b.n),
          Math.round(b.s[1]/b.n),
          Math.round(b.s[2]/b.n)
        ],
        n: b.n
      }));
    return top;
  }

  const hex = rgb => '#' + rgb.map(v=>
    Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0')).join('').toUpperCase();

  function dist2(a,b){
    const dr=a[0]-b[0], dg=a[1]-b[1], db=a[2]-b[2];
    return dr*dr + dg*dg + db*db;
  }

  /* ─────────────── contour extraction (FIXED) ───────────────
     For every ON pixel, emit each of its 4 sides ONLY if the
     neighboring pixel is OFF — i.e. only edges that are truly on
     the shape's boundary. Then chain edges vertex-to-vertex.

     At ordinary corners every vertex has exactly 2 edges, so the
     walk is unambiguous. At rare diagonal-touch points (4 edges
     meet), a turn preference keeps loops separate instead of
     weaving through.

     Holes need no special handling: SVG fill-rule="evenodd"
     punches them automatically.
  ─────────────────────────────────────────────────────────── */

  function contours(mask, w, h){
    const ex = [];   // flat: [x1,y1,x2,y2, ...]
    const on = (x,y)=> (x>=0 && y>=0 && x<w && y<h) && mask[y*w+x]===1;

    for(let y=0; y<h; y++){
      const row = y*w;
      for(let x=0; x<w; x++){
        if(!mask[row+x]) continue;
        if(!on(x,y-1)) ex.push(x,   y,     x+1, y);      // top edge
        if(!on(x,y+1)) ex.push(x,   y+1,   x+1, y+1);    // bottom edge
        if(!on(x-1,y)) ex.push(x,   y,     x,   y+1);    // left edge
        if(!on(x+1,y)) ex.push(x+1, y,     x+1, y+1);    // right edge
      }
    }

    const n = ex.length >> 2;
    const adj = new Map();
    const key = (x,y)=> x*100003 + y;   // unique int key (w,h << 100003)
    for(let i=0;i<n;i++){
      const k1 = key(ex[i*4],   ex[i*4+1]);
      const k2 = key(ex[i*4+2], ex[i*4+3]);
      let a = adj.get(k1); if(!a){ a=[]; adj.set(k1,a); } a.push(i);
      let b = adj.get(k2); if(!b){ b=[]; adj.set(k2,b); } b.push(i);
    }

    const used = new Uint8Array(n);
    const loops = [];

    for(let i=0;i<n;i++){
      if(used[i]) continue;
      used[i] = 1;

      const ax=ex[i*4], ay=ex[i*4+1], bx=ex[i*4+2], by=ex[i*4+3];
      const pts = [[ax,ay],[bx,by]];
      const startKey = key(ax,ay);
      let cx=bx, cy=by;
      let dx=Math.sign(bx-ax), dy=Math.sign(by-ay);   // incoming direction
      let guard = 0;

      while(guard++ < 2000000){
        const k = key(cx,cy);
        const list = adj.get(k);
        if(!list) break;

        // rank candidate edges: straight > right turn > left turn > U-turn.
        // Only matters at 4-way diagonal touches; elsewhere there's one choice.
        const rankOf = j=>{
          const o = j*4;
          const isA = key(ex[o],ex[o+1]) === k;
          const nx = isA ? ex[o+2] : ex[o];
          const ny = isA ? ex[o+3] : ex[o+1];
          const vx = Math.sign(nx-cx), vy = Math.sign(ny-cy);
          if(vx===dx  && vy===dy ) return 0;   // straight
          if(vx===-dy && vy===dx ) return 1;   // turn right
          if(vx===dy  && vy===-dx) return 2;   // turn left
          return 3;                            // U-turn
        };
        let pick=-1, best=4;
        for(let j=0;j<list.length;j++){
          if(used[list[j]]) continue;
          const r = rankOf(list[j]);
          if(r < best){ best = r; pick = list[j]; }
        }
        if(pick < 0) break;

        used[pick] = 1;
        const o = pick*4;
        const isA = key(ex[o],ex[o+1]) === k;
        const nx = isA ? ex[o+2] : ex[o];
        const ny = isA ? ex[o+3] : ex[o+1];
        dx = Math.sign(nx-cx); dy = Math.sign(ny-cy);
        cx = nx; cy = ny;
        pts.push([cx,cy]);
        if(key(cx,cy) === startKey) break;
      }
      if(pts.length > 3) loops.push(pts);
    }
    return loops;
  }

  /* ─────────────── Douglas-Peucker simplification ─────────────── */

  function simplify(pts, eps){
    if(pts.length < 3 || eps <= 0) return pts;

    // drop duplicate closing point
    const a0 = pts[0], a1 = pts[pts.length-1];
    if(a0[0]===a1[0] && a0[1]===a1[1]) pts = pts.slice(0,-1);
    if(pts.length < 3) return pts;

    const keep = new Uint8Array(pts.length);
    keep[0] = keep[pts.length-1] = 1;
    const stack = [[0, pts.length-1]];

    while(stack.length){
      const [a,b] = stack.pop();
      if(b <= a+1) continue;
      const A = pts[a], B = pts[b];
      const dx = B[0]-A[0], dy = B[1]-A[1];
      const len = Math.hypot(dx,dy) || 1;
      let maxD = -1, idx = -1;
      for(let i=a+1;i<b;i++){
        const d = Math.abs((pts[i][0]-A[0])*dy - (pts[i][1]-A[1])*dx) / len;
        if(d > maxD){ maxD = d; idx = i; }
      }
      if(maxD > eps){
        keep[idx] = 1;
        stack.push([a,idx],[idx,b]);
      }
    }
    const out = [];
    for(let i=0;i<pts.length;i++) if(keep[i]) out.push(pts[i]);
    return out.length >= 3 ? out : pts;
  }

  /* FIX: bounding-box area, not signed shoelace. Robust for every
     loop shape, and the point of this filter is killing noise
     specks — bbox does that just as well. */
  function bboxArea(pts){
    let x0=Infinity, y0=Infinity, x1=-Infinity, y1=-Infinity;
    for(const p of pts){
      if(p[0]<x0) x0=p[0];
      if(p[0]>x1) x1=p[0];
      if(p[1]<y0) y0=p[1];
      if(p[1]>y1) y1=p[1];
    }
    return (x1-x0)*(y1-y0);
  }

  function toPathData(pts){
    let d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for(let i=1;i<pts.length;i++) d += 'L' + pts[i][0] + ' ' + pts[i][1];
    return d + 'Z';
  }

  /* ─────────────── photograph detector ─────────────── */
  function looksPhotoish(data){
    let seen = 0;
    const s = new Set();
    for(let i=0;i<data.length;i+=64){
      if(data[i+3] < 128) continue;
      s.add(((data[i]>>5)<<10)|((data[i+1]>>5)<<5)|(data[i+2]>>5));
      if(++seen > 4000) break;
    }
    return s.size > 220;
  }

  /* ─────────────── MAIN ─────────────── */

  function trace(img, opts){
    const o = Object.assign({
      mode:'mono', threshold:128, autoThreshold:true,
      detail:1200, smooth:1.5, minArea:40, colors:4, invert:false
    }, opts||{});

    const id  = toImageData(img, o.detail);
    const w = id.width, h = id.height, data = id.data;
    const isPhotoish = looksPhotoish(data);

    let mode = o.mode;
    if(mode === 'auto'){
      const pal = palette(data, 8);
      mode = (pal.length > 1 && dist2(pal[0].rgb, pal[1].rgb) > 2500) ? 'color' : 'mono';
    }

    const layers = [];
    let totalContours = 0, totalNodes = 0, totalDropped = 0;

    function buildLayer(name, css, mask){
      let loops = contours(mask, w, h);
      let nodes = 0, dropped = 0;

      loops = loops.map(lp => simplify(lp, o.smooth))
                    .filter(lp => {
                      const a = bboxArea(lp);
                      if(o.minArea > 0 && a < o.minArea){ dropped++; return false; }
                      return true;
                    });

      const paths = loops.map(lp => {
        nodes += lp.length;
        return toPathData(lp);
      });

      if(paths.length){
        layers.push({
          name, css, paths,
          contours: paths.length,
          nodes
        });
        totalContours += paths.length;
        totalNodes    += nodes;
        totalDropped  += dropped;
      }
      return dropped;
    }

    if(mode === 'mono'){
      const lum = luminance(data);
      const t = o.autoThreshold ? otsu(lum) : o.threshold;
      const mask = maskFromLum(lum, t, o.invert);
      // default (dark art) → black placeholder fill; inverted → white
      buildLayer('cut', o.invert ? '#FFFFFF' : '#000000', mask);
    } else {
      const pal = palette(data, o.colors);
      const masks = pal.map(()=>new Uint8Array(w*h));
      for(let i=0, p=0; i<data.length; i+=4, p++){
        if(data[i+3] < 128){ continue; }
        const px = [data[i], data[i+1], data[i+2]];
        let best = 0, bd = Infinity;
        for(let c=0;c<pal.length;c++){
          const d = dist2(px, pal[c].rgb);
          if(d < bd){ bd = d; best = c; }
        }
        masks[best][p] = 1;
      }
      // sort by pixel count, descending — biggest color first
      const order = pal.map((c,i)=>({c,i}))
                       .sort((a,b)=>b.c.n - a.c.n);
      order.forEach(({c,i}, rank)=>{
        buildLayer('layer-'+(rank+1)+'-'+hex(c.rgb).slice(1), hex(c.rgb), masks[i]);
      });
    }

    return {
      w, h, layers, isPhotoish,
      paletteUsed: layers.length,
      stats:{
        contours: totalContours,
        nodes: totalNodes,
        dropped: totalDropped,
        minArea: o.minArea
      }
    };
  }

  /* ─────────────── SVG output ─────────────── */

  function toSVG(res, opt){
    const o = Object.assign({ widthIn:10, heightIn:10 }, opt||{});
    const L = [];

    L.push(`<?xml version="1.0" encoding="UTF-8"?>`);
    L.push(`<svg xmlns="http://www.w3.org/2000/svg" version="1.1"`);
    L.push(`  width="${o.widthIn}in" height="${o.heightIn}in"`);
    L.push(`  viewBox="0 0 ${res.w} ${res.h}"`);
    L.push(`  data-generated="XPRST Trace">`);
    L.push(`  <title>XPRST trace — ${res.w}x${res.h}px, ${res.stats.nodes} nodes</title>`);

    res.layers.forEach(layer=>{
      L.push(`  <g id="${layer.name.replace(/\s+/g,'-')}" data-color="${layer.css}" fill="${layer.css}" fill-rule="evenodd" stroke="none">`);
      for(let i=0;i<layer.paths.length;i+=40){
        L.push(`    <path d="${layer.paths.slice(i,i+40).join('')}"/>`);
      }
      L.push(`  </g>`);
    });

    L.push(`</svg>`);
    return L.join('\n');
  }

  return { trace, toSVG };
})();
