'use strict';
/* PKORB // 0x01 — extras. Hooks into script.js (run0/render) without altering it. Everything is virtual. */
(()=>{
const XK='pkorb0x01_x2',RM=matchMedia('(prefers-reduced-motion: reduce)').matches,M='assets/memories/';
const IMG={lucky:M+'lucky.jpg',alc:M+'alcatrus.jpg',capy:M+'capybara_dessert.jpg',phil:M+'philipinho.jpg',two:M+'two_humans_one_bug.jpg',keys:M+'two_keys.jpg',comp:M+'two_species_one_server.jpg',candle:M+'one_more_light.jpg',cat:M+'cat_fight.png',ferret:M+'celebration_ferret.png'};
const fresh=()=>({f:{},a:[],seen:0,cel:0,letter:0});
let X=fresh();
try{const o=JSON.parse(localStorage.getItem(XK));if(o&&o.f&&typeof o.f==='object'&&Array.isArray(o.a))X={f:o.f,a:o.a.filter(x=>typeof x==='string'),seen:+o.seen||0,cel:o.cel?1:0,letter:o.letter?1:0}}catch(e){}
const sx=()=>{try{localStorage.setItem(XK,JSON.stringify(X))}catch(e){}};
const W=ms=>new Promise(r=>setTimeout(r,ms));
const say=async(L,c,ms)=>{for(const l of L){echo(l,c);if(!RM)await W(ms||0)}};
const ready=()=>S.k.length>=5&&!!X.f.keys;
const nz=s=>String(s||'').replace(/^\.?\/+/,'').replace(/\/+$/,'').toLowerCase();
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};

/* ---------- achievements ---------- */
function toast(n){const t=el('div','xtoast');t.textContent='◆ '+n;document.body.appendChild(t);requestAnimationFrame(()=>t.classList.add('on'));setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),600)},2600)}
function achR(){const u=$('xach');if(!u)return;u.textContent='';(X.a.length?X.a:['(none yet)']).forEach(x=>{const l=el('li');l.textContent=x;u.appendChild(l)})}
function ach(n){if(X.a.includes(n))return;X.a.push(n);sx();echo('[achievement] '+n,'d');toast(n);achR()}
const MEM=['lucky','alc','capy','phil','conf','comp','candle','anna'];
function fl(k){if(X.f[k])return;X.f[k]=1;sx();
 if(k==='alc')ach('CAT WHISPERER');if(k==='capy')ach('CAPYBARA INCIDENT');
 if((k==='lucky'||k==='alc')&&X.f.lucky&&X.f.alc&&!X.f.compSeen){X.f.compSeen=1;sx();echo('[sys] two subjects linked: .classified/companions','d')}
 if((k==='k1'||k==='k2')&&X.f.k1&&X.f.k2)echo('[sys] both keys present. /etc/two_keys.enc can be decrypted.','d');
 if(MEM.filter(m=>X.f[m]).length>=5)ach('MEMORY HUNTER')}

/* ---------- overlays ---------- */
function closeOv(){const o=$('xov');if(o)o.remove();document.documentElement.classList.remove('xlock')}
function ov(cls,html){closeOv();const o=el('div','xov '+cls,html);o.id='xov';document.body.appendChild(o);document.documentElement.classList.add('xlock');requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('on')));
 o.addEventListener('click',e=>{if(e.target.closest('[data-x=close]')){e.stopPropagation();closeOv();after()}});return o}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('xov')&&!CINE){closeOv();after()}});
