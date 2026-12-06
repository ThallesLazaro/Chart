if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const ChartVidDialogos =(()=>{
const raiz = document.documentElement;
let _d922 = null;
const _4c5b =()=> !!document.querySelector('dialog[open]');
const sessao = Math.random().toString(36).slice(2)+ Date.now().toString(36);
const chave = "c\x68\x61rtvidMo\x64ais";
let pilha =[],_8bd4 =[],_321a = 0,_76ca = null,emPop = false,_de75 = false,_a7eb = true;
let _e2a7=null,_e908=null,_0e59=location.href,_78c7=history.state;
function _8238(n=pilha.length){return _e2a7?_e2a7(pilha.slice(0,n).map(c=>c.dialogo)):undefined;}
function _8680(){
if(!_e2a7)return;
const url=_8238();
if(url&&url!==location.href)history.replaceState(history.state,'',url);
_0e59=location.href;_78c7=history.state;
}
function configurarURL(_7e54,_4c71){_e2a7=_7e54;_e908=_4c71;_0e59=location.href;_78c7=history.state;_4872();}
function _e671(e){
if(!_e908||e?.state?.[chave]||e?.state?.chartvidLinkVisitado)return false;
_e908(_0e59,_78c7);return true;
}
let _54fe=null;
function _9278(){
if(!_a7eb||!("sc\x72o\x6cl\x52estoration" in history))return;
try{if(_54fe===null)_54fe=history.scrollRestoration;history.scrollRestoration='manual';}catch{}
}
function _e4d6(){
if(_54fe===null)return;
setTimeout(()=>{
if(pilha.length||_76ca||_a7eb&&_8bd4.length)return;
try{history.scrollRestoration=_54fe;}catch{}
_54fe=null;
},0);
}
const ids =()=> pilha.map(c => c.id);
function _8f73(a,b){
let n=0;while(n<a.length&&n<b.length&&a[n]===b[n])n++;return n;
}
function _1d32(e){
const m=e?.[chave];
return m?.sessao===sessao&&Array.isArray(m.ids)?m.ids:[];
}
function _4872(){
if(_de75||!_a7eb)return;
_de75=true;
queueMicrotask(()=>{_de75=false;_485c();});
}
function _485c(){
if(emPop||_76ca||!_a7eb)return;
const _c444=ids(),comuns=_8f73(_8bd4,_c444);
try{
if(comuns<_8bd4.length){
const _ac67={comuns};
_76ca=_ac67;
history.go(comuns-_8bd4.length);
_ac67.timer=setTimeout(()=>{
if(_76ca!==_ac67)return;
_76ca=null;
_a7eb=false;_e4d6();
},1500);
return;
}
for(let n=comuns;n<_c444.length;n++){
const _4248=_c444.slice(0,n+1);
_9278();
history.pushState({...((history.state&&typeof history.state==='object')?history.state:{}),[chave]:{sessao,ids:_4248}},'',_8238(n+1)||location.href);
_8bd4=_4248;
}
_8680();
if(!_c444.length)_e4d6();
}catch{_a7eb=false;_76ca=null;_e4d6();}
}
function _7b36(){
pilha=pilha.filter(c=>c.dialogo.open&&c.dialogo.isConnected);
for(const dialogo of document.querySelectorAll('dialog[open]')){
if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_321a});
}
_4872();
if(!pilha.length&&!_a7eb)_e4d6();
}
window.addEventListener('popstate',e=>{
if(!_a7eb)return;
if(!_76ca&&_e671(e)){_4872();return;}
const _b1fe=_8bd4,_afe8=_1d32(e.state);
const _b9ce=_76ca;
const _afb6=_b9ce&&_afe8.length===_b9ce.comuns&&_8f73(_b1fe,_afe8)===_afe8.length;
if(_b9ce){clearTimeout(_b9ce.timer);_76ca=null;}
_8bd4=_afe8;
if(!_afb6&&_8f73(_b1fe,_afe8)===_afe8.length&&_afe8.length<_b1fe.length){
emPop=true;
try{
const _7b63=pilha.filter(c=>!_afe8.includes(c.id)).reverse();
for(const _3f6d of _7b63){
if(!_3f6d.dialogo.open)continue;
const _ef74=new Event('cancel',{cancelable:true});
const _1860=_3f6d.dialogo.dispatchEvent(_ef74);
if(_1860&&_3f6d.dialogo.open)_3f6d.dialogo.close();
if(!_1860&&_3f6d.dialogo.open)break;
}
}finally{emPop=false;_6fc8();}
}else _7b36();
_4872();
});
window.addEventListener("h\x61sh\x63hang\x65",()=>{_e671({state:history.state});});
function _f295(){
if(_d922)return;
_9278();
const corpo = document.body;
const _a2da = Math.max(0,window.innerWidth - raiz.clientWidth);
const _c9a7 = getComputedStyle(raiz).scrollbarGutter;
const _a88f = typeof CSS !== "unde\x66in\x65\x64" && CSS.supports("scro\x6c\x6cbar-g\x75tter",'stable');
_d922 ={
x: window.scrollX,y: window.scrollY,
padding: corpo.style.getPropertyValue("p\x61dding-i\x6el\x69ne-end"),
prioridade: corpo.style.getPropertyPriority("padding\x2dinline\x2dend"),
compensou: _a2da > 0 && !_a88f
};
if(_a2da > 0 && _a88f && !_c9a7?.includes('stable')){
raiz.classList.add("dialogo\x2dres\x65rvar-ba\x72ra");
}else if(_d922.compensou){
const _256c = parseFloat(getComputedStyle(corpo).paddingInlineEnd)|| 0;
corpo.style.setProperty("pad\x64ing-i\x6eline-\x65nd",`${_256c + _a2da}px`);
}
raiz.classList.add("dialogo-tr\x61v\x61r-rolag\x65m");
}
function _58ec(){
if(!_d922)return;
const _a9ba = _d922;
_d922 = null;
raiz.classList.remove("dialo\x67o-travar-ro\x6cag\x65m","dial\x6fgo-reser\x76\x61r-barra");
if(_a9ba.compensou){
if(_a9ba.padding)document.body.style.setProperty("paddi\x6eg-inline-\x65\x6ed",_a9ba.padding,_a9ba.prioridade);
else document.body.style.removeProperty("pad\x64ing\x2dinline-end");
}
if(window.scrollX !== _a9ba.x || window.scrollY !== _a9ba.y){
window.scrollTo({left: _a9ba.x,top: _a9ba.y,behavior: 'instant'});
}
}
function _6fc8(){
if(_4c5b())_f295();
else _58ec();
_7b36();
}
function reiniciarRolagem(_bcd7){
_bcd7.scrollTop=0;_bcd7.scrollLeft=0;
const corpo=_bcd7.querySelector(':scope > .corpo-dialogo');
if(corpo){corpo.scrollTop=0;corpo.scrollLeft=0;}
}
function abrir(dialogo,{reiniciar=false}={}){
_f295();
try{dialogo.showModal();if(reiniciar)reiniciarRolagem(dialogo);if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_321a});}
finally{_6fc8();}
}
function fechar(_4f7d){
try{_4f7d.close();}
finally{_6fc8();}
}
const _c064 = new MutationObserver(_7d4d =>{
if(_7d4d.some(r => r.type === "attri\x62u\x74\x65s" ? r.target.tagName === 'DIALOG' :
_d922 &&[...r.removedNodes].some(n => n.nodeType === 1 &&(n.tagName === 'DIALOG' || n.querySelector('dialog[open]')))))_6fc8();
});
_c064.observe(raiz,{subtree: true,childList: true,attributes: true,attributeFilter:['open']});
document.addEventListener('close',e =>{if(e.target.tagName === 'DIALOG')_6fc8();},true);
_6fc8();
return Object.freeze({abrir,fechar,configurarURL,reiniciarRolagem});
})();
