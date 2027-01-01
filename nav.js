/* Brillo al pasar por encima de las tarjetas y navegación en la misma pestaña entre las páginas de este repositorio.
   Si una página está dentro de un marco muy alto (o este archivo falta), los enlaces se abren en una pestaña nueva, como antes. */
(()=>{
 const B='https://diegomonferrer.github.io/fundamentos-marketing/',W='https://www.diegomonferrer.uji.es/docencia/';
 const M={'fundamentos-de-marketing':'fundamentos-de-marketing.html','fundamentos-de-marketing/el-cómic':'el-comic.html','fundamentos-de-marketing/guia-docente':'guia-docente.html','fundamentos-de-marketing/constelaciones-de-fum':'galaxia/index.html','recursos-aplicados':'apps-plan-de-marketing.html'};
 const dest=h=>{let u;try{u=new URL(h,location.href)}catch(e){return null}
  if(u.href.startsWith(W)){const p=decodeURIComponent(u.pathname).replace(/^\/docencia\//,'').replace(/\/$/,''),k=p.match(/^fundamentos-de-marketing\/kit-de-estudio-tema-([1-8])$/);
   const d=k?`kits/tema-${k[1]}.html`:M[p];return d?B+d+'?v=1'+u.hash:null}
  if(u.href.startsWith(B)&&/(\.html|\/)$/.test(u.pathname)){if(/\/moodle\//.test(u.pathname))return null;u.searchParams.set('v','1');return u.href}
  return null};
 let sup=null;try{if(window.parent!==window&&window.parent.FUM_IR)sup=window.parent.FUM_IR}catch(e){}
 const cabe=()=>window.top===window||innerHeight<=screen.height*1.25;
 const ir=u=>{if(!cabe())return false;location.href=u;return true};
 window.FUM_IR=ir;
 const mismo=u=>{const a=new URL(u);return a.origin===location.origin&&a.pathname===location.pathname};
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('download')||(a.getAttribute('href')||'').startsWith('#')||a.dataset.nueva!==undefined)return;
  const u=dest(a.href);if(!u||(mismo(u)&&!sup))return;
  if((sup||ir)(u))e.preventDefault()});
 const flechas=()=>{if(!cabe())return;document.querySelectorAll('a[target="_blank"]').forEach(a=>{const u=a.dataset.nueva===undefined&&dest(a.href);if(!u||mismo(u))return;
  const w=document.createTreeWalker(a,4);let n;while(n=w.nextNode())if(n.data.includes('↗'))n.data=n.data.replace('↗','→')})};
 const boton=()=>{if(sup||!new URLSearchParams(location.search).has('v')||history.length<2)return;
  const b=document.createElement('button');b.type='button';const mov=innerWidth<700;b.textContent=mov?'←':'← Volver';b.setAttribute('aria-label','Volver a la página anterior');
  b.style.cssText='position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:45;background:#facc15;color:#111;border:3px solid #000;border-left:0;border-radius:0 12px 12px 0;box-shadow:3px 3px 0 #000;font:800 14px Inter,Arial,sans-serif;padding:11px 13px 11px 10px;cursor:pointer';if(mov){b.style.fontSize='20px';b.style.padding='8px 10px 8px 6px'};
  b.onclick=()=>history.back();document.body.append(b)};
 const ya=()=>{flechas();boton()};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ya):ya();
 // las dos portadas llevan su propia capa de efectos (vivo.js)
 // el interior de los kits, el cómic y la guía docente usa dentro.js
 if(document.querySelector('#chipsNav,#reader,#tabs')){const v=document.createElement('script');v.src=B+'dentro.js?v=2';document.head.append(v);return}
 if(document.querySelector('.hero .cover,.hero .mosaic')){const v=document.createElement('script');v.src=B+'vivo.js?v=1';document.head.append(v);return}
 // brillo: la luz sigue al ratón sobre la tarjeta y el borde se enciende
 const SEL='.stats>div,.box,.rcard,.vplay,.tema,.app,.game,.tile,.mode,.glass';
 const st=document.createElement('style');st.textContent=`@media(hover:hover){:is(${SEL}){position:relative;transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease,filter .2s ease!important}
:is(${SEL}):after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s;z-index:2;background:radial-gradient(260px circle at var(--bx,50%) var(--by,50%),rgba(255,240,150,.30),rgba(250,204,21,.10) 45%,transparent 72%);mix-blend-mode:screen}
:is(${SEL}).brilla:after{opacity:1}
:is(${SEL}).brilla{border-color:#facc15!important;box-shadow:0 0 0 2px #facc15,0 0 26px rgba(250,204,21,.55),0 0 60px rgba(250,204,21,.22)!important}
:is(.stats>div,.tema,.app,.game,.tile,.rcard,.mode).brilla{transform:translateY(-5px) scale(1.012)!important}
:is(.tema,.app,.game,.tile,.rcard).brilla img{filter:brightness(1.09) saturate(1.08)}}
@media(prefers-reduced-motion:reduce){.brilla{transform:none!important}}`;document.head.append(st);
 let ult=null;document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const c=e.target.closest?e.target.closest(SEL):null;
  if(c!==ult){if(ult)ult.classList.remove('brilla');ult=c;if(c)c.classList.add('brilla')}
  if(c){const r=c.getBoundingClientRect();c.style.setProperty('--bx',e.clientX-r.left+'px');c.style.setProperty('--by',e.clientY-r.top+'px')}},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{if(ult)ult.classList.remove('brilla');ult=null});
})();

/* La dirección de «Cómo citar» salta de línea dentro de su cuadro en el móvil */
(()=>{const s=document.createElement('style');s.textContent='.cite span{min-width:0;max-width:100%;overflow-wrap:anywhere}';document.head.appendChild(s)})();
/* En los kits, el botón del libro completo abre el visor por el capítulo de ese tema. */
(()=>{const k=location.pathname.match(/\/kits\/tema-([1-8])/);if(!k)return;
 const pon=()=>document.querySelectorAll('a[href*="1mkYDFj6zQN86c0"]').forEach(a=>{a.href='https://diegomonferrer.github.io/fundamentos-marketing/manual/#cap'+k[1];a.dataset.nueva='';a.textContent='Leerlo pasando páginas ↗'});
 pon();new MutationObserver(pon).observe(document.body,{childList:true,subtree:true})})();