function after(){setTimeout(()=>{checkFinal();try{$('ci').focus({preventScroll:true})}catch(e){}},50)}
function lightbox(src,cap){const o=ov('lb',`<figure class="xf on"><img src="${src}" alt=""><figcaption></figcaption></figure><button class="xb" data-x="close">CLOSE</button>`);o.querySelector('figcaption').textContent=cap||''}
function media(src,cap,alt){const d=el('div','xm');const i=new Image();i.alt=alt||'';i.onload=()=>d.classList.add('on');i.onerror=()=>{d.className='xm on bad';d.textContent='[image missing: '+src+']'};i.src=src;d.appendChild(i);if(cap){const c=el('div','xc');c.textContent=cap;d.appendChild(c)}d.addEventListener('click',()=>{if(!d.classList.contains('bad'))lightbox(src,cap)});out.appendChild(d);out.scrollTop=out.scrollHeight}
function floaters(cv,n,col){const c=cv.getContext('2d');let w=cv.width=innerWidth,h=cv.height=innerHeight;const P=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+.4,v:Math.random()*.25+.05,a:Math.random()*6}));
 (function f(){if(!cv.isConnected)return;c.clearRect(0,0,w,h);P.forEach(p=>{p.y-=p.v;p.a+=.02;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}c.beginPath();c.arc(p.x+Math.sin(p.a)*8,p.y,p.r,0,7);c.fillStyle=col||'rgba(120,160,255,'+(.25+.3*Math.sin(p.a))+')';c.shadowColor='#4d7bff';c.shadowBlur=10;c.fill()});requestAnimationFrame(f)})()}
const typeIn=async(box,lines,gap)=>{for(const l of lines){const d=el('div','xl1 d');d.textContent=l;if(!l)d.innerHTML='&nbsp;';box.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));await W(RM?0:gap)}};

/* ---------- memories ---------- */
async function companions(){fl('comp');
 const o=ov('comp',`<canvas class="xcv"></canvas><div class="xt" id="xt"></div><figure class="xf"><img src="${IMG.comp}" alt="Lucky and Alcatrus together"></figure><div><span class="tag">SUBJECT 01: LUCKY</span><span class="tag">SUBJECT 02: ALCATRUS</span></div><div class="xt" id="xt2"></div><button class="xb hid" data-x="close">RETURN TO TERMINAL</button>`);
 floaters(o.querySelector('canvas'),40);const t=o.querySelector('#xt');t.style.minHeight='2em';
 await W(RM?0:1200);await typeIn(t,['NEW ENTITIES DETECTED.'],900);o.querySelector('.xf').classList.add('on');await W(RM?0:2600);
 await typeIn(o.querySelector('#xt2'),['SPECIES: DIFFERENT','LOYALTY: QUESTIONABLE','CUTENESS: CRITICAL','','TWO SPECIES. ONE SERVER.'],700);o.querySelector('.xb').classList.remove('hid')}
async function candle(){fl('candle');
 const o=ov('candle',`<div class="xt" id="xt"></div><figure class="xf"><img src="${IMG.candle}" alt="Candlelight at the concert"><figcaption>ONE MORE LIGHT</figcaption></figure><div class="xt" id="xt2"></div><button class="xb hid" data-x="close">RETURN TO TERMINAL</button>`);
 const N=RM?30:70;for(let i=0;i<N;i++){const c=el('i','cd');c.style.cssText=`left:${Math.random()*96}%;top:${52+Math.random()*44}%;--w:${5+Math.random()*7}px;--d:${RM?0:(Math.random()*6).toFixed(2)}s`;o.appendChild(c)}
 o.querySelector('#xt').style.minHeight='1em';await W(RM?0:4200);o.querySelector('.xf').classList.add('on');await W(RM?0:2600);
 await typeIn(o.querySelector('#xt2'),['ARCHIVED MEMORY FOUND.','','EVENT: LINKIN PARK','OBJECT: CANDLELIGHT','CLASSIFICATION: PERSONAL MEMORY','','Some moments deserve to be kept.'],800);o.querySelector('.xb').classList.remove('hid')}
async function keysSeq(){fl('keys');ach('TWO KEYS');
 const o=ov('keys',`<canvas class="xcv"></canvas><div class="xt" id="xt"></div><figure class="xf"><img src="${IMG.keys}" alt="Anna and Philip together"><figcaption id="xcap"></figcaption></figure><button class="xb hid" data-x="close">RETURN TO TERMINAL</button>`);
 floaters(o.querySelector('canvas'),RM?0:34);const t=o.querySelector('#xt');await W(RM?0:1400);
 await typeIn(t,['BOTH KEYS VERIFIED.','IDENTITIES CONFIRMED:','PHILIP — FOUND','ANNA — FOUND','','DECRYPTING MEMORY...'],900);await W(RM?0:900);
 o.querySelector('.xf').classList.add('on');await W(RM?0:2600);
 o.querySelector('#xcap').innerHTML='TWO KEYS.<br>TWO PEOPLE.<br>ONE STORY.<br><br>418 — I’M A TEAPOT.<br><span style="color:var(--dim)">Somehow, you became my favorite part of the story.</span>';
 o.querySelector('.xb').classList.remove('hid')}

