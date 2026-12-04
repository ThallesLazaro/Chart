if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("serv\x69\x63eW\x6frker" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _1c09 = document.currentScript;
if(!_1c09?.src)return;
const raiz = new URL('../',_1c09.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _0c71 ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"R\x65i\x6e\x74entar",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _8861 ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada · salve os projetos, feche todas as abas e reabra o ChartVid para aplicar',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready · save projects, close all ChartVid tabs and reopen to apply',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada · guarda los proyectos, cierra todas las pestañas de ChartVid y vuelve a abrir para aplicar',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _ec6b = document.querySelector('header');
const _8055 = document.createElement('div');
_8055.className = "chartvid-o\x66f\x6cine";_8055.hidden = true;
_8055.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button>';
if(_ec6b)_ec6b.after(_8055);else document.body.prepend(_8055);
const _9d9b = _8055.querySelector('.chartvid-offline__texto');
const _2251 = _8055.querySelector('.chartvid-offline__atualizacao');
const _f0b9 = _8055.querySelector('[data-offline-update-progress]');
const _b58f = _8055.querySelector('[data-offline-update-retry]');
const barra = _8055.querySelector('progress');
const _7c27 = _8055.querySelector('[data-offline-install]');
const _2136 = _8055.querySelector('[data-offline-retry]');
let fase = "pre\x70\x61rando",_533c = 0,_b7f1 = null,_d171 = null,_f47b = false;
let _7168 = 0;
let _4df3 = '',_8e67 = 0,_ddc1 = 0,_fd51 = false;
const _1bf5 = new WeakSet();
let _d454 = null;
const _83ff = 5 * 60 * 1000;
function _301d(nova,valor = 0){_4df3 = nova;_8e67 = valor;_ce9d();}
function _dd78(){
if(!sw.controller && !_b7f1?.active)return;
if(_b7f1?.waiting)_301d('pronta',100);
else if(_b7f1?.installing && _4df3 !== 'baixando')_301d('baixando');
}
async function _1ab6(_d17f = false){
if(!_b7f1 || !navigator.onLine || !_b7f1.active || _fd51)return;
if(_b7f1.installing){_dd78();return;}
if(!_d17f && Date.now()- _ddc1 < _83ff)return;
if(typeof _b7f1.update !== 'function')return;
_fd51 = true;_ddc1 = Date.now();
if(_4df3 === 'falha')_301d('');
try{await _b7f1.update();_dd78();}
catch{if(_b7f1.waiting)_dd78();else _301d('falha');}
finally{_fd51 = false;}
}
function _ce9d(){
const t = _0c71[document.documentElement.lang.slice(0,2)]|| _0c71.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "in\x64\x69spon\x69vel"): fase;
const texto = t[atual]+(atual === "p\x72e\x70ara\x6edo" && _533c > 0 ? ' · ' + _533c + '%' : '');
if(_9d9b.textContent !== texto)_9d9b.textContent = texto;
barra.hidden = atual !== "pr\x65parando";barra.value = _533c;
barra.setAttribute("a\x72ia-la\x62el",t.preparando);
_7c27.textContent = t.instalar;_7c27.hidden = !_d171;
_2136.textContent = t.tentar;_2136.hidden = !navigator.onLine || !['falha',"i\x6ecomplet\x6f"].includes(fase);
const u = _8861[document.documentElement.lang.slice(0,2)]|| _8861.pt;
const _4f30 = _4df3 ? u[_4df3]+(_4df3 === 'baixando' && _8e67 > 0 ? ' · ' + _8e67 + '%' : ''): '';
if(_2251.textContent !== _4f30)_2251.textContent = _4f30;
_2251.hidden = !_4df3;
_f0b9.hidden = _4df3 !== 'baixando';_f0b9.value = _8e67;
_f0b9.setAttribute("a\x72\x69a-\x6cabel",u.baixando);
_b58f.textContent = u.tentar;
_b58f.hidden = !navigator.onLine || _4df3 !== 'falha';
_8055.hidden = false;
}
function mudar(nova,valor = 0){fase = nova;_533c = valor;_ce9d();}
function _476b(_813f = false){
_813f = _813f === true;
const _8ffd = sw.controller || _b7f1?.active;
if(!_8ffd)return;
const _768d = ++_7168;
_f47b = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_768d === _7168){_f47b = false;mudar('falha');}
},_813f ? 120000 : 5000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_768d !== _7168)return;
_f47b = false;
if(e.data?.tipo === "chartv\x69d-o\x66fline")mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);
else mudar('falha');
};
try{_8ffd.postMessage({tipo:_813f ? "chartvid-offlin\x65-\x72e\x70arar" : "chartvi\x64-offline-consu\x6cta\x72"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_f47b = false;mudar('falha');}
}
function _a239(_6782){
if(!_6782 || _1bf5.has(_6782))return;
_1bf5.add(_6782);
function _ef74(){
const _34ab = Boolean(sw.controller || _b7f1?.active);
if(_6782.state === "\x69nst\x61lli\x6eg" && _34ab)_301d('baixando');
if(_6782.state === "instal\x6ce\x64" && _34ab && _6782 !== _b7f1?.active)_301d('pronta',100);
if(_6782.state === "re\x64\x75nd\x61nt"){
if(!_34ab)mudar('falha');
else if(_b7f1?.waiting ||(_b7f1?.installing && _b7f1.installing !== _6782))_dd78();
else if(_4df3)_301d('falha');
}
if(_6782.state === "a\x63ti\x76at\x65d"){_301d('');_476b();}
}
_6782.addEventListener("sta\x74ech\x61nge",_ef74);_ef74();
}
async function _147a(_7dfb = false){
if(sw.controller)_476b();else mudar("pr\x65par\x61ndo");
try{
_b7f1 = !navigator.onLine && sw.controller ? await sw.getRegistration(raiz.href): await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
if(!_b7f1){mudar('falha');return;}
if(_d454 !== _b7f1){
_d454 = _b7f1;
_b7f1.addEventListener("\x75pdat\x65f\x6fund",()=> _a239(_b7f1.installing));
}
_a239(_b7f1.installing);_a239(_b7f1.waiting);_dd78();
if(sw.controller || _b7f1.active){_476b();await _1ab6(_7dfb);}
else if(!_b7f1.installing && !_b7f1.waiting)mudar('falha');
}catch{if(sw.controller)_476b();else mudar('falha');}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo !== "ch\x61rt\x76id-\x6fffline")return;
if(d.fase === "\x63\x61che-in\x63ompleto"){
if(e.source === sw.controller ||(!sw.controller && e.source === _b7f1?.active))mudar("\x69n\x63omple\x74o");
return;
}
const _7d33 = Boolean(sw.controller || _b7f1?.active);
if(_7d33){
if(e.source && e.source !== _b7f1?.installing && e.source !== _b7f1?.waiting)return;
if(d.fase === "pr\x65paran\x64\x6f")_301d('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')_301d('pronta',100);
else if(d.fase === 'falha')_301d('falha');
return;
}
if(d.fase === "p\x72\x65para\x6edo")mudar("\x70re\x70\x61rando",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')mudar('baixado',100);
else if(d.fase === 'falha')mudar('falha');
});
sw.addEventListener("contr\x6flle\x72cha\x6ege",()=>{_301d('');_476b();_dd78();});
addEventListener('online',()=>{
_ce9d();
if(sw.controller || _b7f1?.active){_476b();_1ab6(true);}
else if(!_b7f1?.installing)_147a();
});
addEventListener('offline',()=>{_ce9d();if(!_f47b)_476b();});
addEventListener('pageshow',()=>{if(!_f47b)_476b();_dd78();_1ab6();});
document.addEventListener("visib\x69lit\x79ch\x61nge",()=>{
if(!document.hidden){if(!_f47b)_476b();_dd78();_1ab6();}
});
_b58f.addEventListener('click',()=> _1ab6(true));
new MutationObserver(_ce9d).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_2136.addEventListener('click',()=>{
if(["\x69ncomp\x6cet\x6f",'falha'].includes(fase)&& sw.controller){
mudar("\x70r\x65p\x61rando");_476b(true);
}else _147a(true);
});
addEventListener("beforei\x6es\x74allpromp\x74",e =>{e.preventDefault();_d171 = e;_ce9d();});
_7c27.addEventListener('click',async()=>{
const _063d = _d171;_d171 = null;_ce9d();
if(_063d)try{await _063d.prompt();await _063d.userChoice;}catch{}
});
addEventListener("ap\x70inst\x61ll\x65d",()=>{_d171 = null;_ce9d();});
_147a();
})();
