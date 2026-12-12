/* ===== PROJETOS =====
Preencha só com trabalhos reais. Campos vazios ("") aparecem como "A preencher".
video: link de embed (ex.: https://www.youtube.com/embed/ID) ou arquivo .mp4 público (reproduzido direto no site). capa e galeria: caminhos de imagem. creditos: texto livre. */
const PROJETOS=[
{cliente:"Retox",categoria:"Produção audiovisual",descricao:"Produção audiovisual para a Retox.",capa:"https://vhf67v7czaly1alc.public.blob.vercel-storage.com/video1.jpg",apresentacao:"",contexto:"",objetivo:"",conceito:"",processo:"",participacao:"",video:"https://vhf67v7czaly1alc.public.blob.vercel-storage.com/video1.mp4",galeria:[],creditos:""},
{cliente:"Retox",categoria:"Produção audiovisual",descricao:"Produção audiovisual para a Retox.",capa:"https://vhf67v7czaly1alc.public.blob.vercel-storage.com/video2.jpg",apresentacao:"",contexto:"",objetivo:"",conceito:"",processo:"",participacao:"",video:"https://vhf67v7czaly1alc.public.blob.vercel-storage.com/video2.mp4",galeria:[],creditos:""},
{cliente:"Retox",categoria:"Produção audiovisual",descricao:"Produção audiovisual para a Retox.",capa:"https://vhf67v7czaly1alc.public.blob.vercel-storage.com/video3.jpg",apresentacao:"",contexto:"",objetivo:"",conceito:"",processo:"",participacao:"",video:"https://vhf67v7czaly1alc.public.blob.vercel-storage.com/Video3.mp4",galeria:[],creditos:""}
];
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),pad=n=>String(n+1).padStart(2,'0');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let LANG='pt';
const D={pt:{cli:'Cliente a definir',cat:'Categoria',desc:'Breve descrição do trabalho.',ver:'Ver projeto',todo:'A preencher.',back:'Voltar aos projetos',proj:'Projeto',next:'Próximo projeto',cover:'Capa do projeto',vid:'Vídeo principal',img:'Imagem',
 s:['O cliente','Contexto','Objetivo da produção','Conceito criativo','Processo de produção','Minha participação','Galeria','Créditos']},
 en:{cli:'Client to be defined',cat:'Category',desc:'Short project description.',ver:'View project',todo:'To be filled in.',back:'Back to projects',proj:'Project',next:'Next project',cover:'Project cover',vid:'Main video',img:'Image',
 s:['The client','Context','Production goal','Creative concept','Production process','My role','Gallery','Credits']}};
const t=()=>D[LANG],val=(v,a)=>v?esc(v):a;
const thumb=$('#thumb'),T0=document.title;