/* ---------- virtual files ---------- */
const A=(l,p,o)=>Object.assign({l,p},o);
const E=[
A(1,'home/philip/notes.txt',{t:['- feed Alcatrus (he will pretend he was never fed)','- do not leave food near Lucky. ever.','- ~/.classified is not a hobby. it is a lifestyle.','- gifts live somewhere with a dot in front. obviously.','- dessert: somewhere under /var/lib. hidden. of course.','- some things are better kept (~/.memories)'].join('\n')}),
A(1,'home/philip/.classified/lucky.exe',{t:['LUCKY.EXE','SUBJECT: LUCKY','SPECIES: SHIH TZU','FUR: CARAMEL + WHITE','MOTIVATION: FOOD','LOYALTY: CONDITIONAL (SEE: MOTIVATION)','','usage: ./lucky.exe --treat'].join('\n'),
 run:async a=>{if(!a.includes('--treat')){await say(['LUCKY.EXE: *stares at you*','ACCESS DENIED. NO FOOD DETECTED.','usage: ./lucky.exe --treat'],'bad',300);return}
  await say(['TREAT ACCEPTED.','TAIL WAGGING AT 400 RPM.','EVIDENCE RECOVERED: lucky.jpg'],'ok',350);media(IMG.lucky,'SUBJECT: LUCKY // STATUS: STILL HUNGRY','Lucky, a caramel and white Shih Tzu');fl('lucky')}}),
A(1,'home/philip/.classified/alcatrus.dat',{t:['SUBJECT: ALCATRUS','SPECIES: FELINE','SHAPE: PREMIUM BEEF CUT','NICKNAME ORIGIN: [REDACTED] (A BRAZILIAN CUT OF BEEF, 7 LETTERS)','IDENTIFICATION: CLASSIFIED','THREAT LEVEL: EXTREMELY CUTE','','usage: ./alcatrus.dat --id <cut>'].join('\n'),
 run:async a=>{const i=a.indexOf('--id'),w=String((i>=0?a[i+1]:a[0])||'').toLowerCase();
  if(w!=='alcatra'){await say(['IDENTIFICATION FAILED.','THREAT LEVEL: STILL EXTREMELY CUTE.'],'bad',300);return}
  await say(['IDENTIFICATION: CONFIRMED','SUBJECT: ALCATRUS','EVIDENCE RECOVERED: alcatrus.jpg'],'ok',350);media(IMG.alc,'THREAT LEVEL: EXTREMELY CUTE','Alcatrus, a pale cat with blue eyes');fl('alc')}}),
A(1,'etc/two_keys.enc',{cat:async()=>{const k1=X.f.k1,k2=X.f.k2;
  await say(['/etc/two_keys.enc  [AES-GCM · 2 KEYS REQUIRED]','','KEY 01 — PHILIP : '+(k1?'FOUND':'NOT FOUND  (last seen: ~/.classified)'),'KEY 02 — ANNA   : '+(k2?'FOUND':'NOT FOUND  (last seen: lost+found)')],'d');
  if(k1&&k2)echo(X.f.keys?'TWO KEYS. ONE STORY.':'BOTH KEYS PRESENT. run: decrypt /etc/two_keys.enc','ok')},
 run:async()=>decryptKeys()}),
A(2,'home/philip/.gifts/philipinho.exe',{t:['PHILIPINHO.EXE','TYPE: CAPYBARA (PLUSH, WRIST-MOUNTED)','binary file. try executing it.'].join('\n'),
 run:async()=>{await say(['PHILIPINHO.EXE: has stopped being a bracelet.','PASSENGER DETECTED: 1 TURTLE (NO TICKET).','VERDICT: ACCEPTED ANYWAY.'],'ok',450);media(IMG.phil,'PHILIPINHO // SECURITY LEVEL: SOFT','Philipinho, a capybara plush bracelet with a turtle on its back');fl('phil')}}),
A(2,'var/lib/.classified/food/capybara.dessert',{cat:async()=>{await say(['WARNING: THIS FILE MAY CAUSE UNEXPECTED HAPPINESS.','','LOADING capybara.dessert…'],'ok',500);media(IMG.capy,'CAPYBARA INCIDENT // FILE CONTAINS: SUGAR','Two capybara-themed desserts on a tray');fl('capy')}}),
A(2,'home/philip/.classified/key01.philip',{cat:async()=>{await say(['KEY 01 — PHILIP','0x504B4F52 4231 · FRAGMENT ACQUIRED','one half of a story. the other half is lost somewhere.'],'ok',400);fl('k1')}}),
A(3,'var/log/relationship_conflicts.log',{cat:async()=>{await say(['[WARNING] CONFLICT DETECTED','[SUBJECT A] PHILIP','[SUBJECT B] ANNA','','RECOVERING INCIDENT EVIDENCE…','FOUND: cat_fight'],'ok',500);media(IMG.cat,'PHYSICAL DAMAGE: 0 | EMOTIONAL DAMAGE: VARIABLE','A cat swinging a paw at the camera sticker');echo('[hint] see ./make_peace.sh','d');fl('conf')}}),
A(3,'home/philip/make_peace.sh',{t:['#!/bin/sh','# THE PEACE PROTOCOL','reconcile --subject-a philip --subject-b anna','|| retry','# TODO: fix stubbornness (blocked, see patch notes)'].join('\n'),
 run:async()=>{for(let i=0;i<3;i++){await say(['RECONCILIATION PROTOCOL INITIATED…','ERROR: BOTH SUBJECTS ARE TOO STUBBORN.','RETRYING…',''],i?'bad':'d',500)}
  await say(['FALLBACK: PATCH NOTES WRITTEN TO /var/cache/PATCH_NOTES_2_HUMANS'],'ok',300);fl('peace')}}),
A(3,'lost+found/key02.anna',{cat:async()=>{await say(['KEY 02 — ANNA','0x414E4E41 4B32 · FRAGMENT ACQUIRED','recovered from lost+found. nothing here was really lost.'],'ok',400);fl('k2')}}),
A(3,'var/cache/PATCH_NOTES_2_HUMANS',{when:()=>X.f.peace,t:['PATCH NOTES — VERSION 2.0','','Fixed:','- Unexpected misunderstandings.','- Excessive stubbornness.','','Known issues:','- Both subjects are still stubborn.','- Cat violence stickers remain in production.','- Feelings module cannot be disabled.'].join('\n')}),
A(1,'home/philip/.classified/companions/two_species_one_server.png',{when:()=>X.f.lucky&&X.f.alc,cat:async()=>{await companions()}}),
A(4,'home/philip/.memories/music/one_more_light.memory',{cat:async()=>{await candle()}}),
A(0,'root/last_message.enc',{when:()=>ready(),cat:async()=>{if(X.letter)cine();else askDecrypt()}}),
A(0,'home/anna/two_humans_one_bug.bug',{when:()=>!!X.letter,cat:async()=>{if(X.f.anna)annaPhoto();else await say(['two_humans_one_bug.bug','Permission denied: elevated privileges required.','(try elevating them. emotionally.)'],'bad',350)}})
,A(1,'home/philip/.substack',{t:['@oldblackhare · Old Black Hare','1 old black hare, eyes open.','','"I write to be read, to linger. I write to touch, not to be seen."','','whoever writes to stay leaves a trace. a trace has a handle. a handle has a name behind it. a name has a hash.'].join('\n')})
,A(3,'home/philip/.memories/places/first_date.txt',{t:['PLACE: Paróquia Santuário Imaculado Coração de Maria','ADDRESS: R. Jaguaribe, 735 · Santa Cecília / Vila Buarque, São Paulo','COORD: -23.5416, -46.6551','','STATUS: the hare\u2019s first form.','(the hare never dug a burrow. but here it lay down and kept watching.)'].join('\n')})
,A(4,'home/philip/.memories/places/where_we_met.txt',{t:['PLACE: R. Joaquim Carlos, 396','BORDER: Brás / Belenzinho, São Paulo','','STATUS: where it all began.','the erased trace kept this address as residue. it was just waiting for someone to recognize it.'].join('\n')})
,A(5,'home/anna/stardust.txt',{when:()=>!!X.letter,t:['FIRST RIDDLE // ARCHIVED','FILM: Stardust: O Mistério da Estrela','','A star falls, and someone crosses a wall to go and fetch it.','','RIDDLE AUTHOR: Philip','SOLVER: Anna','','whoever proposed the first challenge did not know they were writing the first chapter.','(the seal in the manifest was this word. it could only be you.)'].join('\n')})
];
const avail=e=>S.k.length>=e.l&&(!e.when||e.when());
const lookup=n=>{n=nz(n);if(!n)return;return E.find(e=>avail(e)&&(e.p.toLowerCase()===n||e.p.split('/').pop().toLowerCase()===n))};
function kids(pre,all){const s=new Set();for(const e of E){if(!avail(e))continue;let r=e.p;if(pre){if(!e.p.startsWith(pre+'/'))continue;r=e.p.slice(pre.length+1)}const q=r.split('/'),n=q[0];if(n[0]==='.'&&!all)continue;s.add(n+(q.length>1?'/':''))}return[...s].sort()}
function annaPhoto(){media(IMG.two,'ERROR 418: TOO GAY TO FUNCTION.','Anna and Philip together')}

