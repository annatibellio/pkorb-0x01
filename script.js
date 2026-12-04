'use strict';
const KEY='pkorb0x01_v4',ITER=200000;
const $=id=>document.getElementById(id),out=$('out');
const norm=s=>String(s).replace(/\s+/g,'').toUpperCase();
const b2u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function unlock(i,ans){
 const k0=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(ans)),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b2u(B[i].s),iterations:ITER,hash:'SHA-256'},k0,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b2u(B[i].i)},k,b2u(B[i].c))))}
const PH=[
{t:'01 // The Missing Header',o:'The header of ARCHIVE 001 is gone, but the bytes are still there. Recover what they hold. Submit as PKORB{...}.',h:'1) cat evidence/header.bin e copie só a coluna hex. 2) Toda flag começa com PKORB{ : faça xor dos primeiros bytes com esse texto (ex.: xor 2f71de903d41 PKORB{). 3) O resultado se repete: é a chave, em bytes. 4) Aplique no arquivo todo: xor <hex-completo> 0x<chave>.'},
{t:'02 // The Hare Protocol',o:'A partial packet capture survived. Two nodes spoke that night. Recover what the author\u2019s node sent. (Hidden files are files too: try ls -a.)',h:'1) cat protocol/capture.txt. 2) Separe por IP de origem; só linhas PSH,ACK com len>0. 3) Ordene pelo seq e ignore seq repetido (retransmissão). 4) Junte o hex de cada fluxo e use unhex: sai Base64. 5) Um fluxo é isca (b64d mostra texto). O outro começa com H4sI: use gunzip.'},
{t:'03 // Hurried Keys',o:'The author’s node left a public key and one message. It carries a place. Places are kept in ~/.memories.',h:'1) Leia n, e e c nos arquivos. 2) rsadec 0x<n> 65537 0x<c> fatora e decifra. 3) A mensagem traz a flag e uma coordenada: anote-a. 4) Confirme o lugar em home/philip/.memories/places (ls -a home/philip primeiro).'},
{t:'04 // Three Clocks',o:'Three logs, three conventions, one author. Rebuild what the author wrote, in the order it was written. The erased trace holds an address: confirm it in ~/.memories/places too.',h:'1) Use grep 7F3A arquivo: só o id ASCII verdadeiro casa (ids com letra de outro alfabeto são falsos; confira com hex). 2) Converta cada horário para UTC (auth.log: UTC-3; gateway: ms e 252 s adiantado; audit: fuso na própria linha) com ts. 3) Ordene pelo horário real e junte os frag= com unhex. 4) O id 7F3A-NULL deixou um resíduo: unhex.'},
{t:'05 // The Human Behind the System',o:'Who created ARCHIVE 001, and for whom? Follow the manifest’s response format: it also asks for the two places you found.',h:'1) cat final/manifest.txt. 2) Assinatura: b64d e depois xor <hex> 7F3A. 3) Destinatário: chain <salt> 4096 final/names.txt <digest>. 4) place.A = rua da coordenada (fase 3), place.B = rua do endereço apagado (fase 4), ambas conferidas nos arquivos de places. 5) Formato: PKORB{CRIADOR_DESTINATARIO_A_B}, tudo em maiúsculas, sem espaços.'}];
const STAT=['ABANDONED','HEADER RECOVERED','STREAM REASSEMBLED','KEY BROKEN','TIMELINE RECONSTRUCTED','RECORD COMPLETE'];
function load(){try{const o=JSON.parse(localStorage.getItem(KEY));
 if(o&&o.v===3&&Array.isArray(o.k)&&o.k.length<=5&&o.k.every(x=>typeof x==='string'&&x.length<120)&&Array.isArray(o.h)&&o.h.length===5)
 return{v:3,k:o.k,h:o.h.map(n=>n?1:0),hist:(Array.isArray(o.hist)?o.hist:[]).filter(x=>typeof x==='string').map(x=>x.slice(0,200)).slice(-50)}}catch(e){}
 return{v:3,k:[],h:[0,0,0,0,0],hist:[]}}
let S=load(),FS=Object.assign({},PUB),LETTER='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function echo(s,c){String(s).split('\n').forEach(l=>{const d=document.createElement('div');d.textContent=l;if(c)d.className=c;out.appendChild(d)});
 while(out.childNodes.length>600)out.removeChild(out.firstChild);out.scrollTop=out.scrollHeight}
