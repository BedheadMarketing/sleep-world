/* Demo mode: guided walkthrough and sortable list of what's new on the homepage and the Tempur-Adapt product page. Prepared by Bedhead. */
(function(){
const HOME_STEPS=[
 {sel:'.promo',t:'Sale bar with a live countdown',c:8,e:1,
  why:'The current site mentions the sale in one place. We put the offer and a ticking countdown above everything, on every page.',
  matters:'A real deadline is one of the strongest nudges to buy now instead of "later". It also tells every visitor right away that there is a sale on.',
  expect:'More visitors clicking into the sale, and a lift in conversion in the last days before the deadline.'},
 {sel:'header .top',t:'Your store, search and financing up top',c:7,e:2,
  why:'We added the shopper’s nearest store with today’s hours, a bigger search bar, and one-click links to financing and the phone number.',
  matters:'Most mattress buyers visit a store before buying. Showing the local store and hours up front connects the website to the showroom.',
  expect:'More store visits and calls from the site, and more people using search to go straight to what they want.'},
 {sel:'nav.main',t:'Clear, visual menus',c:8,e:3,
  why:'Each menu opens a visual panel that lets people shop by size, comfort, brand or need, with a deal card in each. "Find your mattress" collects every guide in one place.',
  matters:'Shoppers who can’t find their path leave. Clear choices in the menu get them to the right products in fewer clicks.',
  expect:'Fewer visitors leaving from the homepage, and more people reaching product pages.'},
 {sel:'.hero',t:'Hero slider built around our promises',c:10,e:2,
  why:'The first screen now leads with the three reasons to buy from Mancini’s: lowest price guaranteed, 365 nights to try it, and next-day delivery from 56 local stores.',
  matters:'This is the most-seen space on the site. Visitors decide in seconds whether to stay, so it must say why Mancini’s beats buying elsewhere.',
  expect:'Fewer people leaving after the first screen, and more clicks into the sale and the mattress finder.'},
 {sel:'.vals',t:'Guarantees strip',c:8,e:1,
  why:'We pulled the guarantees that are buried on the current site into one strip right under the hero.',
  matters:'Price, return and delivery worries are the top reasons people put off buying a mattress online. Answering them early builds trust.',
  expect:'Higher trust and conversion, especially from first-time visitors.'},
 {sel:'#sale',t:'Sale section that guides people to savings',c:10,e:2,
  why:'Instead of a long list of products, the sale is organized by category and price point, with the countdown repeated. Every sale link now opens the new sale page.',
  matters:'The sale has to guide shoppers to savings by category, need and brand, not drop them into a list of every product. This is where the year’s biggest event gets shopped.',
  expect:'More sale revenue, and shoppers finding a deal in their budget faster.'},
 {sel:'#sizes',t:'Shop by size',c:6,e:1,
  why:'Size is the first decision most shoppers already know, so we gave it its own fast path with prices.',
  matters:'Starting with what people know removes the first hurdle and moves them into the catalog.',
  expect:'More clicks from the homepage into mattress listings.'},
 {sel:'#need',t:'Shop by need',c:7,e:1,
  why:'Shoppers can start from their problem: sleeping hot, back pain, side sleeping, couples or a budget, each with its own icon.',
  matters:'People search in terms of problems, not product names. This speaks their language.',
  expect:'Better-matched purchases and fewer returns.'},
 {sel:'#comfort',t:'Comfort guide with Luna',c:9,e:3,
  why:'A visual firmness scale plus "Ask Luna", a short animated guide that recommends a comfort level from sleep position and body weight.',
  matters:'"Which firmness?" is the biggest question in mattress shopping, and the wrong choice drives returns.',
  expect:'More confident buyers, more conversions from undecided visitors, and fewer comfort returns.'},
 {sel:'#best',t:'Best sellers with monthly pricing',c:8,e:1,
  why:'A swipeable row of top sellers showing price, savings, comfort level and the monthly cost at 0% APR.',
  matters:'Social proof ("best seller") plus a monthly price makes premium mattresses feel within reach.',
  expect:'More clicks to product pages, and more higher-priced mattresses sold.'},
 {sel:'#match',t:'Find your mattress hub',c:9,e:2,
  why:'One place for every way to get help: the quiz, a SleepMatch store visit, chat with an expert, Luna, and comparing mattresses.',
  matters:'Undecided shoppers are the biggest group, and the ones most likely to leave without help.',
  expect:'More quiz starts, booked store visits and chats, and fewer visitors leaving undecided.'},
 {sel:'#store',t:'Nearest store with a finder for all 56 locations',c:9,e:2,
  why:'The page shows the closest store with hours, directions and a SleepMatch booking button. A search covers every location by city or ZIP.',
  matters:'Most mattress sales still close in a store. Every store visit the site creates is a likely sale.',
  expect:'More direction clicks, calls and SleepMatch bookings.'},
 {sel:'#financing',t:'0% APR financing band',c:9,e:1,
  why:'We made 0% APR for up to 60 months a visible section, with monthly-payment framing.',
  matters:'A mattress is a big purchase. Showing the monthly cost removes sticker shock and grows order size.',
  expect:'More financing applications and a higher average order.'},
 {sel:'#exclusives',t:'Online exclusives',c:7,e:2,
  why:'A launch section for the new online-only brands (SweetNight, Dormeo, Beaudoin) that ship straight to the door.',
  matters:'It gives online shoppers a reason to buy on the site, and the new lines a big launch.',
  expect:'Sales for the new lines, and more people buying online who live far from a store.'},
 {sel:'#adjust',t:'Adjustable base education',c:8,e:3,
  why:'An interactive bed shows the positions, and "See how it works" opens an explainer of what an adjustable base helps with, with 3 picks and monthly cost.',
  matters:'Most shoppers don’t know why they would want a base. Once they understand it, it’s one of the easiest add-ons to sell.',
  expect:'More bases sold with mattresses, and a higher average order.'},
 {sel:'#brands',t:'Top brands strip and brand compare',c:7,e:3,
  why:'A rotating strip of 18 brand logos that links to a full brands page with filters, side-by-side compare and Luna’s brand matchmaker.',
  matters:'Big brand names build trust, and many shoppers arrive already loyal to one.',
  expect:'More brand-page visits and better-matched choices.'},
 {sel:'#revs',t:'Customer reviews',c:8,e:1,
  why:'Real reviews from local shoppers, moved onto the homepage.',
  matters:'Reviews are among the strongest trust signals for a purchase this big.',
  expect:'Higher trust and conversion.'},
 {sel:'.give',t:'Local experts',c:6,e:1,
  why:'This section shows the real team: local sleep experts, not pushy salespeople.',
  matters:'Fear of a pushy sales visit keeps people out of stores. This lowers that barrier.',
  expect:'More store visits from shoppers who were hesitant.'},
 {sel:'.sign',t:'Sale alerts sign-up',c:7,e:1,
  why:'Email sign-up offering early access to every sale and financing offer.',
  matters:'Most visitors don’t buy on the first visit. Getting the email lets us bring them back.',
  expect:'A growing email list that feeds the Klaviyo financing and sale emails.'},
 {sel:'#lcbtn',fixed:true,t:'Ask Luna chat',c:8,e:3,
  why:'The Luna mascot in the corner opens a chat that answers common questions and launches the comfort, brand and adjustable-base guides.',
  matters:'Instant answers keep people moving at 11pm when stores are closed.',
  expect:'More guide starts, fewer drop-offs, and Luna becoming a memorable part of the brand.'},
 {sel:'#proof',fixed:true,show:'proof',t:'Social proof pop-ups',c:7,e:2,
  why:'Small pop-ups show recent purchases, live shopper counts and store bookings. At launch they run on real order and visit data.',
  matters:'Seeing other people buy reassures shoppers they’re making a good choice.',
  expect:'A lift in conversion, especially during the sale.'}
];
const PDP_STEPS=[
 {sel:'.buy .gal',t:'A gallery that opens in a real bedroom',c:7,e:1,
  why:'The current page opens on a plain product shot and a generic video thumbnail. We lead with the Adapt in a styled bedroom, then show the comfort scale and the layers.',
  matters:'Shoppers buy the picture of their own bedroom first. A real room makes a $1,500 mattress feel worth it before they read a word.',
  expect:'More people scrolling past the first screen, and longer time on the page.'},
 {sel:'.buy .price',t:'The price tells you why it’s a deal',c:10,e:1,
  why:'The current page shows $1,539.30 with no comparison, so it looks like any other price. We anchor it to the current-generation Adapt Medium ($2,299) and show the savings, plus the 2 free pillows.',
  matters:'A clearance price only works if people can see what they’re saving. Without the anchor, the best deal on the site looks ordinary.',
  expect:'A higher add-to-cart rate on this page. This is the biggest lever we have here.'},
 {sel:'.buy .cmini',t:'Comfort shown on one simple scale',c:8,e:1,
  why:'The current SleepMatch graphic says “red = extra firm” on a Medium mattress. We show Medium on the same plush, medium and firm scale used across the site, with who it suits and a link to Luna’s comfort guide.',
  matters:'“Will this feel right?” is the top reason people don’t buy a mattress online. A confusing firmness label makes them leave or go to a store.',
  expect:'Fewer people leaving to compare, and more opening the comfort guide and then adding to cart.'},
 {sel:'#sizes',t:'Starts on Queen, with correct sizes',c:7,e:1,
  why:'The current page defaults to Twin XL (the cheapest, least-bought size) and lists Twin XL as 53″ × 80″. We start on Queen and fixed the dimensions.',
  matters:'Queen is the most-bought size. Starting there shows the price most people will pay, and a wrong dimension costs trust.',
  expect:'Fewer people changing sizes, and fewer questions about size.'},
 {sel:'.buy .addon',t:'Add a base or a protector in one tap',c:8,e:2,
  why:'Bases and protectors are now simple choices next to the price, each with a short reason. The protector shows that it unlocks 365 nights instead of the standard 120.',
  matters:'Add-ons are where the margin is. Showing them at the moment of purchase, with a reason to buy, beats a separate page nobody visits.',
  expect:'A higher average order value, and more protectors attached to mattress orders.'},
 {sel:'#fnudge',t:'A progress bar to 0% financing',c:9,e:2,
  why:'Wells Fargo 0% APR for 60 months only starts at $1,699, and the current page only says that in the fine print. The bar shows how close the cart is and what gets you there.',
  matters:'A Queen is $1,539.30, just $160 short. Showing the gap turns financing into a reason to add a protector or a base.',
  expect:'More orders over $1,699, more financing applications, and a higher average order value.'},
 {sel:'.buy .cta',t:'Buy online, or try it in a store',c:9,e:1,
  why:'Next to Add to cart there is now a second button to try it at the nearest store, with the store name filled in.',
  matters:'Many Tempur-Pedic shoppers want to lie down first. If the page only offers online checkout, they leave to “think about it.” This keeps them with Sleepworld.',
  expect:'More store visits from the website, and fewer visitors lost to other retailers.'},
 {sel:'.buy .perks',t:'Delivery and guarantees you can trust',c:7,e:1,
  why:'The current page shows a delivery date in the past (Dec 11) and says both “Arrives compressed and rolled” and “In a box: No.” We show tomorrow’s date, what’s included, the price guarantee and when clearance pricing ends.',
  matters:'Mixed messages near the buy button make people doubt the whole page. Clear promises remove the last reasons to wait.',
  expect:'Fewer people dropping off near the buy button.'},
 {sel:'#jn',t:'A menu for the page that stays on screen',c:8,e:2,
  why:'A bar that sticks to the top as you scroll. It jumps to each section and keeps the price and Add to cart in view. On phones the current sticky button is covered by pop-ups and chat widgets.',
  matters:'Most people decide halfway down the page. The buy button should be there when they do.',
  expect:'More add-to-carts from shoppers who scroll down the page.'},
 {sel:'#why',t:'Why people love TEMPUR, in plain words',c:6,e:1,
  why:'Three benefits in everyday language: pressure relief, a partner’s movement you don’t feel, and a cool-to-touch cover.',
  matters:'Shoppers buy outcomes, not foam names. This answers “what’s in it for me?” in a few seconds.',
  expect:'Better engagement with the page, and support for the add-to-cart rate.'},
 {sel:'#fit',t:'“Is Medium right for you?”',c:8,e:2,
  why:'Pick how you sleep and the page says whether Medium fits, who it’s great for, and when to look firmer.',
  matters:'Being honest about who it isn’t for builds trust and cuts returns, which is a real cost on a mattress.',
  expect:'More confident buyers, and fewer comfort returns and exchanges.'},
 {sel:'#inside',t:'What’s inside, layer by layer',c:5,e:2,
  why:'An interactive view of the three layers, each with one job explained in a sentence.',
  matters:'It helps explain the price. Shoppers can see the materials they’re paying for.',
  expect:'Answers a common question before it goes to chat or the phone.'},
 {sel:'#deal',t:'Same Adapt feel. Hundreds less.',c:9,e:1,
  why:'“Previous generation” sounds like “old” to shoppers. This side-by-side shows it matches the current Adapt on comfort, height, materials and cover, at a lower price while stock lasts.',
  matters:'This turns the weakest-sounding thing about this product into its best reason to buy now.',
  expect:'A higher conversion rate on clearance Tempur-Pedic models, and faster clearance of stock.'},
 {sel:'.adjb',t:'Made for an adjustable base',c:6,e:1,
  why:'A short section shows the mattress flexes with a base and what raising your head or legs can help with. It links to Luna’s adjustable base guide.',
  matters:'An adjustable base is the biggest add-on in the store. Showing why it matters makes the upgrade feel useful, not pushy.',
  expect:'More bases added to Adapt orders.'},
 {sel:'#reviews',t:'Reviews that help people decide',c:8,e:2,
  why:'The current page sorts reviews by Most Recent, so warranty complaints sit on top. We sort by Most helpful, add filters such as Couples, and show example store replies.',
  matters:'Reviews are the most-read section on a mattress page. The first few set the tone, and a reply to a complaint shows that someone cares.',
  expect:'More shoppers reading reviews and then adding to cart, and fewer leaving after a bad first review.'},
 {sel:'#faq',t:'Questions answered for today',c:6,e:1,
  why:'The current Q&A is five to six years old. We answer the real questions shoppers ask now, from “previous generation” to financing, with Ask Luna for anything else.',
  matters:'Old answers make the page look neglected. Current answers handle objections before they become a call or a lost sale.',
  expect:'Fewer support questions, and more confident buyers.'},
 {sel:'.trybox',t:'Lie down on it first',c:8,e:1,
  why:'A store block with the nearest store, today’s hours and directions, and an easy way to change store.',
  matters:'Sleepworld’s 56 stores are an advantage online-only brands don’t have. Every product page should invite people in.',
  expect:'More store visits and directions requests from product pages.'},
 {sel:'.sib',t:'Compare before you leave',c:6,e:2,
  why:'If Adapt Medium isn’t quite right, the page offers the closest options: the Hybrid, the current Adapt, and every Tempur-Pedic comfort level.',
  matters:'A shopper who decides “not this one” should land on another Sleepworld product, not on Google.',
  expect:'Fewer exits from this page, and more product views per visit.'}
];
const SALE_STEPS=[
 {sel:'.hx',t:'A sale page that sells the event',c:10,e:2,
  why:'Clicking Sale on the current site drops shoppers into a list of 54 mattresses sorted by price, starting with a 4-inch foam mattress. We open with a full event banner in the look of the clearance ads: a ticking countdown up top, the offer in giant type, a large 3D Luna, four ways to save, and a ticker of real deals.',
  matters:'The first screen decides whether a shopper believes there is a real deal here. A plain product list says “nothing special”.',
  expect:'Fewer people leaving the sale page right away, and more clicks into deals.'},
 {sel:'.hx-l3',t:'Luna greets every shopper, live',c:6,e:3,
  why:'Our mascot stands beside the offer as a large 3D character. She waves hello, turns to follow the cursor and waves again when tapped.',
  matters:'Movement draws the eye to the offer, and a friendly face makes a big clearance feel personal instead of pushy. It ties the sale page to the Luna guides and the Ask Luna chat.',
  expect:'More time on the first screen, and more shoppers scrolling into the deals and opening Ask Luna.'},
 {sel:'.sx-nav',t:'Every way to shop the sale, one tap away',c:7,e:1,
  why:'A sticky bar lets shoppers jump to biggest savings, budget, need, brand, most popular, the deal finder or bases and bedding, with the time left always showing.',
  matters:'Different shoppers want different ways in. Nobody should have to scroll a list to find theirs.',
  expect:'More shoppers reaching a deal that fits them, especially on phones.'},
 {sel:'#biggest',t:'The biggest markdowns, ranked',c:9,e:2,
  why:'Real queen prices ranked by dollars off (up to $825) or by percent off (up to 45%), with no more than two per brand so the range shows.',
  matters:'The current page hides its best deals among 54 products. Ranking them puts the strongest reason to buy at the top.',
  expect:'More clicks on high-ticket deals, and a higher average order value.'},
 {sel:'#budget',t:'Shop by budget',c:9,e:1,
  why:'Four queen price tiers, each with its deal count, starting price and standout deal.',
  matters:'Budget is the first filter most mattress shoppers have in mind. Starting there makes the sale feel easy.',
  expect:'Faster paths to a product page, and fewer exits from the sale.'},
 {sel:'#needs',t:'Shop by how you sleep',c:8,e:2,
  why:'Firmer support, softer feel, sleeps hot, pressure relief, couples, eco friendly, under $599 and top rated, each showing how many are on sale and the best discount.',
  matters:'Shoppers think in problems (“I sleep hot”), not product names. This matches how they search.',
  expect:'More engaged sale visitors and better-fit purchases, which means fewer returns.'},
 {sel:'#brands',t:'The best deal from every brand',c:8,e:1,
  why:'Each of the 11 brands in the sale shows its deepest markdown, lowest queen price and best deal.',
  matters:'Many shoppers arrive loyal to a brand. They should see their brand’s best deal right away.',
  expect:'Higher conversion from brand-led shoppers and brand-search traffic.'},
 {sel:'#popular',t:'Shoppers’ favorites',c:7,e:1,
  why:'The clearance mattresses ranked highest by the site’s own popularity sort.',
  matters:'“What are other people buying?” is a top question. Popular picks reassure undecided shoppers.',
  expect:'A lift in conversion among first-time visitors.'},
 {sel:'#deals',t:'A deal finder, not a product list',c:9,e:3,
  why:'Shoppers pick a budget, a need and a brand, and see the six best matches first, ranked by savings, with more on request.',
  matters:'This replaces the all-products list with a guided shortlist, so nobody has to scroll through 54 mattresses.',
  expect:'More product page views per visit, and a shorter path to buying.'},
 {sel:'#tempur',t:'Tempur-Pedic clearance, anchored',c:8,e:1,
  why:'The clearance TEMPUR-Adapt queen ($1,539.30) shown next to the newest Adapt ($2,299), linking to the redesigned product page.',
  matters:'It’s the best Tempur-Pedic value in the store, but today it isn’t even on the sale page.',
  expect:'More Tempur-Pedic clearance sales.'},
 {sel:'#more',t:'Finish the bed while it’s on sale',c:7,e:1,
  why:'Adjustable bases (up to 46% off), bedding and beds from the sale, with real prices.',
  matters:'Bases and bedding are the easiest way to grow each order. The current sale page shows mattresses only.',
  expect:'More bases and bedding added to mattress orders.'},
 {sel:'#fin',t:'Financing with real monthly payments',c:8,e:1,
  why:'0% APR for up to 60 months, shown as monthly amounts on real sale mattresses, and on every deal card of $1,699 or more.',
  matters:'Seeing “$54.92 a month” makes a $3,295 mattress feel within reach.',
  expect:'More shoppers trading up to premium mattresses.'},
 {sel:'.sx-close',t:'A last call with the deadline',c:7,e:1,
  why:'The page closes with the countdown again, the guarantees, and two clear next steps: find my deal, or try them in a store.',
  matters:'Shoppers who scroll to the bottom are still deciding. The deadline gives them a reason to decide now.',
  expect:'More conversions in the final days of the sale.'}
];
const IS_PDP=!!document.querySelector('section.buy');
const IS_SALE=!IS_PDP&&!!document.getElementById('bigGrid');
const STEPS=IS_PDP?PDP_STEPS:IS_SALE?SALE_STEPS:HOME_STEPS;
const TOP=IS_PDP?200:IS_SALE?210:140;
const PAGE=IS_PDP?'this product page':IS_SALE?'the sale page':'the homepage';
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
.dm-nav button{white-space:nowrap;font:inherit;font-weight:700;font-size:14px;border-radius:999px;padding:10px 18px;cursor:pointer;border:2px solid #1D436A;background:#fff;color:#1D436A}
.dm-nav .nx{background:#1D436A;color:#fff}.dm-nav .ex{border-color:transparent!important;padding:10px 8px!important;color:#6b7c90!important}.dm-nav .nx:hover{background:#132e4d}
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
 card.innerHTML=`<div class="dm-top"><span>Demo mode</span><button class="dm-x" aria-label="Exit demo">×</button></div><h3>${IS_PDP?'What’s new on the product page':IS_SALE?'What’s new on the sale page':'What’s new on the homepage'}</h3><div class="dm-intro"><p>${IS_PDP?'Using the Tempur-Adapt Medium as the example, we’ll':'We’ll'} walk through the ${STEPS.length} changes from the current sleepworld.com${IS_PDP?' product page':IS_SALE?' sale page':''}, one at a time.</p><p>For each one you’ll see why we did it, why it matters, what we expect it to do, and how critical it is on a scale of 1 to 10.</p></div><div class="dm-nav"><div class="dm-dots"><i style="width:0"></i></div><button class="nx" type="button">Start tour →</button></div><div class="dm-kbd">Tip: use the ← → arrow keys, Esc to exit.</div>`;
 place(null);wire()}
function releaseProof(){if(proofHold){const p=document.getElementById('proof');if(p)p.classList.remove('on','dm-keep');proofHold=null}}
function go(i){if(i<0)return intro();if(i>=STEPS.length)return done();const dir=i<idx?-1:1;idx=i;const s=STEPS[i];releaseProof();
 const el=document.querySelector(s.sel);if(!el||!el.getClientRects().length){return go(i+dir)}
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
 const target=Math.max(0,r0.height+40<vh*.62?y0-Math.max(TOP,(vh*.62-r0.height)/2):y0-TOP);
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
 const next=IS_SALE?`<p>That’s the full tour. Head back to the homepage, or explore the sale freely.</p>`:IS_PDP?`<p>Next up: the sale page. Instead of a list of every product, it guides shoppers to savings, and the tour continues there.</p>`:`<p>Next up: the product page. We rebuilt the Tempur-Adapt Medium page the same way, and the tour continues there.</p>`;
 card.innerHTML=`<div class="dm-top"><span>Demo mode</span><button class="dm-x" aria-label="Exit demo">×</button></div><h3>${IS_PDP?'That’s the product page':IS_SALE?'That’s the sale page':'That’s the homepage'}</h3><div class="dm-intro"><p>${STEPS.length} changes, all aimed at one thing: helping more visitors find the right mattress and buy it, online or in a store.</p>${next}</div><div class="dm-nav"><button class="pv" type="button">← Back</button><div class="dm-dots"><i style="width:100%"></i></div>${IS_SALE?'<button class="ex" type="button">Exit demo</button><button class="nx" type="button">Homepage →</button>':IS_PDP?'<button class="ex" type="button">Exit demo</button><button class="nx" type="button">Sale page tour →</button>':'<button class="ex" type="button">Exit demo</button><button class="nx" type="button">Product page tour →</button>'}</div>`;
 place(null);wire(true)}
function wire(end){card.querySelector('.dm-x').onclick=stop;const pv=card.querySelector('.pv'),nx=card.querySelector('.nx');
 const ex=card.querySelector('.ex');if(ex)ex.onclick=stop;
 if(pv)pv.onclick=()=>end?go(STEPS.length-1):go(idx-1);if(nx)nx.onclick=()=>end?(location.href=IS_SALE?'index.html':IS_PDP?'sale.html?demo':'tempur-adapt.html?demo'):go(idx+1);setTimeout(()=>nx&&nx.focus({preventScroll:true}),60)}
/* ---- Demo menu: Walk through or List ---- */
const PG={home:{name:'Homepage',short:'Home',url:'index.html',steps:HOME_STEPS},pdp:{name:'Product page',short:'Product',url:'tempur-adapt.html',steps:PDP_STEPS},sale:{name:'Sale page',short:'Sale',url:'sale.html',steps:SALE_STEPS}};
const PG_ORDER=['home','pdp','sale'];
const CUR=IS_PDP?'pdp':IS_SALE?'sale':'home';
const ALL=[];PG_ORDER.forEach(k=>PG[k].steps.forEach((s,i)=>ALL.push(Object.assign({pg:k,n:i,id:k+'-'+(i+1)},s))));
const EFF=['','Low','Medium','High'];
const lcss=`
.dm-menu{position:absolute;top:40px;right:12px;z-index:420;width:270px;background:#fff;border-radius:16px;box-shadow:0 18px 50px rgba(7,20,36,.35);padding:6px;display:none;font-family:inherit}
.dm-menu.open{display:block;animation:dmIn .18s ease-out}
@keyframes dmIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.dm-menu button{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:0;background:none;padding:10px 12px;border-radius:11px;cursor:pointer;font:inherit;color:#1b2b3f}
.dm-menu button:hover,.dm-menu button:focus-visible{background:#f1f5fa;outline:0}
.dm-menu .ic{flex:none;width:34px;height:34px;border-radius:10px;background:#0f2742;display:grid;place-items:center;color:#FFBB20}
.dm-menu b{display:block;font-size:14.5px;color:#1D436A}.dm-menu small{display:block;font-size:12.5px;color:#6b7c90;margin-top:1px}
.dm-btn .cv{width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:5px solid #FFBB20;margin-left:2px;transition:transform .2s}
.dm-btn[aria-expanded=true] .cv{transform:rotate(180deg)}
.dl-panel{position:fixed;top:0;right:0;bottom:0;z-index:410;width:min(430px,100vw);background:#f6f8fb;color:#1b2b3f;display:flex;flex-direction:column;box-shadow:-18px 0 50px rgba(7,20,36,.28);transform:translateX(105%);transition:transform .38s cubic-bezier(.4,0,.2,1);font-family:inherit;visibility:hidden}
.dl-panel.open{transform:none;visibility:visible}
.dl-hd{background:#0f2742;color:#fff;padding:18px 20px 16px;flex:none}
.dl-hd .r1{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.dl-hd .k{font-size:11.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#FFBB20}
.dl-hd h3{margin:4px 0 4px;font-size:21px;line-height:1.2;color:#fff}
.dl-hd p{margin:0;font-size:13px;color:#b9c6d6;line-height:1.4}
.dl-x{border:0;background:rgba(255,255,255,.1);color:#fff;width:34px;height:34px;border-radius:10px;font-size:20px;line-height:1;cursor:pointer;flex:none}.dl-x:hover{background:rgba(255,255,255,.2)}
.dl-sort{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:12px;color:#b9c6d6}
.dl-seg{display:flex;flex:1;background:rgba(255,255,255,.08);border-radius:999px;padding:3px}
.dl-seg button{flex:1;border:0;background:none;color:#dfe7f1;font:inherit;font-size:13px;font-weight:700;padding:7px 6px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap}
.dl-seg button.on{background:#FFBB20;color:#0f2742}
.dl-seg button .ar{font-size:11px;opacity:.85}
.dl-list{flex:1;overflow:auto;padding:6px 14px 24px;overscroll-behavior:contain}
.dl-g{margin:16px 4px 7px;display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7c90}
.dl-g:after{content:"";flex:1;height:1px;background:#dde4ee}
.dl-g span{color:#1D436A;background:#e6edf6;border-radius:999px;padding:2px 8px;letter-spacing:0}
.dl-row{background:#fff;border-radius:13px;margin-bottom:6px;box-shadow:0 1px 2px rgba(15,39,66,.06);border:1px solid #e6ebf2;transition:border-color .2s,box-shadow .2s}
.dl-row.open{border-color:#FFBB20;box-shadow:0 8px 24px rgba(15,39,66,.12)}
.dl-row.cur .dl-h .t:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#FFBB20;margin:0 7px 1px 0}
.dl-h{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;text-align:left;padding:12px 14px;cursor:pointer;font:inherit;color:#1b2b3f}
.dl-h .t{flex:1;font-size:14.5px;font-weight:600;line-height:1.3}
.dl-h .pg{flex:none;font-size:11px;font-weight:700;color:#6b7c90;background:#f1f4f8;border-radius:6px;padding:3px 7px}
.dl-h .chev{flex:none;width:8px;height:8px;border-right:2px solid #8a99ab;border-bottom:2px solid #8a99ab;transform:rotate(45deg);margin:-4px 2px 0;transition:transform .2s}
.dl-row.open .chev{transform:rotate(-135deg);margin-top:4px}
.dl-b{display:none;padding:0 14px 14px}
.dl-row.open .dl-b{display:block}
.dl-meta{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}
.dl-meta span{font-size:12px;font-weight:700;border-radius:999px;padding:4px 10px;background:#f1f4f8;color:#1D436A}
.dl-meta .cr{background:#fff4d6;color:#8a5d00}.dl-meta .cr.hi{background:#fde4dc;color:#b23a17}
.dl-meta .ef1{background:#e1f4e8;color:#1d7a43}.dl-meta .ef2{background:#e6edf6;color:#1D436A}.dl-meta .ef3{background:#efe6f7;color:#5b2d8a}
.dl-b .dm-sec p{font-size:13.5px}
.dl-act{display:flex;align-items:center;gap:10px;margin-top:12px}
.dl-view{border:0;background:#1D436A;color:#fff;font:inherit;font-weight:700;font-size:14px;border-radius:999px;padding:10px 18px;cursor:pointer;display:inline-flex;align-items:center;gap:8px}
.dl-view:hover{background:#132e4d}
.dl-view i{width:16px;height:16px;border:2px solid #FFBB20;border-radius:50%;position:relative}.dl-view i:after{content:"";position:absolute;width:5px;height:2px;background:#FFBB20;right:-5px;bottom:-3px;transform:rotate(45deg)}
.dl-note{font-size:12px;color:#8a99ab}
.dl-pill{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:405;display:none;align-items:center;gap:4px;background:#0f2742;color:#fff;border:2px solid #FFBB20;border-radius:999px;padding:4px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:inherit;max-width:calc(100vw - 24px)}
.dl-pill.on{display:flex}
.dl-pill button{border:0;background:none;color:#fff;font:inherit;font-weight:700;font-size:13.5px;padding:8px 14px;border-radius:999px;cursor:pointer;white-space:nowrap}
.dl-pill button:hover{background:rgba(255,255,255,.12)}
.dl-pill .nm{font-size:13px;color:#b9c6d6;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.dl-pill .xx{font-size:18px;padding:6px 12px;color:#b9c6d6}
.dl-toast{margin:0 0 10px;font-size:12.5px;color:#8a5d00;background:#fff4d6;border-radius:9px;padding:8px 10px}
body.dl-hl .proof:not(.dm-keep){display:none}
@media(max-width:700px){.dm-menu{top:38px;right:8px}.dl-pill{bottom:76px}.dl-pill .nm{display:none}}
`;
const lst=document.createElement('style');lst.textContent=lcss;document.head.appendChild(lst);
btn.innerHTML='<i></i>Demo<span class="full">&nbsp;mode</span><span class="cv"></span>';btn.setAttribute('aria-haspopup','menu');btn.setAttribute('aria-expanded','false');
const menu=document.createElement('div');menu.className='dm-menu';menu.setAttribute('role','menu');
menu.innerHTML=`<button type="button" role="menuitem" data-m="walk"><span class="ic"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5l9 5.5-9 5.5z" fill="currentColor"/></svg></span><span><b>Walk through</b><small>A guided tour of ${PAGE}</small></span></button><button type="button" role="menuitem" data-m="list"><span class="ic"><svg width="16" height="14" viewBox="0 0 16 14"><rect y="1" width="16" height="2.2" rx="1.1" fill="currentColor"/><rect y="6" width="16" height="2.2" rx="1.1" fill="currentColor"/><rect y="11" width="11" height="2.2" rx="1.1" fill="currentColor"/></svg></span><span><b>List</b><small>All ${ALL.length} changes, sortable</small></span></button>`;
document.body.appendChild(menu);
function menuOpen(v){menu.classList.toggle('open',v);btn.setAttribute('aria-expanded',v?'true':'false');if(v)setTimeout(()=>menu.querySelector('button').focus({preventScroll:true}),30)}
btn.addEventListener('click',e=>{e.stopPropagation();menuOpen(!menu.classList.contains('open'))});
menu.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;menuOpen(false);if(b.dataset.m==='walk'){closeList();start()}else openList()});
document.addEventListener('click',e=>{if(menu.classList.contains('open')&&!menu.contains(e.target))menuOpen(false)});

const panel=document.createElement('aside');panel.className='dl-panel';panel.setAttribute('aria-label','All changes');
const pill=document.createElement('div');pill.className='dl-pill';
pill.innerHTML='<button type="button" class="bk">☰ Back to the list</button><span class="nm"></span><button type="button" class="xx" aria-label="Clear highlight">×</button>';
document.body.append(panel,pill);
let sortBy=sessionStorage.getItem('dlSort')||'loc',sortDir=+(sessionStorage.getItem('dlDir')||1),openId=null,viewId=null;
panel.innerHTML=`<div class="dl-hd"><div class="r1"><div><div class="k">Demo mode · List</div><h3>Every change, at a glance</h3><p>${ALL.length} changes across the homepage, product page and sale page. Tap one for the details.</p></div><button class="dl-x" type="button" aria-label="Close list">×</button></div>
<div class="dl-sort"><span>Sort by</span><div class="dl-seg" role="tablist"><button type="button" data-sort="loc">Location</button><button type="button" data-sort="crit">Criticality</button><button type="button" data-sort="eff">Effort</button></div></div></div><div class="dl-list"></div>`;
const listEl=panel.querySelector('.dl-list');
function groups(){
 if(sortBy==='loc'){const o=sortDir>0?PG_ORDER:PG_ORDER.slice().reverse();return o.map(k=>({h:PG[k].name+(k===CUR?' (this page)':''),items:ALL.filter(s=>s.pg===k)}))}
 if(sortBy==='crit'){const G=[['Critical','9 to 10',s=>s.c>=9],['High','7 to 8',s=>s.c>=7&&s.c<9],['Moderate','5 to 6',s=>s.c<7]];
  const it=g=>ALL.filter(g[2]).sort((a,b)=>sortDir*(b.c-a.c)||a.e-b.e);
  return (sortDir>0?G:G.slice().reverse()).map(g=>({h:g[0],n:g[1],items:it(g)}))}
 const G=[1,2,3].map(e=>({h:EFF[e]+' effort',items:ALL.filter(s=>s.e===e).sort((a,b)=>b.c-a.c)}));
 return sortDir>0?G:G.reverse()}
function render(){
 panel.querySelectorAll('.dl-seg button').forEach(b=>{const on=b.dataset.sort===sortBy;b.classList.toggle('on',on);
  const lab={loc:'Location',crit:'Criticality',eff:'Effort'}[b.dataset.sort];
  const ar=!on?'':b.dataset.sort==='crit'?(sortDir>0?'↓':'↑'):b.dataset.sort==='eff'?(sortDir>0?'↑':'↓'):'';
  b.innerHTML=lab+(ar?`<span class="ar">${ar}</span>`:'');b.title=on&&b.dataset.sort!=='loc'?'Click again to reverse':''});
 listEl.innerHTML=groups().filter(g=>g.items.length).map(g=>`<div class="dl-g">${g.h}<span>${g.n?g.n+' · ':''}${g.items.length}</span></div>`+g.items.map(row).join('')).join('');
 if(openId){const r=listEl.querySelector(`[data-id="${openId}"]`);if(r)r.classList.add('open')}}
function row(s){const hi=s.c>=9,other=s.pg!==CUR;
 return `<div class="dl-row${s.pg===CUR?' cur':''}" data-id="${s.id}"><button class="dl-h" type="button" aria-expanded="false"><span class="t">${s.t}</span>${sortBy==='loc'?'':`<span class="pg">${PG[s.pg].short}</span>`}<i class="chev"></i></button>
 <div class="dl-b"><div class="dl-meta"><span class="cr${hi?' hi':''}">Critical ${s.c}/10</span><span class="ef${s.e}">${EFF[s.e]} effort</span><span>${PG[s.pg].name}</span></div>
 <div class="dm-sec"><b>Why we did it</b><p>${s.why}</p></div><div class="dm-sec"><b>Why it’s important</b><p>${s.matters}</p></div><div class="dm-sec"><b>What we expect</b><p>${s.expect}</p></div>
 <div class="dl-act"><button class="dl-view" type="button"><i></i>View${other?' on the '+PG[s.pg].name.toLowerCase():''}</button>${other?'<span class="dl-note">Opens that page</span>':''}</div></div></div>`}
panel.querySelector('.dl-seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.sort===sortBy){sortDir=-sortDir}else{sortBy=b.dataset.sort;sortDir=1}
 sessionStorage.setItem('dlSort',sortBy);sessionStorage.setItem('dlDir',sortDir);render();listEl.scrollTop=0});
