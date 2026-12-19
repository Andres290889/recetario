export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const color=p=>({res:'#B5341C',cerdo:'#B5341C',pollo:'#B5341C',huevo:'#C99A2E'}[p]||'#4F5E24');
