if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const ChartVidDialogos =(()=>{
const raiz = document.documentElement;
let _42b3 = null;
const _a416 =()=> !!document.querySelector('dialog[open]');
const sessao = Math.random().toString(36).slice(2)+ Date.now().toString(36);
const chave = "c\x68\x61rt\x76idModais";
let pilha =[],_e2b9 =[],_70a5 = 0,_c656 = null,emPop = false,_ff03 = false,_2e33 = true;
let _fbc2=null,_94b5=null,_76f5=location.href,_ab4d=history.state;
function _1cfc(n=pilha.length){return _fbc2?_fbc2(pilha.slice(0,n).map(c=>c.dialogo)):undefined;}
function _ccf2(){
if(!_fbc2)return;
const url=_1cfc();
if(url&&url!==location.href)history.replaceState(history.state,'',url);
_76f5=location.href;_ab4d=history.state;
}
function configurarURL(_5ca6,_1cfa){_fbc2=_5ca6;_94b5=_1cfa;_76f5=location.href;_ab4d=history.state;_aa86();}
function _2531(e){
if(!_94b5||e?.state?.[chave]||e?.state?.chartvidLinkVisitado)return false;
_94b5(_76f5,_ab4d);return true;
}
let _3f8d=null;
function _c839(){
if(!_2e33||!("s\x63\x72ollResto\x72ation" in history))return;
try{if(_3f8d===null)_3f8d=history.scrollRestoration;history.scrollRestoration='manual';}catch{}
}
function _5b49(){
if(_3f8d===null)return;
setTimeout(()=>{
if(pilha.length||_c656||_2e33&&_e2b9.length)return;
try{history.scrollRestoration=_3f8d;}catch{}
_3f8d=null;
},0);
}
const ids =()=> pilha.map(c => c.id);
function _51da(a,b){
let n=0;while(n<a.length&&n<b.length&&a[n]===b[n])n++;return n;
}
function _d337(e){
const m=e?.[chave];
return m?.sessao===sessao&&Array.isArray(m.ids)?m.ids:[];
}
function _aa86(){
if(_ff03||!_2e33)return;
_ff03=true;
queueMicrotask(()=>{_ff03=false;_f2c2();});
}
function _f2c2(){
if(emPop||_c656||!_2e33)return;
const _b7df=ids(),comuns=_51da(_e2b9,_b7df);
try{
if(comuns<_e2b9.length){
const _5d1f={comuns};
_c656=_5d1f;
history.go(comuns-_e2b9.length);
_5d1f.timer=setTimeout(()=>{
if(_c656!==_5d1f)return;
_c656=null;
_2e33=false;_5b49();
},1500);
return;
}
for(let n=comuns;n<_b7df.length;n++){
const _a9f7=_b7df.slice(0,n+1);
_c839();
history.pushState({...((history.state&&typeof history.state==='object')?history.state:{}),[chave]:{sessao,ids:_a9f7}},'',_1cfc(n+1)||location.href);
_e2b9=_a9f7;
}
_ccf2();
if(!_b7df.length)_5b49();
}catch{_2e33=false;_c656=null;_5b49();}
}
function _6dd6(){
pilha=pilha.filter(c=>c.dialogo.open&&c.dialogo.isConnected);
for(const dialogo of document.querySelectorAll('dialog[open]')){
if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_70a5});
}
_aa86();
if(!pilha.length&&!_2e33)_5b49();
}
window.addEventListener('popstate',e=>{
if(!_2e33)return;
if(!_c656&&_2531(e)){_aa86();return;}
const _8635=_e2b9,_4d19=_d337(e.state);
const _0059=_c656;
const _6bbf=_0059&&_4d19.length===_0059.comuns&&_51da(_8635,_4d19)===_4d19.length;
if(_0059){clearTimeout(_0059.timer);_c656=null;}
_e2b9=_4d19;
if(!_6bbf&&_51da(_8635,_4d19)===_4d19.length&&_4d19.length<_8635.length){
emPop=true;
try{
const _fd54=pilha.filter(c=>!_4d19.includes(c.id)).reverse();
for(const _3f02 of _fd54){
if(!_3f02.dialogo.open)continue;
const _72fc=new Event('cancel',{cancelable:true});
const _b462=_3f02.dialogo.dispatchEvent(_72fc);
if(_b462&&_3f02.dialogo.open)_3f02.dialogo.close();
if(!_b462&&_3f02.dialogo.open)break;
}
}finally{emPop=false;_ac43();}
}else _6dd6();
_aa86();
});
window.addEventListener("h\x61shcha\x6eg\x65",()=>{_2531({state:history.state});});
function _127a(){
if(_42b3)return;
_c839();
const corpo = document.body;
const _0ff5 = Math.max(0,window.innerWidth - raiz.clientWidth);
const _7e84 = getComputedStyle(raiz).scrollbarGutter;
const _0fb0 = typeof CSS !== "u\x6e\x64efined" && CSS.supports("s\x63rollbar-\x67\x75tter",'stable');
_42b3 ={
x: window.scrollX,y: window.scrollY,
padding: corpo.style.getPropertyValue("pa\x64ding-inl\x69ne-e\x6ed"),
prioridade: corpo.style.getPropertyPriority("p\x61dding-i\x6eline-\x65nd"),
compensou: _0ff5 > 0 && !_0fb0
};
if(_0ff5 > 0 && _0fb0 && !_7e84?.includes('stable')){
raiz.classList.add("dialogo\x2dreserv\x61r-b\x61rra");
}else if(_42b3.compensou){
const _c614 = parseFloat(getComputedStyle(corpo).paddingInlineEnd)|| 0;
corpo.style.setProperty("\x70add\x69ng\x2dinline-end",`${_c614 + _0ff5}px`);
}
raiz.classList.add("dialog\x6f-travar-\x72o\x6cagem");
}
function _1294(){
if(!_42b3)return;
const _b1c9 = _42b3;
_42b3 = null;
raiz.classList.remove("dial\x6fgo-travar-r\x6fla\x67em","dialo\x67o-\x72ese\x72var-barra");
if(_b1c9.compensou){
if(_b1c9.padding)document.body.style.setProperty("padding-i\x6el\x69ne\x2dend",_b1c9.padding,_b1c9.prioridade);
else document.body.style.removeProperty("padd\x69\x6e\x67-inline-end");
}
if(window.scrollX !== _b1c9.x || window.scrollY !== _b1c9.y){
window.scrollTo({left: _b1c9.x,top: _b1c9.y,behavior: 'instant'});
}
}
function _ac43(){
if(_a416())_127a();
else _1294();
_6dd6();
}
function reiniciarRolagem(_0822){
_0822.scrollTop=0;_0822.scrollLeft=0;
const corpo=_0822.querySelector(':scope > .corpo-dialogo');
if(corpo){corpo.scrollTop=0;corpo.scrollLeft=0;}
}
function _ed7a(){
const _78a9=parseFloat(getComputedStyle(raiz).zoom)||1;
const _12c8=window.visualViewport?.height||innerHeight;
if(_12c8>0&&_78a9>0)raiz.style.setProperty('--altura-janela-dialogo',`${_12c8/_78a9}px`);
}
let _accc=0;
const _c2df=el=>el?.parentElement||el?.getRootNode?.().host||null;
function _1d18(el,_8a73){
for(;el;el=_c2df(el))if(el.matches?.(_8a73))return el;
return null;
}
function _e5ee(pai,el){
for(;el;el=_c2df(el))if(el===pai)return true;
return false;
}
function _1a54(){
let alvo=document.activeElement;
while(alvo?.shadowRoot?.activeElement)alvo=alvo.shadowRoot.activeElement;
return alvo;
}
function _94d3(alvo){
const _839e=_1d18(alvo,'dialog[open]');
if(!_839e||!alvo.isConnected||_1a54()!==alvo||_1d18(alvo,'[popover],.menu-acoes,.menu-participante'))return;
const _9d12=_839e.querySelector(':scope > .cabecalho-dialogo');
const _ad5a=_839e.querySelector('.acoes-dialogo');
const _f0a1=_ad5a&&getComputedStyle(_ad5a).position==='sticky';
if(_e5ee(_9d12,alvo)||_f0a1&&_e5ee(_ad5a,alvo))return;
const caixa=_839e.getBoundingClientRect();
let topo=Math.max(0,caixa.top)+8,base=Math.min(innerHeight,caixa.bottom)-8;
if(_9d12&&getComputedStyle(_9d12).position==='sticky')
topo=Math.max(topo,_9d12.getBoundingClientRect().bottom+8);
if(_f0a1)
base=Math.min(base,_ad5a.getBoundingClientRect().top-8);
if(base<=topo)return;
for(let _ad47=_c2df(alvo);_ad47&&_e5ee(_839e,_ad47);_ad47=_c2df(_ad47)){
if(!/(auto|scroll)/.test(getComputedStyle(_ad47).overflowY)||_ad47.scrollHeight<=_ad47.clientHeight)continue;
const _b5d6=_ad47.getBoundingClientRect();
const _a502=Math.max(topo,_b5d6.top+2),fim=Math.min(base,_b5d6.bottom-2);
if(fim<=_a502)continue;
const campo=alvo.getBoundingClientRect();
const _8abe=campo.height>fim-_a502
?(campo.top+campo.bottom-_a502-fim)/2
: campo.top<_a502?campo.top-_a502:campo.bottom>fim?campo.bottom-fim:0;
const _4216=_b5d6.height/_ad47.offsetHeight;
if(Math.abs(_8abe)>1)_ad47.scrollTop+=_8abe/(Number.isFinite(_4216)&&_4216>0?_4216:1);
if(_ad47===_839e)break;
}
}
const _9a68=new WeakSet();
function _d3ed(e){
cancelAnimationFrame(_accc);
const _c4c1=e.composedPath(),alvo=_c4c1[0];
for(const no of _c4c1)if(no instanceof ShadowRoot&&!_9a68.has(no)){
_9a68.add(no);no.addEventListener('focusin',_d3ed);
}
_accc=requestAnimationFrame(()=>_94d3(alvo));
}
document.addEventListener('focusin',_d3ed);
function _18bd(){
_ed7a();
cancelAnimationFrame(_accc);
const alvo=_1a54();
_accc=requestAnimationFrame(()=>_94d3(alvo));
}
window.addEventListener('resize',_18bd);
window.visualViewport?.addEventListener('resize',_18bd);
_ed7a();
function abrir(dialogo,{reiniciar=false}={}){
_ed7a();
_127a();
try{dialogo.showModal();if(reiniciar)reiniciarRolagem(dialogo);if(!pilha.some(c=>c.dialogo===dialogo))pilha.push({dialogo,id:++_70a5});}
finally{_ac43();}
}
function fechar(_88da){
try{_88da.close();}
finally{_ac43();}
}
const _556b = new MutationObserver(_b98b =>{
if(_b98b.some(r => r.type === "attr\x69\x62ute\x73" ? r.target.tagName === 'DIALOG' :
_42b3 &&[...r.removedNodes].some(n => n.nodeType === 1 &&(n.tagName === 'DIALOG' || n.querySelector('dialog[open]')))))_ac43();
});
_556b.observe(raiz,{subtree: true,childList: true,attributes: true,attributeFilter:['open']});
document.addEventListener('close',e =>{if(e.target.tagName === 'DIALOG')_ac43();},true);
_ac43();
return Object.freeze({abrir,fechar,configurarURL,reiniciarRolagem});
})();
