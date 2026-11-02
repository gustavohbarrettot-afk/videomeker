(()=>{
const d=document,h=d.getElementById('top'),bt=d.querySelector('.burger'),nav=d.getElementById('nav'),nx=d.querySelector('.next'),nb=nx.querySelector('b'),links=[...nav.querySelectorAll('a[href^="#"]')];

// Mensagem pronta do WhatsApp
const t=encodeURIComponent('Olá, Gustavo! Vi seu portfólio e gostaria de conversar sobre um projeto de vídeo. Podemos conversar?');
d.querySelectorAll('[data-wa]').forEach(a=>a.href+='?text='+t);

// Revelações na rolagem
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 d.querySelectorAll('.r').forEach(el=>io.observe(el));
}else{d.querySelectorAll('.r').forEach(el=>el.classList.add('in'))}

// Seção atual: menu e botão "Próxima"
const ids=['inicio','sobre','areas','servicos','processo','contato'],names=['Início','Sobre','Áreas','Serviços','Processo','Contato'];
const so=('IntersectionObserver' in window) ? new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const i=ids.indexOf(e.target.id),n=ids[i+1];
  links.forEach(a=>a.hash==='#'+ids[i]?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  nx.hidden=!n;
  if(n){nx.href='#'+n;nb.textContent=names[i+1];nx.setAttribute('aria-label','Próxima seção: '+names[i+1])}
}),{rootMargin:'-45% 0px -50% 0px'}) : null;
if(so) ids.forEach(i=>so.observe(d.getElementById(i)));

// Menu no celular
const tog=o=>{h.classList.toggle('open',o);bt.setAttribute('aria-expanded',o);bt.textContent=o?'Fechar':'Menu';d.body.style.overflow=o?'hidden':''};
bt.onclick=()=>tog(!h.classList.contains('open'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))tog(false)});
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){tog(false);bt.focus()}});
matchMedia('(min-width:861px)').addEventListener('change',()=>tog(false));

// Cabeçalho ganha fundo ao rolar
const sc=()=>h.classList.toggle('sc',scrollY>40);sc();addEventListener('scroll',sc,{passive:true});

// Parallax suave da capa (só com mouse e sem redução de movimento)
const fr=d.querySelector('.frame');
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  fr.addEventListener('pointermove',e=>{const b=fr.getBoundingClientRect();fr.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5).toFixed(3));fr.style.setProperty('--my',((e.clientY-b.top)/b.height-.5).toFixed(3))});
  fr.addEventListener('pointerleave',()=>{fr.style.setProperty('--mx',0);fr.style.setProperty('--my',0)});
}
})();