listEl.addEventListener('click',e=>{const r=e.target.closest('.dl-row');if(!r)return;
 if(e.target.closest('.dl-view')){view(r.dataset.id);return}
 if(!e.target.closest('.dl-h'))return;
 const was=r.classList.contains('open');listEl.querySelectorAll('.dl-row.open').forEach(x=>{x.classList.remove('open');x.querySelector('.dl-h').setAttribute('aria-expanded','false')});
 openId=was?null:r.dataset.id;if(!was){r.classList.add('open');r.querySelector('.dl-h').setAttribute('aria-expanded','true');
  setTimeout(()=>{const lr=listEl.getBoundingClientRect(),rr=r.getBoundingClientRect();if(rr.bottom>lr.bottom||rr.top<lr.top)listEl.scrollBy({top:rr.top<lr.top?rr.top-lr.top-8:Math.min(rr.bottom-lr.bottom+12,rr.top-lr.top-8),behavior:'smooth'})},30)}});
panel.querySelector('.dl-x').onclick=closeList;
pill.querySelector('.bk').onclick=()=>{pill.classList.remove('on');openList(true)};
pill.querySelector('.xx').onclick=()=>{clearView();pill.classList.remove('on')};
function skipIntro(){const sk=document.querySelector('#intro:not(.out) .i-skip');if(sk){sk.click();return true}return false}
function openList(keep){skipIntro();if(document.body.classList.contains('dm-on'))stop();render();panel.classList.add('open');document.body.classList.add('dl-on');pill.classList.remove('on');
 if(openId)setTimeout(()=>{const r=listEl.querySelector(`[data-id="${openId}"]`);if(r)r.scrollIntoView({block:'center'})},60);
 setTimeout(()=>panel.querySelector('.dl-seg .on').focus({preventScroll:true}),400)}
