if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("\x73er\x76iceWorke\x72" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _0d20 = document.currentScript;
if(!_0d20?.src)return;
const raiz = new URL('../',_0d20.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _5db8 ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"Re\x69nten\x74ar",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _afbf ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada',aplicar:'Atualizar agora',aplicando:'Preparando troca segura…',bloqueada:'Salve e feche outras abas do editor ou abas antigas e tente novamente.',ocupado:'Conclua a edição, importação ou exportação antes de atualizar.',salvar:'Não foi possível confirmar o salvamento. Exporte o projeto em JSON antes de atualizar.',expirou:'A troca não foi confirmada. Tente novamente ou feche as abas.',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready',aplicar:'Update now',aplicando:'Preparing a safe update…',bloqueada:'Save and close other editor or older tabs, then try again.',ocupado:'Finish editing, importing or exporting before updating.',salvar:'Could not confirm saving. Export the project as JSON before updating.',expirou:'Update not confirmed. Try again or close the tabs.',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada',aplicar:'Actualizar ahora',aplicando:'Preparando una actualización segura…',bloqueada:'Guarda y cierra otras pestañas del editor o antiguas y vuelve a intentarlo.',ocupado:'Termina la edición, importación o exportación antes de actualizar.',salvar:'No se pudo confirmar el guardado. Exporta el proyecto en JSON antes de actualizar.',expirou:'No se confirmó la actualización. Reintenta o cierra las pestañas.',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _e02b ={
pt:{detalhes:'Detalhes da falha',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecione e copie o relatório.'},
en:{detalhes:'Failure details',copiar:'Copy diagnostics',copiado:'Diagnostics copied',manual:'Select and copy the report.'},
es:{detalhes:'Detalles del fallo',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecciona y copia el informe.'}
};
const _5da4 = document.querySelector('header');
const _963e = document.createElement('div');
_963e.className = "\x63h\x61rtvi\x64-offline";_963e.hidden = true;
_963e.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-apply hidden></button><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button><details data-offline-diagnostics hidden><summary></summary><textarea readonly rows=5 aria-label=""></textarea><button type="button" data-offline-copy></button><span role="status"></span></details>';
if(_5da4)_5da4.after(_963e);else document.body.prepend(_963e);
const _be71 = _963e.querySelector('.chartvid-offline__texto');
const _3e81 = _963e.querySelector('.chartvid-offline__atualizacao');
const _8636 = _963e.querySelector('[data-offline-update-progress]');
const _2d95 = _963e.querySelector('[data-offline-update-retry]');
const _f065 = _963e.querySelector('[data-offline-apply]');
const barra = _963e.querySelector('progress');
const _1520 = _963e.querySelector('[data-offline-install]');
const _59e8 = _963e.querySelector('[data-offline-retry]');
const _3bc1 = _963e.querySelector('[data-offline-diagnostics]');
const _56bf = _3bc1.querySelector('textarea');
const _d842 = _3bc1.querySelector('button');
const _b086 = _3bc1.querySelector('[role=status]');
let _89a1 = null;
function _560b(dados,contexto){
const recurso =(()=>{try{const u = new URL(dados?.recurso || '',raiz);return dados?.recurso && u.origin === raiz.origin ? u.pathname : '';}catch{return '';}})();
const erro = String(dados?.erro || dados?.message || contexto).slice(0,600).replace(/https?:\/\/[^\s)]+/g,valor =>{try{const u=new URL(valor);return u.origin===raiz.origin?u.origin+u.pathname:'[external]';}catch{return '[url]';}});
_89a1 ={contexto,erro,recurso,geracao:String(dados?.geracao || '').slice(0,24),feitos:Number(dados?.feitos)||0,total:Number(dados?.total)||0,instante:new Date().toISOString()};
_b086.textContent = '';
}
_d842.addEventListener('click',async()=>{
const t = _e02b[document.documentElement.lang.slice(0,2)]|| _e02b.pt;
try{await navigator.clipboard.writeText(_56bf.value);_b086.textContent = t.copiado;}
catch{_56bf.focus();_56bf.select();_b086.textContent = t.manual;}
});
let fase = "p\x72e\x70aran\x64o",_10f2 = 0,_92bb = null,_3b86 = null,_9636 = false;
let _1d67 = !sw.controller,_72da = false,_d93d = null;
let _6e9a = 0;
let _e2fe = '',_5b4c = 0,_d25b = 0,_52ad = false;
const _f440 = new WeakSet();
let _31a5 = null,_c8e7 = null;
const _207c = 60 * 1000;
const _57d5 = 'chartvid-offline-espera:' + raiz.pathname;
let _7079 = 0,_e5f6 = 0;
try{
const salva = JSON.parse(localStorage.getItem(_57d5)|| '{}');
if(Number.isFinite(salva.ate)&& salva.ate > Date.now()&& salva.ate <= Date.now()+900000){
_e5f6 = salva.ate;_7079 = Math.min(5,Math.max(0,Number(salva.falhas)||0));
}
}catch{}
function _cce4(){
_7079 = Math.min(5,_7079+1);
_e5f6 = Date.now()+ Math.min(900000,_207c *(2**_7079));
try{localStorage.setItem(_57d5,JSON.stringify({ate:_e5f6,falhas:_7079}));}catch{}
}
function _f025(){
_7079 = 0;_e5f6 = 0;
try{localStorage.removeItem(_57d5);}catch{}
}
function _1b04(dados){
if(dados?.erro || dados?.message || !_89a1)_560b(dados,'update');
if(_e2fe !== 'falha')_cce4();
_014c('falha');
}
const _7a9c = /\/editor(?:\.html)?\/?$/i.test(location.pathname)|| Boolean(document.getElementById('autosave'));
let _4727 = null,_5504 = false,_f819 = null,_3a1a = '';
function _c705(_d25a = false){
return !_5504 && window.top === window && !document.querySelector('dialog[open], :fullscreen')&&
(!_7a9c ||(_d25a && _f819?.pronto && window.ChartVidAtualizacaoEditor?.seguro()));
}
function _b4b1(){
if(!_f819 && _92bb?.waiting && sw.controller && _c705()){
try{_92bb.waiting.postMessage({tipo:"char\x74vid-offline-ativar-se\x67uro"});}catch{}
}
}
function _538e(_799f,_b636){
if(_f819 !== _799f)return;
clearTimeout(_799f.timer);_799f.porta?.close();
_f819 = null;_4727 = null;
if(_7a9c)window.ChartVidAtualizacaoEditor?.liberar();
_3a1a = _b636;
_014c(_92bb?.waiting ? 'pronta' : '',100);
}
async function _ca1a(){
if(_f819 || !_92bb?.waiting || !sw.controller)return;
const _f24f ={worker:_92bb.waiting,pronto:false,timer:null,porta:null};
_f819 = _f24f;_3a1a = '';_d20a();
try{
if(_7a9c){
const _e705 = await window.ChartVidAtualizacaoEditor?.preparar();
if(_e705 !== 'pronto'){_538e(_f24f,_e705 === 'salvar' ? 'salvar' : 'ocupado');return;}
}
if(_f819 !== _f24f)return;
_f24f.pronto = true;
if(_f24f.worker !== _92bb.waiting || !_c705(true)){_538e(_f24f,'ocupado');return;}
const canal = new MessageChannel();_f24f.porta = canal.port1;
const prazo = Date.now()+10000;
_f24f.timer = setTimeout(()=> _538e(_f24f,'expirou'),15000);
canal.port1.onmessage = e =>{if(e.data?.permitido !== true)_538e(_f24f,"b\x6co\x71uead\x61");};
_f24f.worker.postMessage({tipo:"chartvid\x2dofflin\x65\x2dativar-seguro",manual:true,prazo},[canal.port2]);
}catch{_538e(_f24f,'salvar');}
}
function _014c(nova,valor = 0){_e2fe = nova;_5b4c = valor;_d20a();}
function _5293(){
if(!sw.controller && !_92bb?.active)return;
if(_92bb?.waiting){_f025();_014c('pronta',100);_b4b1();}
else if(_92bb?.installing && _e2fe !== 'baixando')_014c('baixando');
}
async function _4689(_4a58 = false){
if(!_92bb || !navigator.onLine || !_92bb.active || _52ad)return;
if(_92bb.installing){_5293();return;}
if(!_4a58 &&(Date.now()< _e5f6 || Date.now()- _d25b < _207c))return;
if(typeof _92bb.update !== 'function')return;
_52ad = true;_d25b = Date.now();
if(_e2fe === 'falha')_014c('');
try{await _92bb.update();_5293();}
catch(erro){if(_92bb.waiting)_5293();else _1b04(erro);}
finally{_52ad = false;}
}
function _d20a(){
const t = _5db8[document.documentElement.lang.slice(0,2)]|| _5db8.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "\x69ndi\x73ponive\x6c"): fase;
const texto = t[atual]+(atual === "\x70\x72eparand\x6f" && _10f2 > 0 ? ' · ' + _10f2 + '%' : '');
if(_be71.textContent !== texto)_be71.textContent = texto;
barra.hidden = atual !== "pr\x65p\x61ra\x6edo";barra.value = _10f2;
barra.setAttribute("aria\x2d\x6cab\x65l",t.preparando);
_1520.textContent = t.instalar;_1520.hidden = !_3b86;
_59e8.textContent = t.tentar;_59e8.hidden = !navigator.onLine || !['falha',"\x69\x6ecompleto"].includes(fase);
const u = _afbf[document.documentElement.lang.slice(0,2)]|| _afbf.pt;
const _91f4 = _f819 ? u.aplicando : _e2fe ? u[_e2fe]+(_e2fe === 'baixando' && _5b4c > 0 ? ' · ' + _5b4c + '%' : '')+(_e2fe === 'pronta' && _3a1a ? ' · '+u[_3a1a]: ''): '';
if(_3e81.textContent !== _91f4)_3e81.textContent = _91f4;
_3e81.hidden = !_e2fe && !_f819;
_f065.textContent = u.aplicar;_f065.hidden = !_92bb?.waiting || _e2fe !== 'pronta';_f065.disabled = Boolean(_f819);
_8636.hidden = _e2fe !== 'baixando';_8636.value = _5b4c;
_8636.setAttribute("ar\x69a-labe\x6c",u.baixando);
_2d95.textContent = u.tentar;
_2d95.hidden = !navigator.onLine || _e2fe !== 'falha';
_be71.hidden = atual === 'pronto' && !_72da;
const d = _e02b[document.documentElement.lang.slice(0,2)]|| _e02b.pt;
_3bc1.hidden = !_89a1 || !(_e2fe === 'falha' ||['falha',"i\x6eco\x6d\x70leto"].includes(fase));
if(_3bc1.hidden)_3bc1.open = false;
_3bc1.querySelector('summary').textContent = d.detalhes;
_d842.textContent = d.copiar;_56bf.setAttribute("ar\x69\x61-labe\x6c",d.detalhes);
if(!_3bc1.hidden)_56bf.value = JSON.stringify({..._89a1,conectado:navigator.onLine,aplicativo:window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true,navegador:navigator.userAgent},null,2);
_963e.hidden = _be71.hidden && _1520.hidden && _59e8.hidden && _3e81.hidden && _2d95.hidden && _f065.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _1d67){
_1d67 = false;
_72da = true;
clearTimeout(_d93d);
_d93d = setTimeout(()=>{_72da = false;_d20a();},4000);
}else if(nova !== 'pronto'){
_72da = false;
clearTimeout(_d93d);
}
fase = nova;_10f2 = valor;_d20a();
}
function _88c5(_3609 = false){
_3609 = _3609 === true;
const _4ceb = sw.controller || _92bb?.active;
if(!_4ceb)return;
const _8ef1 = ++_6e9a;
_9636 = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_8ef1 === _6e9a){_9636 = false;_560b(null,'cache consultation timeout');mudar('falha');}
},_3609 ? 300000 : 15000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_8ef1 !== _6e9a)return;
_9636 = false;
if(e.data?.tipo === "ch\x61rtvid-o\x66f\x6cine"){if(['falha',"incom\x70le\x74\x6f"].includes(e.data.fase))_560b(e.data,'cache');mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);}
else mudar('falha');
};
try{_4ceb.postMessage({tipo:_3609 ? "chartvi\x64-off\x6ci\x6ee-reparar" : "\x63hartvid-offl\x69ne-\x63onsultar"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_9636 = false;mudar('falha');}
}
function _8e13(_97ea){
if(!_97ea || _f440.has(_97ea))return;
_f440.add(_97ea);
function _cb37(){
const _4429 = Boolean(sw.controller || _92bb?.active);
if(_97ea.state === "installi\x6e\x67"){_c8e7 = _97ea;if(_4429)_014c('baixando');}
if(_97ea.state === "i\x6es\x74alled" && _4429 && _97ea !== _92bb?.active){_014c('pronta',100);_b4b1();}
if(_97ea.state === "red\x75nda\x6e\x74"){
if(!_4429){if(!_89a1)_560b(null,'installation rejected');mudar('falha');}
else if(_92bb?.waiting ||(_92bb?.installing && _92bb.installing !== _97ea))_5293();
else if(_e2fe)_1b04();
}
if(_97ea.state === "ac\x74i\x76ate\x64"){_f025();_014c('');_88c5();}
if(_97ea.state === "r\x65du\x6e\x64ant" && _f819?.worker === _97ea)_538e(_f819,'expirou');
}
_97ea.addEventListener("\x73tat\x65c\x68ange",_cb37);_cb37();
}
async function _6a05(_5750 = false){
if(sw.controller)_88c5();else mudar("p\x72epara\x6e\x64o");
try{
_92bb = await sw.getRegistration(raiz.href);
if(!_92bb ||(!_92bb.active && !_92bb.installing && !_92bb.waiting && _5750)){
if(navigator.onLine)_92bb = await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
}
if(!_92bb){_560b(null,'registration unavailable');mudar('falha');return;}
if(_31a5 !== _92bb){
_31a5 = _92bb;
_92bb.addEventListener("upd\x61te\x66o\x75nd",()=> _8e13(_92bb.installing));
}
_8e13(_92bb.installing);_8e13(_92bb.waiting);_5293();
if(sw.controller || _92bb.active){_88c5();await _4689(_5750);}
else if(!_92bb.installing && !_92bb.waiting){_560b(null,'installation unavailable');mudar('falha');}
}catch(erro){if(sw.controller){_88c5();_1b04(erro);}else{_560b(erro,"regi\x73trati\x6f\x6e");mudar('falha');}}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo === "chartvid-offl\x69n\x65-consentim\x65nto"){
if(!e.ports?.[0])return;
const _162f = d.manual === true && _f819?.worker === e.source;
const permitido = Boolean(e.source && e.source === _92bb?.waiting && sw.controller && _c705(_162f));
if(permitido)_4727 = e.source;
e.ports[0].postMessage({permitido,geracao:d.geracao});
return;
}
if(d?.tipo !== "cha\x72tv\x69d-offline")return;
if(d.fase === "cache\x2d\x69\x6ecompleto"){
if(e.source === sw.controller ||(!sw.controller && e.source === _92bb?.active)){_560b(d,'cache');mudar("incomp\x6ce\x74\x6f");}
return;
}
const _19de = Boolean(sw.controller || _92bb?.active);
if(_19de){
if(e.source && e.source !== _92bb?.installing && e.source !== _92bb?.waiting && !(d.fase === 'falha' && e.source === _c8e7 && !_92bb?.installing && !_92bb?.waiting))return;
if(d.fase === "pr\x65\x70\x61rando")_014c('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')_014c('pronta',100);
else if(d.fase === 'falha')_1b04(d);
return;
}
if(d.fase === "p\x72e\x70aran\x64o")mudar("p\x72epa\x72a\x6edo",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
else if(d.fase === 'baixado')mudar('baixado',100);
else if(d.fase === 'falha'){_560b(d,'install');mudar('falha');}
});
sw.addEventListener("cont\x72ollerch\x61\x6ege",()=>{
if(_4727 && sw.controller === _4727 && _c705(Boolean(_f819))){
_5504 = true;
location.reload();
return;
}
if(_f819)_538e(_f819,'expirou');
_4727 = null;
_f025();
_014c('');_88c5();_5293();
});
setInterval(()=>{if(!document.hidden && navigator.onLine){_4689();_b4b1();}},15000);
addEventListener('online',()=>{
_d20a();
if(sw.controller || _92bb?.active){_88c5();_4689(Date.now()>= _e5f6);}
else if(!_92bb?.installing)_6a05();
});
addEventListener('offline',()=>{_d20a();if(!_9636)_88c5();});
addEventListener('pageshow',()=>{if(!_9636)_88c5();_5293();_4689();});
document.addEventListener("v\x69s\x69bi\x6citychange",()=>{
if(!document.hidden){if(!_9636)_88c5();_5293();_4689();}
});
_f065.addEventListener('click',_ca1a);
_2d95.addEventListener('click',()=> _4689(true));
new MutationObserver(_d20a).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_59e8.addEventListener('click',()=>{
_1d67 = true;
if(["in\x63ompl\x65t\x6f",'falha'].includes(fase)&& sw.controller){
mudar("\x70r\x65parando");_88c5(true);
}else _6a05(true);
});
addEventListener("be\x66o\x72ei\x6estallprompt",e =>{e.preventDefault();_3b86 = e;_d20a();});
_1520.addEventListener('click',async()=>{
const _f06a = _3b86;_3b86 = null;_d20a();
if(_f06a)try{await _f06a.prompt();await _f06a.userChoice;}catch{}
});
addEventListener("appi\x6e\x73ta\x6cled",()=>{_3b86 = null;_d20a();});
_6a05();
})();