function renderList(){
 $('#plist').innerHTML=PROJETOS.map((p,i)=>`<a class="row ${p.cliente?'':'empty'}" href="#/case/${i+1}" data-i="${i}"><span class="n">${pad(i)}</span><span class="c">${val(p.cliente,t().cli)}</span><span class="k">${val(p.categoria,t().cat)}</span><span class="d">${val(p.descricao,t().desc)}</span><span class="go">${t().ver}</span></a>`).join('');
 $$('.row').forEach(r=>{const p=PROJETOS[r.dataset.i];
  r.addEventListener('mouseenter',()=>{thumb.style.backgroundImage=p.capa?`url("${p.capa}")`:'';thumb.textContent=p.capa?'':t().cover;thumb.classList.add('on')});
  r.addEventListener('mouseleave',()=>thumb.classList.remove('on'));
  r.addEventListener('mousemove',e=>{thumb.style.left=Math.min(e.clientX+24,innerWidth-320)+'px';thumb.style.top=(e.clientY-90)+'px'})});
}
function renderCase(i){
 const p=PROJETOS[i],n=(i+1)%PROJETOS.length,q=PROJETOS[n],S=t().s,mp=/\.mp4(\?|$)/i.test(p.video||'');
 const b=(h,v)=>v?`<div class="blk rv"><h3>${h}</h3><p>${esc(v)}</p></div>`:'';
 const g=p.galeria.map(x=>`<div><img src="${esc(x)}" alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" decoding="async"></div>`);
 const vidBox=mp?` style="aspect-ratio:9/16;max-width:min(420px,100%);margin:0 auto"`:'';
 const player=!p.video?t().vid:mp?`<video src="${esc(p.video)}" controls playsinline preload="metadata" aria-label="${t().vid}" style="width:100%;height:100%;object-fit:contain;background:#000"></video>`:`<iframe src="${esc(p.video)}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${t().vid}"></iframe>`;
 $('#case').innerHTML=`<a class="back" href="#projetos">${t().back}</a><h1 class="serif">${val(p.cliente,t().cli)}</h1>
<div class="meta"><span>${t().proj} ${pad(i)}</span><span>${val(p.categoria,t().cat)}</span></div>
<div class="vid rv"${vidBox}>${player}</div>
${b(S[0],p.apresentacao)}${b(S[1],p.contexto)}${b(S[2],p.objetivo)}${b(S[3],p.conceito)}${b(S[4],p.processo)}${b(S[5],p.participacao)}
${g.length?`<div class="blk rv"><h3>${S[6]}</h3><div class="gal">${g.join('')}</div></div>`:''}${b(S[7],p.creditos)}
<a class="next rv" href="#/case/${n+1}"><small>${t().next}</small><span>${val(q.cliente,t().proj+' '+pad(n))}</span></a>
<footer style="padding-left:0;padding-right:0"><span>Gustavo Barretto</span><span>© 2026</span></footer>`;
}
/* idioma */
function setLang(l){LANG=l;document.documentElement.lang=l==='en'?'en':'pt-BR';
 $$('[data-en]').forEach(el=>{if(!el.dataset.pt)el.dataset.pt=el.innerHTML;el.innerHTML=l==='en'?el.dataset.en:el.dataset.pt});
 $$('.lang button').forEach(b=>{const on=b.dataset.l===l;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#nt').textContent=l==='en'?'Opens in a new tab':'Abre em nova aba';
 renderList();const m=location.hash.match(/^#\/case\/(\d+)$/);if(m&&PROJETOS[m[1]-1]){renderCase(m[1]-1);observe()}bindCur();}
$$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));

/* rotas e transição */
const wipe=$('#wipe');let busy=false,cur0='';
function show(h,instant){
 const m=h.match(/^#\/case\/(\d+)$/),isCase=!!m&&PROJETOS[m[1]-1],was=document.body.classList.contains('case');
 const apply=()=>{
  if(isCase){renderCase(m[1]-1);document.body.classList.add('case');scrollTo(0,0);document.title=(PROJETOS[m[1]-1].cliente||t().proj+' '+pad(m[1]-1))+' | Gustavo Barretto';const hh=$('#case h1');hh.tabIndex=-1;hh.focus({preventScroll:true})}
  else{document.body.classList.remove('case');document.title=T0;const el=h.length>1&&!h.startsWith('#/')?document.getElementById(h.slice(1)):null;if(el)el.scrollIntoView();else if(cur0)scrollTo(0,0)}
  observe();bindCur()};
 if(instant||rm||(!isCase&&!was)){apply();cur0=h;return}
 if(busy)return;busy=true;wipe.className='in';
 setTimeout(()=>{apply();cur0=h;wipe.className='out';setTimeout(()=>{wipe.className='';busy=false},520)},460);
}
addEventListener('hashchange',()=>{show(location.hash);closeMenu()});
const nav=$('#nav'),mb=$('#mb');
function setMenu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.classList.toggle('menu-open',o);$('#home').inert=o;$('#case').inert=o}
function closeMenu(){setMenu(false)}
mb.onclick=()=>setMenu(!nav.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);mb.focus()}});
addEventListener('resize',()=>{if(innerWidth>1040)setMenu(false)});
const sc=()=>nav.classList.toggle('sc',scrollY>24);addEventListener('scroll',sc,{passive:true});sc();
$('#skip').addEventListener('click',e=>{e.preventDefault();$(document.body.classList.contains('case')?'#case':'#home').focus()});
$$('#menu a,.logo').forEach(a=>a.addEventListener('click',e=>{
 if(document.body.classList.contains('case')){e.preventDefault();history.pushState(null,'',a.getAttribute('href'));show(a.getAttribute('href'))}closeMenu()}));

/* revelação e menu ativo */
let io;
function observe(){io&&io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 $$('.rv,#steps').forEach(el=>io.observe(el));}
const links=[...$$('#menu a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50% 0px'});
$$('#home header,#home section').forEach(s=>so.observe(s));

/* cursor e parallax (desktop) */
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const cur=$('#cur');let cx=0,cy=0,tx=0,ty=0;
function bindCur(){if(!fine)return;$$('a,button,.row').forEach(el=>{if(el._c)return;el._c=1;el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))})}
if(fine&&!rm){const h=$('.hero');let r=0,run=0,first=1;
 const f=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;if(Math.abs(tx-cx)>.1||Math.abs(ty-cy)>.1)requestAnimationFrame(f);else run=0};
 addEventListener('pointermove',e=>{cur.style.opacity=1;tx=e.clientX;ty=e.clientY;if(first){cx=tx;cy=ty;first=0}if(!run){run=1;requestAnimationFrame(f)}if(r)return;r=requestAnimationFrame(()=>{r=0;h.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));h.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))})});
}else cur.style.display='none';

/* início */
renderList();show(location.hash,true);
function ready(){document.body.classList.add('ready')}
let seen=0;try{seen=sessionStorage.getItem('gb')}catch(e){}
if(rm||seen){$('#load').remove();ready()}else{const ld=$('#ld'),L=$('#load'),t0=performance.now();
 (function k(n){const p=Math.min(1,(n-t0)/1000);ld.textContent=Math.round(p*100);L.style.setProperty('--p',p);if(p<1)requestAnimationFrame(k);else{try{sessionStorage.setItem('gb','1')}catch(e){}L.classList.add('done');ready();setTimeout(()=>L.remove(),900)}})(t0)}
