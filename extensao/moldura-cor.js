// Página de fora do Multi: antes de desenhar, põe as cores do último tema usado. Assim o F5 não pisca em outro tema. As cores vêm de moldura.js.
try{const o=JSON.parse(localStorage.getItem('pj-multi-cor')||'null'),L=Object.entries(o||{}).filter(([k,v])=>/^(f|c|t|d|a|l|at)$/.test(k)&&typeof v==='string'&&v.length<120&&/^[#\w(),.%\s/-]+$/.test(v));
  if(L.length){const s=document.createElement('style');s.id='pj-cor0';s.textContent=`@media(min-width:721px){html body.pagina-multi.pagina-multi{${L.map(([k,v])=>`--m-${k}:${v}`).join(';')}}}`;document.documentElement.append(s)}}catch{}
