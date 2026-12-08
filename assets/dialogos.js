if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const ChartVidDialogos =(()=>{
const raiz = document.documentElement;
let _6048 = null;
const _8d50 =()=> !!document.querySelector('dialog[open]');
const sessao = Math.random().toString(36).slice(2)+ Date.now().toString(36);
const chave = "\x63har\x74vidModa\x69s";
let pilha =[],_16c9 =[],_6030 = 0,_318a = null,emPop = false,_d4e8 = false,_88ed = true;
let _24ff=null,_fc65=null,_4483=location.href,_21da=history.state;
let _9b6a=false;
function _4ebf(n=pilha.length){return _24ff?_24ff(pilha.slice(0,n).map(c=>c.dialogo)):undefined;}
function _62bb(){
if(!_24ff)return;
const url=_4ebf();
if(url&&url!==location.href)history.replaceState(history.state,'',url);
_4483=location.href;_21da=history.state;
}
function configurarURL(_b860,_5c77){_24ff=_b860;_fc65=_5c77;_4483=location.href;_21da=history.state;_c7da();}
function _3ae7(e){
if(!_fc65||e?.state?.[chave]||e?.state?.chartvidLinkVisitado)return false;
if(pilha.length&&_16c9.length){
if(!_9b6a){
_9b6a=true;
try{history.back();}catch{_9b6a=false;}
}
return true;
}
_fc65(_4483,_21da);return true;
}
let _8a25=null;
function _decb(){
if(!_88ed||!("scr\x6fllRestorati\x6fn" in history))return;
try{if(_8a25===null)_8a25=history.scrollRestoration;history.scrollRestoration='manual';}catch{}
}
function _7c21(){
if(_8a25===null)return;
setTimeout(()=>{
if(pilha.length||_318a||_88ed&&_16c9.length)return;
try{history.scrollRestoration=_8a25;}catch{}
_8a25=null;
},0);
}
const ids =()=> pilha.map(c => c.id);
function _8433(a,b){
let n=0;while(n<a.length&&n<b.length&&a[n]===b[n])n++;return n;
}
function _8c25(e){
const m=e?.[chave];
return m?.sessao===sessao&&Array.isArray(m.ids)?m.ids:[];
}
function _c7da(){
if(_d4e8||!_88ed)return;
_d4e8=true;
queueMicrotask(()=>{_d4e8=false;_ba6b();});
}
function _ba6b(){
if(emPop||_318a||!_88ed)return;
const _8431=ids(),comuns=_8433(_16c9,_8431);
try{
if(comuns<_16c9.length){
const _6fe6={comuns};
_318a=_6fe6;
history.go(comuns-_16c9.length);
_6fe6.timer=setTimeout(()=>{
if(_318a!==_6fe6)return;
_318a=null;
_88ed=false;_7c21();
},1500);
return;
}
for(let n=comuns;n<_8431.length;n++){
const _649b=_8431.slice(0,n+1);
_decb();
history.pushState({...((history.state&&typeof history.state==='object')?history.state:{}),[chave]:{sessao,ids:_649b}},'',_4ebf(n+1)||location.href);
_16c9=_649b;
}
_62bb();
if(!_8431.length)_7c21();
}catch{_88ed=false;_318a=null;_7c21();}
}
function _3fcf(){
pilha=pilha.filter(c=>c.dialogo.open&&c.dialogo.isConnected);
for(const dialogo of document.querySelectorAll('dialog[open]')){
if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_6030});
}
_c7da();
if(!pilha.length&&!_88ed)_7c21();
}
window.addEventListener('popstate',e=>{
if(!_88ed)return;
if(_9b6a&&e.state?.[chave])_9b6a=false;
if(!_318a&&_3ae7(e)){_c7da();return;}
const _6fc9=_16c9,_a64c=_8c25(e.state);
const _b2a2=_318a;
const _1030=_b2a2&&_a64c.length===_b2a2.comuns&&_8433(_6fc9,_a64c)===_a64c.length;
if(_b2a2){clearTimeout(_b2a2.timer);_318a=null;}
_16c9=_a64c;
if(!_1030&&_8433(_6fc9,_a64c)===_a64c.length&&_a64c.length<_6fc9.length){
emPop=true;
try{
const _2afb=pilha.filter(c=>!_a64c.includes(c.id)).reverse();
for(const _3300 of _2afb){
if(!_3300.dialogo.open)continue;
const _25f8=new Event('cancel',{cancelable:true});
const _3fe0=_3300.dialogo.dispatchEvent(_25f8);
if(_3fe0&&_3300.dialogo.open)_3300.dialogo.close();
if(!_3fe0&&_3300.dialogo.open)break;
}
}finally{emPop=false;_f51b();}
}else _3fcf();
_c7da();
});
window.addEventListener("\x68ashcha\x6eg\x65",()=>{_3ae7({state:history.state});});
function _6ebb(){
if(_6048)return;
_decb();
const corpo = document.body;
const _3c65 = Math.max(0,window.innerWidth - raiz.clientWidth);
const _27e8 = getComputedStyle(raiz).scrollbarGutter;
const _cbe6 = typeof CSS !== "und\x65\x66i\x6eed" && CSS.supports("s\x63rollbar-\x67utte\x72",'stable');
_6048 ={
x: window.scrollX,y: window.scrollY,
padding: corpo.style.getPropertyValue("padd\x69ng-inli\x6ee-en\x64"),
prioridade: corpo.style.getPropertyPriority("pa\x64ding-inline-e\x6e\x64"),
compensou: _3c65 > 0 && !_cbe6
};
if(_3c65 > 0 && _cbe6 && !_27e8?.includes('stable')){
raiz.classList.add("di\x61logo-reservar-b\x61\x72ra");
}else if(_6048.compensou){
const _121a = parseFloat(getComputedStyle(corpo).paddingInlineEnd)|| 0;
corpo.style.setProperty("p\x61d\x64ing-i\x6eline-end",`${_121a + _3c65}px`);
}
raiz.classList.add("dia\x6cog\x6f-travar-\x72olagem");
}
function _a97a(){
if(!_6048)return;
const _c306 = _6048;
_6048 = null;
raiz.classList.remove("dial\x6fgo-travar\x2drolagem","di\x61logo-r\x65servar-bar\x72a");
if(_c306.compensou){
if(_c306.padding)document.body.style.setProperty("padding-inline\x2d\x65nd",_c306.padding,_c306.prioridade);
else document.body.style.removeProperty("p\x61dding-inline\x2den\x64");
}
if(window.scrollX !== _c306.x || window.scrollY !== _c306.y){
window.scrollTo({left: _c306.x,top: _c306.y,behavior: 'instant'});
}
}
function _f51b(){
if(_8d50())_6ebb();
else _a97a();
_3fcf();
}
function reiniciarRolagem(_6275){
_6275.scrollTop=0;_6275.scrollLeft=0;
const corpo=_6275.querySelector(':scope > .corpo-dialogo');
if(corpo){corpo.scrollTop=0;corpo.scrollLeft=0;}
}
function _2ecb(){
const _6cf8=parseFloat(getComputedStyle(raiz).zoom)||1;
const _0f87=window.visualViewport?.height||innerHeight;
if(_0f87>0&&_6cf8>0)raiz.style.setProperty('--altura-janela-dialogo',`${_0f87/_6cf8}px`);
}
let _c118=0;
const _e70e=el=>el?.parentElement||el?.getRootNode?.().host||null;
function _a580(el,_217e){
for(;el;el=_e70e(el))if(el.matches?.(_217e))return el;
return null;
}
function _2b0f(pai,el){
for(;el;el=_e70e(el))if(el===pai)return true;
return false;
}
function _8032(){
let alvo=document.activeElement;
while(alvo?.shadowRoot?.activeElement)alvo=alvo.shadowRoot.activeElement;
return alvo;
}
function _5d25(alvo){
const _a649=_a580(alvo,'dialog[open]');
if(!_a649||!alvo.isConnected||_8032()!==alvo||_a580(alvo,'[popover],.menu-acoes,.menu-participante'))return;
const _1cbf=_a649.querySelector(':scope > .cabecalho-dialogo');
const _9644=_a649.querySelector('.acoes-dialogo');
const _19d8=_9644&&getComputedStyle(_9644).position==='sticky';
if(_2b0f(_1cbf,alvo)||_19d8&&_2b0f(_9644,alvo))return;
const caixa=_a649.getBoundingClientRect();
let topo=Math.max(0,caixa.top)+8,base=Math.min(innerHeight,caixa.bottom)-8;
if(_1cbf&&getComputedStyle(_1cbf).position==='sticky')
topo=Math.max(topo,_1cbf.getBoundingClientRect().bottom+8);
if(_19d8)
base=Math.min(base,_9644.getBoundingClientRect().top-8);
if(base<=topo)return;
for(let _8f14=_e70e(alvo);_8f14&&_2b0f(_a649,_8f14);_8f14=_e70e(_8f14)){
if(!/(auto|scroll)/.test(getComputedStyle(_8f14).overflowY)||_8f14.scrollHeight<=_8f14.clientHeight)continue;
const _a013=_8f14.getBoundingClientRect();
const _2766=Math.max(topo,_a013.top+2),fim=Math.min(base,_a013.bottom-2);
if(fim<=_2766)continue;
const campo=alvo.getBoundingClientRect();
const _1b00=campo.height>fim-_2766
?(campo.top+campo.bottom-_2766-fim)/2
: campo.top<_2766?campo.top-_2766:campo.bottom>fim?campo.bottom-fim:0;
const _db27=_a013.height/_8f14.offsetHeight;
if(Math.abs(_1b00)>1)_8f14.scrollTop+=_1b00/(Number.isFinite(_db27)&&_db27>0?_db27:1);
if(_8f14===_a649)break;
}
}
const _49b6=new WeakSet();
function _f71a(e){
cancelAnimationFrame(_c118);
const _d9f3=e.composedPath(),alvo=_d9f3[0];
for(const no of _d9f3)if(no instanceof ShadowRoot&&!_49b6.has(no)){
_49b6.add(no);no.addEventListener('focusin',_f71a);
}
_c118=requestAnimationFrame(()=>_5d25(alvo));
}
document.addEventListener('focusin',_f71a);
function _dc8c(){
_2ecb();
cancelAnimationFrame(_c118);
const alvo=_8032();
_c118=requestAnimationFrame(()=>_5d25(alvo));
}
window.addEventListener('resize',_dc8c);
window.visualViewport?.addEventListener('resize',_dc8c);
_2ecb();
function abrir(dialogo,{reiniciar=false}={}){
_2ecb();
_6ebb();
try{dialogo.showModal();if(reiniciar)reiniciarRolagem(dialogo);if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_6030});}
finally{_f51b();}
}
function fechar(_dd98){
try{_dd98.close();}
finally{_f51b();}
}
const _2b5c = new MutationObserver(_39d2 =>{
if(_39d2.some(r => r.type === "at\x74r\x69bu\x74es" ? r.target.tagName === 'DIALOG' :
_6048 &&[...r.removedNodes].some(n => n.nodeType === 1 &&(n.tagName === 'DIALOG' || n.querySelector('dialog[open]')))))_f51b();
});
_2b5c.observe(raiz,{subtree: true,childList: true,attributes: true,attributeFilter:['open']});
document.addEventListener('close',e =>{if(e.target.tagName === 'DIALOG')_f51b();},true);
_f51b();
return Object.freeze({abrir,fechar,configurarURL,reiniciarRolagem});
})();
