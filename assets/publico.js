if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
if(location.protocol === 'file:'){
for(const link of document.querySelectorAll('a[href]')){
const url = new URL(link.href);
if(url.protocol === 'file:' && url.pathname.endsWith('/')&& /^(?:\.\.?\/|(?:[a-z-]+\/)+$)/i.test(link.getAttribute('href'))){
url.pathname += 'index.html';link.href = url.href;
}
}
}
const menu = document.getElementById("menuP\x75bl\x69c\x6f");
const _2ee4 = document.getElementById("al\x74\x65\x72narMenu");
const _367e = document.querySelector('.seletor-idioma');
const tema = document.getElementById("tem\x61\x50ubl\x69co");
if(!menu || !_2ee4 || !tema)return;
document.documentElement.classList.add("js\x2dpubl\x69c\x6f");
function _66cf(){
menu.classList.remove('aberto');
_2ee4.setAttribute("ar\x69a-\x65xpand\x65d",'false');
}
_2ee4.addEventListener('click',()=>{
const _2661 = menu.classList.toggle('aberto');
_2ee4.setAttribute("ar\x69a-\x65\x78panded",String(_2661));
if(_367e)_367e.open = false;
});
_367e?.addEventListener('toggle',()=>{if(_367e.open)_66cf();});
document.addEventListener('click',_3fc5 =>{
if(!menu.contains(_3fc5.target)&& !_2ee4.contains(_3fc5.target))_66cf();
if(_367e && !_367e.contains(_3fc5.target))_367e.open = false;
});
document.addEventListener('keydown',_a3b3 =>{
if(_a3b3.key !== 'Escape')return;
if(_367e?.open){_367e.open = false;_367e.querySelector('summary').focus();}
else if(menu.classList.contains('aberto')){_66cf();_2ee4.focus();}
});
const _d4f1 = matchMedia('(min-width: 961px)');
_d4f1.addEventListener('change',_66cf);
function _48f3(){tema.setAttribute("\x61ria-p\x72ess\x65d",String(document.documentElement.dataset.theme === 'light'));}
_48f3();
tema.addEventListener('click',()=>{
const novo = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
document.documentElement.dataset.theme = novo;
try{localStorage.setItem("\x72a\x6eking-theme",novo);}catch{}
_48f3();
});
})();