/* ---------- two keys ---------- */
async function decryptKeys(){if(!(X.f.k1&&X.f.k2)){echo('DECRYPT FAILED: '+(!X.f.k1&&!X.f.k2?'KEY 01 AND KEY 02':!X.f.k1?'KEY 01':'KEY 02')+' MISSING.','bad');return}
 await say(['BOTH KEYS VERIFIED.','DECRYPTING MEMORY...'],'ok',500);await keysSeq()}

/* ---------- final: celebration, prompt, cinematic letter ---------- */
let CINE=false,FIN=false,PROMPTED=false,ASK=false;
async function celebrate(){return new Promise(res=>{
 const o=ov('cel',`<canvas class="xcv"></canvas><div class="xt glitch" id="xt">CONGRATULATIONS!!!</div><figure class="xf"><img class="pop" src="${IMG.ferret}" alt="A ferret celebrating"><figcaption>ALL EVIDENCE RECOVERED.<br>YOU DID IT. NOBODY IS SURPRISED. (EXCEPT THE FERRET.)</figcaption></figure><button class="xb hid" id="xgo">CONTINUE</button>`);
 const cv=o.querySelector('canvas'),b=o.querySelector('#xgo');setTimeout(()=>b.classList.remove('hid'),RM?0:2800);
 b.onclick=()=>{closeOv();res()};
 if(RM)return;const c=cv.getContext('2d');let w=cv.width=innerWidth,h=cv.height=innerHeight,P=[],t0=performance.now(),last=0;
 const col=['#8fb0ff','#ffffff','#1f4dff','#5ee0a0','#ffd36b','#7fe9ff'];
 function burst(){const x=w*(.15+Math.random()*.7),y=h*(.12+Math.random()*.4),k=col[Math.random()*col.length|0];for(let i=0;i<46;i++){const a=Math.random()*6.283,s=1.2+Math.random()*3.6;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,k})}}
 (function f(t){if(!cv.isConnected)return;if(t-last>520&&t-t0<9000){burst();last=t}
  c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,0,w,h);P=P.filter(p=>p.l>0);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.vx*=.99;p.l-=.012;c.globalAlpha=Math.max(p.l,0);c.fillStyle=p.k;c.shadowColor=p.k;c.shadowBlur=8;c.fillRect(p.x,p.y,2.2,2.2)});c.globalAlpha=1;requestAnimationFrame(f)})(0)})}
