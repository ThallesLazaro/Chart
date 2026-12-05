if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("se\x72vic\x65Worke\x72" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _522b = document.currentScript;
if(!_522b?.src)return;
const raiz = new URL('../',_522b.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _7a7c ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"Re\x69nten\x74\x61r",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _c10c ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada',aplicar:'Atualizar agora',aplicando:'Preparando troca segura…',bloqueada:'Salve e feche outras abas do editor ou abas antigas e tente novamente.',ocupado:'Conclua a edição, importação ou exportação antes de atualizar.',salvar:'Não foi possível confirmar o salvamento. Exporte o projeto em JSON antes de atualizar.',expirou:'A troca não foi confirmada. Tente novamente ou feche as abas.',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready',aplicar:'Update now',aplicando:'Preparing a safe update…',bloqueada:'Save and close other editor or older tabs, then try again.',ocupado:'Finish editing, importing or exporting before updating.',salvar:'Could not confirm saving. Export the project as JSON before updating.',expirou:'Update not confirmed. Try again or close the tabs.',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada',aplicar:'Actualizar ahora',aplicando:'Preparando una actualización segura…',bloqueada:'Guarda y cierra otras pestañas del editor o antiguas y vuelve a intentarlo.',ocupado:'Termina la edición, importación o exportación antes de actualizar.',salvar:'No se pudo confirmar el guardado. Exporta el proyecto en JSON antes de actualizar.',expirou:'No se confirmó la actualización. Reintenta o cierra las pestañas.',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _fab1 ={
pt:{detalhes:'Detalhes da falha',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecione e copie o relatório.'},
en:{detalhes:'Failure details',copiar:'Copy diagnostics',copiado:'Diagnostics copied',manual:'Select and copy the report.'},
es:{detalhes:'Detalles del fallo',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecciona y copia el informe.'}
};
const _d9a7 = document.querySelector('header');
const _0b2d = document.createElement('div');
_0b2d.className = "chartvid-o\x66f\x6cin\x65";_0b2d.hidden = true;
_0b2d.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-apply hidden></button><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button><details data-offline-diagnostics hidden><summary></summary><textarea readonly rows=5 aria-label=""></textarea><button type="button" data-offline-copy></button><span role="status"></span></details>';
if(_d9a7)_d9a7.after(_0b2d);else document.body.prepend(_0b2d);
const _b00b = _0b2d.querySelector('.chartvid-offline__texto');
const _2e3f = _0b2d.querySelector('.chartvid-offline__atualizacao');
const _242f = _0b2d.querySelector('[data-offline-update-progress]');
const _fec8 = _0b2d.querySelector('[data-offline-update-retry]');
const _4035 = _0b2d.querySelector('[data-offline-apply]');
const barra = _0b2d.querySelector('progress');
const _3f35 = _0b2d.querySelector('[data-offline-install]');
const _e1ad = _0b2d.querySelector('[data-offline-retry]');
const _4a11 = _0b2d.querySelector('[data-offline-diagnostics]');
const _4c30 = _4a11.querySelector('textarea');
const _afa2 = _4a11.querySelector('button');
const _3bda = _4a11.querySelector('[role=status]');
let _4428 = null,_95e1 = null,_a245 = 0,_0fef = 0;
const _1949 = id => typeof id==='string' && /^[a-f0-9]{24}$/.test(id)? id : '';
const _1402 = n => Number.isFinite(Number(n))? Math.max(0,Number(n)): 0;
function _6def(valor){
try{const u=new URL(valor||'',raiz);return valor&&u.origin===raiz.origin&&u.pathname.startsWith(raiz.pathname)?u.pathname:'';}catch{return '';}
}
function _4846(dados){
const geracao=_1949(dados?.geracao);
if(!geracao)return;
_95e1={geracao,feitos:_1402(dados.feitos),total:_1402(dados.total),
bytes:_1402(dados.bytes),totalBytes:_1402(dados.totalBytes),
reaproveitados:_1402(dados.reaproveitados),inicioTentativa:_1402(dados.inicioTentativa),instanteProgresso:new Date().toISOString()};
}
function _136c(dados,contexto,_90d9 = 'mensagem'){
const _b2fa=contexto==='update'?_95e1:null;
const recurso=_6def(dados?.recurso);
const erro=String(dados?.erro||dados?.message||dados?.nomeErro||dados?.name||'Instalação interrompida sem mensagem detalhada').slice(0,600).replace(/https?:\/\/[^\s)]+/g,valor=>{try{const u=new URL(valor);return u.origin===raiz.origin&&u.pathname.startsWith(raiz.pathname)?u.origin+u.pathname:'[external]';}catch{return '[url]';}});
const _c577=typeof dados?.instante==='string'&&Number.isFinite(Date.parse(dados.instante))?dados.instante:new Date().toISOString();
const _bf37=campo=>String(dados?.[campo]||'').slice(0,80);
const _7d7d=campo=>_1402(dados?.[campo]??_b2fa?.[campo]);
_4428={contexto,erro,recurso,geracao:_1949(dados?.geracao)||_b2fa?.geracao||'',
feitos:_7d7d('feitos'),total:_7d7d('total'),bytes:_7d7d('bytes'),totalBytes:_7d7d("to\x74\x61lB\x79tes"),
reaproveitados:_7d7d("reapro\x76eita\x64os"),codigo:_bf37('codigo')||(dados?.erro||dados?.message?"d\x65s\x63onhe\x63ido":"\x69\x6eterrupc\x61o"),
etapa:_bf37('etapa'),nomeErro:_bf37('nomeErro')||_bf37('name'),falhas:_7d7d('falhas'),
instante:_c577,origemDiagnostico:_90d9,ultimoProgressoEm:_b2fa?.instanteProgresso||''};
if(Array.isArray(dados?.emAndamento))_4428.emAndamento=dados.emAndamento.slice(0,3).map(e=>({recurso:_6def(e?.recurso),etapa:String(e?.etapa||'').slice(0,80)})).filter(e=>e.recurso);
if(dados?.ultimaFalha)_4428.ultimaFalhaRecurso={recurso:_6def(dados.ultimaFalha.recurso),codigo:String(dados.ultimaFalha.codigo||'').slice(0,80)};
_3bda.textContent='';
_0fef++;
return _0fef;
}
async function _939f(_3aa4,_cc1f,_ad36,_0cb1){
try{
const _3bb2='chartvid-offline:'+raiz.pathname+':',_0fd9=new URL('.chartvid-cache-progresso',raiz).href;
const nomes=(await caches.keys()).filter(n=>n.startsWith(_3bb2)&&_1949(n.slice(_3bb2.length))&&(!_ad36||n===_3bb2+_ad36));
let _33dc=null;
for(const nome of nomes.reverse().slice(0,12))try{
const cache=await caches.open(nome),_ca49=await cache.match(_0fd9);
if(!_ca49)continue;
const dados=await _ca49.json();
if(dados?.geracao!==nome.slice(_3bb2.length)||!["prepar\x61\x6e\x64o",'falha'].includes(dados.fase)||
!Number.isFinite(dados.inicioTentativa)||dados.inicioTentativa<_0cb1-10000||dados.inicioTentativa>Date.now()+1000)continue;
if(!_33dc||dados.inicioTentativa>_33dc.inicioTentativa)_33dc=dados;
}catch{}
if(_3aa4!==_0fef||!_33dc||_4428?.contexto!==_cc1f)return;
if(_33dc.fase==='falha')_136c(_33dc,_cc1f,"chec\x6bp\x6fi\x6et-falha");
else _136c({..._33dc,erro:'Instalação interrompida após o último checkpoint; causa não confirmada',codigo:"interrup\x63\x61o"},_cc1f,"checkpoint-\x70rogres\x73\x6f");
_1f5c(_0fef);_2f43();
}catch{}
}
async function _1f5c(_2a35){
try{
const e=await navigator.storage?.estimate?.();
if(!e||_2a35!==_0fef||!_4428)return;
const mib=n=>Math.round(_1402(n)/1048576);
if(Number.isFinite(e.quota))_4428.quotaEstimadaMiB=mib(e.quota);
if(Number.isFinite(e.usage))_4428.usoEstimadoMiB=mib(e.usage);
_2f43();
}catch{}
}
let _1e3b=false,_9223;
_afa2.addEventListener('click',async()=>{
const t = _fab1[document.documentElement.lang.slice(0,2)]|| _fab1.pt;
try{await navigator.clipboard.writeText(_4c30.value);_3bda.textContent = t.copiado;_1e3b=true;_afa2.textContent=t.copiado;clearTimeout(_9223);_9223=setTimeout(()=>{_1e3b=false;_2f43();},1800);}
catch{_4c30.focus();_4c30.select();_3bda.textContent = t.manual;}
});
let fase = "\x70rep\x61rando",_01e6 = 0,_956b = null,_0b3d = null,_0e92 = false;
let _3278 = !sw.controller,_656a = false,_0410 = null;
let _aba2 = 0;
let _448f = '',_0da8 = 0,_fe02 = 0,_cdd0 = false;
const _9917 = new WeakSet();
let _f2a1 = null,_ccce = null;
const _30d4 = 60 * 1000;
const _6c36 = 'chartvid-offline-espera:' + raiz.pathname;
let _90c2 = 0,_fca3 = 0,_abfd = false;
try{
const salva = JSON.parse(localStorage.getItem(_6c36)|| '{}');
if(Number.isFinite(salva.ate)&& salva.ate > Date.now()&& salva.ate <= Date.now()+900000){
_fca3 = salva.ate;_90c2 = Math.min(5,Math.max(0,Number(salva.falhas)||0));
}
}catch{}
function _9558(){
_90c2 = Math.min(5,_90c2+1);
_fca3 = Date.now()+ Math.min(900000,_30d4 *(2**_90c2));
try{localStorage.setItem(_6c36,JSON.stringify({ate:_fca3,falhas:_90c2}));}catch{}
}
function _efbc(){
_90c2 = 0;_fca3 = 0;_abfd=false;
try{localStorage.removeItem(_6c36);}catch{}
}
function _b938(dados){
const _0f7d=Boolean(dados?.erro&&dados?.fase==='falha');
if(_0f7d||!_abfd||_4428?.contexto!=='update'){
const rev=_136c(dados,'update',_0f7d?'mensagem':dados?.message?"up\x64ate\x2dap\x69":"es\x74ado\x2dworker");
if(!_0f7d)_939f(rev,'update',_4428.geracao,_a245||Date.now());
_1f5c(rev);
}
if(!_abfd){_abfd=true;_9558();}
_fac0('falha');
}
const _cfb9 = /\/editor(?:\.html)?\/?$/i.test(location.pathname)|| Boolean(document.getElementById('autosave'));
let _2af9 = null,_9604 = false,_dfb3 = null,_6cc8 = '';
function _59ad(_1fa6 = false){
return !_9604 && window.top === window && !document.querySelector('dialog[open], :fullscreen')&&
(!_cfb9 ||(_1fa6 && _dfb3?.pronto && window.ChartVidAtualizacaoEditor?.seguro()));
}
function _555b(){
if(!_dfb3 && _956b?.waiting && sw.controller && _59ad()){
try{_956b.waiting.postMessage({tipo:"ch\x61r\x74vid-offline-a\x74ivar-seguro"});}catch{}
}
}
function _2711(_3c5e,_bd4b){
if(_dfb3 !== _3c5e)return;
clearTimeout(_3c5e.timer);_3c5e.porta?.close();
_dfb3 = null;_2af9 = null;
if(_cfb9)window.ChartVidAtualizacaoEditor?.liberar();
_6cc8 = _bd4b;
_fac0(_956b?.waiting ? 'pronta' : '',100);
}
async function _4d4c(){
if(_dfb3 || !_956b?.waiting || !sw.controller)return;
const _4ea3 ={worker:_956b.waiting,pronto:false,timer:null,porta:null};
_dfb3 = _4ea3;_6cc8 = '';_2f43();
try{
if(_cfb9){
const _818b = await window.ChartVidAtualizacaoEditor?.preparar();
if(_818b !== 'pronto'){_2711(_4ea3,_818b === 'salvar' ? 'salvar' : 'ocupado');return;}
}
if(_dfb3 !== _4ea3)return;
_4ea3.pronto = true;
if(_4ea3.worker !== _956b.waiting || !_59ad(true)){_2711(_4ea3,'ocupado');return;}
const canal = new MessageChannel();_4ea3.porta = canal.port1;
const prazo = Date.now()+10000;
_4ea3.timer = setTimeout(()=> _2711(_4ea3,'expirou'),15000);
canal.port1.onmessage = e =>{if(e.data?.permitido !== true)_2711(_4ea3,"b\x6coquea\x64\x61");};
_4ea3.worker.postMessage({tipo:"c\x68artvid\x2do\x66fline-ativar-seguro",manual:true,prazo},[canal.port2]);
}catch{_2711(_4ea3,'salvar');}
}
function _fac0(nova,valor = 0){_448f = nova;_0da8 = valor;_2f43();}
function _f7b1(){
if(!sw.controller && !_956b?.active)return;
if(_956b?.waiting){_efbc();_fac0('pronta',100);_555b();}
else if(_956b?.installing && _448f !== 'baixando')_fac0('baixando');
}
async function _2dae(_38ca = false){
if(!_956b || !navigator.onLine || !_956b.active || _cdd0)return;
if(_956b.installing){_f7b1();return;}
if(!_38ca &&(Date.now()< _fca3 || Date.now()- _fe02 < _30d4))return;
if(typeof _956b.update !== 'function')return;
_cdd0 = true;_fe02 = Date.now();_a245=_fe02;_abfd=false;
_2f43();
try{await _956b.update();_f7b1();}
catch(erro){if(_956b.waiting)_f7b1();else _b938(erro);}
finally{_cdd0 = false;_2f43();}
}
function _2f43(){
const t = _7a7c[document.documentElement.lang.slice(0,2)]|| _7a7c.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "in\x64isp\x6fniv\x65l"): fase;
const texto = t[atual]+(atual === "prepa\x72and\x6f" && _01e6 > 0 ? ' · ' + _01e6 + '%' : '');
if(_b00b.textContent !== texto)_b00b.textContent = texto;
barra.hidden = atual !== "preparan\x64\x6f";barra.value = _01e6;
barra.setAttribute("ari\x61\x2dl\x61bel",t.preparando);
_3f35.textContent = t.instalar;_3f35.hidden = !_0b3d;
_e1ad.textContent = t.tentar;_e1ad.hidden = !navigator.onLine || !['falha',"inc\x6fmpl\x65t\x6f"].includes(fase);
const u = _c10c[document.documentElement.lang.slice(0,2)]|| _c10c.pt;
const _d3c8 = _dfb3 ? u.aplicando : _448f ? u[_448f]+(_448f === 'baixando' && _0da8 > 0 ? ' · ' + _0da8 + '%' : '')+(_448f === 'pronta' && _6cc8 ? ' · '+u[_6cc8]: ''): '';
if(_2e3f.textContent !== _d3c8)_2e3f.textContent = _d3c8;
_2e3f.hidden = !_448f && !_dfb3;
_4035.textContent = u.aplicar;_4035.hidden = !_956b?.waiting || _448f !== 'pronta';_4035.disabled = Boolean(_dfb3);
_242f.hidden = _448f !== 'baixando';_242f.value = _0da8;
_242f.setAttribute("ar\x69a\x2dlabel",u.baixando);
_fec8.textContent = u.tentar;
_fec8.hidden = !navigator.onLine || _448f !== 'falha';
_fec8.disabled = _cdd0;
if(_cdd0 && _448f==='falha')_fec8.textContent=({pt:'Verificando…',en:'Checking…',es:'Comprobando…'})[document.documentElement.lang.slice(0,2)]||'Verificando…';
_b00b.hidden = atual === 'pronto' && !_656a;
const d = _fab1[document.documentElement.lang.slice(0,2)]|| _fab1.pt;
_4a11.hidden = !_4428 || !(_448f === 'falha' ||['falha',"incom\x70le\x74o"].includes(fase));
if(_4a11.hidden)_4a11.open = false;
_4a11.querySelector('summary').textContent = d.detalhes;
_afa2.textContent = _1e3b?d.copiado:d.copiar;_4c30.setAttribute("\x61ria-l\x61b\x65l",d.detalhes);
if(!_4a11.hidden)_4c30.value = JSON.stringify({..._4428,conectado:navigator.onLine,aplicativo:window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true,navegador:navigator.userAgent},null,2);
_0b2d.hidden = _b00b.hidden && _3f35.hidden && _e1ad.hidden && _2e3f.hidden && _fec8.hidden && _4035.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _3278){
_3278 = false;
_656a = true;
clearTimeout(_0410);
_0410 = setTimeout(()=>{_656a = false;_2f43();},4000);
}else if(nova !== 'pronto'){
_656a = false;
clearTimeout(_0410);
}
fase = nova;_01e6 = valor;_2f43();
}
function _fb0c(_c011 = false){
_c011 = _c011 === true;
const _97d9 = sw.controller || _956b?.active;
if(!_97d9)return;
const _721c = ++_aba2;
_0e92 = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_721c === _aba2){_0e92 = false;_136c(null,'cache consultation timeout');mudar('falha');}
},_c011 ? 300000 : 15000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_721c !== _aba2)return;
_0e92 = false;
if(e.data?.tipo === "chartv\x69d-off\x6ci\x6ee"){if(['falha',"i\x6ecom\x70\x6ceto"].includes(e.data.fase))_136c(e.data,'cache');mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);}
else mudar('falha');
};
try{_97d9.postMessage({tipo:_c011 ? "ch\x61r\x74vid-offli\x6ee-reparar" : "char\x74v\x69d-offlin\x65-consultar"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_0e92 = false;mudar('falha');}
}
function _e304(_5690){
if(!_5690 || _9917.has(_5690))return;
_9917.add(_5690);
function _9416(){
const _163c = Boolean(sw.controller || _956b?.active);
if(_5690.state === "i\x6est\x61lling"){
if(_ccce!==_5690){_ccce=_5690;_95e1=null;_a245=Date.now();_abfd=false;_0fef++;}
if(_163c && _448f!=='baixando')_fac0('baixando');
}
if(_5690.state === "\x69nstal\x6c\x65d" && _163c && _5690 !== _956b?.active){_fac0('pronta',100);_555b();}
if(_5690.state === "re\x64u\x6edan\x74"){
if(!_163c){
if(fase!=='falha'||!_4428){
const rev=_136c(_95e1,'install',"\x65stado-worke\x72");
_939f(rev,'install',_4428.geracao,_a245||Date.now());
_1f5c(rev);
}
mudar('falha');
}
else if(_956b?.waiting ||(_956b?.installing && _956b.installing !== _5690))_f7b1();
else if(_448f)_b938();
}
if(_5690.state === "a\x63\x74\x69vated"){_efbc();_95e1=null;_0fef++;_fac0('');_fb0c();}
if(_5690.state === "red\x75\x6ed\x61nt" && _dfb3?.worker === _5690)_2711(_dfb3,'expirou');
}
_5690.addEventListener("st\x61te\x63han\x67e",_9416);_9416();
}
async function _5a6b(_6600 = false){
if(sw.controller)_fb0c();else mudar("prepar\x61n\x64o");
try{
_956b = await sw.getRegistration(raiz.href);
if(!_956b ||(!_956b.active && !_956b.installing && !_956b.waiting && _6600)){
if(navigator.onLine)_956b = await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
}
if(!_956b){_136c(null,'registration unavailable');mudar('falha');return;}
if(_f2a1 !== _956b){
_f2a1 = _956b;
_956b.addEventListener("\x75pda\x74e\x66ound",()=> _e304(_956b.installing));
}
_e304(_956b.installing);_e304(_956b.waiting);_f7b1();
if(sw.controller || _956b.active){_fb0c();await _2dae(_6600);}
else if(!_956b.installing && !_956b.waiting){_136c(null,'installation unavailable');mudar('falha');}
}catch(erro){if(sw.controller){_fb0c();_b938(erro);}else{_136c(erro,"reg\x69st\x72ation");mudar('falha');}}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo === "\x63hartvid-offline-consen\x74im\x65nto"){
if(!e.ports?.[0])return;
const _d1bf = d.manual === true && _dfb3?.worker === e.source;
const permitido = Boolean(e.source && e.source === _956b?.waiting && sw.controller && _59ad(_d1bf));
if(permitido)_2af9 = e.source;
e.ports[0].postMessage({permitido,geracao:d.geracao});
return;
}
if(d?.tipo !== "c\x68ar\x74vid-offli\x6ee")return;
if(d.fase === "c\x61che\x2din\x63ompleto"){
if(e.source === sw.controller ||(!sw.controller && e.source === _956b?.active)){_136c(d,'cache');mudar("incompl\x65\x74\x6f");}
return;
}
const _5039 = Boolean(sw.controller || _956b?.active);
if(_5039){
if(e.source && e.source !== _956b?.installing && e.source !== _956b?.waiting && !(d.fase === 'falha' && e.source === _ccce && !_956b?.installing && !_956b?.waiting))return;
if(d.fase === "p\x72epar\x61n\x64o"){
_4846(d);
_fac0('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
}
else if(d.fase === 'baixado'){_4846(d);_0fef++;_fac0('pronta',100);}
else if(d.fase === 'falha')_b938(d);
return;
}
if(d.fase === "prep\x61r\x61nd\x6f"){_4846(d);mudar("p\x72\x65pa\x72ando",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));}
else if(d.fase === 'baixado'){_4846(d);_0fef++;mudar('baixado',100);}
else if(d.fase === 'falha'){const rev=_136c(d,'install');_1f5c(rev);mudar('falha');}
});
sw.addEventListener("c\x6fntrollerc\x68a\x6ege",()=>{
if(_2af9 && sw.controller === _2af9 && _59ad(Boolean(_dfb3))){
_9604 = true;
location.reload();
return;
}
if(_dfb3)_2711(_dfb3,'expirou');
_2af9 = null;
_efbc();_95e1=null;_0fef++;
_fac0('');_fb0c();_f7b1();
});
setInterval(()=>{if(!document.hidden && navigator.onLine){_2dae();_555b();}},15000);
addEventListener('online',()=>{
_2f43();
if(sw.controller || _956b?.active){_fb0c();_2dae(Date.now()>= _fca3);}
else if(!_956b?.installing)_5a6b();
});
addEventListener('offline',()=>{_2f43();if(!_0e92)_fb0c();});
addEventListener('pageshow',()=>{if(!_0e92)_fb0c();_f7b1();_2dae();});
document.addEventListener("v\x69si\x62ilitychan\x67e",()=>{
if(!document.hidden){if(!_0e92)_fb0c();_f7b1();_2dae();}
});
_4035.addEventListener('click',_4d4c);
_fec8.addEventListener('click',()=> _2dae(true));
new MutationObserver(_2f43).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_e1ad.addEventListener('click',()=>{
_3278 = true;
if(["i\x6eco\x6dp\x6ceto",'falha'].includes(fase)&& sw.controller){
mudar("pre\x70ara\x6edo");_fb0c(true);
}else _5a6b(true);
});
addEventListener("\x62\x65foreins\x74allprompt",e =>{e.preventDefault();_0b3d = e;_2f43();});
_3f35.addEventListener('click',async()=>{
const _aedb = _0b3d;_0b3d = null;_2f43();
if(_aedb)try{await _aedb.prompt();await _aedb.userChoice;}catch{}
});
addEventListener("a\x70p\x69nst\x61lled",()=>{_0b3d = null;_2f43();});
_5a6b();
})();
