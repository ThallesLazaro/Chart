if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const _3096 = document.getElementById('buscaDoc');
if(!_3096)return;
const busca = document.getElementById("pe\x73\x71uisa\x44oc");
const _0a9c = document.getElementById("\x72esulta\x64\x6fDoc");
const _aa22 = texto => texto.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const _3c41 =[...document.querySelectorAll('[data-secao-doc]')].map(item =>({
item,
texto: _aa22(document.getElementById(item.dataset.secaoDoc).textContent)
}));
function _d0ec(){
const _a8e2 = _aa22(busca.value).trim().split(/\s+/).filter(Boolean);
let total = 0;
for(const _eff8 of _3c41){
const _ec9a = _a8e2.every(termo => _eff8.texto.includes(termo));
_eff8.item.hidden = !_ec9a;
if(_ec9a)total++;
}
_0a9c.textContent = _a8e2.length ?(total ? `${total} ${_0a9c.dataset.resultados}` : _0a9c.dataset.vazio): '';
}
busca.addEventListener('input',_d0ec);
document.getElementById("li\x6dp\x61rD\x6fc").addEventListener('click',()=>{
busca.value = '';_d0ec();busca.focus();
});
_3096.hidden = false;
const _ec1a = document.querySelector('[data-copiar-json]');
const _ad2a = document.getElementById("exempl\x6fJso\x6e\x44oc");
const _4324 = document.getElementById("est\x61\x64oCopi\x61Doc");
_ec1a.hidden = false;
const _f3f7=_ec1a.querySelector("span"),_8d98=_ec1a.querySelector("svg"),_15fb=_8d98.innerHTML;
const _bdef=_f3f7.textContent;let _562f;
_ec1a.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText(_ad2a.textContent);
_4324.textContent = _4324.dataset.sucesso;
_8d98.innerHTML='<path d="m5 12 4 4L19 6"></path>';_f3f7.textContent=({pt:'Copiado',en:'Copied',es:'Copiado'})[document.documentElement.lang.slice(0,2)]||'Copiado';
clearTimeout(_562f);_562f=setTimeout(()=>{_f3f7.textContent=_bdef;_8d98.innerHTML=_15fb;},1800);
}catch{
const _dd4c = document.createRange();_dd4c.selectNodeContents(_ad2a);
const _459c = window.getSelection();_459c.removeAllRanges();_459c.addRange(_dd4c);
_4324.textContent = _4324.dataset.falha;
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