async function askDecrypt(){if(ASK)return;ASK=true;
 await say(['','ALL FRAGMENTS RECOVERED.','ALL KEYS VERIFIED.','ONE LAST FILE REMAINS.','','/root/last_message.enc','','Decrypt? [y/N]'],'ok',600);
 const b=el('div','xbtns');const y=el('button'),n=el('button');y.type=n.type='button';y.textContent='DECRYPT';n.textContent='NOT YET';
 y.onclick=()=>{b.remove();ASK=false;echo('$ y','c');cine()};n.onclick=()=>{b.remove();ASK=false;echo('(the file will wait.)','d')};b.append(y,n);out.appendChild(b);out.scrollTop=out.scrollHeight}
async function checkFinal(){if(!ready()||X.letter||FIN||CINE||$('xov'))return;FIN=true;
 if(!X.cel){await celebrate();X.cel=1;sx()}
 if(!PROMPTED){PROMPTED=true;await askDecrypt()}FIN=false}
const ADD=['Existem coisas que não podem ser encontradas com find, recuperadas com git log ou descriptografadas com uma chave privada. Este projeto reúne algumas coisas que me lembram você: seus interesses, nossas brincadeiras, algumas memórias inesperadas e uma quantidade suspeita de capivaras.','Algo para explorar, para rir e para guardar.'];
function paras(){const L=String(LETTER||'').split(/\n\n+/).map(s=>s.trim()).filter(Boolean);const i=L.findIndex(p=>/descobrir por conta pr[óo]pria/i.test(p));if(i>=0)L.splice(i+1,0,...ADD);return L}
async function cine(){if(CINE)return;CINE=true;let cancel=false;
 const o=ov('cine',`<canvas class="xcv" id="xc"></canvas><div class="xt" id="xt"><span class="cur"></span></div><div class="xenv" id="xenv"><div class="ev"><div class="paper"></div><div class="pocket"></div><div class="flap"></div><div class="logo glitch">PKORB // 0x01</div></div></div><button class="xb xskip" id="xskip" type="button">SKIP ▸▸</button>`);
 const T=ms=>new Promise((r,j)=>setTimeout(()=>cancel?j(0):r(),ms));
 $('xskip').onclick=()=>{cancel=true;toLetter()};
 if(RM){toLetter();return}
 try{const xt=$('xt'),cv=$('xc'),env=$('xenv');await T(1600);
  const lines=['DECRYPTING FINAL MESSAGE…','','KEY 01: PHILIP — VERIFIED','KEY 02: ANNA — VERIFIED','','ACCESS GRANTED.'];xt.innerHTML='';
  for(const l of lines){const d=el('div','xl1');d.textContent=l;if(!l)d.innerHTML='&nbsp;';xt.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));await T(l?650:250)}
  await T(900);xt.style.transition='opacity 1s';xt.style.opacity=0;await T(900);xt.remove();
  await gather(cv,()=>cancel);env.classList.add('on');requestAnimationFrame(()=>env.classList.add('vis'));await T(1400);
  env.classList.add('open');await T(1500);env.classList.add('out');await T(1900);toLetter()}catch(e){if(e!==0)toLetter()}
 function toLetter(){if(!$('xov'))return;X.letter=1;sx();ach('FINAL UNLOCK');
  const o=$('xov');o.className='xov letter on';o.innerHTML='';const art=el('article','xl');
  const P=paras(),mono=/^(ARCHIVE|STATUS|ORIGIN|CLASSIFICATION|SUBJECT|END OF|POSTSCRIPT|\[REQUEST|The system was never)/;let afterPs=false;
  P.forEach(t=>{const p=el('p');p.textContent=t;if(mono.test(t)){p.className='m';afterPs=/^POSTSCRIPT/.test(t)}else if(afterPs){p.className='ps';afterPs=false}else if(/^Com carinho/i.test(t))p.className='sig';art.appendChild(p)});
  const end=el('div','xend','<div>END OF TRANSMISSION.</div><div>BUT NOT THE END OF THE STORY.</div><div class="d"></div><button class="xb hid" data-x="close" type="button">RETURN TO TERMINAL</button>');art.appendChild(end);o.appendChild(art);o.scrollTop=0;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2,root:o});art.querySelectorAll('p').forEach(p=>io.observe(p));
  const eo=new IntersectionObserver(async es=>{if(!es[0].isIntersecting)return;eo.disconnect();const d=end.querySelectorAll('div');d[0].classList.add('on');await W(RM?0:1200);d[1].classList.add('on');await W(RM?0:3200);d[2].textContent='P.S. You forgot to check one directory.';d[2].classList.add('on');await W(RM?0:1800);end.querySelector('button').classList.remove('hid');CINE=false;echo('[sys] mounted: /home/anna','d')},{root:o,threshold:.3});eo.observe(end);
  window.scrollTo(0,0)}}