async function restore(){const ok=[];
 for(let i=0;i<S.k.length;i++){try{const r=await unlock(i,S.k[i]);Object.assign(FS,r.files||{});if(r.letter)LETTER=r.letter;ok.push(S.k[i])}catch(e){break}}
 S.k=ok;save()}
function render(){const p=S.k.length;
 $('st').textContent='ARCHIVE 001 \u00b7 STATUS: '+STAT[p];
 const ch=$('chips');ch.textContent='';
 for(let i=0;i<5;i++){const s=document.createElement('span');s.className='chip'+(i<p?' done':i===p?' on':'');s.textContent='0'+(i+1);ch.appendChild(s)}
 const ev=$('ev');ev.textContent='';
 if(!p){const l=document.createElement('li');l.textContent='(none yet)';ev.appendChild(l)}
 S.k.forEach(x=>{const l=document.createElement('li');l.textContent=x;ev.appendChild(l)});
 $('fr').textContent='';
 const hi=$('hi');hi.textContent='';(S.hist.length?S.hist.slice(-6):['(none yet)']).forEach(x=>{const l=document.createElement('li');l.textContent=x;hi.appendChild(l)});
 const done=p>=5;$('mission').style.display=done?'none':'';$('fin').style.display=done?'block':'none';
 if(done){const L=$('letter');if(!L.childNodes.length)LETTER.split(/\n\n+/).forEach((t,i)=>{const q=document.createElement('p');q.textContent=t;q.style.animationDelay=Math.min(i*0.7,20)+'s';L.appendChild(q)});return}
 const P=PH[p];$('mt').textContent=P.t;$('mo').textContent=P.o;
 const n=S.h[p];$('hb').textContent='Hint ('+n+'/1)';$('hb').disabled=n>=1;
 $('hints').textContent=n?'[1] '+P.h:''}
const vis=all=>Object.keys(FS).filter(k=>all||!k.split('/').pop().startsWith('.')).sort();
const find=a=>{a=String(a||'').replace(/^\.?\/+/,'').toLowerCase();return vis(1).find(k=>k===a||k.split('/').pop()===a)};
const desc=t=>/[^\x00-\x7f]/.test(t)?'UTF-8 Unicode text':'ASCII text';
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function run(l){await run0(l);render()}

const hexBytes=h=>{
 const v=String(h||'').replace(/0x/gi,'').replace(/[\s:,-]/g,'');
 if(!v||v.length%2||!/^[0-9a-f]+$/i.test(v))throw Error('hex inválido: use pares de dígitos 0-9a-f');
 return Uint8Array.from(v.match(/../g),x=>parseInt(x,16));
};
const toHex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const utf8=b=>new TextDecoder('utf-8',{fatal:false}).decode(b);
const txt=b=>{const t=utf8(b);return /[\uFFFD\x00-\x08\x0e-\x1f]/.test(t)?'(bytes, não é texto legível: use o HEX)':t};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function isqrt(n){if(n<0n)throw Error('raiz de número negativo');if(n<2n)return n;let x=n,y=(x+1n)>>1n;while(y<x){x=y;y=(x+n/x)>>1n}return x}
function modpow(b,e,m){let r=1n;b%=m;while(e>0n){if(e&1n)r=r*b%m;b=b*b%m;e>>=1n}return r}
function egcd(a,b){if(!b)return[a,1n,0n];const[g,x,y]=egcd(b,a%b);return[g,y,x-(a/b)*y]}
function invmod(a,m){const[g,x]=egcd((a%m+m)%m,m);if(g!==1n)throw Error('inverso modular não existe');return(x%m+m)%m}
function fermatFactor(n){
 if(n<4n)throw Error('n deve ser >= 4');
 let a=isqrt(n);if(a*a<n)a++;
 for(let i=0n;i<2000000n;i++){const x=a*a-n,b=isqrt(x);if(b*b===x){const p=a-b,q=a+b;if(p>1n&&q>1n&&p*q===n)return[p,q];}a++}
 throw Error('Fermat não encontrou fatores em 2.000.000 iterações; p e q podem não ser próximos');
}
async function pbkdf2Hex(pass,salt,it=200000){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:it,hash:'SHA-256'},key,256);
 return toHex(new Uint8Array(bits));
}

