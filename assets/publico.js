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
const menu = document.getElementById("m\x65\x6euPublic\x6f");
const _1b2b = document.getElementById("alterna\x72M\x65nu");
const _004e = document.querySelector('.seletor-idioma');
const tema = document.getElementById("\x74e\x6daPu\x62lico");
if(!menu || !_1b2b || !tema)return;
document.documentElement.classList.add("js-p\x75bli\x63\x6f");
tema.hidden = false;
const _ed3a = document.querySelector('.cabecalho');
function _db73(){
const _fdec = _ed3a && getComputedStyle(_ed3a).position === 'sticky' ? _ed3a.offsetHeight : 0;
const _cfa0 = Number.parseFloat(getComputedStyle(document.documentElement).zoom)|| 1;
const _3bb7 = window.visualViewport?.height || window.innerHeight;
document.documentElement.style.setProperty('--altura-cabecalho-publico',`${Math.ceil(_fdec)}px`);
document.documentElement.style.setProperty('--altura-janela-publica',`${_3bb7 / _cfa0}px`);
}
function _3055(){
menu.classList.remove('aberto');
_1b2b.setAttribute("\x61ria\x2dexpand\x65d",'false');
_db73();
}
_1b2b.addEventListener('click',_8f32 =>{
const _7764 = menu.classList.toggle('aberto');
_1b2b.setAttribute("aria-exp\x61n\x64\x65d",String(_7764));
if(_004e)_004e.open = false;
_db73();
if(_7764 && _8f32.detail === 0)menu.querySelector('a')?.focus();
});
menu.addEventListener('click',_9e85 =>{
const link = _9e85.target.closest('a[href]');
if(!link)return;
_3055();
const _1b3b = new URL(link.href);
if(_1b3b.origin === location.origin && _1b3b.pathname === location.pathname && _1b3b.hash){
let alvo;
try{alvo = document.getElementById(decodeURIComponent(_1b3b.hash.slice(1)));}catch{}
if(alvo){if(!alvo.hasAttribute('tabindex'))alvo.tabIndex = -1;alvo.focus({preventScroll: true});}
}
});
_004e?.addEventListener('toggle',()=>{if(_004e.open)_3055();});
document.addEventListener('click',_da17 =>{
if(!menu.contains(_da17.target)&& !_1b2b.contains(_da17.target))_3055();
if(_004e && !_004e.contains(_da17.target))_004e.open = false;
});
document.addEventListener('keydown',_7678 =>{
if(_7678.key !== 'Escape')return;
if(_004e?.open){_004e.open = false;_004e.querySelector('summary').focus();}
else if(menu.classList.contains('aberto')){_3055();_1b2b.focus();}
});
const _4875 = matchMedia('(min-width: 961px)');
_4875.addEventListener('change',()=>{
const _839d = menu.contains(document.activeElement);
const _e1fb = document.activeElement === _1b2b;
_3055();
if(!_4875.matches && _839d)_1b2b.focus();
else if(_4875.matches && _e1fb)menu.querySelector('a')?.focus();
});
window.addEventListener('resize',_db73);
window.visualViewport?.addEventListener('resize',_db73);
if(typeof ResizeObserver === 'function' && _ed3a)new ResizeObserver(_db73).observe(_ed3a);
_db73();
function _4a7e(){tema.setAttribute("a\x72i\x61-press\x65d",String(document.documentElement.dataset.theme === 'light'));}
_4a7e();
tema.addEventListener('click',()=>{
const novo = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
document.documentElement.dataset.theme = novo;
try{localStorage.setItem("r\x61n\x6bing\x2dtheme",novo);}catch{}
_4a7e();
});
})();