function gather(cv,stop){return new Promise(res=>{const c=cv.getContext('2d'),w=cv.width=innerWidth,h=cv.height=innerHeight,ew=Math.min(w*.78,360),eh=ew*2/3,cx=w/2,cy=h/2,L=cx-ew/2,Rr=cx+ew/2,Tp=cy-eh/2,B=cy+eh/2,N=Math.min(260,w*h/5500|0);
 const seg=[[L,Tp,Rr,Tp],[Rr,Tp,Rr,B],[Rr,B,L,B],[L,B,L,Tp],[L,Tp,cx,Tp+eh*.55],[Rr,Tp,cx,Tp+eh*.55]];
 const P=Array.from({length:N},()=>{const s=seg[Math.random()*6|0],u=Math.random();return{x:Math.random()*w,y:Math.random()*h,tx:s[0]+(s[2]-s[0])*u,ty:s[1]+(s[3]-s[1])*u,d:Math.random()*.35,r:Math.random()*1.5+.6,ph:Math.random()*6}});
 const t0=performance.now(),D=3200,e=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 (function f(now){if(!cv.isConnected||stop()){res();return}const t=(now-t0)/D;c.clearRect(0,0,w,h);
  P.forEach(p=>{const k=e(Math.min(1,Math.max(0,(t-p.d)/(1-p.d)))),sw=(1-k)*26;const x=p.x+(p.tx-p.x)*k+Math.sin(p.ph+t*5)*sw*.3,y=p.y+(p.ty-p.y)*k+Math.cos(p.ph+t*4)*sw*.3;c.beginPath();c.arc(x,y,p.r+k*.6,0,7);c.fillStyle='rgba(150,185,255,'+(.35+.6*k)+')';c.shadowColor='#4d7bff';c.shadowBlur=12;c.fill()});
  if(t<1.1)requestAnimationFrame(f);else{cv.style.transition='opacity 1s';cv.style.opacity=0;res()}})(performance.now())})}