function closeList(){panel.classList.remove('open');pill.classList.remove('on');document.body.classList.remove('dl-on');clearView()}
function clearView(){viewId=null;document.body.classList.remove('dl-hl');releaseProof();if(hole&&!document.body.classList.contains('dm-on'))hole.style.display='none'}
function view(id){const s=ALL.find(x=>x.id===id);if(!s)return;
 if(s.pg!==CUR){location.href=PG[s.pg].url+'?dmv='+id;return}
 const el=document.querySelector(s.sel);const r=listEl.querySelector(`[data-id="${id}"] .dl-b`);
 const old=listEl.querySelector('.dl-toast');if(old)old.remove();
 if(!el||!el.getClientRects().length){if(r)r.insertAdjacentHTML('afterbegin','<div class="dl-toast">This part of the page shows on a wider screen.</div>');return}
 if(!hole)build();card.style.display='none';hole.style.display='';viewId=id;document.body.classList.add('dl-hl');releaseProof();
 if(s.show==='proof'){if(window.__proofNow)window.__proofNow();const p=document.getElementById('proof');if(p){p.classList.add('on','dm-keep');proofHold=true}}
 const vw=innerWidth,er=el.getBoundingClientRect(),pw=panel.offsetWidth||430;
 const narrow=vw<1100||(!s.fixed&&er.width<vw*.7&&Math.max(0,er.right-(vw-pw))>er.width*.2)||(s.fixed&&er.right>vw-pw);
 if(narrow){panel.classList.remove('open');pill.querySelector('.nm').textContent=s.t;pill.classList.add('on')}
 spot(el,s,id)}
