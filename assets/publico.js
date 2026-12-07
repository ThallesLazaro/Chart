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
const menu = document.getElementById("menuPu\x62li\x63\x6f");
const _2161 = document.getElementById("a\x6ct\x65\x72narMenu");
const _4102 = document.querySelector('.seletor-idioma');
const tema = document.getElementById("temaPu\x62\x6cic\x6f");
if(!menu || !_2161 || !tema)return;
document.documentElement.classList.add("js\x2d\x70ublico");
tema.hidden = false;
const _1387 = document.querySelector('.cabecalho');
function _4067(){
const _f683 = _1387 && getComputedStyle(_1387).position === 'sticky' ? _1387.offsetHeight : 0;
const _8b02 = Number.parseFloat(getComputedStyle(document.documentElement).zoom)|| 1;
const _62b2 = window.visualViewport?.height || window.innerHeight;
document.documentElement.style.setProperty('--altura-cabecalho-publico',`${Math.ceil(_f683)}px`);
document.documentElement.style.setProperty('--altura-janela-publica',`${_62b2 / _8b02}px`);
}
function _bb8e(){
menu.classList.remove('aberto');
_2161.setAttribute("a\x72ia-expan\x64ed",'false');
_4067();
}
_2161.addEventListener('click',_3b35 =>{
const _ca01 = menu.classList.toggle('aberto');
_2161.setAttribute("\x61ria-exp\x61\x6eded",String(_ca01));
if(_4102)_4102.open = false;
_4067();
if(_ca01 && _3b35.detail === 0)menu.querySelector('a')?.focus();
});
menu.addEventListener('click',_4e7c =>{
const link = _4e7c.target.closest('a[href]');
if(!link)return;
_bb8e();
const _6580 = new URL(link.href);
if(_6580.origin === location.origin && _6580.pathname === location.pathname && _6580.hash){
let alvo;
try{alvo = document.getElementById(decodeURIComponent(_6580.hash.slice(1)));}catch{}
if(alvo){if(!alvo.hasAttribute('tabindex'))alvo.tabIndex = -1;alvo.focus({preventScroll: true});}
}
});
_4102?.addEventListener('toggle',()=>{if(_4102.open)_bb8e();});
document.addEventListener('click',_5f22 =>{
if(!menu.contains(_5f22.target)&& !_2161.contains(_5f22.target))_bb8e();
if(_4102 && !_4102.contains(_5f22.target))_4102.open = false;
});
document.addEventListener('keydown',_dffe =>{
if(_dffe.key !== 'Escape')return;
if(_4102?.open){_4102.open = false;_4102.querySelector('summary').focus();}
else if(menu.classList.contains('aberto')){_bb8e();_2161.focus();}
});
const _89d8 = matchMedia('(min-width: 961px)');
_89d8.addEventListener('change',()=>{
const _0579 = menu.contains(document.activeElement);
const _1e7e = document.activeElement === _2161;
_bb8e();
if(!_89d8.matches && _0579)_2161.focus();
else if(_89d8.matches && _1e7e)menu.querySelector('a')?.focus();
});
window.addEventListener('resize',_4067);
window.visualViewport?.addEventListener('resize',_4067);
if(typeof ResizeObserver === 'function' && _1387)new ResizeObserver(_4067).observe(_1387);
_4067();
function _b88d(){tema.setAttribute("\x61ria-pr\x65ssed",String(document.documentElement.dataset.theme === 'light'));}
_b88d();
tema.addEventListener('click',()=>{
const novo = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
document.documentElement.dataset.theme = novo;
try{localStorage.setItem("ran\x6bing-t\x68e\x6de",novo);}catch{}
_b88d();
});
})();
