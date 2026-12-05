if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const ChartVidDialogos =(()=>{
const raiz = document.documentElement;
let _4c73 = null;
const _a425 =()=> !!document.querySelector('dialog[open]');
const sessao = Math.random().toString(36).slice(2)+ Date.now().toString(36);
const chave = "char\x74vidMod\x61\x69s";
let pilha =[],_47e2 =[],_cd73 = 0,_45e6 = null,emPop = false,_98da = false,_6cf2 = true;
const _98ba = history.state;
let _2660=null;
function _d67b(){
if(!_6cf2||!("sc\x72\x6fllResto\x72ation" in history))return;
try{if(_2660===null)_2660=history.scrollRestoration;history.scrollRestoration='manual';}catch{}
}
function _b570(){
if(_2660===null)return;
setTimeout(()=>{
if(pilha.length||_45e6||_6cf2&&_47e2.length)return;
try{history.scrollRestoration=_2660;}catch{}
_2660=null;
},0);
}
const ids =()=> pilha.map(c => c.id);
function _e110(a,b){
let n=0;while(n<a.length&&n<b.length&&a[n]===b[n])n++;return n;
}
function _3d44(e){
const m=e?.[chave];
return m?.sessao===sessao&&Array.isArray(m.ids)?m.ids:[];
}
function _3fa9(){
if(_98da||!_6cf2)return;
_98da=true;
queueMicrotask(()=>{_98da=false;_8545();});
}
function _8545(){
if(emPop||_45e6||!_6cf2)return;
const _7e53=ids(),comuns=_e110(_47e2,_7e53);
try{
if(comuns<_47e2.length){
const _317b={comuns};
_45e6=_317b;
history.go(comuns-_47e2.length);
_317b.timer=setTimeout(()=>{
if(_45e6!==_317b)return;
_45e6=null;
_6cf2=false;_b570();
},1500);
return;
}
for(let n=comuns;n<_7e53.length;n++){
const _182e=_7e53.slice(0,n+1);
_d67b();
history.pushState({...((_98ba&&typeof _98ba==='object')?_98ba:{}),[chave]:{sessao,ids:_182e}},'');
_47e2=_182e;
}
if(!_7e53.length)_b570();
}catch{_6cf2=false;_45e6=null;_b570();}
}
function _1f4d(){
pilha=pilha.filter(c=>c.dialogo.open&&c.dialogo.isConnected);
for(const dialogo of document.querySelectorAll('dialog[open]')){
if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_cd73});
}
_3fa9();
if(!pilha.length&&!_6cf2)_b570();
}
window.addEventListener('popstate',e=>{
if(!_6cf2)return;
const _b509=_47e2,_7522=_3d44(e.state);
const _65ba=_45e6;
const _71c1=_65ba&&_7522.length===_65ba.comuns&&_e110(_b509,_7522)===_7522.length;
if(_65ba){clearTimeout(_65ba.timer);_45e6=null;}
_47e2=_7522;
if(!_71c1&&_e110(_b509,_7522)===_7522.length&&_7522.length<_b509.length){
emPop=true;
try{
const _4496=pilha.filter(c=>!_7522.includes(c.id)).reverse();
for(const _8f38 of _4496){
if(!_8f38.dialogo.open)continue;
const _76c4=new Event('cancel',{cancelable:true});
const _0ec6=_8f38.dialogo.dispatchEvent(_76c4);
if(_0ec6&&_8f38.dialogo.open)_8f38.dialogo.close();
if(!_0ec6&&_8f38.dialogo.open)break;
}
}finally{emPop=false;_1bd7();}
}else _1f4d();
_3fa9();
});
function _5707(){
if(_4c73)return;
_d67b();
const corpo = document.body;
const _6fac = Math.max(0,window.innerWidth - raiz.clientWidth);
const _8886 = getComputedStyle(raiz).scrollbarGutter;
const _83f0 = typeof CSS !== "u\x6ede\x66ine\x64" && CSS.supports("scro\x6clb\x61r-gu\x74ter",'stable');
_4c73 ={
x: window.scrollX,y: window.scrollY,
padding: corpo.style.getPropertyValue("pa\x64ding-in\x6cine-end"),
prioridade: corpo.style.getPropertyPriority("padding-i\x6elin\x65-e\x6ed"),
compensou: _6fac > 0 && !_83f0
};
if(_6fac > 0 && _83f0 && !_8886?.includes('stable')){
raiz.classList.add("dialog\x6f-reservar-\x62a\x72ra");
}else if(_4c73.compensou){
const _c81f = parseFloat(getComputedStyle(corpo).paddingInlineEnd)|| 0;
corpo.style.setProperty("padding-\x69nline\x2den\x64",`${_c81f + _6fac}px`);
}
raiz.classList.add("di\x61logo-travar-r\x6fla\x67em");
}
function _fa7a(){
if(!_4c73)return;
const _3b0b = _4c73;
_4c73 = null;
raiz.classList.remove("\x64i\x61logo-\x74ravar-rolagem","di\x61l\x6f\x67o-reservar-barra");
if(_3b0b.compensou){
if(_3b0b.padding)document.body.style.setProperty("\x70adding-i\x6eline-en\x64",_3b0b.padding,_3b0b.prioridade);
else document.body.style.removeProperty("pad\x64ing\x2dinline-e\x6ed");
}
if(window.scrollX !== _3b0b.x || window.scrollY !== _3b0b.y){
window.scrollTo({left: _3b0b.x,top: _3b0b.y,behavior: 'instant'});
}
}
function _1bd7(){
if(_a425())_5707();
else _fa7a();
_1f4d();
}
function abrir(dialogo){
_5707();
try{dialogo.showModal();if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_cd73});}
finally{_1bd7();}
}
function fechar(_369e){
try{_369e.close();}
finally{_1bd7();}
}
const _7f1c = new MutationObserver(_da21 =>{
if(_da21.some(r => r.type === "\x61\x74\x74ributes" ? r.target.tagName === 'DIALOG' :
_4c73 &&[...r.removedNodes].some(n => n.nodeType === 1 &&(n.tagName === 'DIALOG' || n.querySelector('dialog[open]')))))_1bd7();
});
_7f1c.observe(raiz,{subtree: true,childList: true,attributes: true,attributeFilter:['open']});
document.addEventListener('close',e =>{if(e.target.tagName === 'DIALOG')_1bd7();},true);
_1bd7();
return Object.freeze({abrir,fechar});
})();
