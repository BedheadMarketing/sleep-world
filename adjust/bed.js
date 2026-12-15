/* Side-view adjustable base. AdjBed(el) draws into el and returns {go(name|[head,knee,foot]), now}. Angles in degrees. */
(function(){
const N='#1D436A',GF='#a9b4c1',GL='#7f8b99',GDk='#c4ccd6',BL='#BFE2F8',SK='#F6D2B4',GD='#FFBB20',PT='#8fb0dc';
const POS={flat:[0,0,0],snore:[12,0,0],reflux:[22,0,0],zerog:[28,32,22],legs:[0,22,8],tv:[45,14,14]};
function svg(){return `<svg viewBox="40 -26 820 436" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adjustable base">
<ellipse cx="450" cy="392" rx="380" ry="12" fill="rgba(0,0,0,.18)"/>
<g stroke="${N}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
 <rect x="150" y="326" width="22" height="58" rx="6" fill="${GL}"/><rect x="728" y="326" width="22" height="58" rx="6" fill="${GL}"/>
 <rect x="100" y="306" width="700" height="30" rx="12" fill="${GF}"/>
 <g class="mt" transform="translate(462 308)"><rect x="-38" y="-2" width="76" height="22" rx="8" fill="${GL}"/><circle cx="0" cy="9" r="5" fill="${GD}" stroke="none"/></g>
 <g class="hd">
  <rect x="96" y="296" width="308" height="12" rx="5" fill="${GDk}"/>
  <rect x="102" y="208" width="104" height="32" rx="16" fill="#fff"/>
 </g>
 <rect x="398" y="296" width="126" height="12" rx="5" fill="${GDk}"/>
 <g class="th">
  <rect x="520" y="296" width="174" height="12" rx="5" fill="${GDk}"/>
  <g class="ft"><rect x="690" y="296" width="118" height="12" rx="5" fill="${GDk}"/></g>
 </g>
</g>
<g fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#1D436A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" class="c-hips">
    <path fill="#8FB0DC" stroke="none" d="M406 236V195Q460 192 530 197V236Z"/>
    <path d="M406 195Q460 192 530 197"/>
  </g>
  <g stroke="#1D436A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" class="c-thigh">
    <path fill="#8FB0DC" stroke="none" d="M512 196C563 199 603 205 641 204S678 204 692 205A97 97 0 0 1 731.45 213.38L717 230L694 236H534Q512 236 512 216Z"/>
    <path d="M512 196C563 199.3 603 205 641 204S678 204 692 205A97 97 0 0 1 731.45 213.38"/>
    <g stroke="#1D436A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" class="c-shin-foot">
      <path fill="#F6D2B4" d="M751 216Q771 212 782 184Q789 164 795 165Q801 165 800 175L795 219Q795 231 788 234L751 235Z"/>
      <path fill="#F6D2B4" d="M752 216C778 213 783 191 795 175Q802 165 808 171Q811 174 809 180C815 185 812 198 811 207L809 226Q808 236 797 236H753Z"/>
      <path stroke-width="3" d="M809 180Q804 179 800 185M812 189Q807 188 805 193M811 198Q808 197 806 200"/>
      <path fill="#8FB0DC" stroke="none" d="M684 207C704 205 737 210 761 212L761 236H684Z"/>
      <path d="M691 205C712 205 737 210 761 212L761 235M750 212L750 234" />
    </g>
  </g>
  <g stroke="#1D436A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" class="c-upper-body">
    <path fill="#F6D2B4" d="M183 207C200 199 204 187 214 181Q218 193 241 194L231 229Q204 211 183 207Z"/>
    <path transform="translate(191 170) rotate(-58)" fill="#F6D2B4" d="M-27 18C-40 -14 -19 -37 5 -35C23 -34 29 -22 28 -8Q28 -5 30 -2L35 5Q37 9 29 10L28 20C28 29 25 34 17 34Q2 34 -10 20L-19 20Z"/>
    <path transform="translate(191 170) rotate(-58)" fill="#0D1F35" d="M-16 28C-23 25 -39 19 -39 -5C-39 -28 -23 -41 -3 -41C9 -41 13 -38 23 -40C34 -42 38 -30 28 -24C22 -20 13 -20 4 -21C6 -14 2 -9 -5 -7L-6 5L-13 6L-15 23Q-15 29 -16 28Z"/>
    <path transform="translate(191 170) rotate(-58)" fill="#F6D2B4" stroke-width="3" d="M-5 5C-9 -2 -20 0 -19 9Q-18 18 -8 17"/>
    <path transform="translate(191 170) rotate(-58)" stroke-width="3" d="M-13 9Q-13 5 -9 8M11 -8Q16 -11 21 -9M11 0Q16 5 22 0M18 15Q21 20 28 18"/>
    <path fill="#BFE2F8" d="M220 234Q218 209 236 193C259 182 279 179 303 181C334 184 372 195 416 195V211Q416 236 391 236H244Q228 236 220 234Z"/>
    <path stroke-width="3" d="M241 192Q226 207 226 228"/>
  </g>
  <g stroke="#1D436A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" class="c-arm">
    <path fill="#F6D2B4" d="M361 216Q380 211 391 215L404 220Q410 222 409 227Q413 231 407 234Q402 237 390 235L361 234Z"/>
    <path stroke-width="3" d="M409 227L394 223M404 234L392 230"/>
    <path fill="#BFE2F8" d="M233 218C233 207 244 203 259 204Q289 204 311 208C329 207 348 210 362 212L362 235L256 236Q233 236 233 218Z"/>
    <path fill="#BFE2F8" d="M353 211L368 212V235H353Z"/>
  </g>
</g>
<g stroke="${N}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
 <rect class="mh" x="84" y="236" width="324" height="62" rx="18" fill="#fff"/>
 <rect x="396" y="236" width="128" height="62" rx="16" fill="#fff"/>
 <rect class="mth" x="516" y="236" width="180" height="62" rx="16" fill="#fff"/>
 <rect class="mft" x="688" y="236" width="128" height="62" rx="18" fill="#fff"/>
 <g class="arc" stroke="${GD}" stroke-width="4" fill="none" stroke-dasharray="2 9" opacity="0"><path class="ah"/><path class="ak"/></g>
</g>
<g font-family="Lexend,system-ui,sans-serif" font-weight="700" font-size="26" fill="${GD}"><text class="th1" text-anchor="middle"></text><text class="tk1" text-anchor="middle"></text></g>
</svg>`}
window.ADJ_POS=POS;
window.AdjBed=function(el){
 el.innerHTML=svg();const s=el.querySelector('svg'),hd=s.querySelector('.hd'),th=s.querySelector('.th'),ft=s.querySelector('.ft'),q=c=>s.querySelector(c),mt=s.querySelector('.mt');
 const arc=s.querySelector('.arc'),ah=s.querySelector('.ah'),ak=s.querySelector('.ak'),t1=s.querySelector('.th1'),t2=s.querySelector('.tk1');
 let now=[0,0,0],raf=0;
 function draw(a){hd.setAttribute('transform',`rotate(${a[0]} 404 302)`);const H=`rotate(${a[0]} 404 302)`,T=`rotate(${-a[1]} 520 302)`,F=`rotate(${a[2]} 692 302)`;
  [['.c-upper-body',H],['.c-arm',H+` rotate(${-20*a[0]/45} 232 214)`],['.c-thigh',T],['.c-shin-foot',F],['.mh',H],['.mth',T],['.mft',T+' '+F]].forEach(([c,t])=>q(c).setAttribute('transform',t));th.setAttribute('transform',`rotate(${-a[1]} 520 302)`);ft.setAttribute('transform',`rotate(${a[2]} 692 302)`);
  const r=150,h=a[0]*Math.PI/180;ah.setAttribute('d',a[0]>1?`M${404-r} 302 A${r} ${r} 0 0 1 ${404-r*Math.cos(h)} ${302-r*Math.sin(h)}`:'');
  const k=a[1]*Math.PI/180;ak.setAttribute('d',a[1]>1?`M${520+120} 302 A120 120 0 0 0 ${520+120*Math.cos(k)} ${302-120*Math.sin(k)}`:'');
  t1.setAttribute('x',404-r-34);t1.setAttribute('y',300-a[0]*1.4);t1.textContent=a[0]>1?Math.round(a[0])+"\u00b0":'';
  t2.setAttribute('x',520+150);t2.setAttribute('y',300-a[1]*2.6-8);t2.textContent=a[1]>1?Math.round(a[1])+"\u00b0":'';
  arc.setAttribute('opacity',a[0]>1||a[1]>1?1:0)}
 draw(now);
 function go(p,ms=1300){const to=typeof p==='string'?POS[p]:p;cancelAnimationFrame(raf);const from=now.slice(),t0=performance.now();mt.classList.add('on');
  const e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  (function step(t){const k=Math.min(1,(t-t0)/ms);now=from.map((v,i)=>v+(to[i]-v)*e(k));draw(now);if(k<1)raf=requestAnimationFrame(step);else mt.classList.remove('on')})(t0)}
 return {go,get now(){return now.slice()}};
};
})();
