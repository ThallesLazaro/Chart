if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const _04d8 = document.getElementById('buscaDoc');
if(!_04d8)return;
const busca = document.getElementById("pesquis\x61D\x6f\x63");
const _e0e4 = document.getElementById("res\x75l\x74ado\x44oc");
const _e3b1 = texto => texto.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const _c135 =[...document.querySelectorAll('[data-secao-doc]')].map(item =>({
item,
texto: _e3b1(document.getElementById(item.dataset.secaoDoc).textContent)
}));
function _5520(){
const _eb4a = _e3b1(busca.value).trim().split(/\s+/).filter(Boolean);
let total = 0;
for(const _d890 of _c135){
const _c548 = _eb4a.every(termo => _d890.texto.includes(termo));
_d890.item.hidden = !_c548;
if(_c548)total++;
}
_e0e4.textContent = _eb4a.length ?(total ? `${total} ${_e0e4.dataset.resultados}` : _e0e4.dataset.vazio): '';
}
busca.addEventListener('input',_5520);
document.getElementById("l\x69\x6dparDo\x63").addEventListener('click',()=>{
busca.value = '';_5520();busca.focus();
});
_04d8.hidden = false;
const _6b7a = document.querySelector('[data-copiar-json]');
const _e990 = document.getElementById("exemp\x6coJs\x6fnDo\x63");
const _fa36 = document.getElementById("\x65\x73tadoCopiaDo\x63");
_6b7a.hidden = false;
const _ab0b=_6b7a.textContent;let _e081;
_6b7a.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText(_e990.textContent);
_fa36.textContent = _fa36.dataset.sucesso;
_6b7a.textContent=({pt:'Copiado',en:'Copied',es:'Copiado'})[document.documentElement.lang.slice(0,2)]||'Copiado';
clearTimeout(_e081);_e081=setTimeout(()=>{_6b7a.textContent=_ab0b;},1800);
}catch{
const _86ea = document.createRange();_86ea.selectNodeContents(_e990);
const _155a = window.getSelection();_155a.removeAllRanges();_155a.addRange(_86ea);
_fa36.textContent = _fa36.dataset.falha;
}
});
for(const link of document.querySelectorAll('.lista-idiomas a')){
link.addEventListener('click',()=>{
const url = new URL(link.href);
url.hash = location.hash;
link.href = url.href;
});
}
})();
