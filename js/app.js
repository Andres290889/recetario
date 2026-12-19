import * as inicio from './pantallas/inicio.js';
import * as refri from './pantallas/refri.js';
import * as plan from './pantallas/plan.js';
import * as agregar from './pantallas/agregar.js';
import * as receta from './pantallas/receta.js';
const svg=p=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const tabs=[
 ['#/recetas','Recetas','<path d="M5 4h13v16H7a2 2 0 0 1-2-2z"/><path d="M9 8h6"/>',inicio],
 ['#/refri','Refri','<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/>',refri],
 ['#/plan','Plan','<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',plan],
 ['#/agregar','Agregar','<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',agregar]];
async function pintar(){
 const [,ruta,arg]=(location.hash||'#/recetas').split('/');
 const t=tabs.find(x=>x[0]==='#/'+ruta)||tabs[0];
 const p=ruta==='receta'?receta:ruta==='editar'?agregar:t[3];
 const v=document.getElementById('vista');
 v.innerHTML=await p.render(arg);
 p.montar?.(v,arg);
 document.getElementById('tabs').innerHTML=tabs.map(([r,n,i])=>`<a href="${r}"${r===t[0]?' aria-current="page"':''}>${svg(i)}${n}</a>`).join('');
 scrollTo(0,0);
}
addEventListener('hashchange',pintar);
pintar();
