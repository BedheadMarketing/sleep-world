/* Demo mode: guided walkthrough of what's new on the homepage. Prepared by Bedhead. */
(function(){
const STEPS=[
 {sel:'.promo',t:'Sale bar with a live countdown',c:8,
  why:'The current site mentions the sale in one place. We put the offer and a ticking countdown above everything, on every page.',
  matters:'A real deadline is one of the strongest nudges to buy now instead of "later". It also tells every visitor right away that there is a sale on.',
  expect:'More visitors clicking into the sale, and a lift in conversion in the last days before the deadline.'},
 {sel:'header .top',t:'Your store, search and financing up top',c:7,
  why:'We added the shopper’s nearest store with today’s hours, a bigger search bar, and one-click links to financing and the phone number.',
  matters:'Most mattress buyers visit a store before buying. Showing the local store and hours up front connects the website to the showroom.',
  expect:'More store visits and calls from the site, and more people using search to go straight to what they want.'},
 {sel:'nav.main',t:'Clear menus with a sale countdown',c:8,
  why:'Each menu opens a visual panel that lets people shop by size, comfort, brand or need, with a deal card in each. "Find your mattress" collects every guide in one place.',
  matters:'Shoppers who can’t find their path leave. Clear choices in the menu get them to the right products in fewer clicks.',
  expect:'Fewer visitors leaving from the homepage, and more people reaching product pages.'},
 {sel:'.hero',t:'Hero slider built around our promises',c:10,
  why:'The first screen now leads with the three reasons to buy from Mancini’s: lowest price guaranteed, 365 nights to try it, and next-day delivery from 56 local stores.',
  matters:'This is the most-seen space on the site. Visitors decide in seconds whether to stay, so it must say why Mancini’s beats buying elsewhere.',
  expect:'Fewer people leaving after the first screen, and more clicks into the sale and the mattress finder.'},
 {sel:'.vals',t:'Guarantees strip',c:8,
  why:'We pulled the guarantees that are buried on the current site into one strip right under the hero.',
  matters:'Price, return and delivery worries are the top reasons people put off buying a mattress online. Answering them early builds trust.',
  expect:'Higher trust and conversion, especially from first-time visitors.'},
 {sel:'#sale',t:'Sale section that guides people to savings',c:10,
  why:'Instead of a long list of products, the sale is organized by category and price point, with the countdown repeated.',
  matters:'The sale has to guide shoppers to savings by category, need and brand, not drop them into a list of every product. This is where the year’s biggest event gets shopped.',
  expect:'More sale revenue, and shoppers finding a deal in their budget faster.'},
 {sel:'#sizes',t:'Shop by size',c:6,
  why:'Size is the first decision most shoppers already know, so we gave it its own fast path with prices.',
  matters:'Starting with what people know removes the first hurdle and moves them into the catalog.',
  expect:'More clicks from the homepage into mattress listings.'},
 {sel:'#need',t:'Shop by need',c:7,
  why:'Shoppers can start from their problem: sleeping hot, back pain, side sleeping, couples or a budget, each with its own icon.',
  matters:'People search in terms of problems, not product names. This speaks their language.',
  expect:'Better-matched purchases and fewer returns.'},
 {sel:'#comfort',t:'Comfort guide with Luna',c:9,
  why:'A visual firmness scale plus "Ask Luna", a short animated guide that recommends a comfort level from sleep position and body weight.',
  matters:'"Which firmness?" is the biggest question in mattress shopping, and the wrong choice drives returns.',
  expect:'More confident buyers, more conversions from undecided visitors, and fewer comfort returns.'},
 {sel:'#best',t:'Best sellers with monthly pricing',c:8,
  why:'A swipeable row of top sellers showing price, savings, comfort level and the monthly cost at 0% APR.',
  matters:'Social proof ("best seller") plus a monthly price makes premium mattresses feel within reach.',
  expect:'More clicks to product pages, and more higher-priced mattresses sold.'},
 {sel:'#match',t:'Find your mattress hub',c:9,
  why:'One place for every way to get help: the quiz, a SleepMatch store visit, chat with an expert, Luna, and comparing mattresses.',
  matters:'Undecided shoppers are the biggest group, and the ones most likely to leave without help.',
  expect:'More quiz starts, booked store visits and chats, and fewer visitors leaving undecided.'},
 {sel:'#store',t:'Nearest store with a finder for all 56 locations',c:9,
  why:'The page shows the closest store with hours, directions and a SleepMatch booking button. A search covers every location by city or ZIP.',
  matters:'Most mattress sales still close in a store. Every store visit the site creates is a likely sale.',
  expect:'More direction clicks, calls and SleepMatch bookings.'},
 {sel:'#financing',t:'0% APR financing band',c:9,
  why:'We made 0% APR for up to 60 months a visible section, with monthly-payment framing.',
  matters:'A mattress is a big purchase. Showing the monthly cost removes sticker shock and grows order size.',
  expect:'More financing applications and a higher average order.'},
 {sel:'#exclusives',t:'Online exclusives',c:7,
  why:'A launch section for the new online-only brands (SweetNight, Dormeo, Beaudoin) that ship straight to the door.',
  matters:'It gives online shoppers a reason to buy on the site, and the new lines a big launch.',
  expect:'Sales for the new lines, and more people buying online who live far from a store.'},
 {sel:'#adjust',t:'Adjustable base education',c:8,
  why:'An interactive bed shows the positions, and "See how it works" opens an explainer of what an adjustable base helps with, with 3 picks and monthly cost.',
  matters:'Most shoppers don’t know why they would want a base. Once they understand it, it’s one of the easiest add-ons to sell.',
  expect:'More bases sold with mattresses, and a higher average order.'},
 {sel:'#brands',t:'Top brands strip and brand compare',c:7,
  why:'A rotating strip of 18 brand logos that links to a full brands page with filters, side-by-side compare and Luna’s brand matchmaker.',
  matters:'Big brand names build trust, and many shoppers arrive already loyal to one.',
  expect:'More brand-page visits and better-matched choices.'},
 {sel:'#revs',t:'Customer reviews',c:8,
  why:'Real reviews from local shoppers, moved onto the homepage.',
  matters:'Reviews are among the strongest trust signals for a purchase this big.',
  expect:'Higher trust and conversion.'},
 {sel:'.give',t:'Local experts',c:6,
  why:'This section shows the real team: local sleep experts, not pushy salespeople.',
  matters:'Fear of a pushy sales visit keeps people out of stores. This lowers that barrier.',
  expect:'More store visits from shoppers who were hesitant.'},
 {sel:'.sign',t:'Sale alerts sign-up',c:7,
  why:'Email sign-up offering early access to every sale and financing offer.',
  matters:'Most visitors don’t buy on the first visit. Getting the email lets us bring them back.',
  expect:'A growing email list that feeds the Klaviyo financing and sale emails.'},
 {sel:'#lcbtn',fixed:true,t:'Ask Luna chat',c:8,
  why:'The Luna mascot in the corner opens a chat that answers common questions and launches the comfort, brand and adjustable-base guides.',
  matters:'Instant answers keep people moving at 11pm when stores are closed.',
  expect:'More guide starts, fewer drop-offs, and Luna becoming a memorable part of the brand.'},
 {sel:'#proof',fixed:true,show:'proof',t:'Social proof pop-ups',c:7,
  why:'Small pop-ups show recent purchases, live shopper counts and store bookings. At launch they run on real order and visit data.',
  matters:'Seeing other people buy reassures shoppers they’re making a good choice.',
  expect:'A lift in conversion, especially during the sale.'}
];
const css=`
.dm-btn{position:absolute;top:5px;right:12px;z-index:400;display:inline-flex;align-items:center;gap:8px;background:#0f2742;color:#fff;border:2px solid #FFBB20;border-radius:999px;padding:6px 14px 6px 7px;font:700 13px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);transition:transform .2s}
.dm-btn:hover{transform:translateY(-1px);background:#16365a}
.dm-btn i{width:22px;height:22px;border-radius:50%;background:#FFBB20;display:grid;place-items:center}
.dm-btn i:after{content:"";border-left:8px solid #0f2742;border-top:5px solid transparent;border-bottom:5px solid transparent;margin-left:2px}
body.dm-on .dm-btn{display:none}
body.dm-on .proof:not(.dm-keep){display:none}
.dm-hole{position:absolute;z-index:390;border-radius:18px;box-shadow:0 0 0 4px #FFBB20,0 0 0 9999px rgba(7,20,36,.72);pointer-events:none;transition:all .55s cubic-bezier(.4,0,.2,1)}
.dm-hole.fx{position:fixed}
.dm-card{position:fixed;z-index:395;width:min(440px,calc(100vw - 24px));background:#fff;color:#1b2b3f;border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.4);padding:20px 22px 18px;font-family:inherit;transition:top .5s cubic-bezier(.4,0,.2,1),left .5s cubic-bezier(.4,0,.2,1),opacity .25s}
.dm-card .dm-top{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#b07d07}
.dm-card .dm-x{border:0;background:none;font-size:22px;line-height:1;color:#8a99ab;cursor:pointer;padding:2px 6px;border-radius:8px}.dm-card .dm-x:hover{background:#eef3fa;color:#1b2b3f}
.dm-card h3{font-size:22px;line-height:1.2;margin:6px 0 10px;color:#1D436A}
.dm-crit{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:13px;font-weight:700;color:#1b2b3f}
.dm-crit .bar{display:flex;gap:3px;flex:1;max-width:190px}.dm-crit .bar i{flex:1;height:8px;border-radius:3px;background:#e3e9f1}
.dm-crit .bar i.on{background:#FFBB20}.dm-crit.hi .bar i.on{background:#e5532d}
.dm-crit b{font-size:15px}
.dm-sec{margin:0 0 9px}.dm-sec b{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#6b7c90;margin-bottom:2px}
.dm-sec p{margin:0;font-size:14.5px;line-height:1.45;color:#2b3c52}
.dm-nav{display:flex;align-items:center;gap:8px;margin-top:14px}
.dm-dots{flex:1;height:4px;background:#e3e9f1;border-radius:2px;overflow:hidden}.dm-dots i{display:block;height:100%;background:#FFBB20;transition:width .4s}
.dm-nav button{font:inherit;font-weight:700;font-size:14px;border-radius:999px;padding:10px 18px;cursor:pointer;border:2px solid #1D436A;background:#fff;color:#1D436A}
.dm-nav .nx{background:#1D436A;color:#fff}.dm-nav .nx:hover{background:#132e4d}
.dm-nav button[disabled]{opacity:.35;cursor:default}
.dm-intro p{font-size:15px;line-height:1.5;color:#2b3c52;margin:0 0 10px}
.dm-kbd{font-size:12px;color:#8a99ab;margin-top:8px}
@media(max-width:700px){.dm-btn{top:6px;right:8px;padding:5px 10px 5px 6px;font-size:12px}.dm-btn i{width:18px;height:18px}.dm-btn .full{display:none}.promo .w{padding-right:80px}.dm-card{left:12px!important;right:12px;width:auto;top:auto!important;bottom:12px;max-height:56vh;overflow:auto;padding:16px}.dm-card h3{font-size:19px}.dm-sec p{font-size:13.5px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const btn=document.createElement('button');btn.className='dm-btn';btn.type='button';btn.innerHTML='<i></i>Demo<span class="full">&nbsp;mode</span>';document.body.appendChild(btn);
let hole,card,idx=-1,proofHold=null;
function build(){hole=document.createElement('div');hole.className='dm-hole';card=document.createElement('div');card.className='dm-card';card.setAttribute('role','dialog');card.setAttribute('aria-label','Demo mode');document.body.append(hole,card)}
function start(){if(!hole)build();document.body.classList.add('dm-on');hole.style.display=card.style.display='';intro()}
function stop(){document.body.classList.remove('dm-on');if(hole){hole.style.display=card.style.display='none'}idx=-1;releaseProof()}
function intro(){idx=-1;scrollTo({top:0,behavior:'smooth'});
 Object.assign(hole.style,{position:'fixed',left:'50%',top:'50%',width:'0px',height:'0px'});hole.classList.add('fx');
 card.innerHTML=`<div class="dm-top"><span>Demo mode</span><button class="dm-x" aria-label="Exit demo">×</button></div><h3>What’s new on the homepage</h3><div class="dm-intro"><p>We’ll walk through the ${STEPS.length} changes from the current sleepworld.com, one at a time.</p><p>For each one you’ll see why we did it, why it matters, what we expect it to do, and how critical it is on a scale of 1 to 10.</p></div><div class="dm-nav"><div class="dm-dots"><i style="width:0"></i></div><button class="nx" type="button">Start tour →</button></div><div class="dm-kbd">Tip: use the ← → arrow keys, Esc to exit.</div>`;
 place(null);wire()}
function releaseProof(){if(proofHold){const p=document.getElementById('proof');if(p)p.classList.remove('on','dm-keep');proofHold=null}}
function go(i){if(i<0)return intro();if(i>=STEPS.length)return done();idx=i;const s=STEPS[i];releaseProof();
 const el=document.querySelector(s.sel);if(!el){return go(i+(i>idx?1:1))}
 if(s.show==='proof'){if(window.__proofNow)window.__proofNow();const p=document.getElementById('proof');if(p){p.classList.add('on','dm-keep');proofHold=true}}
 const hi=s.c>=9;
 card.innerHTML=`<div class="dm-top"><span>Feature ${i+1} of ${STEPS.length}</span><button class="dm-x" aria-label="Exit demo">×</button></div>
 <h3>${s.t}</h3>
 <div class="dm-crit${hi?' hi':''}"><span>Critical</span><span class="bar">${Array.from({length:10},(_,k)=>`<i class="${k<s.c?'on':''}"></i>`).join('')}</span><b>${s.c}/10</b></div>
 <div class="dm-sec"><b>Why we did it</b><p>${s.why}</p></div>
 <div class="dm-sec"><b>Why it’s important</b><p>${s.matters}</p></div>
 <div class="dm-sec"><b>What we expect</b><p>${s.expect}</p></div>
 <div class="dm-nav"><button class="pv" type="button">← Back</button><div class="dm-dots"><i style="width:${(i+1)/STEPS.length*100}%"></i></div><button class="nx" type="button">${i===STEPS.length-1?'Finish':'Next →'}</button></div>`;
 wire();
 const pad=10;
 if(s.fixed){hole.classList.add('fx');const r=el.getBoundingClientRect();Object.assign(hole.style,{position:'fixed',left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});place(r);return}
 hole.classList.remove('fx');
 const r0=el.getBoundingClientRect(),y0=r0.top+scrollY,vh=innerHeight;
 const target=Math.max(0,r0.height+40<vh*.62?y0-Math.max(140,(vh*.62-r0.height)/2):y0-140);
 scrollTo({top:target,behavior:'smooth'});
 Object.assign(hole.style,{position:'absolute',left:r0.left+scrollX-pad+'px',top:y0-pad+'px',width:r0.width+pad*2+'px',height:r0.height+pad*2+'px'});
 setTimeout(()=>{if(idx!==i)return;const r=el.getBoundingClientRect();Object.assign(hole.style,{left:r.left+scrollX-pad+'px',top:r.top+scrollY-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});place(r)},650);
 place({top:y0-target,bottom:y0-target+r0.height,left:r0.left,right:r0.right,width:r0.width,height:r0.height});}
function place(r){const vw=innerWidth,vh=innerHeight,cw=card.offsetWidth||440,ch=card.offsetHeight||380,m=16;
 if(vw<=700){return}
 let top,left;
 if(!r){top=(vh-ch)/2;left=(vw-cw)/2}
 else if(vh-r.bottom>ch+m*2){top=r.bottom+m;left=Math.min(Math.max(m,r.left),vw-cw-m)}
 else if(r.top>ch+m*2){top=r.top-ch-m;left=Math.min(Math.max(m,r.left),vw-cw-m)}
 else{top=Math.max(m,vh-ch-m);left=r.left+r.width/2>vw/2?m+8:vw-cw-m-8}
 if(r&&r.width>vw*.8&&vh-r.bottom<=ch+m*2&&r.top<=ch+m*2){left=vw-cw-m-8;top=Math.max(m,vh-ch-m)}
 card.style.top=Math.max(m,Math.min(top,vh-ch-m))+'px';card.style.left=left+'px'}
function done(){idx=-1;releaseProof();Object.assign(hole.style,{position:'fixed',left:'50%',top:'50%',width:'0px',height:'0px'});hole.classList.add('fx');
 card.innerHTML=`<div class="dm-top"><span>Demo mode</span><button class="dm-x" aria-label="Exit demo">×</button></div><h3>That’s the tour</h3><div class="dm-intro"><p>${STEPS.length} changes, all aimed at one thing: helping more visitors find the right mattress and buy it, online or in a store.</p><p>Explore the page freely, or run the tour again any time from the Demo mode button.</p></div><div class="dm-nav"><button class="pv" type="button">← Back</button><div class="dm-dots"><i style="width:100%"></i></div><button class="nx" type="button">Exit demo</button></div>`;
 place(null);wire(true)}
function wire(end){card.querySelector('.dm-x').onclick=stop;const pv=card.querySelector('.pv'),nx=card.querySelector('.nx');
 if(pv)pv.onclick=()=>end?go(STEPS.length-1):go(idx-1);if(nx)nx.onclick=()=>end?stop():go(idx+1);setTimeout(()=>nx&&nx.focus({preventScroll:true}),60)}
btn.addEventListener('click',start);
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('dm-on'))return;
 if(e.key==='Escape'){stop()}else if(e.key==='ArrowRight'){e.preventDefault();card.querySelector('.nx').click()}else if(e.key==='ArrowLeft'){e.preventDefault();const p=card.querySelector('.pv');if(p)p.click()}});
addEventListener('resize',()=>{if(idx>=0)go(idx)});
if(/[?&#]demo\b/.test(location.href))setTimeout(start,1200);
window.__demo={start,stop,go};
})();
