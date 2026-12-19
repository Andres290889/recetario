import {obtener,borrar,fotoBlob} from '../db.js';
import {esc} from '../utils/util.js';
const volver='<a class="volver" href="#/recetas">‹ Recetas</a>';
export async function render(id){
 const r=await obtener(id);
 if(!r)return volver+'<div class="vacio">No encontré esa receta.</div>';
 const b=r.fotoId&&await fotoBlob(r.fotoId);
 const meta=[r.principal,r.tipo,r.minutos&&r.minutos+' min',r.dificultad==='facil'?'Fácil':r.dificultad==='media'?'Media':''].filter(Boolean);
 return `${volver}${b?`<img class="portada" alt="Foto de ${esc(r.nombre)}" src="${URL.createObjectURL(b)}">`:''}
 <div>${meta.map(m=>`<span class="etq">${esc(m)}</span>`).join('')}</div>
 <h1 style="margin-top:10px">${esc(r.nombre)}</h1>
 <div class="caja">${r.ingredientes.map(i=>`<div class="lin"><span>${esc(i.n)}</span><b>${esc(i.c)}</b></div>`).join('')}</div>`
 +(r.pasos?.length?`<ol>${r.pasos.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>`:'<div class="vacio">Sin pasos todavía.</div>')
 +`<div class="dos" style="margin-top:20px"><a class="btn sec" href="#/editar/${esc(r.id)}">Editar</a><button class="btn sec" id="del">Borrar</button></div>`;
}
export function montar(v,id){
 v.querySelector('#del').onclick=async()=>{if(confirm('¿Borrar esta receta?')){await borrar(id);location.hash='#/recetas'}};
}
