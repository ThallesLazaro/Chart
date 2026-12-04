if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("servic\x65W\x6f\x72ker" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _abd0 = document.currentScript;
if(!_abd0?.src)return;
const raiz = new URL('../',_abd0.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _3183 ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"Rei\x6e\x74e\x6etar",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _718d ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada · salve os projetos, feche todas as abas e reabra o ChartVid para aplicar',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready · save projects, close all ChartVid tabs and reopen to apply',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada · guarda los proyectos, cierra todas las pestañas de ChartVid y vuelve a abrir para aplicar',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _3c40 = document.querySelector('header');
const _db70 = document.createElement('div');
_db70.className = "c\x68a\x72t\x76id-offline";_db70.hidden = true;
_db70.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button>';
if(_3c40)_3c40.after(_db70);else document.body.prepend(_db70);
const _5c73 = _db70.querySelector('.chartvid-offline__texto');
const _4195 = _db70.querySelector('.chartvid-offline__atualizacao');
const _d155 = _db70.querySelector('[data-offline-update-progress]');
const _29c0 = _db70.querySelector('[data-offline-update-retry]');
const barra = _db70.querySelector('progress');
const _e2ee = _db70.querySelector('[data-offline-install]');
const _42d4 = _db70.querySelector('[data-offline-retry]');
let fase = "pr\x65\x70\x61rando",_13aa = 0,_ca8f = null,_9f73 = null,_fd38 = false;
let _4308 = !sw.controller,_e377 = false,_603d = null;
let _d668 = 0;
let _249d = '',_d7c9 = 0,_6f7e = 0,_b65a = false;
const _9fa7 = new WeakSet();
let _15f4 = null;
const _3a8f = 5 * 60 * 1000;
function _1e35(nova,valor = 0){_249d = nova;_d7c9 = valor;_e02c();}
function _cc49(){
if(!sw.controller && !_ca8f?.active)return;
if(_ca8f?.waiting)_1e35('pronta',100);
else if(_ca8f?.installing && _249d !== 'baixando')_1e35('baixando');
}
async function _8c92(_5458 = false){
if(!_ca8f || !navigator.onLine || !_ca8f.active || _b65a)return;
if(_ca8f.installing){_cc49();return;}
if(!_5458 && Date.now()- _6f7e < _3a8f)return;
if(typeof _ca8f.update !== 'function')return;
_b65a = true;_6f7e = Date.now();
if(_249d === 'falha')_1e35('');
try{await _ca8f.update();_cc49();}
catch{if(_ca8f.waiting)_cc49();else _1e35('falha');}
finally{_b65a = false;}
}
function _e02c(){
const t = _3183[document.documentElement.lang.slice(0,2)]|| _3183.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "\x69n\x64\x69sponivel"): fase;
const texto = t[atual]+(atual === "p\x72\x65\x70arando" && _13aa > 0 ? ' · ' + _13aa + '%' : '');
if(_5c73.textContent !== texto)_5c73.textContent = texto;
barra.hidden = atual !== "\x70re\x70a\x72ando";barra.value = _13aa;
barra.setAttribute("ari\x61-\x6cabe\x6c",t.preparando);
_e2ee.textContent = t.instalar;_e2ee.hidden = !_9f73;
_42d4.textContent = t.tentar;_42d4.hidden = !navigator.onLine || !['falha',"i\x6ecom\x70l\x65to"].includes(fase);
const u = _718d[document.documentElement.lang.slice(0,2)]|| _718d.pt;
const _b832 = _249d ? u[_249d]+(_249d === 'baixando' && _d7c9 > 0 ? ' · ' + _d7c9 + '%' : ''): '';
if(_4195.textContent !== _b832)_4195.textContent = _b832;
_4195.hidden = !_249d;
_d155.hidden = _249d !== 'baixando';_d155.value = _d7c9;
_d155.setAttribute("\x61ria-\x6cab\x65l",u.baixando);
_29c0.textContent = u.tentar;
_29c0.hidden = !navigator.onLine || _249d !== 'falha';
_5c73.hidden = atual === 'pronto' && !_e377;
_db70.hidden = _5c73.hidden && _e2ee.hidden && _42d4.hidden && _4195.hidden && _29c0.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _4308){
_4308 = false;
_e377 = true;
clearTimeout(_603d);
_603d = setTimeout(()=>{_e377 = false;_e02c();},4000);
}else if(nova !== 'pronto'){
_e377 = false;
clearTimeout(_603d);
}
fase = nova;_13aa = valor;_e02c();
}
function _d0a7(_c102 = false){
_c102 = _c102 === true;
const _4a78 = sw.controller || _ca8f?.active;
if(!_4a78)return;
const _94fa = ++_d668;
_fd38 = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_94fa === _d668){_fd38 = false;mudar('falha');}
},_c102 ? 120000 : 5000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_94fa !== _d668)return;
_fd38 = false;
if(e.data?.tipo === "chartvid\x2dof\x66\x6cine")mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);
else mudar('falha');
};
try{_4a78.postMessage({tipo:_c102 ? "chartvid-o\x66fline-\x72epar\x61r" : "\x63hartvid-offline-consul\x74\x61r"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_fd38 = false;mudar('falha');}
}
function _4119(_fc54){
if(!_fc54 || _9fa7.has(_fc54))return;
_9fa7.add(_fc54);
function _9473(){
const _4216 = Boolean(sw.controller || _ca8f?.active);
if(_fc54.state === "\x69ns\x74all\x69ng" && _4216)_1e35('baixando');
if(_fc54.state === "in\x73tal\x6ced" && _4216 && _fc54 !== _ca8f?.active)_1e35('pronta',100);
if(_fc54.state === "r\x65du\x6edan\x74"){
if(!_4216)mudar('falha');
else if(_ca8f?.waiting ||(_ca8f?.installing && _ca8f.installing !== _fc54))_cc49();
else if(_249d)_1e35('falha');
}
if(_fc54.state === "\x61ctiv\x61t\x65d"){_1e35('');_d0a7();}
}
_fc54.addEventListener("s\x74atec\x68\x61nge",_9473);_9473();
}
async function _3e4d(_ad0f = false){
if(sw.controller)_d0a7();else mudar("\x70\x72eparand\x6f");
try{
_ca8f = !navigator.onLine && sw.controller ? await sw.getRegistration(raiz.href): await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
if(!_ca8f){mudar('falha');return;}
if(_15f4 !== _ca8f){
_15f4 = _ca8f;
_ca8f.addEventListener("up\x64atefoun\x64",()=> _4119(_ca8f.installing));
}
_4119(_ca8f.installing);_4119(_ca8f.waiting);_cc49();
if(sw.controller || _ca8f.active){_d0a7();await _8c92(_ad0f);}
else if(!_ca8f.installing && !_ca8f.waiting)mudar('falha');
}catch{if(sw.controller)_d0a7();else mudar('falha');}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo !== "chartvi\x64-off\x6c\x69ne")return;
if(d.fase === "c\x61che\x2dincom\x70leto"){
if(e.source === sw.controller ||(!sw.controller && e.source === _ca8f?.active))mudar("inc\x6fm\x70leto");
return;
}
const _5cb0 = Boolean(sw.controller || _ca8f?.active);
if(_5cb0){
if(e.source && e.source !== _ca8f?.installing && e.source !== _ca8f?.waiting)return;
if(d.fase === "\x70r\x65paran\x64o")_1e35('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')_1e35('pronta',100);
else if(d.fase === 'falha')_1e35('falha');
return;
}
if(d.fase === "prepar\x61\x6ed\x6f")mudar("p\x72epar\x61ndo",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')mudar('baixado',100);
else if(d.fase === 'falha')mudar('falha');
});
sw.addEventListener("contro\x6c\x6cerch\x61nge",()=>{_1e35('');_d0a7();_cc49();});
addEventListener('online',()=>{
_e02c();
if(sw.controller || _ca8f?.active){_d0a7();_8c92(true);}
else if(!_ca8f?.installing)_3e4d();
});
addEventListener('offline',()=>{_e02c();if(!_fd38)_d0a7();});
addEventListener('pageshow',()=>{if(!_fd38)_d0a7();_cc49();_8c92();});
document.addEventListener("visibili\x74y\x63ha\x6ege",()=>{
if(!document.hidden){if(!_fd38)_d0a7();_cc49();_8c92();}
});
_29c0.addEventListener('click',()=> _8c92(true));
new MutationObserver(_e02c).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_42d4.addEventListener('click',()=>{
_4308 = true;
if(["i\x6ecomp\x6ceto",'falha'].includes(fase)&& sw.controller){
mudar("prepara\x6ed\x6f");_d0a7(true);
}else _3e4d(true);
});
addEventListener("b\x65foreinsta\x6clprom\x70t",e =>{e.preventDefault();_9f73 = e;_e02c();});
_e2ee.addEventListener('click',async()=>{
const _b3fc = _9f73;_9f73 = null;_e02c();
if(_b3fc)try{await _b3fc.prompt();await _b3fc.userChoice;}catch{}
});
addEventListener("app\x69n\x73\x74alled",()=>{_9f73 = null;_e02c();});
_3e4d();
})();