function spot(el,s,id){const pad=10;
 if(s.fixed){hole.classList.add('fx');const r=el.getBoundingClientRect();Object.assign(hole.style,{position:'fixed',left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});return}
 hole.classList.remove('fx');
 const r0=el.getBoundingClientRect(),y0=r0.top+scrollY,vh=innerHeight;
 const target=Math.max(0,r0.height+40<vh*.8?y0-Math.max(TOP,(vh-r0.height)/2):y0-TOP);
 scrollTo({top:target,behavior:'smooth'});
 Object.assign(hole.style,{position:'absolute',left:r0.left+scrollX-pad+'px',top:y0-pad+'px',width:r0.width+pad*2+'px',height:r0.height+pad*2+'px'});
 setTimeout(()=>{if(viewId!==id)return;const r=el.getBoundingClientRect();Object.assign(hole.style,{left:r.left+scrollX-pad+'px',top:r.top+scrollY-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'})},700)}
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(menu.classList.contains('open')){menuOpen(false);btn.focus();return}
 if(document.body.classList.contains('dm-on'))return;if(viewId){clearView();pill.classList.remove('on');return}if(panel.classList.contains('open'))closeList()});
addEventListener('resize',()=>{if(viewId){const s=ALL.find(x=>x.id===viewId);const el=s&&document.querySelector(s.sel);if(el)spot(el,s,viewId)}});
const qv=location.search.match(/[?&]dmv=([a-z]+-\d+)/);
if(qv){history.replaceState(null,'',location.pathname+location.hash);openId=qv[1];setTimeout(()=>{const had=skipIntro();openList();setTimeout(()=>view(qv[1]),had?1300:350)},1100)}
else if(/[?&#]demolist\b/.test(location.href))setTimeout(openList,900);
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('dm-on'))return;
 if(e.key==='Escape'){stop()}else if(e.key==='ArrowRight'){e.preventDefault();card.querySelector('.nx').click()}else if(e.key==='ArrowLeft'){e.preventDefault();const p=card.querySelector('.pv');if(p)p.click()}});
addEventListener('resize',()=>{if(idx>=0)go(idx)});
if(/[?&#]demo\b/.test(location.href))setTimeout(start,1200);
window.__demo={start,stop,go,openList,closeList,view};
})();