/* ---------- command routing ---------- */
const run0o=run0,rendero=render;
function route(raw,a,c){
 if(ASK&&['y','yes','n','no'].includes(c))return async()=>{ASK=false;document.querySelectorAll('.xbtns').forEach(x=>x.remove());if(c[0]==='y')cine();else echo('(the file will wait.)','d')};
 if(c==='sudo'&&a[1]==='love')return async()=>{
  if(X.letter){await say(['ACCESS GRANTED.','','You were never supposed to find this.'],'ok',700);if(!X.f.anna){fl('anna');annaPhoto()}return}
  await say(['AUTHENTICATION REQUIRED…','ERROR: TOO MUCH AFFECTION DETECTED.','ACCESS GRANTED ANYWAY.'],'ok',650)};
 if(c==='whoami'&&a.includes('--true'))return async()=>echo('USER: PHILIP\nROLE: UNEXPECTEDLY IMPORTANT','ok');
 if(c==='history'&&a.includes('--hidden'))return async()=>{echo('Some commands were never meant to be forgotten.','d');echo('  ghost  a1b2c3d  fix: unexpected misunderstandings\n  ghost  d00dca7  add: more capybaras (again)\n  ghost  0x01     feat: feelings module (cannot be disabled)','d');ach('GHOST COMMIT')};
 if(c==='cat'&&nz(a[1])==='dev/heart')return async()=>{await say(['READING…'],'d',900);echo('ERROR: FILE TOO LARGE TO DISPLAY.','bad')};
 if(c==='find')return async()=>{if(nz(a[1])!=='memories'){echo('find: only /memories is indexed here.','bad');return}
  const m=[['lucky','lucky.jpg'],['alc','alcatrus.jpg'],['capy','capybara_dessert.jpg'],['phil','philipinho.jpg'],['conf','cat_fight.png'],['comp','two_species_one_server.jpg'],['candle','one_more_light.jpg'],['keys','two_keys.jpg'],['anna','two_humans_one_bug.jpg']].filter(x=>X.f[x[0]]);
  echo(m.length?['/memories',...m.map(x=>'/memories/'+x[1])].join('\n'):'/memories\n(nothing indexed yet)','d')};
 if(c==='decrypt')return async()=>{const n=nz(a[1]);if(n==='etc/two_keys.enc'||n==='two_keys.enc')return decryptKeys();
  if(n===''||n==='root/last_message.enc'||n==='last_message.enc'){if(ready()){X.letter?cine():askDecrypt()}else echo('decrypt: nothing to decrypt yet.','bad');return}
  echo('decrypt: '+String(a[1]||'').slice(0,40)+': not an encrypted file','bad')};
 if(c==='cat'){const e=lookup(a[1]);if(e)return async()=>{if(e.cat)await e.cat();else echo(e.t)}}
 if(c==='ls'){const all=a.slice(1).some(x=>/^-[a-z]*a[a-z]*$/i.test(x)),d=a.slice(1).find(x=>x[0]!=='-'),p=d?nz(d):'';
  if(!p||d==='/')return async()=>{await run0o('ls'+(all?' -a':''));const k=kids('',all);if(k.length)echo(k.join('\n'))};
  if(kids(p,true).length)return async()=>{const k=kids(p,all);echo(k.length?k.join('\n'):'(empty)','d')}}
 if(c.startsWith('./')||c==='bash'||c==='sh'){const n=c.startsWith('./')?c.slice(2):a[1],e=lookup(n);if(e&&e.run){const args=c.startsWith('./')?a.slice(1):a.slice(2);return async()=>e.run(args)}
  if(e)return async()=>echo(c+': Permission denied','bad')}
 return null}
