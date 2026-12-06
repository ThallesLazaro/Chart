if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
'use strict';
if(!window.isSecureContext || !("serv\x69\x63eWorker" in navigator)|| !['http:','https:'].includes(location.protocol))return;
const _0bd5 = document.currentScript;
if(!_0bd5?.src)return;
const raiz = new URL('../',_0bd5.src);
if(raiz.origin !== location.origin || !location.href.startsWith(raiz.href))return;
const sw = navigator.serviceWorker;
const _ccea ={
pt:{preparando:'Preparando acesso offline',pronto:'Disponível offline',offline:'Modo offline · editor disponível',incompleto:'Cache incompleto · reconecte para restaurar',falha:'Acesso offline não preparado',baixado:'Conferindo acesso offline',instalar:'Instalar ChartVid',tentar:'Tentar novamente',indisponivel:'Sem conexão · acesso offline não confirmado'},
en:{preparando:'Preparing offline access',pronto:'Available offline',offline:'Offline mode · editor available',incompleto:'Incomplete cache · reconnect to restore',falha:'Offline access not prepared',baixado:'Checking offline access',instalar:'Install ChartVid',tentar:'Try again',indisponivel:'No connection · offline access not confirmed'},
es:{preparando:'Preparando acceso sin conexión',pronto:'Disponible sin conexión',offline:'Sin conexión · editor disponible',incompleto:'Caché incompleta · reconecta para restaurar',falha:'Acceso sin conexión no preparado',baixado:'Comprobando acceso sin conexión',instalar:'Instalar ChartVid',tentar:"\x52einte\x6etar",indisponivel:'Sin conexión · acceso offline no confirmado'}
};
const _945f ={
pt:{baixando:'Baixando atualização',pronta:'Atualização preparada',aplicar:'Atualizar agora',aplicando:'Preparando troca segura…',bloqueada:'Salve e feche outras abas do editor ou abas antigas e tente novamente.',ocupado:'Conclua a edição, importação ou exportação antes de atualizar.',salvar:'Não foi possível confirmar o salvamento. Exporte o projeto em JSON antes de atualizar.',expirou:'A troca não foi confirmada. Tente novamente ou feche as abas.',falha:'Atualização não concluída · versão atual preservada',tentar:'Verificar atualização'},
en:{baixando:'Downloading update',pronta:'Update ready',aplicar:'Update now',aplicando:'Preparing a safe update…',bloqueada:'Save and close other editor or older tabs, then try again.',ocupado:'Finish editing, importing or exporting before updating.',salvar:'Could not confirm saving. Export the project as JSON before updating.',expirou:'Update not confirmed. Try again or close the tabs.',falha:'Update incomplete · current version preserved',tentar:'Check for update'},
es:{baixando:'Descargando actualización',pronta:'Actualización preparada',aplicar:'Actualizar ahora',aplicando:'Preparando una actualización segura…',bloqueada:'Guarda y cierra otras pestañas del editor o antiguas y vuelve a intentarlo.',ocupado:'Termina la edición, importación o exportación antes de actualizar.',salvar:'No se pudo confirmar el guardado. Exporta el proyecto en JSON antes de actualizar.',expirou:'No se confirmó la actualización. Reintenta o cierra las pestañas.',falha:'Actualización incompleta · versión actual conservada',tentar:'Buscar actualización'}
};
const _deb3 ={
pt:{detalhes:'Detalhes da falha',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecione e copie o relatório.'},
en:{detalhes:'Failure details',copiar:'Copy diagnostics',copiado:'Diagnostics copied',manual:'Select and copy the report.'},
es:{detalhes:'Detalles del fallo',copiar:'Copiar diagnóstico',copiado:'Diagnóstico copiado',manual:'Selecciona y copia el informe.'}
};
const _8c81 = document.querySelector('header');
const _2d92 = document.createElement('div');
_2d92.className = "\x63h\x61rtvid-of\x66line";_2d92.hidden = true;
_2d92.innerHTML = '<svg class="chartvid-offline__icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span class="chartvid-offline__texto" role="status" aria-live="polite"></span><progress hidden max="100" value="0"></progress><span class="chartvid-offline__atualizacao" role="status" aria-live="polite" hidden></span><progress data-offline-update-progress hidden max="100" value="0"></progress><button type="button" data-offline-apply hidden></button><button type="button" data-offline-update-retry hidden></button><button type="button" data-offline-retry hidden></button><button type="button" data-offline-install hidden></button><details data-offline-diagnostics hidden><summary></summary><textarea readonly rows=5 aria-label=""></textarea><button type="button" data-offline-copy></button><span role="status"></span></details>';
if(_8c81)_8c81.after(_2d92);else document.body.prepend(_2d92);
const _dc69 = _2d92.querySelector('.chartvid-offline__texto');
const _572c = _2d92.querySelector('.chartvid-offline__atualizacao');
const _4fff = _2d92.querySelector('[data-offline-update-progress]');
const _ca8b = _2d92.querySelector('[data-offline-update-retry]');
const _d629 = _2d92.querySelector('[data-offline-apply]');
const barra = _2d92.querySelector('progress');
const _1016 = _2d92.querySelector('[data-offline-install]');
const _cc7d = _2d92.querySelector('[data-offline-retry]');
const _5bcb = _2d92.querySelector('[data-offline-diagnostics]');
const _2ea2 = _5bcb.querySelector('textarea');
const _0e93 = _5bcb.querySelector('button');
const _898c = _5bcb.querySelector('[role=status]');
let _ff02 = null,_d165 = null,_e3c1 = 0,_04c5 = 0;
const _5e8f = id => typeof id==='string' && /^[a-f0-9]{24}$/.test(id)? id : '';
const _d01b = n => Number.isFinite(Number(n))? Math.max(0,Number(n)): 0;
function _495b(valor){
try{const u=new URL(valor||'',raiz);return valor&&u.origin===raiz.origin&&u.pathname.startsWith(raiz.pathname)?u.pathname:'';}catch{return '';}
}
function _5835(dados){
const geracao=_5e8f(dados?.geracao);
if(!geracao)return;
_d165={geracao,feitos:_d01b(dados.feitos),total:_d01b(dados.total),
bytes:_d01b(dados.bytes),totalBytes:_d01b(dados.totalBytes),
reaproveitados:_d01b(dados.reaproveitados),inicioTentativa:_d01b(dados.inicioTentativa),instanteProgresso:new Date().toISOString()};
}
function _2497(dados,contexto,_5d08 = 'mensagem'){
const _4eae=contexto==='update'?_d165:null;
const recurso=_495b(dados?.recurso);
const erro=String(dados?.erro||dados?.message||dados?.nomeErro||dados?.name||'Instalação interrompida sem mensagem detalhada').slice(0,600).replace(/https?:\/\/[^\s)]+/g,valor=>{try{const u=new URL(valor);return u.origin===raiz.origin&&u.pathname.startsWith(raiz.pathname)?u.origin+u.pathname:'[external]';}catch{return '[url]';}});
const _fb36=typeof dados?.instante==='string'&&Number.isFinite(Date.parse(dados.instante))?dados.instante:new Date().toISOString();
const _5bd8=campo=>String(dados?.[campo]||'').slice(0,80);
const _8f8a=campo=>_d01b(dados?.[campo]??_4eae?.[campo]);
_ff02={contexto,erro,recurso,geracao:_5e8f(dados?.geracao)||_4eae?.geracao||'',
feitos:_8f8a('feitos'),total:_8f8a('total'),bytes:_8f8a('bytes'),totalBytes:_8f8a("tot\x61\x6c\x42ytes"),
reaproveitados:_8f8a("reap\x72ove\x69\x74ados"),codigo:_5bd8('codigo')||(dados?.erro||dados?.message?"d\x65\x73conhe\x63ido":"inter\x72u\x70c\x61o"),
etapa:_5bd8('etapa'),nomeErro:_5bd8('nomeErro')||_5bd8('name'),falhas:_8f8a('falhas'),
instante:_fb36,origemDiagnostico:_5d08,ultimoProgressoEm:_4eae?.instanteProgresso||''};
if(Array.isArray(dados?.emAndamento))_ff02.emAndamento=dados.emAndamento.slice(0,3).map(e=>({recurso:_495b(e?.recurso),etapa:String(e?.etapa||'').slice(0,80)})).filter(e=>e.recurso);
if(dados?.ultimaFalha)_ff02.ultimaFalhaRecurso={recurso:_495b(dados.ultimaFalha.recurso),codigo:String(dados.ultimaFalha.codigo||'').slice(0,80)};
_898c.textContent='';
_04c5++;
return _04c5;
}
async function _0e33(_f5ec,_97cf,_a2ad,_fc08){
try{
const _640f='chartvid-offline:'+raiz.pathname+':',_4b78=new URL('.chartvid-cache-progresso',raiz).href;
const nomes=(await caches.keys()).filter(n=>n.startsWith(_640f)&&_5e8f(n.slice(_640f.length))&&(!_a2ad||n===_640f+_a2ad));
let _c490=null;
for(const nome of nomes.reverse().slice(0,12))try{
const cache=await caches.open(nome),_8922=await cache.match(_4b78);
if(!_8922)continue;
const dados=await _8922.json();
if(dados?.geracao!==nome.slice(_640f.length)||!["pr\x65pa\x72a\x6edo",'falha'].includes(dados.fase)||
!Number.isFinite(dados.inicioTentativa)||dados.inicioTentativa<_fc08-10000||dados.inicioTentativa>Date.now()+1000)continue;
if(!_c490||dados.inicioTentativa>_c490.inicioTentativa)_c490=dados;
}catch{}
if(_f5ec!==_04c5||!_c490||_ff02?.contexto!==_97cf)return;
if(_c490.fase==='falha')_2497(_c490,_97cf,"check\x70oint-\x66\x61lha");
else _2497({..._c490,erro:'Instalação interrompida após o último checkpoint; causa não confirmada',codigo:"int\x65\x72rupca\x6f"},_97cf,"checkpoin\x74-pr\x6fgress\x6f");
_0b38(_04c5);_d5e4();
}catch{}
}
async function _0b38(_b486){
try{
const e=await navigator.storage?.estimate?.();
if(!e||_b486!==_04c5||!_ff02)return;
const mib=n=>Math.round(_d01b(n)/1048576);
if(Number.isFinite(e.quota))_ff02.quotaEstimadaMiB=mib(e.quota);
if(Number.isFinite(e.usage))_ff02.usoEstimadoMiB=mib(e.usage);
_d5e4();
}catch{}
}
let _c526=false,_1f6f;
_0e93.addEventListener('click',async()=>{
const t = _deb3[document.documentElement.lang.slice(0,2)]|| _deb3.pt;
try{await navigator.clipboard.writeText(_2ea2.value);_898c.textContent = t.copiado;_c526=true;_0e93.dataset.copiado="";_0e93.textContent=t.copiado;clearTimeout(_1f6f);_1f6f=setTimeout(()=>{_c526=false;_d5e4();},1800);}
catch{_2ea2.focus();_2ea2.select();_898c.textContent = t.manual;}
});
let fase = "pr\x65p\x61ra\x6edo",_64ab = 0,_6ba5 = null,_56f7 = null,_9955 = false;
let _96ed = !sw.controller,_b6e3 = false,_bb9b = null;
let _c7cc = 0;
let _f3a1 = '',_4e44 = 0,_74c9 = 0,_a012 = false;
const _0da8 = new WeakSet();
let _49bf = null,_68fc = null;
const _9f18 = 60 * 1000;
const _abfc = 'chartvid-offline-espera:' + raiz.pathname;
let _5702 = 0,_f598 = 0,_c6d6 = false;
try{
const salva = JSON.parse(localStorage.getItem(_abfc)|| '{}');
if(Number.isFinite(salva.ate)&& salva.ate > Date.now()&& salva.ate <= Date.now()+900000){
_f598 = salva.ate;_5702 = Math.min(5,Math.max(0,Number(salva.falhas)||0));
}
}catch{}
function _74cc(){
_5702 = Math.min(5,_5702+1);
_f598 = Date.now()+ Math.min(900000,_9f18 *(2**_5702));
try{localStorage.setItem(_abfc,JSON.stringify({ate:_f598,falhas:_5702}));}catch{}
}
function _e0c0(){
_5702 = 0;_f598 = 0;_c6d6=false;
try{localStorage.removeItem(_abfc);}catch{}
}
function _2295(dados){
const _c692=Boolean(dados?.erro&&dados?.fase==='falha');
if(_c692||!_c6d6||_ff02?.contexto!=='update'){
const rev=_2497(dados,'update',_c692?'mensagem':dados?.message?"update-\x61\x70\x69":"es\x74ado-work\x65\x72");
if(!_c692)_0e33(rev,'update',_ff02.geracao,_e3c1||Date.now());
_0b38(rev);
}
if(!_c6d6){_c6d6=true;_74cc();}
_497c('falha');
}
const _0175 = /\/editor(?:\.html)?\/?$/i.test(location.pathname)|| Boolean(document.getElementById('autosave'));
let _9009 = null,_d008 = false,_cd97 = null,_88cb = '';
function _4206(_a21c = false){
return !_d008 && window.top === window && !document.querySelector('dialog[open], :fullscreen')&&
(!_0175 ||(_a21c && _cd97?.pronto && window.ChartVidAtualizacaoEditor?.seguro()));
}
function _1485(){
if(!_cd97 && _6ba5?.waiting && sw.controller && _4206()){
try{_6ba5.waiting.postMessage({tipo:"chartvid-off\x6cine-ativar\x2dsegu\x72o"});}catch{}
}
}
function _df02(_e45b,_78c0){
if(_cd97 !== _e45b)return;
clearTimeout(_e45b.timer);_e45b.porta?.close();
_cd97 = null;_9009 = null;
if(_0175)window.ChartVidAtualizacaoEditor?.liberar();
_88cb = _78c0;
_497c(_6ba5?.waiting ? 'pronta' : '',100);
}
async function _1d04(){
if(_cd97 || !_6ba5?.waiting || !sw.controller)return;
const _e6bd ={worker:_6ba5.waiting,pronto:false,timer:null,porta:null};
_cd97 = _e6bd;_88cb = '';_d5e4();
try{
if(_0175){
const _ff4f = await window.ChartVidAtualizacaoEditor?.preparar();
if(_ff4f !== 'pronto'){_df02(_e6bd,_ff4f === 'salvar' ? 'salvar' : 'ocupado');return;}
}
if(_cd97 !== _e6bd)return;
_e6bd.pronto = true;
if(_e6bd.worker !== _6ba5.waiting || !_4206(true)){_df02(_e6bd,'ocupado');return;}
const canal = new MessageChannel();_e6bd.porta = canal.port1;
const prazo = Date.now()+10000;
_e6bd.timer = setTimeout(()=> _df02(_e6bd,'expirou'),15000);
canal.port1.onmessage = e =>{if(e.data?.permitido !== true)_df02(_e6bd,"b\x6co\x71uead\x61");};
_e6bd.worker.postMessage({tipo:"chartvid-offlin\x65-a\x74ivar-segu\x72o",manual:true,prazo},[canal.port2]);
}catch{_df02(_e6bd,'salvar');}
}
function _497c(nova,valor = 0){_f3a1 = nova;_4e44 = valor;_d5e4();}
function _4644(){
if(!sw.controller && !_6ba5?.active)return;
if(_6ba5?.waiting){_e0c0();_497c('pronta',100);_1485();}
else if(_6ba5?.installing && _f3a1 !== 'baixando')_497c('baixando');
}
async function _1596(_91b0 = false){
if(!_6ba5 || !navigator.onLine || !_6ba5.active || _a012)return;
if(_6ba5.installing){_4644();return;}
if(!_91b0 &&(Date.now()< _f598 || Date.now()- _74c9 < _9f18))return;
if(typeof _6ba5.update !== 'function')return;
_a012 = true;_74c9 = Date.now();_e3c1=_74c9;_c6d6=false;
_d5e4();
try{await _6ba5.update();_4644();}
catch(erro){if(_6ba5.waiting)_4644();else _2295(erro);}
finally{_a012 = false;_d5e4();}
}
function _d5e4(){
const t = _ccea[document.documentElement.lang.slice(0,2)]|| _ccea.pt;
const atual = !navigator.onLine ?(fase === 'pronto' ? 'offline' : "indis\x70on\x69vel"): fase;
const texto = t[atual]+(atual === "p\x72\x65par\x61ndo" && _64ab > 0 ? ' · ' + _64ab + '%' : '');
if(_dc69.textContent !== texto)_dc69.textContent = texto;
barra.hidden = atual !== "prepa\x72\x61n\x64o";barra.value = _64ab;
barra.setAttribute("ari\x61-la\x62el",t.preparando);
_1016.textContent = t.instalar;_1016.hidden = !_56f7;
_cc7d.textContent = t.tentar;_cc7d.hidden = !navigator.onLine || !['falha',"\x69nc\x6fm\x70leto"].includes(fase);
const u = _945f[document.documentElement.lang.slice(0,2)]|| _945f.pt;
const _dba9 = _cd97 ? u.aplicando : _f3a1 ? u[_f3a1]+(_f3a1 === 'baixando' && _4e44 > 0 ? ' · ' + _4e44 + '%' : '')+(_f3a1 === 'pronta' && _88cb ? ' · '+u[_88cb]: ''): '';
if(_572c.textContent !== _dba9)_572c.textContent = _dba9;
_572c.hidden = !_f3a1 && !_cd97;
_d629.textContent = u.aplicar;_d629.hidden = !_6ba5?.waiting || _f3a1 !== 'pronta';_d629.disabled = Boolean(_cd97);
_4fff.hidden = _f3a1 !== 'baixando';_4fff.value = _4e44;
_4fff.setAttribute("aria\x2d\x6ca\x62el",u.baixando);
_ca8b.textContent = u.tentar;
_ca8b.hidden = !navigator.onLine || _f3a1 !== 'falha';
_ca8b.disabled = _a012;
if(_a012 && _f3a1==='falha')_ca8b.textContent=({pt:'Verificando…',en:'Checking…',es:'Comprobando…'})[document.documentElement.lang.slice(0,2)]||'Verificando…';
_dc69.hidden = atual === 'pronto' && !_b6e3;
const d = _deb3[document.documentElement.lang.slice(0,2)]|| _deb3.pt;
_5bcb.hidden = !_ff02 || !(_f3a1 === 'falha' ||['falha',"i\x6e\x63ompleto"].includes(fase));
if(_5bcb.hidden)_5bcb.open = false;
_5bcb.querySelector('summary').textContent = d.detalhes;
_0e93.toggleAttribute("data-c\x6fpia\x64\x6f",_c526);_0e93.textContent = _c526?d.copiado:d.copiar;_2ea2.setAttribute("\x61r\x69a-labe\x6c",d.detalhes);
if(!_5bcb.hidden)_2ea2.value = JSON.stringify({..._ff02,conectado:navigator.onLine,aplicativo:window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true,navegador:navigator.userAgent},null,2);
_2d92.hidden = _dc69.hidden && _1016.hidden && _cc7d.hidden && _572c.hidden && _ca8b.hidden && _d629.hidden;
}
function mudar(nova,valor = 0){
if(nova === 'pronto' && fase !== 'pronto' && _96ed){
_96ed = false;
_b6e3 = true;
clearTimeout(_bb9b);
_bb9b = setTimeout(()=>{_b6e3 = false;_d5e4();},4000);
}else if(nova !== 'pronto'){
_b6e3 = false;
clearTimeout(_bb9b);
}
fase = nova;_64ab = valor;_d5e4();
}
function _016f(_fad9 = false){
_fad9 = _fad9 === true;
const _fba7 = sw.controller || _6ba5?.active;
if(!_fba7)return;
const _26fe = ++_c7cc;
_9955 = true;
const canal = new MessageChannel();
const fim = setTimeout(()=>{
canal.port1.close();if(_26fe === _c7cc){_9955 = false;_2497(null,'cache consultation timeout');mudar('falha');}
},_fad9 ? 300000 : 15000);
canal.port1.onmessage = e =>{
clearTimeout(fim);canal.port1.close();
if(_26fe !== _c7cc)return;
_9955 = false;
if(e.data?.tipo === "\x63hart\x76id-o\x66fline"){if(['falha',"\x69\x6ecomple\x74o"].includes(e.data.fase))_2497(e.data,'cache');mudar(e.data.fase,e.data.fase === 'pronto' ? 100 : 0);}
else mudar('falha');
};
try{_fba7.postMessage({tipo:_fad9 ? "ch\x61rtv\x69d-offline-repara\x72" : "char\x74vi\x64-of\x66line-consultar"},[canal.port2]);}
catch{clearTimeout(fim);canal.port1.close();_9955 = false;mudar('falha');}
}
function _0ba3(_da6c){
if(!_da6c || _0da8.has(_da6c))return;
_0da8.add(_da6c);
function _be97(){
const _4a97 = Boolean(sw.controller || _6ba5?.active);
if(_da6c.state === "in\x73tal\x6c\x69ng"){
if(_68fc!==_da6c){_68fc=_da6c;_d165=null;_e3c1=Date.now();_c6d6=false;_04c5++;}
if(_4a97 && _f3a1!=='baixando')_497c('baixando');
}
if(_da6c.state === "in\x73ta\x6cled" && _4a97 && _da6c !== _6ba5?.active){_497c('pronta',100);_1485();}
if(_da6c.state === "re\x64\x75\x6edant"){
if(!_4a97){
if(fase!=='falha'||!_ff02){
const rev=_2497(_d165,'install',"\x65\x73tado-wor\x6ber");
_0e33(rev,'install',_ff02.geracao,_e3c1||Date.now());
_0b38(rev);
}
mudar('falha');
}
else if(_6ba5?.waiting ||(_6ba5?.installing && _6ba5.installing !== _da6c))_4644();
else if(_f3a1)_2295();
}
if(_da6c.state === "\x61ctivated"){_e0c0();_d165=null;_04c5++;_497c('');_016f();}
if(_da6c.state === "r\x65dun\x64an\x74" && _cd97?.worker === _da6c)_df02(_cd97,'expirou');
}
_da6c.addEventListener("st\x61t\x65chang\x65",_be97);_be97();
}
async function _e0ee(_d7bb = false){
if(sw.controller)_016f();else mudar("p\x72e\x70ar\x61ndo");
try{
_6ba5 = await sw.getRegistration(raiz.href);
if(!_6ba5 ||(!_6ba5.active && !_6ba5.installing && !_6ba5.waiting && _d7bb)){
if(navigator.onLine)_6ba5 = await sw.register(new URL('service-worker.js',raiz),{scope:raiz.pathname,updateViaCache:'none'});
}
if(!_6ba5){_2497(null,'registration unavailable');mudar('falha');return;}
if(_49bf !== _6ba5){
_49bf = _6ba5;
_6ba5.addEventListener("upd\x61t\x65foun\x64",()=> _0ba3(_6ba5.installing));
}
_0ba3(_6ba5.installing);_0ba3(_6ba5.waiting);_4644();
if(sw.controller || _6ba5.active){_016f();await _1596(_d7bb);}
else if(!_6ba5.installing && !_6ba5.waiting){_2497(null,'installation unavailable');mudar('falha');}
}catch(erro){if(sw.controller){_016f();_2295(erro);}else{_2497(erro,"r\x65gis\x74\x72ation");mudar('falha');}}
}
sw.addEventListener('message',e =>{
const d = e.data;
if(d?.tipo === "\x63hartvid-offl\x69ne-\x63onsentimento"){
if(!e.ports?.[0])return;
const _8bf6 = d.manual === true && _cd97?.worker === e.source;
const permitido = Boolean(e.source && e.source === _6ba5?.waiting && sw.controller && _4206(_8bf6));
if(permitido)_9009 = e.source;
e.ports[0].postMessage({permitido,geracao:d.geracao});
return;
}
if(d?.tipo !== "ch\x61rtvid\x2do\x66fline")return;
if(d.fase === "\x63ache\x2dincomplet\x6f"){
if(e.source === sw.controller ||(!sw.controller && e.source === _6ba5?.active)){_2497(d,'cache');mudar("\x69nco\x6dpleto");}
return;
}
const _4cb1 = Boolean(sw.controller || _6ba5?.active);
if(_4cb1){
if(e.source && e.source !== _6ba5?.installing && e.source !== _6ba5?.waiting && !(d.fase === 'falha' && e.source === _68fc && !_6ba5?.installing && !_6ba5?.waiting))return;
if(d.fase === "pre\x70a\x72\x61ndo"){
_5835(d);
_497c('baixando',Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));
}
else if(d.fase === 'baixado'){_5835(d);_04c5++;_497c('pronta',100);}
else if(d.fase === 'falha')_2295(d);
return;
}
if(d.fase === "p\x72e\x70aran\x64o"){_5835(d);mudar("prepa\x72\x61ndo",Math.min(99,Math.floor(100*d.bytes/Math.max(1,d.totalBytes))));}
else if(d.fase === 'baixado'){_5835(d);_04c5++;mudar('baixado',100);}
else if(d.fase === 'falha'){const rev=_2497(d,'install');_0b38(rev);mudar('falha');}
});
sw.addEventListener("\x63ontro\x6c\x6cerchange",()=>{
if(_9009 && sw.controller === _9009 && _4206(Boolean(_cd97))){
_d008 = true;
location.reload();
return;
}
if(_cd97)_df02(_cd97,'expirou');
_9009 = null;
_e0c0();_d165=null;_04c5++;
_497c('');_016f();_4644();
});
setInterval(()=>{if(!document.hidden && navigator.onLine){_1596();_1485();}},15000);
addEventListener('online',()=>{
_d5e4();
if(sw.controller || _6ba5?.active){_016f();_1596(Date.now()>= _f598);}
else if(!_6ba5?.installing)_e0ee();
});
addEventListener('offline',()=>{_d5e4();if(!_9955)_016f();});
addEventListener('pageshow',()=>{if(!_9955)_016f();_4644();_1596();});
document.addEventListener("vis\x69bilit\x79\x63hange",()=>{
if(!document.hidden){if(!_9955)_016f();_4644();_1596();}
});
_d629.addEventListener('click',_1d04);
_ca8b.addEventListener('click',()=> _1596(true));
new MutationObserver(_d5e4).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
_cc7d.addEventListener('click',()=>{
_96ed = true;
if(["\x69nco\x6dp\x6ceto",'falha'].includes(fase)&& sw.controller){
mudar("prepara\x6e\x64o");_016f(true);
}else _e0ee(true);
});
addEventListener("beforein\x73tall\x70romp\x74",e =>{e.preventDefault();_56f7 = e;_d5e4();});
_1016.addEventListener('click',async()=>{
const _87f9 = _56f7;_56f7 = null;_d5e4();
if(_87f9)try{await _87f9.prompt();await _87f9.userChoice;}catch{}
});
addEventListener("\x61ppi\x6e\x73talled",()=>{_56f7 = null;_d5e4();});
_e0ee();
})();
