if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const _002f = document.getElementById('buscaDoc');
if(!_002f)return;
const busca = document.getElementById("pe\x73qu\x69\x73aDoc");
const _4e06 = document.getElementById("\x72es\x75lt\x61doDoc");
const _dd09 =[...document.querySelectorAll('[data-grupo-doc]')];
const _5833 = texto => texto.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const _a8c8 =[...document.querySelectorAll('[data-secao-doc]')].map(item =>({
item,
texto: _5833(document.getElementById(item.dataset.secaoDoc).textContent)
}));
function _1126(){
const _beca = _5833(busca.value).trim().split(/\s+/).filter(Boolean);
let total = 0;
for(const _9d48 of _a8c8){
const _7d2a = _beca.every(termo => _9d48.texto.includes(termo));
_9d48.item.hidden = !_7d2a;
if(_7d2a)total++;
}
for(const grupo of _dd09){
grupo.hidden = ![...grupo.querySelectorAll('[data-secao-doc]')].some(item => !item.hidden);
grupo.open = true;
}
_4e06.textContent = _beca.length ?(total ? `${total} ${total === 1 ? _4e06.dataset.singular : _4e06.dataset.resultados}` : _4e06.dataset.vazio): '';
}
busca.addEventListener('input',_1126);
document.getElementById("lim\x70a\x72Do\x63").addEventListener('click',()=>{
busca.value = '';_1126();busca.focus();
});
_002f.hidden = false;
if(matchMedia('(max-width: 1099px)').matches){
for(const grupo of _dd09)grupo.open = false;
}
function _564a(){
const alvo = location.hash.slice(1);
for(const _2ec6 of _a8c8){
const secao = document.getElementById(_2ec6.item.dataset.secaoDoc);
if(secao.id === alvo ||[...secao.querySelectorAll('[id]')].some(el => el.id === alvo)){
_2ec6.item.closest('[data-grupo-doc]').open = true;
break;
}
}
}
window.addEventListener("has\x68cha\x6eg\x65",_564a);
_564a();
const _e5ad = document.querySelector('[data-copiar-json]');
const _711c = document.getElementById("exemp\x6coJso\x6eD\x6fc");
const _4dc1 = document.getElementById("e\x73\x74\x61doCopiaDoc");
_e5ad.hidden = false;
const _156b=_e5ad.querySelector("span"),_6f9c=_e5ad.querySelector("svg"),_12a0=_6f9c.innerHTML;
const _9aa5=_156b.textContent;let _ae0a;
_e5ad.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText(_711c.textContent);
_4dc1.textContent = _4dc1.dataset.sucesso;
_6f9c.innerHTML='<path d="m5 12 4 4L19 6"></path>';_156b.textContent=({pt:'Copiado',en:'Copied',es:'Copiado'})[document.documentElement.lang.slice(0,2)]||'Copiado';
clearTimeout(_ae0a);_ae0a=setTimeout(()=>{_156b.textContent=_9aa5;_6f9c.innerHTML=_12a0;},1800);
}catch{
clearTimeout(_ae0a);_156b.textContent=_9aa5;_6f9c.innerHTML=_12a0;
const bloco = _711c.closest('pre');
bloco.focus({preventScroll:true});
bloco.scrollIntoView({block:'start'});
const _12aa = document.createRange();_12aa.selectNodeContents(_711c);
const _e5f5 = window.getSelection();_e5f5.removeAllRanges();_e5f5.addRange(_12aa);
_4dc1.textContent = _4dc1.dataset.falha;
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
