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
{t:'01 // The Missing Header',o:'The header of ARCHIVE 001 is gone, but the bytes are still there. Recover what they hold. Submit as PKORB{...}.',h:'Nem todo dado "sem sentido" é aleatório. Você já sabe como uma resposta válida começa.'},
{t:'02 // The Hare Protocol',o:'A partial packet capture survived. Two nodes spoke that night. Recover what the author\u2019s node sent. (Ocultos também são arquivos: tente ls -a.)',h:'Os nós são nomeados pelos 16 primeiros bits do SHA-256 de um handle. Um desses handles você conhece muito bem, e o terminal sabe calcular sha256. O outro lado é o autor. Depois: ordene por número de sequência, retransmissões não duplicam dados, e há mais de uma camada de embrulho.'},
{t:'03 // Hurried Keys',o:'The author\u2019s node left a public key and one message. Read it, then go where it points.',h:'Pergunte-se como os dois primos foram escolhidos, e não apenas quão grandes eles são. Quando ler a mensagem, lembre que ela aponta para um lugar real: leve o que ela diz até um mapa.'},
{t:'04 // Three Clocks',o:'Three logs, three conventions, one author. Rebuild what the author wrote, in the order it was written.',h:'Compare os bytes do identificador, não a aparência. Todo relógio precisa ser levado à mesma referência e algum deles está errado. Quando a frase fizer sentido, você vai reconhecer o lugar.'},
{t:'05 // The Human Behind the System',o:'Who created ARCHIVE 001, and for whom? Follow the manifest\u2019s response format.',h:'A assinatura usa como chave o id do autor, o mesmo que você já encontrou. O destinatário não é um nome de lista: é uma lembrança que só ele guarda, ligada ao primeiro enigma que ele criou. A prova é cara de calcular de propósito, então calcule só o palpite que você já tem.'}];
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
async function run0(line){
 line=line.trim().slice(0,200);if(!line)return;
 echo('$ '+line,'c');S.hist.push(line);S.hist=S.hist.slice(-50);save();
 const a=line.split(/\s+/),c=a[0].toLowerCase(),er=m=>echo(m,'bad');
 const rd=n=>{const k=find(n);if(!k)er(c+': '+String(n||'').slice(0,40)+': No such file or directory');return k};
 switch(c){
 case'help':echo(['ls [-a] [dir]     list files','cat <file>         read a file','head|tail [-n N] <file>','wc <file>          lines, words, bytes','file <file>        guess the file type','grep [-i] [-v] <term> <file>   (literal match, byte-exact)','sha256 <text>      SHA-256 of the exact text','get <file>         download a file to work on it elsewhere','history  clear  status','','Everything else you will have to bring yourself.'].join('\n'),'d');break;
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
 case'sha256':{if(!a[1]){er('usage: sha256 <text>');break}echo(await sha(line.slice(line.indexOf(a[1]))),'ok');break}
 case'get':{const k=rd(a[1]);if(!k)break;const u=URL.createObjectURL(new Blob([FS[k].t],{type:'text/plain'})),e=document.createElement('a');e.href=u;e.download=k.split('/').pop();document.body.appendChild(e);e.click();e.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);echo('saved '+k,'ok');break}
 case'history':echo(S.hist.map((x,i)=>(i+1)+'  '+x).join('\n'),'d');break;
 case'clear':out.textContent='';break;
 case'status':echo('phase '+Math.min(S.k.length+1,5)+'/5 \u00b7 hints '+S.h.reduce((x,y)=>x+y,0),'d');break;
 case'uname':echo('Linux archive001 6.6.0-lebre #1 SMP PKORB x86_64 GNU/Linux','d');break;
 case'whoami':echo('guest. the archive remembers a different name: one that writes to be read, to linger.','d');break;
 case'rabbit':case'lebre':case'coelho':echo((c==='coelho'||c==='rabbit'?'coelho? aqui so existe lebre.\n':'')+'   /|   |\\\n   ||   ||\n   \\\\_o_//\n   ( oo )   lebre. nao coelho.\n   /|  |\\\n  nasceu de olhos abertos. ja sai correndo.','d');break;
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
