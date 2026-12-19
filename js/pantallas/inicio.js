import {todas,importar} from '../db.js';
import {esc,color} from '../utils/util.js';
export async function render(){
 const rs=(await todas()).sort((a,b)=>a.nombre.localeCompare(b.nombre));
 const ficha=r=>`<a class="ficha" style="--c:${color(r.principal)}" href="#/receta/${esc(r.id)}"><b>${esc(r.nombre)}</b><span>${esc(r.principal||'')} · ${esc(r.tipo||'')} · ${r.ingredientes.length} ingredientes</span></a>`;
 return `<h1>¿Qué se te antoja hoy?</h1><div class="sub">${rs.length} recetas</div>`
 +(rs.length?`<div class="lista">${rs.map(ficha).join('')}</div>`:'<div class="vacio">Aún no hay recetas. Importa tu archivo de recetas.</div>')
 +'<label class="btn sec" style="margin-top:20px">Importar recetas (.json)<input id="imp" type="file" accept=".json,application/json" hidden></label>';
}
export function montar(v){
 v.querySelector('#imp').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  try{const n=await importar(JSON.parse(await f.text()));alert(n+' recetas importadas');location.reload()}
  catch{alert('El archivo no es válido')}};
}