async function run0(line){
 line=line.trim().slice(0,200);if(!line)return;
 echo('$ '+line,'c');S.hist.push(line);S.hist=S.hist.slice(-50);save();
 const a=line.split(/\s+/),c=a[0].toLowerCase(),er=m=>echo(m,'bad');
 const rd=n=>{const k=find(n);if(!k)er(c+': '+String(n||'').slice(0,40)+': No such file or directory');return k};
 switch(c){
 case'help':echo(['FILES','  ls [-a] [dir]       lista arquivos (inclui ocultos com -a)','  cat <file>          mostra um arquivo','  head|tail [-n N] <file>','  wc <file>           linhas, palavras e bytes','  file <file>         identifica o tipo','  grep [-i] [-v] <term> <file>','  get <file>          baixa uma cópia no navegador','','CRYPTO / FORENSICS (tudo local no navegador)','  xor <hex> <key>     XOR com chave repetida (texto, ou bytes: 0x7F3A...)','  unhex <hex>         converte hexadecimal em texto UTF-8','  b64d <base64>       decodifica Base64 (mostra HEX e TEXT)','  gunzip <base64>     descomprime um gzip em Base64','  hex <texto>         mostra os bytes reais de um texto','  chain <salt> <n> <palavra|arquivo> [digest]   hash repetido (varre listas)','  fermat <n>          fatora n quando p e q são próximos','  rsadec <n> <e> <c>  decifra RSA após fatorar n por Fermat','  ts <unix|ISO>       converte timestamp para UTC legível','  kdf <pass> <salt> [iter]  PBKDF2-SHA256 (padrão: 200000)','  selftest             testa as ferramentas criptográficas no navegador','  sha256 <text>       SHA-256 do texto exato','','SYSTEM','  history  clear  status  help','','Dica: rode help e siga uma transformação por vez. Nenhuma ferramenta depende de Python.'].join('\n'),'d');break;
 case'ls':{let l=vis(a.includes('-a'));const d=a.slice(1).find(x=>x[0]!=='-');
  if(d&&d!=='.'){const q=d.replace(/^\.?\/+|\/+$/g,'').toLowerCase();l=l.filter(k=>k.startsWith(q+'/'));if(!l.length){er('ls: cannot access \''+d.slice(0,40)+'\': No such directory');break}}
  echo(l.join('\n'));break}
 case'cat':{const k=rd(a[1]);if(k)echo(FS[k].t);break}
 case'head':case'tail':{let n=10,f=a[1];if(a[1]==='-n'){n=parseInt(a[2],10)||10;f=a[3]}const k=rd(f);if(!k)break;const L=FS[k].t.split('\n');echo((c==='head'?L.slice(0,n):L.slice(-n)).join('\n'));break}
 case'wc':{const k=rd(a[1]);if(!k)break;const t=FS[k].t;echo(t.split('\n').length+' '+t.split(/\s+/).filter(Boolean).length+' '+new TextEncoder().encode(t).length+' '+k);break}
 case'file':{const k=rd(a[1]);if(k)echo(k+': '+desc(FS[k].t));break}
 case'grep':{const o=a.slice(1).filter(x=>/^-[iv]+$/.test(x)).join('');const r=a.slice(1).filter(x=>!/^-[iv]+$/.test(x));
  if(r.length<2){er('usage: grep [-i] [-v] <term> <file>');break}const k=rd(r[1]);if(!k)break;
  const ci=o.includes('i'),inv=o.includes('v'),t=ci?r[0].toLowerCase():r[0];
  const m=FS[k].t.split('\n').filter(l=>(ci?l.toLowerCase():l).includes(t)!==inv);echo(m.length?m.join('\n'):'(no matches)',m.length?'':'d');break}

 case'xor':{try{if(a.length<3)throw Error('uso: xor <hex|arquivo> <chave | 0xHEX>');
  const last=a[a.length-1];let src=a[1],kk=a.slice(2);
  if(a.length>3&&/^0x[0-9a-f]+$/i.test(last)){src=a.slice(1,-1).join(' ');kk=[last]}
  const f=find(src);let bytes;
  if(f){const hx=[...String(FS[f].t).matchAll(/^[0-9a-f]{8}\s+((?:[0-9a-f]{2}\s+)*[0-9a-f]{2})\s+\|/gim)].map(m=>m[1]).join(' ');if(!hx)throw Error('esse arquivo não tem um dump hex');bytes=hexBytes(hx)}else bytes=hexBytes(src);
  const key=/^0x/i.test(kk[0])?hexBytes(kk[0]):new TextEncoder().encode(kk.join(' '));if(!key.length)throw Error('chave vazia');
  const outb=bytes.map((v,i)=>v^key[i%key.length]);echo('HEX: '+toHex(outb)+'\nTEXT: '+txt(outb),'ok')}catch(e){er('xor: '+e.message)}break}
 case'unhex':{try{if(!a[1])throw Error('uso: unhex <hex>');const b=hexBytes(a.slice(1).join(' '));echo(utf8(b),'ok')}catch(e){er('unhex: '+e.message)}break}
 case'b64d':{try{if(!a[1])throw Error('uso: b64d <base64>');const raw=atob(a.slice(1).join(' '));const b=Uint8Array.from(raw,c=>c.charCodeAt(0));echo('HEX: '+toHex(b)+'\nTEXT: '+txt(b),'ok')}catch(e){er('b64d: Base64 inválido ou incompleto')}break}
 case'fermat':{try{if(!a[1])throw Error('uso: fermat <n>');const n=BigInt(a[1]),[p,q]=fermatFactor(n);echo('p = '+p+'\nq = '+q,'ok')}catch(e){er('fermat: '+e.message)}break}
 case'rsadec':{try{if(a.length<4)throw Error('uso: rsadec <n> <e> <c>');const n=BigInt(a[1]),e=BigInt(a[2]),c=BigInt(a[3]),[p,q]=fermatFactor(n),phi=(p-1n)*(q-1n),d=invmod(e,phi),m=modpow(c,d,n);let h=m.toString(16);if(h.length%2)h='0'+h;const b=hexBytes(h);echo('p = '+p+'\nq = '+q+'\nd = '+d+'\nHEX: '+toHex(b)+'\nTEXT: '+txt(b),'ok')}catch(e){er('rsadec: '+e.message)}break}
 case'ts':{try{if(!a[1])throw Error('uso: ts <unix-seconds|unix-ms|ISO-8601>');const v=a[1],n=/^-?\d+(\.\d+)?$/.test(v)?Number(v)*(Math.abs(Number(v))<1e12?1000:1):Date.parse(v);if(!Number.isFinite(n))throw Error('timestamp inválido');const d=new Date(n);echo('UTC: '+d.toISOString()+'\nUNIX seconds: '+Math.floor(n/1000)+'\nUNIX milliseconds: '+Math.trunc(n),'ok')}catch(e){er('ts: '+e.message)}break}
 case'gunzip':{try{if(!a[1])throw Error('uso: gunzip <base64 do gzip>');const raw=atob(a.slice(1).join(''));const b=Uint8Array.from(raw,c=>c.charCodeAt(0));if(b[0]!==0x1f||b[1]!==0x8b)throw Error('não é gzip (um gzip em base64 começa com H4sI)');const r=new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')));echo(utf8(new Uint8Array(await r.arrayBuffer())),'ok')}catch(e){er('gunzip: '+e.message)}break}
 case'hex':{if(!a[1]){er('uso: hex <texto>');break}echo(toHex(new TextEncoder().encode(line.slice(line.indexOf(a[1])))),'ok');break}
 case'chain':{try{if(a.length<4)throw Error('uso: chain <salt-hex> <rodadas> <palavra|arquivo> [digest]');const salt=hexBytes(a[1]),n=Number(a[2]);if(!Number.isInteger(n)||n<1||n>20000)throw Error('rodadas: 1 a 20000');const f=find(a[3]);const words=f?String(FS[f].t).split(/\s+/).filter(Boolean).slice(0,400):[a[3]];const tgt=(a[4]||'').toLowerCase();if(f&&!tgt)throw Error('para varrer um arquivo, informe o digest alvo');
  const H=async u=>new Uint8Array(await crypto.subtle.digest('SHA-256',u));let hit=0;
  for(const w of words){const wb=new TextEncoder().encode(w);let d=await H(Uint8Array.from([...salt,...wb]));for(let i=1;i<n;i++)d=await H(d);const h=toHex(d);if(!f){echo(h,'ok');hit=1}else if(h===tgt){echo('MATCH: '+w,'ok');hit=1}}
  if(!hit)echo('nenhum candidato bate com o digest.','bad')}catch(e){er('chain: '+e.message)}break}
 case'kdf':{try{if(a.length<3)throw Error('uso: kdf <senha> <salt> [iterações]');const it=a[3]?Number(a[3]):200000;if(!Number.isInteger(it)||it<1||it>2000000)throw Error('iterações devem estar entre 1 e 2000000');echo(await pbkdf2Hex(a[1],a[2],it),'ok')}catch(e){er('kdf: '+e.message)}break}
 case'selftest':{try{
  const p='PKORB{HARE}',key=new TextEncoder().encode('hare'),pb=new TextEncoder().encode(p),enc=pb.map((v,i)=>v^key[i%key.length]),dec=enc.map((v,i)=>v^key[i%key.length]);
  const checks=[
   ['unhex',utf8(hexBytes('504b4f52427b484152457d'))===p],
   ['b64d',utf8(Uint8Array.from(atob('UEtPUkJ7SEFSRX0='),c=>c.charCodeAt(0)))===p],
   ['xor',utf8(dec)===p],
   ['fermat',fermatFactor(323n).join(',')==='17,19'],
   ['RSA',(()=>{const [f1,f2]=fermatFactor(323n),phi=(f1-1n)*(f2-1n),d=invmod(5n,phi);return modpow(12n,d,323n)===65n})()],
   ['ts',new Date(1733338800*1000).toISOString()==='2024-12-04T19:00:00.000Z'],
   ['kdf',(await pbkdf2Hex('anna','salt',1000))==='e650008e6710d8555224269ea5b64b1c64ca764cc5487e179bac2e0ac9659ee6']
  ];
  echo(checks.map(([n,ok])=>(ok?'[PASS] ':'[FAIL] ')+n).join('\n'),'ok');
  echo(checks.every(x=>x[1])?'ALL BROWSER CRYPTO TESTS PASSED.':'ONE OR MORE TESTS FAILED.','d');
 }catch(e){er('selftest: '+e.message)}break}
 case'sha256':{if(!a[1]){er('usage: sha256 <text>');break}echo(await sha(line.slice(line.indexOf(a[1]))),'ok');break}
 case'get':{const k=rd(a[1]);if(!k)break;const u=URL.createObjectURL(new Blob([FS[k].t],{type:'text/plain'})),e=document.createElement('a');e.href=u;e.download=k.split('/').pop();document.body.appendChild(e);e.click();e.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);echo('saved '+k,'ok');break}
 case'history':echo(S.hist.map((x,i)=>(i+1)+'  '+x).join('\n'),'d');break;
 case'clear':out.textContent='';break;
 case'status':echo('phase '+Math.min(S.k.length+1,5)+'/5 \u00b7 hints '+S.h.reduce((x,y)=>x+y,0),'d');break;
 case'uname':echo('Linux archive001 6.6.0-hare #1 SMP PKORB x86_64 GNU/Linux','d');break;
 case'whoami':echo('guest. the archive remembers a different name: one that writes to be read, to linger.','d');break;
 case'rabbit':case'hare':case'lebre':echo((c==='rabbit'?'rabbit? only hares here.\n':'')+'   /|   |\\\n   ||   ||\n   \\\\_o_//\n   ( oo )   hare. not rabbit.\n   /|  |\\\n  born eyes open. already running.','d');break;
 case'sudo':echo('guest is not in the sudoers file. This incident will be reported to the hare.','d');break;
 default:er(c.slice(0,30)+': command not found. Type "help".')}}
let busy=false;
$('cf').addEventListener('submit',e=>{e.preventDefault();const i=$('ci'),v=i.value;i.value='';run(v)});
$('hb').addEventListener('click',()=>{const p=S.k.length;if(p<5&&!S.h[p]){S.h[p]=1;save();render()}});
$('af').addEventListener('submit',async e=>{e.preventDefault();if(busy)return;const i=$('ai'),v=i.value;i.value='';
 if(!v.trim()){echo('ANSWER: empty input.','bad');return}
 const p=S.k.length;if(p>=5)return;busy=true;echo('verifying...','d');
 try{const r=await unlock(p,v);Object.assign(FS,r.files||{});if(r.letter)LETTER=r.letter;S.k.push(norm(v));save();echo('ACCESS GRANTED\n'+r.ex,'ok');render();if(S.k.length>=5)$('fin').scrollIntoView({behavior:'smooth'})}
 catch(err){echo(window.crypto&&crypto.subtle?'ANSWER REJECTED.':'ERROR: Web Crypto unavailable. Open this page over HTTPS or localhost.','bad')}
 busy=false});
$('reset').addEventListener('click',()=>{if(!confirm('Erase all progress?'))return;
 try{localStorage.removeItem(KEY)}catch(e){}location.reload()});
(async()=>{try{await restore()}catch(e){S.k=[]}echo('ARCHIVE 001 :: session opened','ok');echo('Type "ls" to see the evidence. Type "help" for tools.','d');render()})();
