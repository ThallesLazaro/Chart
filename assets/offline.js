if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("\x73erviceW\x6frker" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _a4e4 = document.currentScript;
if(!_a4e4?.src)return;
const raiz = new URL('../',_a4e4.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _d6b5 ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"\x52\x65int\x65ntar",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _ead7 ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada',aplicar:'Atualizar agora',aplicando:'Preparando troca segura…',bloqueada:'Salve e feche outras abas do editor ou abas antigas e tente novamente.',ocupado:'Conclua a edição, importação ou exportação antes de atualizar.',salvar:'Não foi possível confirmar o salvamento. Exporte o projeto em JSON antes de atualizar.',expirou:'A troca não foi confirmada. Tente novamente ou feche as abas.',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready',aplicar:'Update now',aplicando:'Preparing a safe update…',bloqueada:'Save and close other editor or older tabs, then try again.',ocupado:'Finish editing, importing or exporting before updating.',salvar:'Could not confirm saving. Export the project as JSON before updating.',expirou:'Update not confirmed. Try again or close the tabs.',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada',aplicar:'Actualizar ahora',aplicando:'Preparando una actualización segura…',bloqueada:'Guarda y cierra otras pestañas del editor o antiguas y vuelve a intentarlo.',ocupado:'Termina la edición, importación o exportación antes de actualizar.',salvar:'No se pudo confirmar el guardado. Exporta el proyecto en JSON antes de actualizar.',expirou:'No se confirmó la actualización. Reintenta o cierra las pestañas.',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _af8b ={
pt:{detalhes:'Detalhes da falha',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecione e copie o relatório.'},
en:{detalhes:'Failure details',copiar:'Copy diagnostics',copiado:'Diagnostics copied',manual:'Select and copy the report.'},
es:{detalhes:'Detalles del fallo',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecciona y copia el informe.'}
};
const _2dd8 = document.querySelector('header');
const _d0ee = document.createElement('div');
_d0ee.className = "\x63hartvid-\x6ffflin\x65";_d0ee.hidden = true;
_d0ee.innerHTML = '<div class="chartvid-offline__grupo" data-offline-cache><svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><button type="button" data-offline-retry hidden></button></div><div class="chartvid-offline__grupo" data-offline-update hidden><svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-apply hidden></button><button type="button" data-offline-update-retry hidden></button></div><button type="button" data-offline-install hidden></button><details data-offline-diagnostics hidden><summary></summary><textarea readonly rows=5 aria-label=""></textarea><button type="button" data-offline-copy></button><span role="status"></span></details>';
if(_2dd8)_2dd8.after(_d0ee);else document.body.prepend(_d0ee);
const _9ef0 = _d0ee.querySelector('.chartvid-offline__texto');
const _06e4 = _d0ee.querySelector('.chartvid-offline__atualizacao');
const _1acb = _d0ee.querySelector('[data-offline-update-progress]');
const _cfaf = _d0ee.querySelector('[data-offline-update-retry]');
const _223a = _d0ee.querySelector('[data-offline-apply]');
const barra = _d0ee.querySelector('progress');
const _ebc4 = _d0ee.querySelector('[data-offline-install]');
const _f6a1 = _d0ee.querySelector('[data-offline-retry]');
const _2245 = _d0ee.querySelector('[data-offline-diagnostics]');
const _0fb5 = _2245.querySelector('textarea');
const _00ef = _2245.querySelector('button');
const _5653 = _2245.querySelector('[role=status]');
const _9ecf = _d0ee.querySelector('[data-offline-cache]');
const _d94a = _d0ee.querySelector('[data-offline-update]');
const _6225 ={
preparando:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
pronto:'M20 11v1a8 8 0 1 1-4.75-7.32M20 4l-8 8-3-3',
falha:'M12 3 2.5 20h19L12 3zM12 9v4m0 3h.01',
aplicando:'M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-5l3 7M19 14a7 7 0 0 1-12 5l-3-7'
};
let _b038 = null,_e950 = null,_fbce = 0,_9e50 = 0;
const _2785 = id => typeof id==='string' && /^[a-f0-9]{24}$/.test(id)? id : '';
const _fbbb = n => Number.isFinite(Number(n))? Math.max(0,Number(n)): 0;
function _9574(valor){
try{const u=new URL(valor||'',raiz);return valor&&u.origin===raiz.origin&&u.pathname.startsWith(raiz.pathname)?u.pathname:'';}catch{return '';}
}
function _5956(dados){
const geracao=_2785(dados?.geracao);
if(!geracao)return;
_e950={geracao,feitos:_fbbb(dados.feitos),total:_fbbb(dados.total),
bytes:_fbbb(dados.bytes),totalBytes:_fbbb(dados.totalBytes),
reaproveitados:_fbbb(dados.reaproveitados),inicioTentativa:_fbbb(dados.inicioTentativa),instanteProgresso:new Date().toISOString()};
}
function _973b(dados,contexto,_c29b = 'mensagem'){
const _d427=contexto==='update'?_e950:null;
const recurso=_9574(dados?.recurso);
const erro=String(dados?.erro||dados?.message||dados?.nomeErro||dados?.name||'Instalação interrompida sem mensagem detalhada').slice(0,600).replace(/https?:\/\/[^\s)]+/g,valor=>{try{const u=new URL(valor);return u.origin===raiz.origin&&u.pathname.startsWith(raiz.pathname)?u.origin+u.pathname:'[external]';}catch{return '[url]';}});
const _0019=typeof dados?.instante==='string'&&Number.isFinite(Date.parse(dados.instante))?dados.instante:new Date().toISOString();
const _ddc5=campo=>String(dados?.[campo]||'').slice(0,80);
const _33e2=campo=>_fbbb(dados?.[campo]??_d427?.[campo]);
_b038={contexto,erro,recurso,geracao:_2785(dados?.geracao)||_d427?.geracao||'',
feitos:_33e2('feitos'),total:_33e2('total'),bytes:_33e2('bytes'),totalBytes:_33e2("to\x74alByt\x65s"),
reaproveitados:_33e2("rea\x70\x72oveitad\x6fs"),codigo:_ddc5('codigo')||(dados?.erro||dados?.message?"de\x73co\x6ehecido":"in\x74err\x75\x70cao"),
etapa:_ddc5('etapa'),nomeErro:_ddc5('nomeErro')||_ddc5('name'),falhas:_33e2('falhas'),
instante:_0019,origemDiagnostico:_c29b,ultimoProgressoEm:_d427?.instanteProgresso||''};
if(Array.isArray(dados?.emAndamento))_b038.emAndamento=dados.emAndamento.slice(0,3).map(e=>({recurso:_9574(e?.recurso),etapa:String(e?.etapa||'').slice(0,80)})).filter(e=>e.recurso);
if(dados?.ultimaFalha)_b038.ultimaFalhaRecurso={recurso:_9574(dados.ultimaFalha.recurso),codigo:String(dados.ultimaFalha.codigo||'').slice(0,80)};
_5653.textContent='';
_9e50++;
return _9e50;
}
async function _d5d1(_cd41,_16bc,_ee38,_f4c7){
try{
const _2ca2='chartvid-offline:'+raiz.pathname+':',_68b6=new URL('.chartvid-cache-progresso',raiz).href;
const nomes=(await caches.keys()).filter(n=>n.startsWith(_2ca2)&&_2785(n.slice(_2ca2.length))&&(!_ee38||n===_2ca2+_ee38));
let _436d=null;
for(const nome of nomes.reverse().slice(0,12))try{
const cache=await caches.open(nome),_d485=await cache.match(_68b6);
if(!_d485)continue;
const dados=await _d485.json();
if(dados?.geracao!==nome.slice(_2ca2.length)||!["\x70r\x65pa\x72ando",'falha'].includes(dados.fase)||
!Number.isFinite(dados.inicioTentativa)||dados.inicioTentativa<_f4c7-10000||dados.inicioTentativa>Date.now()+1000)continue;
if(!_436d||dados.inicioTentativa>_436d.inicioTentativa)_436d=dados;
}catch{}
if(_cd41!==_9e50||!_436d||_b038?.contexto!==_16bc)return;
if(_436d.fase==='falha')_973b(_436d,_16bc,"checkpoin\x74\x2dfalha");
else _973b({..._436d,erro:'Instalação interrompida após o último checkpoint; causa não confirmada',codigo:"inter\x72u\x70cao"},_16bc,"checkpoint-p\x72o\x67r\x65sso");
_7887(_9e50);_6d7d();
}catch{}
}
async function _7887(_fc17){
try{
const e=await navigator.storage?.estimate?.();
if(!e||_fc17!==_9e50||!_b038)return;
const mib=n=>Math.round(_fbbb(n)/1048576);
if(Number.isFinite(e.quota))_b038.quotaEstimadaMiB=mib(e.quota);
if(Number.isFinite(e.usage))_b038.usoEstimadoMiB=mib(e.usage);
_6d7d();
}catch{}
}
let _9de0=false,_a839;
_00ef.addEventListener('click',async()=>{
const t = _af8b[document.documentElement.lang.slice(0,2)]|| _af8b.pt;
try{await navigator.clipboard.writeText(_0fb5.value);_5653.textContent = t.copiado;_9de0=true;_00ef.dataset.copiado="";_00ef.textContent=t.copiado;clearTimeout(_a839);_a839=setTimeout(()=>{_9de0=false;_6d7d();},1800);}
catch{_0fb5.focus();_0fb5.select();_5653.textContent = t.manual;}
});
let fase = "p\x72\x65parando",_47bb = 0,_d9ae = null,_ff8a = null,_464e = false;
let _9c1c = !sw.controller,_2281 = false,_506e = null;
let _0469 = 0;
let _e04a = '',_a870 = 0,_de69 = 0,_b1ba = false;
const _8f09 = new WeakSet();
let _83a5 = null,_e832 = null;
const _9e03 = 60 * 1000;
const _c824 = 'chartvid-offline-espera:' + raiz.pathname;
let _9af8 = 0,_5ae9 = 0,_a11e = false;
try{
const salva = JSON.parse(localStorage.getItem(_c824)|| '{}');
if(Number.isFinite(salva.ate)&& salva.ate > Date.now()&& salva.ate <= Date.now()+900000){
_5ae9 = salva.ate;_9af8 = Math.min(5,Math.max(0,Number(salva.falhas)||0));
}
}catch{}
function _9749(){
_9af8 = Math.min(5,_9af8+1);
_5ae9 = Date.now()+ Math.min(900000,_9e03 *(2**_9af8));
try{localStorage.setItem(_c824,JSON.stringify({ate:_5ae9,falhas:_9af8}));}catch{}
}
function _af38(){
_9af8 = 0;_5ae9 = 0;_a11e=false;
try{localStorage.removeItem(_c824);}catch{}
}
function _d3c8(dados){
const _bac1=Boolean(dados?.erro&&dados?.fase==='falha');
if(_bac1||!_a11e||_b038?.contexto!=='update'){
const rev=_973b(dados,'update',_bac1?'mensagem':dados?.message?"up\x64a\x74e\x2dapi":"es\x74ad\x6f\x2dworker");
if(!_bac1)_d5d1(rev,'update',_b038.geracao,_fbce||Date.now());
_7887(rev);
}
if(!_a11e){_a11e=true;_9749();}
_7b9c('falha');
}
const _c2c4 = /\/editor(?:\.html)?\/?$/i.test(location.pathname)|| Boolean(document.getElementById('autosave'));
let _dd57 = null,_df0e = false,_d809 = null,_5a28 = '';
function _8c76(_db2f = false){
return !_df0e && window.top === window && !document.querySelector('dialog[open], :fullscreen')&&
(!_c2c4 ||(_db2f && _d809?.pronto && window.ChartVidAtualizacaoEditor?.seguro()));
}
function _d03d(){
if(!_d809 && _d9ae?.waiting && sw.controller && _8c76()){
try{_d9ae.waiting.postMessage({tipo:"chartv\x69d-offl\x69ne\x2dativar-seguro"});}catch{}
}
}
function _895f(_2303,_8874){
if(_d809 !== _2303)return;
clearTimeout(_2303.timer);_2303.porta?.close();
_d809 = null;_dd57 = null;
if(_c2c4)window.ChartVidAtualizacaoEditor?.liberar();
_5a28 = _8874;
_7b9c(_d9ae?.waiting ? 'pronta' : '',100);
}
async function _8690(){
if(_d809 || !_d9ae?.waiting || !sw.controller)return;
const _b34a ={worker:_d9ae.waiting,pronto:false,timer:null,porta:null};
_d809 = _b34a;_5a28 = '';_6d7d();
try{
if(_c2c4){
const _5073 = await window.ChartVidAtualizacaoEditor?.preparar();
if(_5073 !== 'pronto'){_895f(_b34a,_5073 === 'salvar' ? 'salvar' : 'ocupado');return;}
}
if(_d809 !== _b34a)return;
_b34a.pronto = true;
if(_b34a.worker !== _d9ae.waiting || !_8c76(true)){_895f(_b34a,'ocupado');return;}
const canal = new MessageChannel();_b34a.porta = canal.port1;
const prazo = Date.now()+10000;
_b34a.timer = setTimeout(()=> _895f(_b34a,'expirou'),15000);
canal.port1.onmessage = e =>{if(e.data?.permitido !== true)_895f(_b34a,"b\x6coq\x75ea\x64a");};
_b34a.worker.postMessage({tipo:"ch\x61rtvid-offl\x69ne-ativar-se\x67uro",manual:true,prazo},[canal.port2]);
}catch{_895f(_b34a,'salvar');}
}
function _7b9c(nova,valor = 0){_e04a = nova;_a870 = valor;_6d7d();}
function _4f3f(){
if(!sw.controller && !_d9ae?.active)return;
if(_d9ae?.waiting){_af38();_7b9c('pronta',100);_d03d();}
else if(_d9ae?.installing && _e04a !== 'baixando')_7b9c('baixando');
}
async function _3307(_481d = false){
if(!_d9ae || !navigator.onLine || !_d9ae.active || _b1ba)return;
if(_d9ae.installing){_4f3f();return;}
if(!_481d &&(Date.now()< _5ae9 || Date.now()- _de69 < _9e03))return;
if(typeof _d9ae.update !== 'function')return;
_b1ba = true;_de69 = Date.now();_fbce=_de69;_a11e=false;
_6d7d();
try{await _d9ae.update();_4f3f();}
catch(erro){if(_d9ae.waiting)_4f3f();else _d3c8(erro);}
finally{_b1ba = false;_6d7d();}
}
function _6d7d(){
const t = _d6b5[document.documentElement.lang.slice(0,2)]|| _d6b5.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "in\x64is\x70oni\x76el"): fase;
const texto = t[atual]+(atual === "pre\x70ara\x6edo" && _47bb > 0 ? ' · ' + _47bb + '%' : '');
if(_9ef0.textContent !== texto)_9ef0.textContent = texto;
barra.hidden = atual !== "\x70re\x70arando";barra.value = _47bb;
barra.setAttribute("\x61r\x69a\x2dlabel",t.preparando);
_ebc4.textContent = t.instalar;_ebc4.hidden = !_ff8a;
_f6a1.textContent = t.tentar;_f6a1.hidden = !navigator.onLine || !['falha',"in\x63\x6fmpl\x65to"].includes(fase);
const u = _ead7[document.documentElement.lang.slice(0,2)]|| _ead7.pt;
const _e076 = _d809 ? u.aplicando : _e04a ? u[_e04a]+(_e04a === 'baixando' && _a870 > 0 ? ' · ' + _a870 + '%' : '')+(_e04a === 'pronta' && _5a28 ? ' · '+u[_5a28]: ''): '';
if(_06e4.textContent !== _e076)_06e4.textContent = _e076;
_06e4.hidden = !_e04a && !_d809;
_223a.textContent = u.aplicar;_223a.hidden = !_d9ae?.waiting || _e04a !== 'pronta';_223a.disabled = Boolean(_d809);
_1acb.hidden = _e04a !== 'baixando';_1acb.value = _a870;
_1acb.setAttribute("aria-l\x61\x62\x65l",u.baixando);
_cfaf.textContent = u.tentar;
_cfaf.hidden = !navigator.onLine || _e04a !== 'falha';
_cfaf.disabled = _b1ba;
if(_b1ba && _e04a==='falha')_cfaf.textContent=({pt:'Verificando…',en:'Checking…',es:'Comprobando…'})[document.documentElement.lang.slice(0,2)]||'Verificando…';
_9ef0.hidden = atual === 'pronto' && !_2281;
const d = _af8b[document.documentElement.lang.slice(0,2)]|| _af8b.pt;
_2245.hidden = !_b038 || !(_e04a === 'falha' ||['falha',"i\x6ec\x6fm\x70leto"].includes(fase));
if(_2245.hidden)_2245.open = false;
_2245.querySelector('summary').textContent = d.detalhes;
_00ef.toggleAttribute("d\x61ta\x2dcopiado",_9de0);_00ef.textContent = _9de0?d.copiado:d.copiar;_0fb5.setAttribute("\x61ria-l\x61bel",d.detalhes);
if(!_2245.hidden)_0fb5.value = JSON.stringify({..._b038,conectado:navigator.onLine,aplicativo:window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true,navegador:navigator.userAgent},null,2);
_d0ee.dataset.estadoCache = atual;
_d0ee.dataset.estadoAtualizacao = _d809 ? "a\x70lica\x6e\x64o" : _e04a;
_9ecf.hidden = _9ef0.hidden && barra.hidden && _f6a1.hidden;
_d94a.hidden = _06e4.hidden && _1acb.hidden && _cfaf.hidden && _223a.hidden;
_9ecf.querySelector('path').setAttribute('d',_6225[['falha',"incom\x70l\x65t\x6f","indisponiv\x65\x6c"].includes(atual)? 'falha' :['pronto','offline'].includes(atual)? 'pronto' : "p\x72\x65p\x61rando"]);
_d94a.querySelector('path').setAttribute('d',_6225[_d809 ? "ap\x6cica\x6ed\x6f" : _e04a === 'falha' ? 'falha' : _e04a === 'pronta' ? 'pronto' : "pr\x65pa\x72a\x6edo"]);
_d0ee.hidden = _9ef0.hidden && _ebc4.hidden && _f6a1.hidden && _06e4.hidden && _cfaf.hidden && _223a.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _9c1c){
_9c1c = false;
_2281 = true;
clearTimeout(_506e);
_506e = setTimeout(()=>{_2281 = false;_6d7d();},4000);
}else if(nova !== 'pronto'){
_2281 = false;
clearTimeout(_506e);
}
fase = nova;_47bb = valor;_6d7d();
}
function _ea1b(_74ff = false){
_74ff = _74ff === true;
const _e438 = sw.controller || _d9ae?.active;
if(!_e438)return;
const _177e = ++_0469;
_464e = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_177e === _0469){_464e = false;_973b(null,'cache consultation timeout');mudar('falha');}
},_74ff ? 300000 : 15000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_177e !== _0469)return;
_464e = false;
if(e.data?.tipo === "chartvid-off\x6c\x69n\x65"){if(['falha',"inc\x6fm\x70le\x74o"].includes(e.data.fase))_973b(e.data,'cache');mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);}
else mudar('falha');
};
try{_e438.postMessage({tipo:_74ff ? "chartvid-offl\x69ne-repar\x61r" : "cha\x72tv\x69d-of\x66line-consultar"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_464e = false;mudar('falha');}
}
function _3208(_fb5f){
if(!_fb5f || _8f09.has(_fb5f))return;
_8f09.add(_fb5f);
function _739b(){
const _203e = Boolean(sw.controller || _d9ae?.active);
if(_fb5f.state === "inst\x61lli\x6eg"){
if(_e832!==_fb5f){_e832=_fb5f;_e950=null;_fbce=Date.now();_a11e=false;_9e50++;}
if(_203e && _e04a!=='baixando')_7b9c('baixando');
}
if(_fb5f.state === "i\x6esta\x6c\x6ced" && _203e && _fb5f !== _d9ae?.active){_7b9c('pronta',100);_d03d();}
if(_fb5f.state === "red\x75ndan\x74"){
if(!_203e){
if(fase!=='falha'||!_b038){
const rev=_973b(_e950,'install',"esta\x64\x6f-w\x6frker");
_d5d1(rev,'install',_b038.geracao,_fbce||Date.now());
_7887(rev);
}
mudar('falha');
}
else if(_d9ae?.waiting ||(_d9ae?.installing && _d9ae.installing !== _fb5f))_4f3f();
else if(_e04a)_d3c8();
}
if(_fb5f.state === "a\x63tiva\x74ed"){_af38();_e950=null;_9e50++;_7b9c('');_ea1b();}
if(_fb5f.state === "r\x65du\x6edant" && _d809?.worker === _fb5f)_895f(_d809,'expirou');
}
_fb5f.addEventListener("s\x74a\x74echang\x65",_739b);_739b();
}
async function _c69b(_87c1 = false){
if(sw.controller)_ea1b();else mudar("p\x72ep\x61r\x61ndo");
try{
_d9ae = await sw.getRegistration(raiz.href);
if(!_d9ae ||(!_d9ae.active && !_d9ae.installing && !_d9ae.waiting && _87c1)){
if(navigator.onLine)_d9ae = await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
}
if(!_d9ae){_973b(null,'registration unavailable');mudar('falha');return;}
if(_83a5 !== _d9ae){
_83a5 = _d9ae;
_d9ae.addEventListener("upd\x61t\x65fo\x75nd",()=> _3208(_d9ae.installing));
}
_3208(_d9ae.installing);_3208(_d9ae.waiting);_4f3f();
if(sw.controller || _d9ae.active){_ea1b();await _3307(_87c1);}
else if(!_d9ae.installing && !_d9ae.waiting){_973b(null,'installation unavailable');mudar('falha');}
}catch(erro){if(sw.controller){_ea1b();_d3c8(erro);}else{_973b(erro,"r\x65g\x69stratio\x6e");mudar('falha');}}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo === "chartvid-offline-co\x6e\x73entimento"){
if(!e.ports?.[0])return;
const _89b5 = d.manual === true && _d809?.worker === e.source;
const permitido = Boolean(e.source && e.source === _d9ae?.waiting && sw.controller && _8c76(_89b5));
if(permitido)_dd57 = e.source;
e.ports[0].postMessage({permitido,geracao:d.geracao});
return;
}
if(d?.tipo !== "\x63hartvid\x2do\x66fline")return;
if(d.fase === "cache-incom\x70l\x65t\x6f"){
if(e.source === sw.controller ||(!sw.controller && e.source === _d9ae?.active)){_973b(d,'cache');mudar("\x69\x6ecompleto");}
return;
}
const _f637 = Boolean(sw.controller || _d9ae?.active);
if(_f637){
if(e.source && e.source !== _d9ae?.installing && e.source !== _d9ae?.waiting && !(d.fase === 'falha' && e.source === _e832 && !_d9ae?.installing && !_d9ae?.waiting))return;
if(d.fase === "\x70repa\x72and\x6f"){
_5956(d);
_7b9c('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
}
else if(d.fase === 'baixado'){_5956(d);_9e50++;_7b9c('pronta',100);}
else if(d.fase === 'falha')_d3c8(d);
return;
}
if(d.fase === "pre\x70ar\x61ndo"){_5956(d);mudar("\x70\x72epar\x61ndo",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));}
else if(d.fase === 'baixado'){_5956(d);_9e50++;mudar('baixado',100);}
else if(d.fase === 'falha'){const rev=_973b(d,'install');_7887(rev);mudar('falha');}
});
sw.addEventListener("c\x6fn\x74rollerch\x61nge",()=>{
if(_dd57 && sw.controller === _dd57 && _8c76(Boolean(_d809))){
_df0e = true;
location.reload();
return;
}
if(_d809)_895f(_d809,'expirou');
_dd57 = null;
_af38();_e950=null;_9e50++;
_7b9c('');_ea1b();_4f3f();
});
setInterval(()=>{if(!document.hidden && navigator.onLine){_3307();_d03d();}},15000);
addEventListener('online',()=>{
_6d7d();
if(sw.controller || _d9ae?.active){_ea1b();_3307(Date.now()>= _5ae9);}
else if(!_d9ae?.installing)_c69b();
});
addEventListener('offline',()=>{_6d7d();if(!_464e)_ea1b();});
addEventListener('pageshow',()=>{if(!_464e)_ea1b();_4f3f();_3307();});
document.addEventListener("\x76\x69s\x69bilitychange",()=>{
if(!document.hidden){if(!_464e)_ea1b();_4f3f();_3307();}
});
_223a.addEventListener('click',_8690);
_cfaf.addEventListener('click',()=> _3307(true));
new MutationObserver(_6d7d).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_f6a1.addEventListener('click',()=>{
_9c1c = true;
if(["\x69nc\x6fmpl\x65to",'falha'].includes(fase)&& sw.controller){
mudar("\x70reparan\x64o");_ea1b(true);
}else _c69b(true);
});
addEventListener("\x62eforeinstallpro\x6dpt",e =>{e.preventDefault();_ff8a = e;_6d7d();});
_ebc4.addEventListener('click',async()=>{
const _f952 = _ff8a;_ff8a = null;_6d7d();
if(_f952)try{await _f952.prompt();await _f952.userChoice;}catch{}
});
addEventListener("ap\x70\x69nstal\x6ced",()=>{_ff8a = null;_6d7d();});
_c69b();
})();
