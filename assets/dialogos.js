if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const ChartVidDialogos =(()=>{
const raiz = document.documentElement;
let _98bc = null;
const _bdbf =()=> !!document.querySelector('dialog[open]');
function _8ca5(){
if(_98bc)return;
const corpo = document.body;
const _1eb1 = Math.max(0,window.innerWidth - raiz.clientWidth);
const _00cc = getComputedStyle(raiz).scrollbarGutter;
const _dbd8 = typeof CSS !== "\x75nd\x65f\x69ned" && CSS.supports("scrol\x6cbar-gut\x74er",'stable');
_98bc ={
x: window.scrollX,y: window.scrollY,
padding: corpo.style.getPropertyValue("padding\x2dinli\x6ee-\x65nd"),
prioridade: corpo.style.getPropertyPriority("padd\x69\x6eg\x2dinline-end"),
compensou: _1eb1 > 0 && !_dbd8
};
if(_1eb1 > 0 && _dbd8 && !_00cc?.includes('stable')){
raiz.classList.add("dialogo-re\x73ervar-b\x61rr\x61");
}else if(_98bc.compensou){
const _6a6d = parseFloat(getComputedStyle(corpo).paddingInlineEnd)|| 0;
corpo.style.setProperty("padding\x2dinline-e\x6e\x64",`${_6a6d + _1eb1}px`);
}
raiz.classList.add("dial\x6fgo-t\x72\x61var-rolagem");
}
function _255c(){
if(!_98bc)return;
const _1c57 = _98bc;
_98bc = null;
raiz.classList.remove("di\x61lo\x67o-travar-\x72olagem","dialo\x67o-reservar-b\x61rr\x61");
if(_1c57.compensou){
if(_1c57.padding)document.body.style.setProperty("pa\x64ding-inli\x6ee-end",_1c57.padding,_1c57.prioridade);
else document.body.style.removeProperty("pad\x64ing-\x69nline\x2dend");
}
if(window.scrollX !== _1c57.x || window.scrollY !== _1c57.y){
window.scrollTo({left: _1c57.x,top: _1c57.y,behavior: 'instant'});
}
}
function _cb5d(){
if(_bdbf())_8ca5();
else _255c();
}
function abrir(_6b0a){
_8ca5();
try{_6b0a.showModal();}
finally{_cb5d();}
}
function fechar(_5c92){
try{_5c92.close();}
finally{_cb5d();}
}
const _6324 = new MutationObserver(_bb8a =>{
if(_bb8a.some(r => r.type === "at\x74\x72i\x62utes" ? r.target.tagName === 'DIALOG' :
_98bc &&[...r.removedNodes].some(n => n.nodeType === 1 &&(n.tagName === 'DIALOG' || n.querySelector('dialog[open]')))))_cb5d();
});
_6324.observe(raiz,{subtree: true,childList: true,attributes: true,attributeFilter:['open']});
document.addEventListener('close',e =>{if(e.target.tagName === 'DIALOG')_cb5d();},true);
_cb5d();
return Object.freeze({abrir,fechar});
})();