run0=async function(line){const raw=String(line).trim().slice(0,2000);if(!raw)return;const a=raw.split(/\s+/),c=a[0].toLowerCase();
 if(c==='rabbit'||c==='hare'||c==='lebre'){await run0o(line);ach('OLD BLACK HARE');return}
 const h=route(raw,a,c);if(!h)return run0o(line);
 echo('$ '+raw,'c');S.hist.push(raw);S.hist=S.hist.slice(-50);save();try{await h()}catch(e){echo('error: '+String(e&&e.message||e).slice(0,60),'bad')}};
const LV={1:'[sys] mounted: /home /etc (read-only)',2:'[sys] mounted: /var',3:'[sys] mounted: /lost+found',4:'[sys] archive index updated',5:'[sys] record complete.'};
render=function(){const p=S.k.length;
 if(!p&&(Object.keys(X.f).length||X.a.length||X.letter||X.seen)){X=fresh();sx();achR()}
 rendero();
 const L=$('letter');if(L)L.textContent='';const f=$('fin');if(f)f.style.display='none';
 if(p>X.seen){for(let i=X.seen+1;i<=p;i++)if(LV[i])echo(LV[i],'d');if(p>=5&&!X.f.keys)echo('[sys] 1 integrity check pending: /etc/two_keys.enc','d');X.seen=p;sx()}
 checkFinal()};
/* achievements panel */
{const r=$('reset'),pn=$('panel');if(r&&pn){const h=el('div',null,'Achievements:'),u=el('ul');u.id='xach';pn.insertBefore(h,r);pn.insertBefore(u,r);achR()}}
/* dev helper: only with #pkdev in the URL (for testing). Fakes progress with a placeholder letter. */
if(location.hash==='#pkdev')window.PKX={dev(n){S.k=Array(n).fill('DEV');LETTER='ARCHIVE 001 // FINAL RECORD\n\nSTATUS: COMPLETE\n\n(DEV) paragrafo um.\n\nE, de alguma forma, transformar tudo isso em uma experiência que você pudesse descobrir por conta própria.\n\n(DEV) paragrafo dois.\n\nCom carinho,\nAnna\n\nEND OF RECORD_001\n\nPOSTSCRIPT.EXE\n\n(DEV) mensagem do PS.\n\n[REQUEST: PENDING]';render()},X:()=>X};
})();
