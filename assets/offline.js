if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("service\x57or\x6ber" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _6d42 = document.currentScript;
if(!_6d42?.src)return;
const raiz = new URL('../',_6d42.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _13d1 ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"Reinte\x6et\x61\x72",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _2a6d ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada · se houver editor ou aba antiga aberta, salve e feche as abas para aplicar',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready · if an editor or older tab is open, save and close the tabs to apply',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada · si hay un editor o pestaña antigua abierta, guarda y cierra las pestañas para aplicar',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _db7e = document.querySelector('header');
const _9068 = document.createElement('div');
_9068.className = "c\x68a\x72tvid-\x6fffline";_9068.hidden = true;
_9068.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button>';
if(_db7e)_db7e.after(_9068);else document.body.prepend(_9068);
const _6a3b = _9068.querySelector('.chartvid-offline__texto');
const _8a8a = _9068.querySelector('.chartvid-offline__atualizacao');
const _fd91 = _9068.querySelector('[data-offline-update-progress]');
const _1fac = _9068.querySelector('[data-offline-update-retry]');
const barra = _9068.querySelector('progress');
const _c456 = _9068.querySelector('[data-offline-install]');
const _1d0a = _9068.querySelector('[data-offline-retry]');
let fase = "pre\x70aran\x64o",_8c07 = 0,_5cbd = null,_44a9 = null,_08c9 = false;
let _3696 = !sw.controller,_8e7d = false,_3132 = null;
let _ac43 = 0;
let _2495 = '',_367c = 0,_4d24 = 0,_779d = false;
const _802c = new WeakSet();
let _da2f = null;
const _8c97 = 60 * 1000;
const _44a5 = /\/editor(?:\.html)?\/?$/i.test(location.pathname)|| Boolean(document.getElementById('autosave'));
let _2b7b = null,_f61c = false;
function _ff47(){
return !_44a5 && !_f61c && window.top === window && !document.querySelector('dialog[open], :fullscreen');
}
function _060c(){
if(_5cbd?.waiting && sw.controller && _ff47()){
try{_5cbd.waiting.postMessage({tipo:"chartvid-of\x66line\x2dativar-segu\x72o"});}catch{}
}
}
function _9ed7(nova,valor = 0){_2495 = nova;_367c = valor;_a2e1();}
function _c4f4(){
if(!sw.controller && !_5cbd?.active)return;
if(_5cbd?.waiting){_9ed7('pronta',100);_060c();}
else if(_5cbd?.installing && _2495 !== 'baixando')_9ed7('baixando');
}
async function _e6cd(_d0c3 = false){
if(!_5cbd || !navigator.onLine || !_5cbd.active || _779d)return;
if(_5cbd.installing){_c4f4();return;}
if(!_d0c3 && Date.now()- _4d24 < _8c97)return;
if(typeof _5cbd.update !== 'function')return;
_779d = true;_4d24 = Date.now();
if(_2495 === 'falha')_9ed7('');
try{await _5cbd.update();_c4f4();}
catch{if(_5cbd.waiting)_c4f4();else _9ed7('falha');}
finally{_779d = false;}
}
function _a2e1(){
const t = _13d1[document.documentElement.lang.slice(0,2)]|| _13d1.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "in\x64isponive\x6c"): fase;
const texto = t[atual]+(atual === "pr\x65pa\x72ando" && _8c07 > 0 ? ' · ' + _8c07 + '%' : '');
if(_6a3b.textContent !== texto)_6a3b.textContent = texto;
barra.hidden = atual !== "pr\x65\x70aran\x64o";barra.value = _8c07;
barra.setAttribute("\x61ria-\x6c\x61bel",t.preparando);
_c456.textContent = t.instalar;_c456.hidden = !_44a9;
_1d0a.textContent = t.tentar;_1d0a.hidden = !navigator.onLine || !['falha',"\x69ncom\x70le\x74o"].includes(fase);
const u = _2a6d[document.documentElement.lang.slice(0,2)]|| _2a6d.pt;
const _5a12 = _2495 ? u[_2495]+(_2495 === 'baixando' && _367c > 0 ? ' · ' + _367c + '%' : ''): '';
if(_8a8a.textContent !== _5a12)_8a8a.textContent = _5a12;
_8a8a.hidden = !_2495;
_fd91.hidden = _2495 !== 'baixando';_fd91.value = _367c;
_fd91.setAttribute("ar\x69a-l\x61\x62el",u.baixando);
_1fac.textContent = u.tentar;
_1fac.hidden = !navigator.onLine || _2495 !== 'falha';
_6a3b.hidden = atual === 'pronto' && !_8e7d;
_9068.hidden = _6a3b.hidden && _c456.hidden && _1d0a.hidden && _8a8a.hidden && _1fac.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _3696){
_3696 = false;
_8e7d = true;
clearTimeout(_3132);
_3132 = setTimeout(()=>{_8e7d = false;_a2e1();},4000);
}else if(nova !== 'pronto'){
_8e7d = false;
clearTimeout(_3132);
}
fase = nova;_8c07 = valor;_a2e1();
}
function _d8ca(_417b = false){
_417b = _417b === true;
const _97f4 = sw.controller || _5cbd?.active;
if(!_97f4)return;
const _fe25 = ++_ac43;
_08c9 = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_fe25 === _ac43){_08c9 = false;mudar('falha');}
},_417b ? 120000 : 5000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_fe25 !== _ac43)return;
_08c9 = false;
if(e.data?.tipo === "chartvid-of\x66l\x69ne")mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);
else mudar('falha');
};
try{_97f4.postMessage({tipo:_417b ? "chartvi\x64-offline-repara\x72" : "chartvid-o\x66f\x6cine-\x63onsultar"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_08c9 = false;mudar('falha');}
}
function _dc5a(_1c3f){
if(!_1c3f || _802c.has(_1c3f))return;
_802c.add(_1c3f);
function _62e0(){
const _add0 = Boolean(sw.controller || _5cbd?.active);
if(_1c3f.state === "\x69ns\x74allin\x67" && _add0)_9ed7('baixando');
if(_1c3f.state === "i\x6es\x74al\x6ced" && _add0 && _1c3f !== _5cbd?.active){_9ed7('pronta',100);_060c();}
if(_1c3f.state === "r\x65dund\x61\x6et"){
if(!_add0)mudar('falha');
else if(_5cbd?.waiting ||(_5cbd?.installing && _5cbd.installing !== _1c3f))_c4f4();
else if(_2495)_9ed7('falha');
}
if(_1c3f.state === "activa\x74e\x64"){_9ed7('');_d8ca();}
}
_1c3f.addEventListener("\x73ta\x74echan\x67e",_62e0);_62e0();
}
async function _bf95(_3b7f = false){
if(sw.controller)_d8ca();else mudar("pre\x70a\x72a\x6edo");
try{
_5cbd = !navigator.onLine && sw.controller ? await sw.getRegistration(raiz.href): await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
if(!_5cbd){mudar('falha');return;}
if(_da2f !== _5cbd){
_da2f = _5cbd;
_5cbd.addEventListener("\x75\x70datefoun\x64",()=> _dc5a(_5cbd.installing));
}
_dc5a(_5cbd.installing);_dc5a(_5cbd.waiting);_c4f4();
if(sw.controller || _5cbd.active){_d8ca();await _e6cd(_3b7f);}
else if(!_5cbd.installing && !_5cbd.waiting)mudar('falha');
}catch{if(sw.controller)_d8ca();else mudar('falha');}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo === "chartvid-offline-consen\x74\x69me\x6eto"){
if(!e.ports?.[0])return;
const permitido = Boolean(e.source && e.source === _5cbd?.waiting && sw.controller && _ff47());
if(permitido)_2b7b = e.source;
e.ports[0].postMessage({permitido,geracao:d.geracao});
return;
}
if(d?.tipo !== "chart\x76id-of\x66line")return;
if(d.fase === "\x63ach\x65\x2dincompleto"){
if(e.source === sw.controller ||(!sw.controller && e.source === _5cbd?.active))mudar("inc\x6f\x6dplet\x6f");
return;
}
const _bf76 = Boolean(sw.controller || _5cbd?.active);
if(_bf76){
if(e.source && e.source !== _5cbd?.installing && e.source !== _5cbd?.waiting)return;
if(d.fase === "\x70repara\x6edo")_9ed7('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')_9ed7('pronta',100);
else if(d.fase === 'falha')_9ed7('falha');
return;
}
if(d.fase === "prep\x61\x72a\x6edo")mudar("pre\x70ar\x61nd\x6f",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')mudar('baixado',100);
else if(d.fase === 'falha')mudar('falha');
});
sw.addEventListener("contr\x6f\x6clerchan\x67e",()=>{
if(_2b7b && sw.controller === _2b7b && _ff47()){
_f61c = true;
location.reload();
return;
}
_2b7b = null;
_9ed7('');_d8ca();_c4f4();
});
setInterval(()=>{if(!document.hidden && navigator.onLine){_e6cd();_060c();}},15000);
addEventListener('online',()=>{
_a2e1();
if(sw.controller || _5cbd?.active){_d8ca();_e6cd(true);}
else if(!_5cbd?.installing)_bf95();
});
addEventListener('offline',()=>{_a2e1();if(!_08c9)_d8ca();});
addEventListener('pageshow',()=>{if(!_08c9)_d8ca();_c4f4();_e6cd();});
document.addEventListener("visibilitycha\x6e\x67\x65",()=>{
if(!document.hidden){if(!_08c9)_d8ca();_c4f4();_e6cd();}
});
_1fac.addEventListener('click',()=> _e6cd(true));
new MutationObserver(_a2e1).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_1d0a.addEventListener('click',()=>{
_3696 = true;
if(["i\x6ecomp\x6c\x65to",'falha'].includes(fase)&& sw.controller){
mudar("pr\x65p\x61rando");_d8ca(true);
}else _bf95(true);
});
addEventListener("\x62\x65foreinstal\x6cprompt",e =>{e.preventDefault();_44a9 = e;_a2e1();});
_c456.addEventListener('click',async()=>{
const _58bf = _44a9;_44a9 = null;_a2e1();
if(_58bf)try{await _58bf.prompt();await _58bf.userChoice;}catch{}
});
addEventListener("a\x70\x70installed",()=>{_44a9 = null;_a2e1();});
_bf95();
})();
