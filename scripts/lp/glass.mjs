// node scripts/lp/glass.mjs [--check]  -> lp/<slug>/index.html for every entry in glass_copy.mjs. Never edit that HTML by hand.
// Light "glass" ad pages (Figma OsdtDuxEr4kTbUK3Au2wPa). Rules in the profiles.py header apply: condition-neutral URL, title,
// file names and dataLayer; GTM + dc-heat only; what a visitor taps is never sent anywhere (data-heat-quiet).
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
import ALL from './glass_copy.mjs';import G from './glass_graphics.mjs';
const D=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(D,'../..'),CHECK=process.argv.includes('--check');
const gsrc=fs.readFileSync(D+'/glass_graphics.mjs','utf8'),HELP=gsrc.slice(gsrc.indexOf('const I='),gsrc.indexOf('export default')).split('\n').filter(l=>!l.startsWith('//')).join('\n');
const FLOW={curve:'[0,1,2]',tanks:'[0,1,2,3]',venn:'[0,1,2]',ring:'[1,2]'}; // tabs that redraw every frame; the rest pop in piece by piece
const css=`@font-face{font-family:Geist;src:url(/lp/assets/geist.woff2) format('woff2');font-weight:400 900;font-display:swap}
:root{color-scheme:light;--soft:#F5F4F7;--ink:#1A1420;--mut:#625A6B;--acc:#853FAC;--line:#1a142018;--ease:cubic-bezier(.2,.8,.2,1);--wash:radial-gradient(circle 210px at 120px 150px,#B87BDC,#B87BDC00 68%),radial-gradient(circle 210px at calc(100% - 90px) calc(100% - 150px),#F2B8C6,#F2B8C600 68%),#E9DDF3}
*{box-sizing:border-box;min-width:0;margin:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{font:17px/1.5 Geist,system-ui,sans-serif;color:var(--ink);background:#fff;overflow-x:clip;-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0}a{color:inherit}
:focus-visible{outline:3px solid #853FAC;outline-offset:3px}
h1,h2{font-weight:650;letter-spacing:-.045em;line-height:1.02;text-wrap:balance}h1{font-size:clamp(42px,13.8vw,54px);white-space:pre-line}.nw{white-space:nowrap}h2{font-size:clamp(35px,10.5vw,41px)}
h3{font-size:21px;letter-spacing:-.02em;line-height:1.25;font-weight:650;text-wrap:balance}p{text-wrap:pretty}
.lead{font-size:19.5px;line-height:1.4;color:var(--mut);letter-spacing:-.012em;text-wrap:balance}
.fine{font-size:15px;color:var(--mut)}.cf{text-align:center;margin:16px auto 0;max-width:760px}
section{padding:88px 20px}.w{max-width:1080px;margin:auto}.mid{text-align:center;display:grid;gap:16px;justify-items:center;max-width:780px;margin:auto}
.soft{background:var(--soft)}
.btn{display:flex;align-items:center;justify-content:center;min-height:56px;padding:0 28px;border-radius:99px;background:var(--acc);color:#fff;font-weight:600;font-size:18px;letter-spacing:-.01em;white-space:nowrap;text-decoration:none;transition:transform .2s var(--ease),background .2s}
.btn:active{transform:scale(.97)}
.glass{background:linear-gradient(150deg,#ffffff70,#ffffff00 45%),#ffffffa8;-webkit-backdrop-filter:blur(26px) saturate(180%);backdrop-filter:blur(26px) saturate(180%);border:1px solid #ffffffd9;box-shadow:0 18px 50px #2b133826}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{background:#fffffff2}}
nav{position:fixed;z-index:20;top:calc(14px + env(safe-area-inset-top));left:14px;right:14px;max-width:680px;margin:auto;height:58px;border-radius:99px;display:flex;align-items:center;justify-content:space-between;padding:0 7px 0 20px;transition:transform .45s var(--ease),visibility .45s}
nav.off{transform:translateY(-100px);visibility:hidden}nav .btn{min-height:44px;font-size:16px;padding:0 20px}
.logo{height:27px;width:auto;display:block}
/* hero */
.hero{padding:0;position:relative}.pic{position:relative;overflow:hidden;border-radius:36px}.pic img{width:100%;height:100%;object-fit:cover;object-position:var(--pos);display:block}
.tag{border-radius:28px;padding:18px;display:grid;gap:14px;text-align:left}.tag b{display:block;font-size:20px;letter-spacing:-.02em;line-height:1.25;font-weight:650}.tag span{font-size:16px;color:#3A3142}
.say{display:grid;gap:16px}
.h-card{padding:calc(108px + env(safe-area-inset-top)) 12px 0}.h-card .say{text-align:center;justify-items:center;padding:0 8px}.h-card .lead{max-width:32ch}.h-card .box{position:relative;margin-top:32px}.h-card .pic{height:clamp(400px,60svh,540px)}.h-card .tag{position:absolute;left:14px;right:14px;bottom:14px}
.h-full .pic{border-radius:0;height:clamp(340px,54svh,500px)}.h-full .pic::after{content:"";position:absolute;inset:0;background:linear-gradient(#ffffff00 52%,#ffffffe0 88%,#fff)}.h-full .say{padding:0 20px;margin-top:-52px;position:relative}.h-full .tag{margin:26px 14px 0}
.h-split{padding:calc(112px + env(safe-area-inset-top)) 20px 0}.h-split .pic{height:clamp(300px,46svh,430px);margin-top:28px}.h-split .tag{margin:-28px 12px 0;position:relative}
@keyframes push{from{transform:scale(1.12)}}@keyframes up{from{opacity:0;transform:translateY(40px)}}@keyframes fade{from{opacity:0;transform:translateY(10px)}}
.js .pic img{animation:push 2.2s var(--ease) both}.js .hero .tag{animation:up .9s .5s var(--ease) both}.js .hero .say>*{animation:up .9s var(--ease) both}.js .hero .say>.lead{animation-delay:.12s}
.js .rv{opacity:0;transform:translateY(28px);transition:opacity .7s,transform .8s var(--ease)}.js .rv.in{opacity:1;transform:none}
/* graphic */
.stage{margin-top:40px;border-radius:36px;overflow:hidden;padding:14px;background:var(--wash);display:grid;gap:22px;justify-items:center}
.seg{display:flex;border-radius:99px;padding:5px;width:100%;position:relative}.seg button{position:relative;min-height:46px;border-radius:99px;font-size:16px;line-height:1.15;font-weight:550;flex:1 1 auto;padding:0 6px;transition:color .3s}.seg button[aria-pressed=true]{color:#fff}
.seg i{position:absolute;top:5px;bottom:5px;left:0;width:var(--w,0);transform:translateX(var(--x,5px));border-radius:99px;background:var(--ink)}.seg.go i{transition:transform .45s var(--ease),width .45s var(--ease)}
.gw{padding:18px 0 6px;width:100%;display:grid;justify-items:center}
.gfx{position:relative}.gfx svg{display:block;overflow:visible;position:absolute;left:0;top:0}.gl{position:absolute;letter-spacing:-.01em;white-space:nowrap}
.pop{animation:fade .45s var(--ease) both}path.arcs{stroke-dasharray:1;animation:arcs .7s ease-out both}@keyframes arcs{from{stroke-dashoffset:1;opacity:0}1%{opacity:1}to{stroke-dashoffset:0}}
.say2{border-radius:26px;padding:22px;width:100%;min-height:158px}.say2>div{display:grid;gap:8px}.sw{animation:fade .45s var(--ease)}
/* taps */
.pick{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:32px}.pick button{min-height:50px;padding:0 20px;border-radius:26px;background:var(--soft);border:1px solid var(--line);font-weight:500;transition:background .25s,color .25s,transform .35s cubic-bezier(.3,1.8,.5,1)}.soft .pick button{background:#fff}.pick button[aria-pressed=true]{background:var(--acc);color:#fff;border-color:var(--acc);transform:scale(1.04)}
.res{margin:26px auto 0;max-width:640px;text-align:center;min-height:156px;border-radius:26px;padding:26px 22px;background:#EFE4F7;display:grid;align-content:center}.res>div{display:grid;gap:8px}
/* main worry */
.rows{margin-top:36px}.rows>div{padding:24px 0;border-top:1px solid var(--line);display:grid;gap:6px}.rows p{color:var(--mut)}
.panel{margin-top:36px;border-radius:36px;overflow:hidden;background:var(--wash);padding:14px;display:grid;gap:12px}
.panel .c{border-radius:26px;padding:24px 22px;display:grid;gap:8px;align-content:start}.panel .c p{color:#3A3142}
.li{display:flex;gap:12px;align-items:flex-start;padding-top:8px}.li svg{flex:none;margin-top:2px}.li p{flex:1}
/* plans */
.plan{margin:40px auto 0;border-radius:36px;overflow:hidden;padding:14px;background:var(--wash);max-width:760px}
.big{text-align:center;padding:38px 0 30px}.big b{display:block;font-size:clamp(100px,31vw,122px);font-weight:650;letter-spacing:-.07em;line-height:.95;font-variant-numeric:tabular-nums}.big span{display:block;font-size:20px;margin-top:8px}
.inc{border-radius:26px;padding:22px;display:grid;gap:16px}.inc .d{font-weight:500;min-height:3em}.r{display:flex;justify-content:space-between;gap:16px;border-top:1px solid var(--line);padding-top:12px}.r b{font-weight:650}.inc .fine{color:#3A3142}
/* steps */
.path{position:relative;margin-top:38px;display:grid;gap:34px}.st{position:relative;padding-left:44px;display:grid;gap:5px}.st p{color:var(--mut)}
.path>i{position:absolute;left:11px;top:10px;bottom:60px;width:4px;border-radius:2px;background:#DCCBE8}.path>i+i{background:var(--acc);transform-origin:0 0;transform:scaleY(var(--p,1))}
.st::before{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;border:4px solid #DCCBE8;background:#fff;transition:.4s}.st.on::before{border-color:var(--acc);background:var(--acc)}
/* form */
.start{background:var(--wash);scroll-margin-top:0;outline:0}.start .lead,.start .fine{color:#3A3142}.form{max-width:760px;margin:32px auto 0;border-radius:34px;padding:10px}
/* height comes from Tellescope's postMessage; this is only the fallback before it arrives */
#intake{border:0;display:block;width:100%;height:1100px;background:#fff;border-radius:25px}
/* questions */
.qs{margin-top:30px;border-bottom:1px solid var(--line)}details{border-top:1px solid var(--line)}
summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:18px;align-items:center;min-height:72px;padding:14px 0;font-size:20px;line-height:1.3;font-weight:600;letter-spacing:-.02em}summary::-webkit-details-marker{display:none}
summary::after{content:"";flex:none;width:16px;height:16px;background:linear-gradient(var(--ink),var(--ink)) center/16px 2px no-repeat,linear-gradient(var(--ink),var(--ink)) center/2px 16px no-repeat;transition:transform .3s}details[open] summary::after{background:linear-gradient(var(--ink),var(--ink)) center/16px 2px no-repeat;transform:rotate(180deg)}
details p{color:var(--mut);padding:0 28px 24px 0}details[open] p{animation:fade .4s}
footer{background:var(--soft);padding:48px 20px calc(60px + env(safe-area-inset-bottom));font-size:14px;line-height:1.55;color:var(--mut)}footer .w{display:grid;gap:14px}
@media(max-width:374px){.tag b{font-size:18px}.seg button{font-size:14px;padding:0 3px}.r b{padding-right:2px}.stage,.plan,.panel{padding:10px}.inc,.say2{padding:20px 18px}}
@media(min-width:900px){
section{padding:140px 40px}h2{font-size:68px}.lead{font-size:24px}.btn:hover{transform:translateY(-2px);background:#74329A}
.tag{grid-template-columns:1fr auto;align-items:center;padding:18px 18px 18px 26px;width:100%;max-width:560px}
.h-card{padding:128px 40px 0}.h-card h1{font-size:clamp(64px,6.67vw,96px)}.h-card .say{max-width:1080px;margin:auto}.h-card .box{max-width:1080px;margin:44px auto 0}.h-card .pic{height:min(640px,70svh);min-height:460px}.h-card .tag{left:0;right:0;margin:auto;bottom:24px}
.h-full,.h-split{padding:0;min-height:clamp(660px,100svh,860px);display:grid;align-content:center;padding-left:max(40px,calc((100% - 1240px)/2));padding-right:max(40px,calc((100% - 1240px)/2))}
.h-full .pic{position:absolute;inset:0 0 0 33.3%;height:auto}.h-full .pic::after{background:linear-gradient(90deg,#fff 0,#ffffff00 42%)}.h-full .say{padding:0;margin:0;width:min(700px,50vw);gap:24px}.h-full h1{font-size:clamp(58px,6.67vw,96px)}.h-full .lead{max-width:26ch}.h-full .tag{margin:56px 0 0;position:relative}
.h-split{grid-template-columns:minmax(0,1fr) minmax(0,49%);column-gap:40px;grid-template-rows:1fr auto auto 1fr}.h-split .say{grid-area:2/1;gap:24px}.h-split h1{font-size:clamp(54px,5.84vw,84px)}.h-split .tag{grid-area:3/1;margin:56px 0 0}.h-split .pic{grid-area:1/2/5/3;align-self:center;margin:100px 0 40px;height:min(700px,calc(100svh - 150px));min-height:500px;width:100%}
.stage{grid-template-columns:1fr 1fr;padding:24px;align-items:center;gap:20px 30px;min-height:600px}.stage .seg{grid-column:1/-1;width:580px}.say2{padding:36px;min-height:0}.say2>div{gap:12px}.say2 h3{font-size:32px}.say2 p{font-size:19px}
.pick{max-width:800px;margin-inline:auto}.pick button{min-height:58px;padding:0 26px;border-radius:29px;font-size:19px}.pick button:hover{border-color:var(--acc)}.res{min-height:132px}
.rows>div{grid-template-columns:400px 1fr;gap:40px;padding:34px 0}.rows h3,.panel h3{font-size:26px}.rows p{font-size:20px}
.panel{padding:28px;gap:20px}.panel .c{padding:32px 30px;min-height:240px}.panel.three{grid-template-columns:repeat(3,1fr)}.panel.two{grid-template-columns:1fr 1fr}
.plan{padding:22px}.big b{font-size:186px}.inc .d{min-height:0}
.path{grid-template-columns:repeat(4,1fr);gap:30px}.st{padding:44px 0 0;align-content:start}.path>i{left:0;top:11px;bottom:auto;height:4px;width:100%}.path>i+i{transform:scaleX(var(--p,1))}.st::before{left:0}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}.js .rv{opacity:1;transform:none}}`;
const seg=(id,a,l)=>`<div class="seg glass" id="${id}" role="group" aria-label="${l}"><i></i>${a.map((x,i)=>`<button type="button" aria-pressed="${!i}">${x}</button>`).join('')}</div>`;
const ck=k=>`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">${k?'<circle cx="10" cy="10" r="10" fill="#853FAC"/><path d="M5.8 10.2l2.9 3l5.4-6" stroke="#fff" stroke-width="2.2"/>':'<circle cx="10" cy="10" r="10" fill="#1A1420" fill-opacity=".14"/><path d="M6 10h8" stroke="#1A1420" stroke-width="2.2"/>'}</svg>`;
// ---- shared copy (all pages)
const PD=['Injection, cream or oral. Your clinician helps choose what fits.','Meant to signal your body to make its own testosterone. A clinician decides if it fits. It isn’t FDA-approved.'];
const STEPS=[['Answer the intake','Your symptoms and health history, on your phone. It’s free.'],['Choose a plan','You pay here. If your answers rule you out first, you pay nothing.'],['Labs, then a live visit','Do a morning blood draw. You may need a second one. Before testosterone is prescribed, you meet a doctor licensed in your state by live video.'],['Open a plain box','If you’re prescribed, a licensed US pharmacy ships it to your door.']];
const PLANFINE='Renews every 4 weeks at the same price until you cancel. To cancel, email care@directcareai.com at least 72 hours before your next billing date. You pay after the intake, before a clinician reviews it. If they say no, your plan is refunded. The lab fee isn’t. First labs are $50. After that, in-person labs at Quest or Labcorp are included in your plan.';
const COMP='Both are compounded by a licensed US pharmacy. Compounded medications are not FDA-approved, and the FDA has not reviewed them for safety, effectiveness or quality.';
const FORMFINE='For ages 25 and up. The intake is free to complete. You pay when you choose a plan, before a clinician reviews it. Plans renew every 4 weeks until you cancel. To cancel, email care@directcareai.com at least 72 hours before your next billing date. Blood draws are done in person.';
const FOOT=['LegitScript certified. Treatment is available only if a US-licensed clinician finds it appropriate. For ages 25 and up. Not available in all states. Individual results vary. Lab work is required before treatment begins. All medications are compounded. Compounded medications are not FDA-approved, and the FDA has not reviewed them for safety, effectiveness or quality.','Hormone therapy carries risks and is not a treatment for aging. Testosterone can affect fertility and is generally not appropriate for men trying to conceive.','If you have a side effect, contact your clinician right away. In an emergency, call 911. You can also report it to us at <a href="mailto:support@directcare.ai">support@directcare.ai</a>.','<a href="/privacy-policy">Privacy</a> &middot; <a href="/terms-and-conditions">Terms</a>','Photos are AI-generated and don’t show patients. Graphics are illustrations.'];
const mid=(h,l)=>`<div class="mid rv"><h2>${h}</h2>${l?`<p class="lead">${l}</p>`:''}</div>`;
const why=w=>w.kind=='rows'?`<div class="rows">${w.items.map(([a,b])=>`<div class="rv"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`:`<div class="panel ${w.kind=='cards'?'three':'two'} rv">${w.items.map(([a,b],i)=>`<div class="c glass"><h3>${a}</h3>${w.kind=='cards'?`<p>${b}</p>`:b.map(x=>`<div class="li">${ck(!i)}<p>${x}</p></div>`).join('')}</div>`).join('')}</div>`;
const S={
 stage:p=>mid(p.stage.h,p.stage.p)+`<div class="stage rv" data-heat-quiet>${seg('gt',p.stage.tabs.map(x=>x[0]),p.stage.h)}<div class="gw" id="gw" aria-hidden="true">${G[p.stage.g](0,1,.98)}</div><div class="say2 glass" aria-live="polite"><div id="gs"><h3>${p.stage.tabs[0][1]}</h3><p>${p.stage.tabs[0][2]}</p></div></div></div><p class="fine cf">${p.stage.fine}</p>`,
 tap:p=>mid(p.tap.h,p.tap.p)+`<div data-heat-quiet><div class="pick rv" id="pick">${p.tap.items.map(x=>`<button type="button" aria-pressed="false">${x}</button>`).join('')}</div><div class="res rv" aria-live="polite"><div id="res"><h3>${p.tap.r[0][0]}</h3><p>${p.tap.r[0][1]}</p></div></div></div><p class="fine cf">We don’t record which ones you tap.</p>`,
 why:p=>mid(p.why.h)+why(p.why),
 plans:()=>mid('Two plans. Clear prices.')+`<div class="plan rv"><div data-heat-quiet>${seg('pt',['Testosterone','Oral, not testosterone'],'Choose a plan')}</div><div class="big"><b>$<span id="amt" style="display:inline;font-size:inherit;margin:0">169</span></b><span>every 4 weeks</span></div><div class="inc glass"><p class="d" id="pd">${PD[0]}</p><div class="r"><p>First labs, one time</p><b>$50</b></div><div class="r"><p>First 4 weeks with labs</p><b id="tot">$219</b></div><a class="btn" href="#start" data-cta="price">Start my free intake</a><p class="fine">${PLANFINE}</p></div></div><p class="fine cf">${COMP}</p>`,
 steps:()=>mid('What happens next.')+`<div class="path" id="path"><i></i><i></i>${STEPS.map(([a,b])=>`<div class="st"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`};
const hero=p=>{const a=`/lp/assets/${p.slug}`,h=['a8','a12'].includes(p.slug)?[1301,1209]:[1195,1111];
 const pic=`<div class="pic"><picture><source media="(max-width:480px)" srcset="${a}-m.webp"><img src="${a}-w.webp" width="1800" height="${h[0]}" style="--pos:${p.pos[0]}% ${p.pos[1]}%" fetchpriority="high" alt="${p.alt}"></picture></div>`;
 const say=`<div class="say"><h1>${p.h1}</h1><p class="lead">${p.lead}</p></div>`,tag=`<div class="tag glass"><div><b>${p.tag[0]}</b><span>${p.tag[1]}</span></div><a class="btn" href="#start" data-cta="hero">${p.cta}</a></div>`;
 return `<header class="hero h-${p.hero}" id="hero">${p.hero=='card'?`${say}<div class="box">${pic}${tag}</div>`:p.hero=='full'?pic+say+tag:say+pic+tag}</header>`};
const js=p=>`{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const swap=(el,a)=>{el.innerHTML='<h3>'+a[0]+'</h3><p>'+a[1]+'</p>';el.classList.remove('sw');void el.offsetWidth;el.classList.add('sw')};
// segmented controls: sliding pill
const seg=(id,cb)=>{const s=$(id),B=[...s.querySelectorAll('button')];let k=0;
 const pill=()=>{s.style.setProperty('--w',B[k].offsetWidth+'px');s.style.setProperty('--x',B[k].offsetLeft+'px')};
 B.forEach((b,i)=>b.onclick=()=>{if(i==k)return;k=i;B.forEach((x,j)=>x.setAttribute('aria-pressed',j==i));s.classList.add('go');pill();cb(i)});
 pill();const watch=new ResizeObserver(()=>{s.classList.remove('go');pill()});watch.observe(s)};
// graphic
${HELP}
const G={${G[p.stage.g].toString()}}.${p.stage.g},FLOW=${FLOW[p.stage.g]||'[]'},TX=${JSON.stringify(p.stage.tabs.map(x=>x.slice(1)))},gw=$('gw');let gn=0,gr,shown=0,gW=0;
const scale=()=>Math.min(1.42,(gw.clientWidth-6)/320);
const drawG=(move)=>{cancelAnimationFrame(gr);const s=scale(),n=gn;if(s<=0)return;if(!move||calm){gw.innerHTML=G(n,1,s);return}
 if(FLOW.includes(n)){const t0=performance.now(),f=t=>{const q=Math.min(1,Math.max(0,(t-t0)/1200));gw.innerHTML=G(n,1-(1-q)**2,s);if(q<1)gr=requestAnimationFrame(f)};gw.innerHTML=G(n,0,s);gr=requestAnimationFrame(f);return}
 gw.innerHTML=G(n,1,s);const at=t=>{const d=document.createElement('div');d.innerHTML=G(n,t,s);return new Set([...d.querySelectorAll('svg>*,.gl')].map(e=>e.outerHTML))};
 const T0=[...Array(21).keys()].map(i=>at(i/20));gw.querySelectorAll('svg>*,.gl').forEach(e=>{const h=e.outerHTML,i=T0.findIndex(x=>x.has(h));if(i>0){${p.stage.g=='route'?`if(e.matches('path[stroke-opacity]')){e.setAttribute('pathLength',1);e.classList.add('arcs')}else `:''}e.classList.add('pop');e.style.animationDelay=i*65+'ms'}})};
seg('gt',i=>{gn=i;swap($('gs'),TX[i]);drawG(1)});
const gSize=new ResizeObserver(()=>{if(gw.clientWidth!=gW){gW=gw.clientWidth;drawG(0)}});gSize.observe(gw);
const gSee=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!shown){shown=1;gSee.disconnect();drawG(1)}},{threshold:.35});gSee.observe(gw);
// taps: display only, never recorded
const R=${JSON.stringify(p.tap.r)};let last=0;
$('pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');
 const n=Math.min(2,$('pick').querySelectorAll('[aria-pressed=true]').length);if(n!=last){last=n;swap($('res'),R[n])}};
// plans
const PD=${JSON.stringify(PD)};let cur=169,raf;
seg('pt',k=>{$('pd').textContent=PD[k];const to=k?189:169,from=cur,t0=performance.now();$('tot').textContent='$'+(to+50);cancelAnimationFrame(raf);if(calm){$('amt').textContent=cur=to;return}
 const f=t=>{const q=Math.min(1,Math.max(0,(t-t0)/500));cur=Math.round(from+(to-from)*(1-(1-q)**3));$('amt').textContent=cur;if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)});
// reveal, top bar, steps
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>seen.observe(e));
const steps=[...document.querySelectorAll('.st')];let tick=0;
const onS=()=>{tick=0;const h=innerHeight;$('nav').classList.toggle('off',$('start').getBoundingClientRect().top<h*.4);const r=$('path').getBoundingClientRect(),wide=innerWidth>=900,q=calm?1:Math.max(0,Math.min(1,wide?(h*.85-r.top)/(h*.45):(h*.62-r.top)/r.height));$('path').style.setProperty('--p',q);
 steps.forEach((s,i)=>s.classList.toggle('on',calm||(wide?q>0&&q>=i*.262:s.getBoundingClientRect().top<h*.62)))};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onS)},{passive:true});addEventListener('resize',onS);onS();
// intake: same events as the other ad pages. What was tapped is never part of any event.
const FORM='https://business.tellescope.com',frame=$('intake'),start=$('start'),sent={};
const dl=(event,extra)=>{(window.dataLayer=window.dataLayer||[]).push({event,variant:document.body.dataset.variant,...extra})};
const once=ev=>{if(!sent[ev]){sent[ev]=1;dl(ev)}};
dl('lp_view');
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[data-cta]');if(!a)return;
 ev.preventDefault();dl('cta_click',{placement:a.dataset.cta});start.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});start.focus({preventScroll:true});once('intake_start')});
const inView=new IntersectionObserver(es=>{if(es[es.length-1].isIntersecting){once('intake_start');inView.disconnect()}},{rootMargin:'0px 0px -45% 0px'});inView.observe(frame);
addEventListener('message',ev=>{if(ev.origin!==FORM||ev.source!==frame.contentWindow)return;let d=ev.data;
 if(typeof d==='string'){if(d.toLowerCase().includes('submit'))once('intake_lead');try{d=JSON.parse(d)}catch{return}}
 if(!d||typeof d!=='object')return;
 if(d.type==='height'&&+d.height>0)frame.style.height=Math.min(Math.max(+d.height+32,420),6000)+'px';
 if(d.type==='submit'||d.submitted)once('intake_lead');
 if(d.type==='continue_to_payment')once('continue_to_payment')});
}`;
const page=p=>`<!DOCTYPE html>
<!-- Generated by scripts/lp/glass.mjs. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>See if you qualify | DirectCare AI</title>
<meta name="description" content="Start with a free online intake. A US-licensed clinician reviews it after you choose a plan.">
<meta name="robots" content="noindex,nofollow">
<link rel="preconnect" href="https://business.tellescope.com">
<link rel="preload" href="/lp/assets/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" type="image/png" href="/icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png">
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N7ZG3PT8');</script>
<script src="/js/dc-heat.js?v=20261228" defer></script>
<style>
${css}
</style><script>document.documentElement.classList.add('js')</script></head>
<body data-variant="${p.slug}">
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N7ZG3PT8" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<nav class="glass" id="nav" aria-label="Main"><img class="logo" src="/logo-color.png" alt="DirectCare AI"><a class="btn" href="#start" data-cta="top">Get started</a></nav>
${hero(p)}
<main>
${p.order.map((k,i)=>`<section${i%2?' class="soft"':''}><div class="w">${S[k](p)}</div></section>`).join('\n')}
<section class="start" id="start" tabindex="-1" aria-label="Start your intake"><div class="mid"><h2>Start here.</h2><p class="fine" style="max-width:620px">${FORMFINE}</p></div>
<div class="form glass"><iframe id="intake" src="https://business.tellescope.com/e/public/form?f=683872d1d3039feba26af038&amp;businessId=67fe9d4248c4ab911e8bdcd6&amp;nextFormId=&amp;publicIdentifier=&amp;customTypeId=&amp;orgIds=&amp;skipMatch=false&amp;autoStart=false&amp;sessionId=&amp;" title="Intake form" loading="eager" allow="clipboard-write; clipboard-read" referrerpolicy="no-referrer-when-downgrade"></iframe></div></section>
<section><div class="w" style="max-width:820px"><h2 class="rv">Questions</h2><div class="qs" data-heat-quiet>${p.faq.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
</main>
<footer><div class="w"><img class="logo" src="/logo-color.png" alt="DirectCare AI" loading="lazy" style="justify-self:start">${FOOT.map(x=>`<p>${x}</p>`).join('')}</div></footer>
<script>
${js(p)}
</script></body></html>
`;
let bad=0;for(const p of ALL){const f=`${ROOT}/lp/${p.slug}/index.html`,h=page(p);if(CHECK){const ok=fs.existsSync(f)&&fs.readFileSync(f,'utf8')===h;console.log(ok?'ok  ':'DIFF',p.slug);bad|=!ok}else{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,h);console.log(p.slug,(h.length/1e3).toFixed(0)+'KB')}}
process.exit(bad?1:0);
