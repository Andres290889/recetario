import {obtener} from '../db.js';
import {esc} from '../utils/util.js';
const volver='<a class="volver" href="#/recetas">‹ Recetas</a>';
export async function render(id){
 const r=await obtener(id);
 if(!r)return volver+'<div class="vacio">No encontré esa receta.</div>';
 return `${volver}<div><span class="etq">${esc(r.principal||'')}</span><span class="etq">${esc(r.tipo||'')}</span></div>
 <h1 style="margin-top:10px">${esc(r.nombre)}</h1>
 <div class="caja">${r.ingredientes.map(i=>`<div class="lin"><span>${esc(i.n)}</span><b>${esc(i.c||'')}</b></div>`).join('')}</div>`
 +(r.pasos?.length?`<ol>${r.pasos.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>`:'<div class="vacio">Sin pasos todavía.</div>');
}
