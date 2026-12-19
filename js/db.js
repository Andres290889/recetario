let _db;
const abrir=()=>_db||(_db=new Promise((ok,err)=>{
 const q=indexedDB.open('recetario',1);
 q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('recetas',{keyPath:'id'});d.createObjectStore('estado',{keyPath:'k'});d.createObjectStore('fotos',{keyPath:'id'})};
 q.onsuccess=()=>ok(q.result);q.onerror=()=>err(q.error)}));
const tx=async(s,m,f)=>{const d=await abrir();return new Promise((ok,err)=>{const t=d.transaction(s,m),r=f(t.objectStore(s));t.oncomplete=()=>ok(r.result);t.onerror=()=>err(t.error)})};
export const todas=()=>tx('recetas','readonly',s=>s.getAll());
export const obtener=id=>tx('recetas','readonly',s=>s.get(id));
export const guardar=r=>tx('recetas','readwrite',s=>s.put(r));
export const importar=async arr=>{for(const r of arr){r.id=r.id||crypto.randomUUID();await guardar(r)}return arr.length};
export const borrar=async id=>{await tx('recetas','readwrite',s=>s.delete(id));await tx('fotos','readwrite',s=>s.delete(id))};
export const guardarFoto=(id,blob)=>tx('fotos','readwrite',s=>s.put({id,blob}));
export const fotoBlob=async id=>(await tx('fotos','readonly',s=>s.get(id)))?.blob;
