if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const _5ab2 = document.getElementById('buscaDoc');
if(!_5ab2)return;
const busca = document.getElementById("\x70e\x73quisaDoc");
const _f0fa = document.getElementById("re\x73\x75ltadoDo\x63");
const _2295 = texto => texto.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const _31db =[...document.querySelectorAll('[data-secao-doc]')].map(item =>({
item,
texto: _2295(document.getElementById(item.dataset.secaoDoc).textContent)
}));
function _ef89(){
const _7d1c = _2295(busca.value).trim().split(/\s+/).filter(Boolean);
let total = 0;
for(const _41b7 of _31db){
const _ef1a = _7d1c.every(termo => _41b7.texto.includes(termo));
_41b7.item.hidden = !_ef1a;
if(_ef1a)total++;
}
_f0fa.textContent = _7d1c.length ?(total ? `${total} ${_f0fa.dataset.resultados}` : _f0fa.dataset.vazio): '';
}
busca.addEventListener('input',_ef89);
document.getElementById("l\x69m\x70\x61rDoc").addEventListener('click',()=>{
busca.value = '';_ef89();busca.focus();
});
_5ab2.hidden = false;
const _a9e4 = document.querySelector('[data-copiar-json]');
const _f8ab = document.getElementById("exemp\x6coJson\x44\x6fc");
const _e797 = document.getElementById("\x65st\x61doCop\x69aDoc");
_a9e4.hidden = false;
_a9e4.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText(_f8ab.textContent);
_e797.textContent = _e797.dataset.sucesso;
}catch{
const _905a = document.createRange();_905a.selectNodeContents(_f8ab);
const _e3c5 = window.getSelection();_e3c5.removeAllRanges();_e3c5.addRange(_905a);
_e797.textContent = _e797.dataset.falha;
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
