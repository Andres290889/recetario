import {obtener,guardar,guardarFoto} from '../db.js';
import {esc,reducir} from '../utils/util.js';
const TIPOS=['desayuno','comida','cena','snack'],PRIN=['res','pollo','cerdo','pescado','huevo','vegetariana','otro'],DIF=['facil','media'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const chips=(n,op,sel)=>`<div class="chips">${op.map(o=>`<label class="chip"><input type="radio" name="${n}" value="${o}" ${o===sel?'checked':''} hidden><span>${o==='facil'?'Fácil':cap(o)}</span></label>`).join('')}</div>`;
const fila=i=>`<div class="ing"><input name="c" placeholder="Cantidad" value="${esc(i?.c)}" aria-label="Cantidad"><input name="n" placeholder="Ingrediente" value="${esc(i?.n)}" aria-label="Ingrediente"><button type="button" class="x" aria-label="Quitar">×</button></div>`;
export async function render(id){
 const r=id?await obtener(id):null;
 if(id&&!r)return '<div class="vacio">No encontré esa receta.</div>';
 const d=r||{tipo:'comida',principal:'otro',dificultad:'facil',ingredientes:[{},{}],pasos:[]};
 return `<h1>${r?'Editar receta':'Nueva receta'}</h1><form id="f" class="form">
 <label>Nombre<input name="nombre" required value="${esc(d.nombre)}"></label>
 <div><b>Tipo de comida</b>${chips('tipo',TIPOS,d.tipo)}</div>
 <div><b>Ingrediente principal</b>${chips('principal',PRIN,d.principal)}</div>
 <div><b>Ingredientes</b><div id="ings">${d.ingredientes.map(i=>fila(i)).join('')}</div><button type="button" class="link" id="mas">+ Agregar ingrediente</button></div>
 <div class="dos"><label>Tiempo (min)<input name="minutos" type="number" min="1" value="${d.minutos||''}"></label><div><b>Dificultad</b>${chips('dificultad',DIF,d.dificultad)}</div></div>
 <label>Pasos (uno por línea, opcional)<textarea name="pasos" rows="4">${esc((d.pasos||[]).join('\n'))}</textarea></label>
 <div><b>Foto del platillo</b><label class="foto"><span id="fn">${d.fotoId?'Cambiar foto':'Adjuntar foto'}</span><input type="file" name="foto" accept="image/*" hidden></label></div>
 <button class="btn">Guardar receta</button></form>`;
}
export function montar(v,id){
 const f=v.querySelector('#f'),ings=v.querySelector('#ings');
 v.querySelector('#mas').onclick=()=>ings.insertAdjacentHTML('beforeend',fila());
 ings.onclick=e=>{if(e.target.classList.contains('x'))e.target.parentElement.remove()};
 f.foto.onchange=()=>{v.querySelector('#fn').textContent=f.foto.files[0]?.name||'Adjuntar foto'};
 f.onsubmit=async e=>{e.preventDefault();
  const ingredientes=[...ings.querySelectorAll('.ing')].map(d=>({n:d.querySelector('[name=n]').value.trim(),c:d.querySelector('[name=c]').value.trim()})).filter(i=>i.n);
  if(!ingredientes.length)return alert('Agrega al menos un ingrediente');
  const prev=id?await obtener(id):{};
  const r={...prev,id:id||crypto.randomUUID(),nombre:f.nombre.value.trim(),tipo:f.tipo.value,principal:f.principal.value,dificultad:f.dificultad.value,minutos:+f.minutos.value||null,ingredientes,pasos:f.pasos.value.split('\n').map(s=>s.trim()).filter(Boolean)};
  const file=f.foto.files[0];
  if(file){await guardarFoto(r.id,await reducir(file));r.fotoId=r.id}
  await guardar(r);
  location.hash='#/receta/'+r.id;
 };
}
