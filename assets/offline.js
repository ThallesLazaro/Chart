if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("servi\x63e\x57orke\x72" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _981c = document.currentScript;
if(!_981c?.src)return;
const raiz = new URL('../',_981c.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _afe3 ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"Rein\x74e\x6e\x74ar",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _b222 ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada · se houver editor ou aba antiga aberta, salve e feche as abas para aplicar',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready · if an editor or older tab is open, save and close the tabs to apply',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada · si hay un editor o pestaña antigua abierta, guarda y cierra las pestañas para aplicar',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _d8b8 ={
pt:{detalhes:'Detalhes da falha',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecione e copie o relatório.'},
en:{detalhes:'Failure details',copiar:'Copy diagnostics',copiado:'Diagnostics copied',manual:'Select and copy the report.'},
es:{detalhes:'Detalles del fallo',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecciona y copia el informe.'}
};
const _575b = document.querySelector('header');
const _67b5 = document.createElement('div');
_67b5.className = "cha\x72tvid-off\x6cine";_67b5.hidden = true;
_67b5.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button><details data-offline-diagnostics hidden><summary></summary><textarea readonly rows=5 aria-label=""></textarea><button type="button" data-offline-copy></button><span role="status"></span></details>';
if(_575b)_575b.after(_67b5);else document.body.prepend(_67b5);
const _6420 = _67b5.querySelector('.chartvid-offline__texto');
const _1e5a = _67b5.querySelector('.chartvid-offline__atualizacao');
const _e9d6 = _67b5.querySelector('[data-offline-update-progress]');
const _4fea = _67b5.querySelector('[data-offline-update-retry]');
const barra = _67b5.querySelector('progress');
const _ffd0 = _67b5.querySelector('[data-offline-install]');
const _604f = _67b5.querySelector('[data-offline-retry]');
const _20f6 = _67b5.querySelector('[data-offline-diagnostics]');
const _a32a = _20f6.querySelector('textarea');
const _98d0 = _20f6.querySelector('button');
const _fc86 = _20f6.querySelector('[role=status]');
let _acd8 = null;
function _2656(dados,contexto){
const recurso =(()=>{try{const u = new URL(dados?.recurso || '',raiz);return dados?.recurso && u.origin === raiz.origin ? u.pathname : '';}catch{return '';}})();
const erro = String(dados?.erro || dados?.message || contexto).slice(0,600).replace(/https?:\/\/[^\s)]+/g,valor =>{try{const u=new URL(valor);return u.origin===raiz.origin?u.origin+u.pathname:'[external]';}catch{return '[url]';}});
_acd8 ={contexto,erro,recurso,geracao:String(dados?.geracao || '').slice(0,24),feitos:Number(dados?.feitos)||0,total:Number(dados?.total)||0,instante:new Date().toISOString()};
_fc86.textContent = '';
}
_98d0.addEventListener('click',async()=>{
const t = _d8b8[document.documentElement.lang.slice(0,2)]|| _d8b8.pt;
try{await navigator.clipboard.writeText(_a32a.value);_fc86.textContent = t.copiado;}
catch{_a32a.focus();_a32a.select();_fc86.textContent = t.manual;}
});
let fase = "pr\x65p\x61r\x61ndo",_90a6 = 0,_cd86 = null,_e6e7 = null,_0065 = false;
let _9758 = !sw.controller,_1f15 = false,_4d2a = null;
let _d62e = 0;
let _f142 = '',_3e0f = 0,_336e = 0,_6da5 = false;
const _795e = new WeakSet();
let _0fd2 = null,_c71b = null;
const _1582 = 60 * 1000;
const _4cb8 = 'chartvid-offline-espera:' + raiz.pathname;
let _3db3 = 0,_4b87 = 0;
try{
const salva = JSON.parse(localStorage.getItem(_4cb8)|| '{}');
if(Number.isFinite(salva.ate)&& salva.ate > Date.now()&& salva.ate <= Date.now()+900000){
_4b87 = salva.ate;_3db3 = Math.min(5,Math.max(0,Number(salva.falhas)||0));
}
}catch{}
function _b8bf(){
_3db3 = Math.min(5,_3db3+1);
_4b87 = Date.now()+ Math.min(900000,_1582 *(2**_3db3));
try{localStorage.setItem(_4cb8,JSON.stringify({ate:_4b87,falhas:_3db3}));}catch{}
}
function _2815(){
_3db3 = 0;_4b87 = 0;
try{localStorage.removeItem(_4cb8);}catch{}
}
function _2584(dados){
if(dados?.erro || dados?.message || !_acd8)_2656(dados,'update');
if(_f142 !== 'falha')_b8bf();
_84aa('falha');
}
const _f55d = /\/editor(?:\.html)?\/?$/i.test(location.pathname)|| Boolean(document.getElementById('autosave'));
let _7d04 = null,_c16b = false;
function _b21b(){
return !_f55d && !_c16b && window.top === window && !document.querySelector('dialog[open], :fullscreen');
}
function _f4e1(){
if(_cd86?.waiting && sw.controller && _b21b()){
try{_cd86.waiting.postMessage({tipo:"chartvid\x2doffl\x69ne-ati\x76ar-seguro"});}catch{}
}
}
function _84aa(nova,valor = 0){_f142 = nova;_3e0f = valor;_c3b3();}
function _418b(){
if(!sw.controller && !_cd86?.active)return;
if(_cd86?.waiting){_2815();_84aa('pronta',100);_f4e1();}
else if(_cd86?.installing && _f142 !== 'baixando')_84aa('baixando');
}
async function _b53b(_6ec0 = false){
if(!_cd86 || !navigator.onLine || !_cd86.active || _6da5)return;
if(_cd86.installing){_418b();return;}
if(!_6ec0 &&(Date.now()< _4b87 || Date.now()- _336e < _1582))return;
if(typeof _cd86.update !== 'function')return;
_6da5 = true;_336e = Date.now();
if(_f142 === 'falha')_84aa('');
try{await _cd86.update();_418b();}
catch(erro){if(_cd86.waiting)_418b();else _2584(erro);}
finally{_6da5 = false;}
}
function _c3b3(){
const t = _afe3[document.documentElement.lang.slice(0,2)]|| _afe3.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "in\x64isp\x6fni\x76el"): fase;
const texto = t[atual]+(atual === "prepa\x72a\x6edo" && _90a6 > 0 ? ' · ' + _90a6 + '%' : '');
if(_6420.textContent !== texto)_6420.textContent = texto;
barra.hidden = atual !== "pr\x65para\x6ed\x6f";barra.value = _90a6;
barra.setAttribute("\x61ri\x61\x2dlabel",t.preparando);
_ffd0.textContent = t.instalar;_ffd0.hidden = !_e6e7;
_604f.textContent = t.tentar;_604f.hidden = !navigator.onLine || !['falha',"inc\x6fm\x70\x6ceto"].includes(fase);
const u = _b222[document.documentElement.lang.slice(0,2)]|| _b222.pt;
const _60f6 = _f142 ? u[_f142]+(_f142 === 'baixando' && _3e0f > 0 ? ' · ' + _3e0f + '%' : ''): '';
if(_1e5a.textContent !== _60f6)_1e5a.textContent = _60f6;
_1e5a.hidden = !_f142;
_e9d6.hidden = _f142 !== 'baixando';_e9d6.value = _3e0f;
_e9d6.setAttribute("\x61\x72ia-la\x62el",u.baixando);
_4fea.textContent = u.tentar;
_4fea.hidden = !navigator.onLine || _f142 !== 'falha';
_6420.hidden = atual === 'pronto' && !_1f15;
const d = _d8b8[document.documentElement.lang.slice(0,2)]|| _d8b8.pt;
_20f6.hidden = !_acd8 || !(_f142 === 'falha' ||['falha',"i\x6ecom\x70let\x6f"].includes(fase));
if(_20f6.hidden)_20f6.open = false;
_20f6.querySelector('summary').textContent = d.detalhes;
_98d0.textContent = d.copiar;_a32a.setAttribute("ar\x69a-l\x61bel",d.detalhes);
if(!_20f6.hidden)_a32a.value = JSON.stringify({..._acd8,conectado:navigator.onLine,aplicativo:window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true,navegador:navigator.userAgent},null,2);
_67b5.hidden = _6420.hidden && _ffd0.hidden && _604f.hidden && _1e5a.hidden && _4fea.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _9758){
_9758 = false;
_1f15 = true;
clearTimeout(_4d2a);
_4d2a = setTimeout(()=>{_1f15 = false;_c3b3();},4000);
}else if(nova !== 'pronto'){
_1f15 = false;
clearTimeout(_4d2a);
}
fase = nova;_90a6 = valor;_c3b3();
}
function _fff2(_9f04 = false){
_9f04 = _9f04 === true;
const _1064 = sw.controller || _cd86?.active;
if(!_1064)return;
const _9ca2 = ++_d62e;
_0065 = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_9ca2 === _d62e){_0065 = false;_2656(null,'cache consultation timeout');mudar('falha');}
},_9f04 ? 300000 : 15000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_9ca2 !== _d62e)return;
_0065 = false;
if(e.data?.tipo === "chartvid-off\x6ci\x6e\x65"){if(['falha',"i\x6eco\x6d\x70leto"].includes(e.data.fase))_2656(e.data,'cache');mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);}
else mudar('falha');
};
try{_1064.postMessage({tipo:_9f04 ? "chartvi\x64-\x6fffline-re\x70arar" : "chartvid-offl\x69ne-consul\x74\x61r"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_0065 = false;mudar('falha');}
}
function _c3ee(_8ee7){
if(!_8ee7 || _795e.has(_8ee7))return;
_795e.add(_8ee7);
function _ae44(){
const _08e2 = Boolean(sw.controller || _cd86?.active);
if(_8ee7.state === "insta\x6cli\x6e\x67"){_c71b = _8ee7;if(_08e2)_84aa('baixando');}
if(_8ee7.state === "inst\x61\x6c\x6ced" && _08e2 && _8ee7 !== _cd86?.active){_84aa('pronta',100);_f4e1();}
if(_8ee7.state === "\x72edun\x64an\x74"){
if(!_08e2){if(!_acd8)_2656(null,'installation rejected');mudar('falha');}
else if(_cd86?.waiting ||(_cd86?.installing && _cd86.installing !== _8ee7))_418b();
else if(_f142)_2584();
}
if(_8ee7.state === "ac\x74i\x76at\x65d"){_2815();_84aa('');_fff2();}
}
_8ee7.addEventListener("\x73\x74ate\x63hange",_ae44);_ae44();
}
async function _fd8a(_4537 = false){
if(sw.controller)_fff2();else mudar("prep\x61ran\x64\x6f");
try{
_cd86 = await sw.getRegistration(raiz.href);
if(!_cd86 ||(!_cd86.active && !_cd86.installing && !_cd86.waiting && _4537)){
if(navigator.onLine)_cd86 = await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
}
if(!_cd86){_2656(null,'registration unavailable');mudar('falha');return;}
if(_0fd2 !== _cd86){
_0fd2 = _cd86;
_cd86.addEventListener("up\x64a\x74\x65found",()=> _c3ee(_cd86.installing));
}
_c3ee(_cd86.installing);_c3ee(_cd86.waiting);_418b();
if(sw.controller || _cd86.active){_fff2();await _b53b(_4537);}
else if(!_cd86.installing && !_cd86.waiting){_2656(null,'installation unavailable');mudar('falha');}
}catch(erro){if(sw.controller){_fff2();_2584(erro);}else{_2656(erro,"regi\x73t\x72ation");mudar('falha');}}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo === "c\x68artvid-offline-\x63o\x6esentimento"){
if(!e.ports?.[0])return;
const permitido = Boolean(e.source && e.source === _cd86?.waiting && sw.controller && _b21b());
if(permitido)_7d04 = e.source;
e.ports[0].postMessage({permitido,geracao:d.geracao});
return;
}
if(d?.tipo !== "chartvid-o\x66fl\x69n\x65")return;
if(d.fase === "\x63ache\x2dincomp\x6ceto"){
if(e.source === sw.controller ||(!sw.controller && e.source === _cd86?.active)){_2656(d,'cache');mudar("i\x6e\x63omplet\x6f");}
return;
}
const _4ca6 = Boolean(sw.controller || _cd86?.active);
if(_4ca6){
if(e.source && e.source !== _cd86?.installing && e.source !== _cd86?.waiting && !(d.fase === 'falha' && e.source === _c71b && !_cd86?.installing && !_cd86?.waiting))return;
if(d.fase === "preparan\x64\x6f")_84aa('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')_84aa('pronta',100);
else if(d.fase === 'falha')_2584(d);
return;
}
if(d.fase === "prep\x61ra\x6e\x64o")mudar("prepa\x72\x61\x6edo",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')mudar('baixado',100);
else if(d.fase === 'falha'){_2656(d,'install');mudar('falha');}
});
sw.addEventListener("\x63ontrol\x6cerchang\x65",()=>{
if(_7d04 && sw.controller === _7d04 && _b21b()){
_c16b = true;
location.reload();
return;
}
_7d04 = null;
_2815();
_84aa('');_fff2();_418b();
});
setInterval(()=>{if(!document.hidden && navigator.onLine){_b53b();_f4e1();}},15000);
addEventListener('online',()=>{
_c3b3();
if(sw.controller || _cd86?.active){_fff2();_b53b(Date.now()>= _4b87);}
else if(!_cd86?.installing)_fd8a();
});
addEventListener('offline',()=>{_c3b3();if(!_0065)_fff2();});
addEventListener('pageshow',()=>{if(!_0065)_fff2();_418b();_b53b();});
document.addEventListener("visibili\x74y\x63hange",()=>{
if(!document.hidden){if(!_0065)_fff2();_418b();_b53b();}
});
_4fea.addEventListener('click',()=> _b53b(true));
new MutationObserver(_c3b3).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_604f.addEventListener('click',()=>{
_9758 = true;
if(["i\x6ecom\x70\x6ceto",'falha'].includes(fase)&& sw.controller){
mudar("p\x72eparan\x64\x6f");_fff2(true);
}else _fd8a(true);
});
addEventListener("beforeins\x74allprom\x70\x74",e =>{e.preventDefault();_e6e7 = e;_c3b3();});
_ffd0.addEventListener('click',async()=>{
const _e5ae = _e6e7;_e6e7 = null;_c3b3();
if(_e5ae)try{await _e5ae.prompt();await _e5ae.userChoice;}catch{}
});
addEventListener("\x61p\x70inst\x61lled",()=>{_e6e7 = null;_c3b3();});
_fd8a();
})();
