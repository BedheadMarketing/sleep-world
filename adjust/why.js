/* "Inside the body" animations for the adjustable base explainer.
   Artwork comes from inside.js (window.INSIDE_SVG), drawn by the Bedhead designer to the brief.
   AdjWhy(el, kind) draws into el and returns {play(), stop(), set(t), go(t)}; t=0 is the problem pose, t=1 the relief pose.
   el receives a 'why' CustomEvent with {t, label} as it animates. */
(function(){
const GD='#FFBB20',BAD='#FF7A6B',NV='#132e4d',SVGNS='http://www.w3.org/2000/svg';
const lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, fadeOut=t=>Math.max(0,1-t*1.4), fadeIn=t=>Math.max(0,Math.min(1,t*1.4-.4));
const CSS=`<style>.wf{animation:wf 1s linear infinite}@keyframes wf{to{stroke-dashoffset:-48}}.whrt{transform-box:fill-box;transform-origin:center;animation:whp .9s ease-in-out infinite}@keyframes whp{40%{transform:scale(1.16)}}</style>`;
const LBL={'font-family':'Lexend,system-ui,sans-serif','font-weight':'700',fill:'#fff','paint-order':'stroke',stroke:NV,'stroke-linejoin':'round','text-anchor':'middle'};

/* flat/up: state pill text. vb: crop for bed scenes. labels: [label-id, flat text, raised text]. */
const K={
 snore:{close:1,ang:12,flat:'Lying flat',up:'Head raised 12°',
  labels:[['label-airway','Airway narrows','Airway opens'],['label-tongue','Tongue','']],
  init(s){const q=c=>s.querySelector(c),af=q('#airflow');af.setAttribute('stroke-width','7');af.setAttribute('stroke-linecap','round');af.setAttribute('stroke-dasharray','4 20');af.classList.add('wf');
   const pv=q('#pivot-soft-palate');return {tg:q('#tongue'),sp:q('#soft-palate'),af,vb:q('#vibration'),px:pv.getAttribute('cx'),py:pv.getAttribute('cy')}},
  set(r,t){r.tg.setAttribute('transform',`translate(0 ${lerp(30,0,t)})`);r.sp.setAttribute('transform',`rotate(${lerp(25,0,t)} ${r.px} ${r.py})`);
   r.af.setAttribute('stroke',t<.5?BAD:'#fff');r.af.style.animationDuration=lerp(2.4,.8,t)+'s';r.vb.style.opacity=fadeOut(t)}},
 reflux:{close:1,ang:22,flat:'Lying flat',up:'Upper body raised 22°',
  labels:[['label-esophagus','Esophagus',''],['label-stomach','Stomach','']],
  init(s){const q=c=>s.querySelector(c),shape=q('#stomach-shape'),es=q('#esophagus-path'),d=shape.getAttribute('d');
   const bb=shape.getBBox(),cx=bb.x+bb.width/2,cy=bb.y+bb.height/2,L=es.getTotalLength();
   shape.insertAdjacentHTML('beforebegin',`<clipPath id="wStm"><path d="${d}"/></clipPath><g clip-path="url(#wStm)"><rect class="liq" x="${cx-1000}" y="0" width="2000" height="800" fill="${GD}" stroke="none"/></g>`);
   es.insertAdjacentHTML('afterend',`<path class="acid" d="${es.getAttribute('d')}" fill="none" stroke="${GD}" stroke-width="13" stroke-linecap="round"/>`);
   return {liq:q('.liq'),acid:q('.acid'),burn:q('#burn'),cx,cy,L}},
  post(s,r){s.querySelector('.wrapArt').insertAdjacentHTML('beforeend',`<g class="grav"><path d="M${r.cx+120} ${r.cy-150}v96" stroke="${GD}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M${r.cx+106} ${r.cy-56}l14 20 14-20z" fill="${GD}"/><text x="${r.cx+160}" y="${r.cy-100}" font-family="Lexend,system-ui,sans-serif" font-weight="700" font-size="22" fill="${GD}" text-anchor="start">Gravity</text></g>`);r.grav=s.querySelector('.grav')},
  set(r,t,a){r.liq.setAttribute('transform',`rotate(${-a} ${r.cx} ${r.cy}) translate(0 ${r.cy-lerp(12,-8,t)})`);
   const f=lerp(.6,0,t);r.acid.setAttribute('stroke-dasharray',`${r.L*f} ${r.L*2}`);r.acid.style.opacity=f>.02?1:0;
   r.burn.style.opacity=fadeOut(t);if(r.grav)r.grav.style.opacity=fadeIn(t)}},
 back:{to:[28,32,22],vb:'110 -30 700 370',flat:'Lying flat',up:'Zero gravity',
  labels:[['label-spine','Your spine\u2019s natural S-curve','Natural S-curve supported'],['label-pressure','Pressure builds in the lower back','Pressure spreads out']],
  init(){return {out:['#heat-flat','#lumbar-flat'],in:['#heat-raised-hips','#heat-raised-thigh','#heat-raised-upper','#lumbar-raised']}}},
 legs:{to:[0,22,8],vb:'150 -10 690 350',flat:'Lying flat',up:'Feet up',
  labels:[['label-blood-flow','Blood returns slowly','Blood flows back to the heart'],['label-swelling','Fluid pools here','']],
  init(s){const fl=[...s.querySelectorAll('[id^="flow-"]')];fl.forEach(p=>{p.setAttribute('stroke','#fff');p.setAttribute('stroke-width','4');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-dasharray','4 20');p.classList.add('wf')});
   const h=s.querySelector('#heart');h&&h.classList.add('whrt');return {fl,out:['#swell-flat'],in:[]}},
  set(r,t){r.fl.forEach(p=>p.style.animationDuration=lerp(2.8,.7,t)+'s')}},
 tv:{from:[0,0,0],fromUpper:35,to:[45,14,14],vb:'80 -60 740 400',flat:'Propped on pillows',up:'Lounge position',
  labels:[['label-neck','Neck bends forward','Head and neck supported'],['label-support','Lower back unsupported','Even support for your whole back']],
  init(){return {out:['#pillow-stack','#strain'],in:['#support']}}},
 relax:{to:[28,32,22],vb:'110 -30 700 370',flat:'Lying flat',up:'Zero gravity',
  labels:[['label-pressure-points','Pressure points','Weight spreads out evenly'],['label-even-support','','A weightless feeling']],
  init(){return {out:['#pressure-flat-hips','#pressure-flat-feet','#pressure-flat-upper'],in:['#pressure-even-hips','#pressure-even-shin','#pressure-even-thigh','#pressure-even-upper','#calm']}}}
};

function bedPose(s,h,k,f,u){const H=`rotate(${h} 404 302)`,U=`rotate(${u} 404 302)`,T=`rotate(${-k} 520 302)`,F=`rotate(${f} 692 302)`;
 [['.hd',H],['.mh',H],['.c-upper-body',U],['.c-arm',U+` rotate(${-20*u/45} 232 214)`],['.th',T],['.c-thigh',T],['.mth',T],['.ft',F],['.c-shin-foot',F],['.mft',T+' '+F]]
 .forEach(([c,t])=>s.querySelectorAll(c).forEach(e=>e.setAttribute('transform',t)))}

window.AdjWhy=function(el,kind){const k=K[kind],src=window.INSIDE_SVG&&window.INSIDE_SVG[kind];if(!k||!src){el.innerHTML='';return null}
 el.innerHTML=src;const s=el.querySelector('svg');s.removeAttribute('width');s.removeAttribute('height');s.setAttribute('aria-label','Inside the body');
 const vb=(k.close?'0 0 880 560':k.vb).split(' ').map(Number);s.setAttribute('viewBox',vb.join(' '));
 const wrap=document.createElementNS(SVGNS,'g');wrap.setAttribute('class','wrapArt');wrap.setAttribute('clip-path',`url(#wcl${kind})`);
 [...s.children].forEach(n=>wrap.appendChild(n));
 s.innerHTML=CSS+`<defs><clipPath id="wcl${kind}"><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" rx="30"/></clipPath></defs><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" rx="30" fill="#2b5a92"/>`;
 s.appendChild(wrap);
 const fs=k.close?24:17,labs=k.labels.map(([id,a,b])=>{const c=s.querySelector('#'+id);if(!c)return null;
  const tx=document.createElementNS(SVGNS,'text');tx.setAttribute('x',c.getAttribute('cx'));tx.setAttribute('y',c.getAttribute('cy'));
  for(const n in LBL)tx.setAttribute(n,LBL[n]);tx.setAttribute('font-size',fs);tx.setAttribute('stroke-width',fs/3.4);wrap.appendChild(tx);return [tx,a,b]}).filter(Boolean);
 const r=k.init(s)||{},tilt=s.querySelector('#tilt'),q=sel=>s.querySelectorAll(sel);k.post&&k.post(s,r);
 let cur=0,raf=0,tm=0;
 function set(t){cur=t;let a=0;
  if(k.close){a=lerp(0,k.ang,t);tilt.setAttribute('transform',`rotate(${a} 760 420)`)}
  else{const f=k.from||[0,0,0],to=k.to,u0=k.fromUpper||0;bedPose(s,lerp(f[0],to[0],t),lerp(f[1],to[1],t),lerp(f[2],to[2],t),lerp(Math.max(u0,f[0]),to[0],t))}
  (r.out||[]).forEach(c=>q(c).forEach(e=>e.style.opacity=fadeOut(t)));(r.in||[]).forEach(c=>q(c).forEach(e=>{e.setAttribute('opacity',1);e.style.opacity=fadeIn(t)}));
  k.set&&k.set(r,t,a);
  labs.forEach(([tx,A,B])=>{const w=t<.5?A:B;if(tx.textContent!==w)tx.textContent=w;tx.style.opacity=w?1:0});
  el.dispatchEvent(new CustomEvent('why',{detail:{t,label:t<.5?k.flat:k.up}}))}
 function go(to,ms=2000){cancelAnimationFrame(raf);const from=cur,t0=performance.now();(function st(n){const p=Math.min(1,(n-t0)/ms);set(from+(to-from)*ease(p));if(p<1)raf=requestAnimationFrame(st)})(t0)}
 function play(){clearTimeout(tm);cancelAnimationFrame(raf);set(0);tm=setTimeout(()=>go(1),2400)}
 function stop(){clearTimeout(tm);cancelAnimationFrame(raf)}
 set(0);return {play,stop,set,go,get t(){return cur}};
};
window.ADJ_WHY=Object.keys(K);
})();
