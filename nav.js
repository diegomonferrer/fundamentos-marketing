/* Navegación en la misma pestaña entre las páginas de este repositorio.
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
})();
