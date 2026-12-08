(function(){
'use strict';
if(window.ChartVid){
if(document.readyState !== 'loading')window.ChartVid.iniciar?.();
return;
}
const images = new Map();
let _1825 =()=> true;
const _da66 = new Set();
function _969a(){
for(const _c045 of _da66)_c045();
}
function observarMidia(_a5be){
_da66.add(_a5be);
return()=> _da66.delete(_a5be);
}
const _572a ={
"Sem dados":[
"No data",
"Sin datos"
],
" · parcial":[
" · partial",
" · parcial"
],
"Variação indisponível":[
"Change unavailable",
"Variación no disponible"
],
"Outros":[
"Other",
"Otros"
],
" · transição":[
" · transition",
" · transición"
],
"Total":[
"Total",
"Total"
],
" (seleção)":[
" (selection)",
" (selección)"
]
};
function _31b7(texto,_4f73 = 'pt-BR'){
return _4f73 === 'pt-BR' ? texto : _572a[texto]?.[_4f73 === 'es-ES' ? 1 : 0]?? texto;
}
function frase(pt,en,es,_ccab = 'pt-BR'){
return _ccab === 'en-US' ? en : _ccab === 'es-ES' ? es : pt;
}
const clamp =(v,a,b)=> Math.min(b,Math.max(a,v)),mix =(a,b,t)=> t === 0 ? a : t === 1 ? b : t < .5 ? a +(b - a)* t : b +(a - b)*(1 - t),_84ab = t => t * t *(3 - 2 * t),uid =()=> Math.random().toString(36).slice(2,11),clone = x => JSON.parse(JSON.stringify(x)),esc = x => String(x ?? '').replace(/[&<>"']/g,c =>({
'&': '&amp;',
'<': '&lt;',
'>': '&gt;',
'"': '&quot;',
"'": '&#39;'
}[c])),_605a =[
'#38bdf8',
'#f97365',
'#a78bfa',
'#34d399',
'#fbbf24',
'#f472b6',
'#60a5fa',
'#2dd4bf',
'#fb923c',
'#94a3b8',
'#c084fc',
'#84cc16'
];
const estilosGrafico =[
["\x68\x6frizonta\x6c","hor\x69zo\x6e\x74al",'Barras horizontais'],
['vertical','vertical','Colunas verticais'],
['list','lista','Lista de posições / numérica'],
['linhas','linhas','Linhas históricas'],
['rosca','rosca','Pizza / rosca'],
['contador','contador','Contador de indicadores'],
['area','area','Áreas históricas'],
["emp\x69l\x68\x61das","e\x6d\x70il\x68adas",'Colunas empilhadas'],
['podio','podio','Pódio animado'],
['bolhas','bolhas','Bolhas proporcionais'],
["com\x70arati\x76o","compa\x72at\x69\x76o",'Comparativo lado a lado'],
["\x69n\x64icado\x72es","i\x6edicad\x6fres",'Painel de indicadores'],
["\x63\x72onolo\x67ia","c\x72onolo\x67\x69a",'Linha do tempo de valores'],
["\x65sca\x6ca-objeto\x73","\x65sca\x6ca-o\x62jetos",'Comparação de tamanhos'],
["duel\x6f-sequen\x63\x69al","\x64ue\x6co-\x73equencial",'Duelo de valores'],
["ran\x6b\x69ng-ca\x6dera","r\x61nk\x69ng-ca\x6dera","Ranking com câmera deslizante"],
["r\x65vel\x61c\x61o","r\x65\x76e\x6cacao","Contagem regressiva"],
["corrida","corrida","Corrida de velocidade"],
["esca\x6c\x61-acumulati\x76a","escala-acumu\x6c\x61ti\x76a","Comparação de tamanho acumulativa"],
["rar\x69d\x61des","ra\x72id\x61d\x65s","Probabilidades e raridades"],
["e\x76oluca\x6f-v\x69sual","\x65vol\x75cao-visual","Evolução visual"],
["\x64uelo-at\x72ibutos","\x64uelo\x2da\x74ributos","Duelo de atributos"],
["radar","radar","Radar de atributos"],
["\x64istan\x63ia\x73","dist\x61n\x63ias","Comparação de distâncias"],
["altitude","altitude","Escala de altitude"],
["profund\x69\x64ad\x65","p\x72ofu\x6edi\x64ade","Escala de profundidade"],
["mosaico","mosaico","Mosaico proporcional"],
["piramide","piramide","Pirâmide de níveis"],
["pilha-\x6fbje\x74o\x73","pilh\x61-\x6fbje\x74os","Pilha de objetos"],
["an\x74e\x73-d\x65pois","an\x74e\x73-de\x70ois","Antes e depois"],
["\x64isper\x73\x61o","\x64\x69s\x70ersao","Dispersão"],
["mapa","mapa","Mapa-múndi animado"],
["ca\x6c\x65ndar\x69o","\x63a\x6cend\x61rio","Calendário de intensidade"],
["quiz","quiz","Quiz com revelação"],
["\x63\x61mp\x65onato","c\x61mpe\x6fna\x74o","Campeonato eliminatório"],
["sankey","sankey","Fluxo de dados (Sankey)"],
["contadores-sim\x75lta\x6ee\x6fs","contador\x65\x73-si\x6dultaneos","Contadores simultâneos"],
["\x63re\x73ci\x6dento","cresc\x69m\x65n\x74o","Evolução e crescimento"],
["co\x72r\x69da\x2dlinhas","corr\x69\x64\x61-linhas",'Corrida de linhas'],
["bolhas\x2d\x6doveis","\x62olhas-\x6d\x6fveis",'Bolhas em movimento'],
["espiral-t\x65m\x70ora\x6c","\x65s\x70iral-tem\x70oral",'Espiral temporal'],
["mapa\x2dfl\x75xo\x73","\x6dap\x61-fluxos",'Mapa de fluxos'],
['waffle','waffle','Mosaico waffle'],
["pirami\x64e-p\x6fpulaci\x6fnal","piramide\x2dpo\x70ulacio\x6eal",'Pirâmide populacional'],
["stream\x67\x72\x61ph","stre\x61\x6dgraph",'Rio de dados (streamgraph)'],
['sunburst','sunburst','Hierarquia circular (sunburst)'],
['chord','chord','Conexões circulares (chord)'],
['rede','rede','Rede de conexões'],
["wa\x74e\x72fall","wa\x74\x65rfal\x6c",'Cascata de valores'],
['beeswarm','beeswarm','Distribuição de pontos'],
["treemap\x2dhi\x65rarquic\x6f","treem\x61p-h\x69era\x72quico",'Treemap hierárquico'],
["escala-cine\x6da\x74\x6fgrafica","escala\x2d\x63inematogra\x66ica",'Escala cinematográfica']
];
const _3009 = new Set(["es\x63ala-cin\x65ma\x74ografica","bolha\x73\x2dmo\x76eis","\x63ontad\x6fres-simultaneo\x73",'piramide','mosaico',"ra\x72id\x61des"]);
const suportaImagemComparativa = _570c => _3009.has(_570c);
const suportaImagemParticipante = _4aef =>["\x68or\x69zo\x6etal","vertical","list","podio","escal\x61-o\x62jetos","due\x6co-\x73\x65quencial","ra\x6ek\x69ng-c\x61mera","re\x76\x65\x6cacao","corrida","es\x63ala-acumulati\x76\x61","evoluca\x6f-visu\x61l","due\x6co-a\x74rib\x75tos","radar","dist\x61n\x63ias","altitude","\x70rofund\x69da\x64e"].includes(_4aef)|| suportaImagemComparativa(_4aef);
const defaults ={
format: '16:9',
width: 1920,
height: 1080,
layout: "ho\x72iz\x6fnt\x61l",
visualMeta: '{}',
visualVelocidade: 1,
top: 8,
theme: 'gradient',
bg: '#101a32',
bg2: '#263d60',
fg: '#f4f7ff',
muted: '#a9b9d3',
gridColor: '#71829f',
accent: '#fbbf24',
background: '',
bgName: '',
bgOpacity: 35,
bgFit: 'cover',
imagemLider: false,
opacidadeImagemLider: 20,
tamanhoImagemLider: 75,
posicaoImagemLider: "au\x74omat\x69\x63o",
imagemLiderFinal: false,
transicaoImagemLider: "au\x74oma\x74i\x63o",
duracaoTransicaoImagemLider: .65,
encaixeImagemLider: 'conter',
alinhamentoVerticalImagemLider: 'centro',
zoomImagemLider: 0,
deslocamentoImagemLider: 0,
desfoqueImagemLider: 0,
protecaoImagemLider: 0,
encerramentoVencedor: false,
duracaoEncerramento: 3,
escurecerEncerramento: true,
imagemEncerramento: true,
font: 'Arial',
fonteGooglePersonalizada: '',
fonteValores: 'herdar',
transicaoZeros: true,
titleSize: 6,
labelSize: 4.0,
valueSize: 4.2,
yearSize: 13,
padding: 5,
zonaSegura: 'nenhuma',
margemSeguraEsquerda: 5,
margemSeguraDireita: 5,
margemSeguraSuperior: 5,
margemSeguraInferior: 5,
exibirGuiasSeguranca: true,
adaptarDensidade: false,
modoDensidade: "a\x75tomatic\x6f",
tituloDuasLinhas: true,
barHeight: 73,
roundness: 35,
barOpacity: 100,
logoSize: 85,
logoShape: 'circle',
modoImagemComparacao: 'padrao',
tamanhoImagemComparacao: 100,
posicaoImagemColuna: 'padrao',
alinhamentoImagemColuna: 'base',
tamanhoImagemColuna: 60,
larguraImagemColuna: 50,
opacidadeImagemColuna: 100,
larguraMinimaColuna: 0,
cameraColunas: "desli\x67a\x64a",
ordemCameraColunas: 'tabela',
colunasCamera: 0,
pausaCameraColunas: 8,
transicaoCameraColunas: 35,
namePosition: 'outside',
mostrarNomes: true,
ajustarRotulos: 'reduzir',
fonteMinima: 75,
mostrarTotal: false,
rotuloTotal: 'Total',
escopoTotal: 'todos',
gancho: '',
duracaoGancho: 2,
larguraNomes: 30,
tamanhoPosicao: 85,
prefixoPosicao: '',
zerosPosicao: true,
mostrarMedidor: true,
mostrarEixo: false,
decimaisFixos: true,
idiomaNumeros: 'pt-BR',
espessuraLinha: 4,
aberturaRosca: 55,
opacidadeArea: 24,
periodosVisiveis: 6,
tamanhoBolhas: 85,
mostrarVariacao: true,
valuePosition: "au\x74o\x6dat\x69co",
titleAlign: 'left',
showRank: true,
showLogos: true,
showValues: true,
showYear: true,
showGrid: true,
showSource: true,
showProgress: true,
showLeader: true,
showZero: false,
scale: 'dynamic',
scaleMax: 100,
sort: 'desc',
title: 'Redes sociais em ascensão',
subtitle: 'Evolução da popularidade · 2002–2026',
source: 'Dados fictícios para demonstração',
watermark: '',
brandEnabled: false,
brandKind: "text",
brandText: "",
brandImage: "",
brandPosition: "bott\x6fm-ri\x67\x68t",
brandX: 85,
brandY: 85,
brandSize: 16,
brandOpacity: 50,
brandRotation: 0,
brandColor: "#ffffff",
brandMotion: "fixed",
brandSpeed: 20,
prefix: '',
suffix: '',
numberFormat: 'full',
decimals: 1,
duration: 20,
holdStart: 0.7,
holdEnd: 1.5,
transition: 0.8,
ordemEntrada: 'tabela',
idsEntrada: '',
calendarioAposEntrada: false,
participantesComparacao: 'todos',
limiteLideresComparacao: 0,
gradeComparacao: 'fixa',
contextoComparacao: 'nenhum',
escopoContextoComparacao: 'todos',
posicaoContextoComparacao: 'inferior',
corContextoComparacao: "automa\x74\x69\x63a",
tamanhoContextoComparacao: 2.2,
textoContextoComparacao: '{periodo}',
mostrarAnotacoesComparacao: false,
anotacoesComparacao:[],
idsContextoComparacao:[],
evoluirComparacao: false,
animarValorComparacao: false,
duracaoEntradaParticipantes: 30,
periodoComparacao: '',
perfilAnimacao: "au\x74o\x6dati\x63o",
interpolation: 'linear',
missing: "int\x65rpol\x61t\x65",
periodMode: 'equal',
yearMode: "co\x6e\x74in\x75ous",
fps: 30,
videoFormat: 'auto',
quality: 8,
imageFormat: 'png',
imageQuality: 92,
transparent: false,
audio: '',
audioName: '',
volume: 65,
audioLoop: true,
fadeAudio: true,
organizacaoComparacao: "auto\x6dat\x69\x63o",
ampliarPequenos: true,
linhaBaseComparacao: true,
destacarNovo: true,
legendasSRT: '',
dublagensLegendas:[]
};
const fontesLocais =['Arial','Verdana','Georgia','Trebuchet MS','Impact','Courier New',"sys\x74e\x6d\x2dui",'Tahoma','Times New Roman',"mo\x6e\x6fspa\x63e"];
const fontesGoogle =['Inter','Roboto','Roboto Condensed','Roboto Slab',"M\x6fnt\x73er\x72at",'Poppins','Open Sans','Lato','Nunito','Nunito Sans','Oswald','Raleway','Ubuntu','Work Sans','DM Sans','Manrope','Outfit','Sora','Space Grotesk','Plus Jakarta Sans','Source Sans 3','IBM Plex Sans','IBM Plex Mono','JetBrains Mono','Barlow','Barlow Condensed','Archivo','Archivo Narrow','Fira Sans','Fira Code','Rubik','Noto Sans',"Merr\x69w\x65ath\x65r",'Playfair Display','Bebas Neue','Anton','League Spartan','Mulish',"Qui\x63k\x73a\x6ed",'Exo 2','Rajdhani','Urbanist'];
const opcoesFontes =[...fontesLocais.map(n =>[n,n + ' · local']),...fontesGoogle.map(n =>[n,n + ' · Google Fonts']),["go\x6fgle-persona\x6ciz\x61da",'Outra família do Google Fonts']];
const _e144 = new Map();
const _05fb = new Set();
function nomeFonteGoogle(valor){
return typeof valor === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9 -]{0,79}$/.test(valor.trim())? valor.trim(): '';
}
function familiaFonte(s,uso = 'geral'){
const _d066 = uso === 'valor' && s.fonteValores !== 'herdar' ? s.fonteValores : s.font;
if(_d066 === "google-p\x65rso\x6eal\x69zada")return nomeFonteGoogle(s.fonteGooglePersonalizada)|| 'Arial';
return fontesLocais.includes(_d066)|| fontesGoogle.includes(_d066)? _d066 : 'Arial';
}
function carregarFonte(_93ea){
if(fontesLocais.includes(_93ea))return Promise.resolve(true);
if(_e144.has(_93ea))return _e144.get(_93ea);
const _0b7d = new Promise(_463a =>{
const link = document.createElement('link');
link.rel = "style\x73\x68eet";
link.referrerPolicy = "n\x6f\x2dref\x65rrer";
link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(_93ea).replace(/%20/g,'+')+ '&display=swap';
let _e288 = false;
const _c511 = _aa87 =>{
if(_e288)return;
_e288 = true;
clearTimeout(_0e90);
if(_aa87)_05fb.add(_93ea);
else link.remove();
_969a();
_463a(_aa87);
};
const _0e90 = setTimeout(()=> _c511(false),10000);
link.onload = async()=>{
try{
const faces = await document.fonts.load('400 20px "' + _93ea + '"','0123456789 ÁÉÇã');
_c511(faces.length > 0);
}catch{_c511(false);}
};
link.onerror =()=> _c511(false);
document.head.append(link);
});
_e144.set(_93ea,_0b7d);
return _0b7d;
}
const formats ={
'16:9':[1920,1080],
'9:16':[1080,1920],
'1:1':[1080,1080],
'4:5':[1080,1350],
'4:3':[1440,1080],
'21:9':[2520,1080],
'4k':[3840,2160],
'4k-vertical':[2160,3840],
'8k':[7680,4320],
'8k-vertical':[4320,7680],
'custom': null
};
const isColor = x => typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x),isAudio = x => typeof x === 'string' && /^data:audio\/[^;,]+;base64,/i.test(x);
const _a426 = new Set('svg g defs symbol use path rect circle ellipse line polyline polygon text tspan title desc clipPath mask pattern linearGradient radialGradient stop marker'.split(' '));
const _2645 = new Set('xmlns xmlns:xlink id version viewBox width height x y x1 x2 y1 y2 cx cy r rx ry fx fy fr d points dx dy rotate textLength lengthAdjust transform transform-origin preserveAspectRatio fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity color display visibility clip-path clip-rule clipPathUnits mask maskUnits maskContentUnits patternUnits patternContentUnits patternTransform gradientUnits gradientTransform spreadMethod offset stop-color stop-opacity marker-start marker-mid marker-end markerWidth markerHeight markerUnits refX refY orient font-family font-size font-weight font-style text-anchor dominant-baseline alignment-baseline letter-spacing word-spacing vector-effect shape-rendering text-rendering href xlink:href'.split(' '));
function _f80b(texto){
if(texto.length > 500000 || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(texto))return false;
const pilha =[],tag = /<\/?([A-Za-z][A-Za-z0-9-]*)(?=\s|\/?>)/y;
const _221a = /\s*(\/?)>/y;
const attr = /\s+([A-Za-z][A-Za-z0-9:_-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/y;
let pos = 0,raiz = false;
while(pos < texto.length){
const _06e0 = texto.indexOf('<',pos),fim = _06e0 < 0 ? texto.length : _06e0;
const _1ee2 = texto.slice(pos,fim);
if((!pilha.length && _1ee2.trim())|| /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(_1ee2))return false;
if(_06e0 < 0){pos = fim;break;}
tag.lastIndex = _06e0;
const m = tag.exec(texto);
if(!m || !_a426.has(m[1]))return false;
pos = tag.lastIndex;
if(texto[_06e0+1]=== '/'){
_221a.lastIndex = pos;
const f = _221a.exec(texto);
if(!f || f[1]|| pilha.pop()!== m[1])return false;
pos = _221a.lastIndex;
continue;
}
if(!pilha.length){
if(raiz || m[1]!== 'svg')return false;
raiz = true;
}
const _7f0b = new Set();
for(;;){
attr.lastIndex = pos;
const a = attr.exec(texto);
if(!a)break;
pos = attr.lastIndex;
const nome = a[1],v =(a[2]?? a[3]).trim();
if(!_2645.has(nome)|| _7f0b.has(nome))return false;
_7f0b.add(nome);
if(nome === 'xmlns' || nome === 'xmlns:xlink'){
if(v !==(nome === 'xmlns' ? 'http://www.w3.org/2000/svg' : 'http://www.w3.org/1999/xlink'))return false;
continue;
}
if(/[&\\]|\/\*|@/.test(v))return false;
if(nome === 'href' || nome === 'xlink:href'){
if(!/^#[a-zA-Z0-9_.:-]+$/.test(v))return false;
}else if(/url\s*\(/i.test(v)){
if(!/^url\(\s*#[a-zA-Z0-9_.:-]+\s*\)$/i.test(v))return false;
}else if(/(?:https?:|data:|javascript:|\/\/)/i.test(v))return false;
}
_221a.lastIndex = pos;
const f = _221a.exec(texto);
if(!f)return false;
pos = _221a.lastIndex;
if(!f[1])pilha.push(m[1]);
if(pilha.length > 100)return false;
}
return raiz && !pilha.length;
}
function normalizarImagem(valor){
if(typeof valor !== 'string' || valor.length > 25 * 1024 * 1024)return '';
const texto = valor.trim();
if(/^<svg(?:\s|>)/i.test(texto)){
if(!_f80b(texto))return '';
try{return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(texto);}catch{return '';}
}
const svg = texto.match(/^data:image\/svg\+xml(?:;charset=utf-8)?(;base64)?,([\s\S]*)$/i);
if(svg){
if(svg[2].length>6000000)return '';
try{
const xml=svg[1]?new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(svg[2]),c=>c.charCodeAt(0))):decodeURIComponent(svg[2]);
return _f80b(xml)?texto:'';
}catch{return '';}
}
if(/^data:image\/(?:png|jpeg|webp|gif|bmp|avif);base64,[a-z0-9+/=\s]+$/i.test(texto))return texto;
try{
const url = new URL(texto);
if(url.protocol === 'https:' && !url.username && !url.password)return url.href;
}catch{}
return '';
}
function _9eee(valor){
const src = normalizarImagem(valor);
return src.startsWith('https:')? src : '';
}
function normalizarNumero(x){
if((typeof x !== 'number' && typeof x !== 'string')|| String(x).trim()=== '')
return null;
let v = Number(String(x).trim().replace(',','.'));
return Number.isFinite(v)&& v >= 0 ? Math.min(v,1e18): null;
}
const chavesConfiguracao ={
ordemEntrada: "ordemE\x6et\x72\x61da",
idsEntrada: "id\x73Entrad\x61",
calendarioAposEntrada: "calendarioApo\x73Ent\x72ada",
participantesComparacao: "\x70arti\x63\x69pantesComparacao",
limiteLideresComparacao: "lim\x69teLi\x64eresC\x6fmparacao",
gradeComparacao: "gra\x64eComp\x61racao",
contextoComparacao: "contex\x74oCo\x6dpara\x63ao",
escopoContextoComparacao: "\x65scopoCont\x65xtoCo\x6dparacao",
posicaoContextoComparacao: "posicaoContextoCompara\x63\x61o",
corContextoComparacao: "corCont\x65xtoComp\x61\x72acao",
tamanhoContextoComparacao: "ta\x6danhoContextoCom\x70ar\x61cao",
textoContextoComparacao: "tex\x74oCon\x74\x65xtoComparacao",
mostrarAnotacoesComparacao: "mos\x74rarAnotacoesCo\x6dparac\x61o",
anotacoesComparacao: "an\x6ftacoesCo\x6dparaca\x6f",
idsContextoComparacao: "idsCo\x6e\x74extoComparac\x61o",
evoluirComparacao: "ev\x6fluirCompa\x72acao",
animarValorComparacao: "a\x6eima\x72Valor\x43omparacao",
duracaoEntradaParticipantes: "du\x72acaoEntradaPartic\x69\x70antes",
periodoComparacao: "p\x65ri\x6fdoCompar\x61cao",
perfilAnimacao: "pe\x72fi\x6cAnimacao",
"organizacaoComparacao": "orga\x6ei\x7aacaoComparaca\x6f",
"ampliarPequenos": "\x61mpliar\x50equenos",
"linhaBaseComparacao": "lin\x68aBaseCo\x6dpara\x63ao",
"destacarNovo": "de\x73tacarNo\x76o",
"legendasSRT": "legen\x64\x61s\x53RT",
"dublagensLegendas": "dubla\x67e\x6esLe\x67endas",
"format": "\x70\x72op\x6frcao",
"width": "largura",
"height": "altura",
"layout": "estilo",
"visualMeta": "dadosVis\x75aisA\x76\x61ncados",
"visualVelocidade": "velo\x63idadeVisualCom\x70ar\x61cao",
"mostrarNomes": "m\x6fstrar\x4e\x6fmes",
"ajustarRotulos": "\x61justar\x52otul\x6fs",
"fonteMinima": "f\x6fnteMinim\x61",
"mostrarTotal": "most\x72ar\x54otal",
"rotuloTotal": "r\x6ftu\x6c\x6fTotal",
"escopoTotal": "\x65scopoT\x6ft\x61l",
"gancho": "gancho",
"duracaoGancho": "duracao\x47\x61n\x63ho",
"larguraNomes": "\x6car\x67uraNome\x73",
"tamanhoPosicao": "\x74am\x61nh\x6fPosicao",
"prefixoPosicao": "\x70re\x66ixoPosica\x6f",
"zerosPosicao": "zeros\x50osic\x61\x6f",
"mostrarMedidor": "\x6dostr\x61\x72Medidor",
"mostrarEixo": "mos\x74\x72\x61rEixo",
"decimaisFixos": "de\x63\x69m\x61isFixos",
"idiomaNumeros": "idio\x6daNum\x65\x72os",
"espessuraLinha": "es\x70essu\x72a\x4cinha",
"aberturaRosca": "a\x62er\x74uraRosc\x61",
"opacidadeArea": "opac\x69dadeAr\x65\x61",
"periodosVisiveis": "\x70\x65riodosVisive\x69s",
"tamanhoBolhas": "\x74amanh\x6fBolhas",
"mostrarVariacao": "mostrar\x56\x61r\x69acao",
"top": "posicoes",
"theme": "tema",
"bg": "fundo",
"bg2": "fund\x6f\x53ecunda\x72io",
"fg": "corTexto",
"muted": "corTex\x74\x6fSecu\x6edario",
"gridColor": "corGrade",
"accent": "corDe\x73t\x61qu\x65",
"background": "imag\x65\x6dFu\x6edo",
"bgName": "\x6eom\x65ImagemFu\x6edo",
"bgOpacity": "opacidad\x65\x46un\x64o",
"bgFit": "enc\x61ix\x65Fundo",
imagemLider: "imag\x65mLid\x65r",
opacidadeImagemLider: "opac\x69dadeImag\x65mLid\x65r",
tamanhoImagemLider: "tama\x6ehoImagemL\x69de\x72",
posicaoImagemLider: "posicaoImage\x6dL\x69der",
imagemLiderFinal: "ima\x67\x65mLiderF\x69nal",
transicaoImagemLider: "transi\x63ao\x49magemLide\x72",
duracaoTransicaoImagemLider: "dura\x63aoTran\x73icaoImag\x65mLider",
encaixeImagemLider: "encaixeIm\x61gemLi\x64er",
alinhamentoVerticalImagemLider: "\x61linhamentoVerticalIm\x61ge\x6dLider",
zoomImagemLider: "zoom\x49magemL\x69\x64er",
deslocamentoImagemLider: "deslocamento\x49mage\x6d\x4cider",
desfoqueImagemLider: "d\x65sfoq\x75eImagemLide\x72",
protecaoImagemLider: "p\x72oteca\x6fImagemL\x69der",
encerramentoVencedor: "en\x63erramen\x74oVenc\x65dor",
duracaoEncerramento: "dur\x61c\x61oEnce\x72ramento",
escurecerEncerramento: "esc\x75re\x63erEn\x63erramento",
imagemEncerramento: "imag\x65\x6dEnce\x72ramento",
"font": "fonte",
"fonteGooglePersonalizada": "f\x6fn\x74eGooglePer\x73onalizada",
"fonteValores": "fonte\x56\x61l\x6fres",
"transicaoZeros": "tra\x6e\x73ic\x61oZeros",
"titleSize": "t\x61ma\x6ehoTitu\x6co",
"labelSize": "\x74ama\x6ehoN\x6fme",
"valueSize": "tamanhoV\x61lo\x72",
"yearSize": "ta\x6danhoPeriod\x6f",
"padding": "margem",
"zonaSegura": "\x7aonaSe\x67ur\x61",
"margemSeguraEsquerda": "margemSe\x67\x75raEsquer\x64a",
"margemSeguraDireita": "mar\x67\x65mSegura\x44ireita",
"margemSeguraSuperior": "ma\x72gemSegu\x72a\x53uperior",
"margemSeguraInferior": "margemS\x65g\x75\x72aInferior",
"exibirGuiasSeguranca": "exibirGuia\x73Segur\x61\x6eca",
"adaptarDensidade": "\x61dapta\x72Dens\x69dade",
"modoDensidade": "m\x6fdoD\x65n\x73idade",
"tituloDuasLinhas": "titulo\x44uasL\x69nhas",
"barHeight": "altu\x72a\x42arr\x61",
"roundness": "arred\x6fndame\x6e\x74o",
"barOpacity": "\x6fpaci\x64a\x64eBarra",
"logoSize": "ta\x6da\x6ehoLogo",
"logoShape": "\x66o\x72maLog\x6f",
modoImagemComparacao: "modoI\x6dagem\x43\x6fmparacao",
tamanhoImagemComparacao: "tamanhoImagemComp\x61\x72aca\x6f",
posicaoImagemColuna: "posicaoIm\x61gemColu\x6e\x61",
alinhamentoImagemColuna: "alin\x68amento\x49mag\x65mColuna",
tamanhoImagemColuna: "t\x61\x6danho\x49magemColuna",
larguraImagemColuna: "largura\x49m\x61ge\x6dColuna",
opacidadeImagemColuna: "opac\x69dad\x65I\x6dagemColuna",
larguraMinimaColuna: "lar\x67uraMini\x6daCo\x6cuna",
cameraColunas: "\x63ameraCo\x6cun\x61s",
ordemCameraColunas: "\x6frdemCa\x6deraColu\x6eas",
colunasCamera: "co\x6c\x75nasC\x61mera",
pausaCameraColunas: "pau\x73aCame\x72a\x43olunas",
transicaoCameraColunas: "transicaoCa\x6d\x65ra\x43olunas",
"namePosition": "\x70osi\x63aoNome",
"valuePosition": "\x70osica\x6fV\x61lor",
"titleAlign": "alinha\x6dentoTitu\x6co",
"showRank": "mos\x74rar\x50osica\x6f",
"showLogos": "\x6dostra\x72\x4cogos",
"showValues": "m\x6fstrarVal\x6fr\x65s",
"showYear": "\x6d\x6fstrar\x50eriodo",
"showGrid": "\x6dostrarGr\x61d\x65",
"showSource": "mos\x74rarFo\x6ete",
"showProgress": "mostrarP\x72og\x72ess\x6f",
"showLeader": "m\x6f\x73trarLider",
"showZero": "\x6dostr\x61rZero\x73",
"scale": "escala",
"scaleMax": "maximoEsca\x6c\x61",
"sort": "o\x72denaca\x6f",
"title": "titulo",
"subtitle": "\x73ubti\x74u\x6co",
"source": "\x66\x6fnteD\x61dos",
"watermark": "\x6darcaDag\x75\x61",
"brandEnabled": "\x6darcaPesso\x61\x6cAtiva",
"brandKind": "tip\x6fMa\x72caPes\x73oal",
"brandText": "textoMarcaPe\x73so\x61l",
"brandImage": "\x69magemMarcaPess\x6fal",
"brandPosition": "posicaoMar\x63aPe\x73s\x6fal",
"brandX": "marcaPes\x73oa\x6cX",
"brandY": "m\x61rc\x61Pess\x6falY",
"brandSize": "tam\x61nho\x4dar\x63aPessoal",
"brandOpacity": "\x6fpacidadeMar\x63aPessoal",
"brandRotation": "rota\x63aoMar\x63aPes\x73oal",
"brandColor": "co\x72Marc\x61\x50essoal",
"brandMotion": "movimen\x74oMarca\x50essoa\x6c",
"brandSpeed": "v\x65loci\x64adeMa\x72caPessoal",
"prefix": "prefixo",
"suffix": "sufixo",
"numberFormat": "form\x61t\x6fNum\x65ro",
"decimals": "decimais",
"duration": "duracao",
"holdStart": "\x70aus\x61Inici\x61l",
"holdEnd": "paus\x61Fin\x61l",
"transition": "tra\x6esi\x63\x61o",
"interpolation": "inter\x70\x6flac\x61o",
"missing": "da\x64os\x41u\x73entes",
"periodMode": "\x6do\x64o\x50eriodo",
"yearMode": "modoAno",
"fps": "fps",
"videoFormat": "fo\x72\x6dato\x56ideo",
"quality": "taxaBits",
"imageFormat": "\x66orma\x74oIm\x61gem",
"imageQuality": "qu\x61\x6cidadeIma\x67em",
"transparent": "\x74ranspar\x65nte",
"audio": "audio",
"audioName": "no\x6de\x41u\x64io",
"volume": "volume",
"audioLoop": "r\x65\x70et\x69rAudio",
"fadeAudio": "sua\x76\x69z\x61rAudio"
};
const valoresConfiguracao ={
brandKind:{text:"text",image:"image"},
brandPosition:{"top-left":"top-left","top-center":"t\x6fp-c\x65nt\x65r","top-right":"\x74op-ri\x67\x68t","center":"center","bottom-left":"\x62o\x74tom-lef\x74","bottom-center":"b\x6f\x74tom-cen\x74er","bottom-right":"bottom\x2drigh\x74","custom":"custom"},
brandMotion:{fixed:"fixed",bounce:"bounce"},
participantesComparacao:{todos:"todos",lideres:"lideres"},
gradeComparacao:{fixa:"fixa",adaptativa:"adapt\x61tiv\x61"},
contextoComparacao:{nenhum:"nenhum",periodo:"periodo",diferenca:"di\x66e\x72enc\x61",percentual:"per\x63ent\x75al",pontos:"pontos",recorde:"recorde",personalizado:"p\x65r\x73onaliz\x61do"},
escopoContextoComparacao:{todos:"todos",lider:"lider",selecionados:"\x73e\x6ce\x63ionados"},
posicaoContextoComparacao:{superior:"superior",inferior:"inferior"},
corContextoComparacao:{automatica:"\x61u\x74omatica",participante:"part\x69c\x69p\x61nte",destaque:"destaque"},
ordemEntrada:{tabela:"tabela",crescente:"cr\x65sc\x65nte",decrescente:"\x64ecresc\x65nte",personalizada:"personal\x69zad\x61"},
transicaoImagemLider:{automatico:"automat\x69\x63o",corte:"corte",personalizada:"pers\x6fnali\x7aa\x64a"},
encaixeImagemLider:{conter:"conter",preencher:"\x70re\x65nche\x72"},
alinhamentoVerticalImagemLider:{superior:"superior",centro:"centro",inferior:"inferior"},
posicaoImagemLider:{automatico:"aut\x6fma\x74ic\x6f",esquerda:"esquerda",centro:"centro",direita:"direita"},
modoDensidade:{automatico:"a\x75tom\x61tico",flexivel:"flexivel",fixo:"fixo",legado:"legado"},
perfilAnimacao:{automatico:"au\x74o\x6d\x61tico",suave:"suave",dinamico:"dinamico",cinematografico:"cinematog\x72\x61fic\x6f",minimalista:"\x6dinimal\x69\x73ta",instantaneo:"in\x73ta\x6etane\x6f"},
organizacaoComparacao:{automatico:"\x61utom\x61ti\x63o",horizontal:"hor\x69zont\x61l",grade:"grade",sobreposicao:"s\x6fbrep\x6f\x73icao",grupos:"grupos"},
"zonaSegura":{"nenhuma": "nenhuma","automatica": "automa\x74\x69ca","vertical": "vertical","horizontal": "h\x6fri\x7aonta\x6c","manual": "manual"},
"layout": Object.fromEntries(estilosGrafico.map(([interno,publico])=>[interno,publico])),
"theme":{
"gradient": "g\x72\x61diente",
"solid": "solido"
},
"bgFit":{
"cover": "p\x72e\x65n\x63her",
"contain": "conter",
"stretch": "esticar"
},
cameraColunas:{desligada:"de\x73\x6cigad\x61",continua:"continua",paginas:"paginas"},
ordemCameraColunas:{tabela:"tabela",inicial:"inicial",final:"final"},
posicaoImagemColuna:{padrao:"padrao",esquerda:"esquerda",direita:"direita",acima:"acima",abaixo:"abaixo"},
alinhamentoImagemColuna:{base:"base",centro:"centro",topo:"topo"},
modoImagemComparacao:{padrao:"padrao",destaque:"destaque",proporcional:"proporc\x69\x6fna\x6c"},
"logoShape":{
"circle": "circulo",
"rounded": "\x61rred\x6f\x6edado",
"square": "quadrado",
"original": "original"
},
"namePosition":{
"outside": "fora",
"inside": "dentro","automatico": "\x61u\x74o\x6datico"
},
"valuePosition":{
"outside": "fora",
"inside": "dentro",
"fixed": "fixo",
"automatico": "\x61uto\x6dati\x63o"
},
"titleAlign":{
"left": "esquerda",
"center": "centro",
"right": "direita"
},
"scale":{
"dynamic": "dinamica",
"global": "global",
"fixed": "fixa"
},
"sort":{
"asc": "c\x72e\x73cen\x74e",
"desc": "decr\x65scent\x65"
},
"numberFormat":{
"compact": "compacto",
"full": "completo","standard": "padrao","puro": "puro",
"raw": "bruto"
},
"interpolation":{
"linear": "linear",
"smooth": "suave",
"step": "degrau"
},
"missing":{
"interpolate": "\x69nte\x72polar",
"zero": "zero",
"carry": "repetir"
},
"periodMode":{
"equal": "igual",
"numeric": "numerico"
},
"yearMode":{
"continuous": "continuo",
"discrete": "discreto"
},
"videoFormat":{
"auto": "\x61utomat\x69c\x6f"
},
"format":{
"custom": "pe\x72s\x6fn\x61lizado",
"4k-vertical": "4k-vertical",
"8k-vertical": "8k-vertical"
}
};
function lerProjetoJSON(raw){
if(!raw || !Array.isArray(raw.periodos))
return raw;
const _3359 = raw.configuracoes ||{};
const settings = Object.fromEntries(Object.entries(chavesConfiguracao).filter(([,pt])=> Object.hasOwn(_3359,pt)).map(([en,pt])=>[en,Object.entries(valoresConfiguracao[en]||{}).find(([,valor])=> valor === _3359[pt])?.[0]?? _3359[pt]]));
if(typeof raw.titulo === 'string' && raw.titulo.trim()){
settings.title = raw.titulo.slice(0,200);
settings.missing = 'zero';
settings.showZero = false;
}
if(typeof raw.unidade === 'string' && raw.unidade.trim())settings.suffix = ' ' + raw.unidade.slice(0,40);
if(typeof raw.fonte === 'string' && raw.fonte.trim())settings.source = raw.fonte.slice(0,500);
if(raw.ordenacao === "\x63\x72esc\x65nte")settings.sort = 'asc';
if(raw.ordenacao === "de\x63re\x73ce\x6ete")settings.sort = 'desc';
return{
version: raw.versao || 2,
settings,
periods: raw.periodos,
items: Array.isArray(raw.participantes)? raw.participantes.map(r => r && typeof r === 'object' && !Array.isArray(r)?({
id: r.id,
name: r.nome,
color: r.cor,
corSecundaria: r.corSecundaria,
image: r.imagem,
imageUrl: r.imagemUrl,
pesquisaImagem: r.pesquisaImagem,
tipoImagem: r.tipoImagem,
values: r.valores
}): null): null
};
}
function projetoEmPortugues(p){
return{
versao: 2,
configuracoes: Object.fromEntries(Object.entries(chavesConfiguracao).map(([en,pt])=>[pt,valoresConfiguracao[en]?.[p.settings[en]]?? p.settings[en]])),
periodos: p.periods,
participantes: p.items.map(r =>({
id: r.id,
nome: r.name,
cor: r.color,
...(r.corSecundaria ?{corSecundaria:r.corSecundaria}:{}),
imagem: r.image,
...(r.imageUrl ?{imagemUrl:r.imageUrl}:{}),
...(r.pesquisaImagem ?{pesquisaImagem:r.pesquisaImagem}:{}),
...(r.tipoImagem ?{tipoImagem:r.tipoImagem}:{}),
valores: r.values
}))
};
}
const capacidadeCriacao = Object.freeze({
unidades:1000000,custoEixo:100,custoCena:2000,
duracao:Math.floor(0xffffffff/90000)
});
const limiteEixoProjeto=Math.floor((capacidadeCriacao.unidades-capacidadeCriacao.custoEixo)/(capacidadeCriacao.custoEixo+1));
function _8dd0(_0aa5,_9229){
return _0aa5*_9229+capacidadeCriacao.custoEixo*(_0aa5+_9229);
}
function cabeTabelaProjeto(_0744,_b456){
return Number.isSafeInteger(_0744)&&Number.isSafeInteger(_b456)&&_0744>0&&_b456>0&&_8dd0(_0744,_b456)<=capacidadeCriacao.unidades;
}
function conferirCapacidadeTabela(_9211,_77bd){
if(!cabeTabelaProjeto(_9211,_77bd))throw Error(frase('A tabela excede a capacidade de processamento. Reduza os dados ou divida em projetos.','The table exceeds the processing budget. Reduce the data or split into projects.','La tabla supera la capacidad de procesamiento. Reduce los datos o divide en proyectos.'));
}
function _d7a5(cenas){
return cenas.reduce((n,c)=>{
const q=c?.projeto,a=q?.participantes||q?.items,b=q?.periodos||q?.periods;
return n+capacidadeCriacao.custoCena+_8dd0(a?.length||0,b?.length||0);
},0);
}
function cabeSequencia(cenas){
return _d7a5(cenas)<=capacidadeCriacao.unidades;
}
function conferirCapacidadeCenas(cenas){
if(!cabeSequencia(cenas))throw Error(frase('A sequência excede a capacidade de processamento. Divida em projetos menores.','The sequence exceeds the processing budget. Split it into smaller projects.','La secuencia supera la capacidad de procesamiento. Divídela en proyectos menores.'));
}
const limitesConfiguracao =[
["brandX",0,100],["brandY",0,100],["\x62ra\x6ed\x53ize",5,38],
["b\x72an\x64Opac\x69ty",5,100],["br\x61ndRo\x74ati\x6fn",-180,180],["brandSp\x65e\x64",3,60],
["limiteLideresCompa\x72\x61c\x61o",0,limiteEixoProjeto],
["tamanh\x6fCont\x65xtoComparac\x61o",1,5],
["duracao\x45ntra\x64aPart\x69cipantes",0,capacidadeCriacao.duracao],
['width',240,7680],
['height',240,7680],
['duration',2,capacidadeCriacao.duracao],
['top',1,limiteEixoProjeto],
["visualV\x65locid\x61d\x65",.5,3],
['fps',15,240],
['quality',1,200],
["\x68\x6fl\x64Start",0,capacidadeCriacao.duracao],
['holdEnd',0,capacidadeCriacao.duracao],
["\x64uracao\x45ncerramen\x74o",.5,capacidadeCriacao.duracao],
["tra\x6esiti\x6f\x6e",0,4],
['padding',2,14],
["marg\x65mSeguraEs\x71u\x65rda",0,25],["marge\x6dSe\x67uraDirei\x74a",0,25],
["\x6da\x72\x67emSeguraSuperior",0,25],["\x6dar\x67emSeguraInferi\x6fr",0,25],
["ti\x74leSiz\x65",2,12],
["\x6cabel\x53\x69ze",1,7],
["val\x75e\x53\x69ze",1,7],
['yearSize',4,25],
["barH\x65i\x67ht",25,100],
["\x72ound\x6ee\x73s",0,100],
["bar\x4fp\x61ci\x74y",10,100],
["\x62\x67Opa\x63ity",0,100],
["op\x61cidadeImag\x65mLi\x64er",0,100],
["taman\x68oImagemL\x69\x64er",20,120],
["\x64uracaoT\x72ansicaoImagemLide\x72",.1,2],
["z\x6fomImag\x65\x6dLider",0,30],
["desloca\x6dentoImage\x6dL\x69der",0,15],
["desfoq\x75eImage\x6dL\x69der",0,30],
["prote\x63aoImag\x65\x6dLider",0,100],
['logoSize',30,150],
["tamanhoI\x6dag\x65\x6dComparacao",35,140],
["tama\x6ehoImagemC\x6fl\x75na",10,100],
["larguraIm\x61gemColu\x6ea",20,75],
["opacid\x61\x64eIm\x61gemColuna",10,100],
["l\x61\x72guraMinimaCol\x75na",0,40],
["\x63olun\x61sCam\x65ra",0,30],
["pau\x73aCamer\x61Coluna\x73",0,40],
["transicao\x43am\x65r\x61Colunas",0,100],
['decimals',0,3],
['scaleMax',1,1e18],
["ima\x67e\x51uali\x74y",10,100],
['volume',0,100],
["f\x6f\x6ete\x4dinima",60,100],["duraca\x6fGanch\x6f",0.5,capacidadeCriacao.duracao],["la\x72guraNom\x65\x73",12,70],["tam\x61\x6ehoP\x6fsicao",40,140],
["esp\x65ssur\x61\x4cinha",1,15],["abe\x72\x74\x75raRosca",0,85],["opacida\x64\x65\x41rea",0,85],["p\x65riodos\x56\x69siveis",2,12],["t\x61\x6d\x61nhoBolhas",30,100]
];
function interpretarLegendas(texto){
if(typeof texto !== 'string' || texto.length > 120000)throw Error('Legendas SRT: máximo de 120.000 caracteres.');
const limpo=texto.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();
if(!limpo)return[];
const _e357=limpo.split(/\n[ \t]*\n+/);
const tempo=v=>{const a=/^(\d{2}):([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(v);if(!a)throw Error('Tempo SRT inválido.');return +a[1]*3600 + +a[2]*60 + +a[3]+ +a[4]/1000;};
let _c723=0;
return _e357.map((b,i)=>{
const _6e2c=b.split('\n');if(/^\d+$/.test(_6e2c[0].trim()))_6e2c.shift();
const m=/^(\S+)\s+-->\s+(\S+)$/.exec((_6e2c.shift()||'').trim());
if(!m)throw Error('Intervalo SRT inválido: '+(i+1));
const inicio=tempo(m[1]),fim=tempo(m[2]),frase=_6e2c.join(' ').replace(/\s+/g,' ').trim();
if(inicio<_c723||fim<=inicio||!frase||frase.length>240)throw Error('Legenda inválida ou sobreposta: '+(i+1));
_c723=fim;return{inicio,fim,texto:frase};
});
}
const limiteDublagens = 64 * 1024 * 1024;
const chaveLegenda = l => JSON.stringify([l.inicio,l.fim,l.texto]);
function validarDublagens(s){
const lista=Object.hasOwn(s,"du\x62lage\x6esLegend\x61s")?s.dublagensLegendas:[],erro=()=>Error(frase('Dublagens inválidas ou acima do limite de mídia.','Invalid captions voice clips or media limit exceeded.','Doblajes no válidos o por encima del límite de medios.'));
if(!Array.isArray(lista))throw erro();
const _0502=new Set(interpretarLegendas(s.legendasSRT||'').map(chaveLegenda)),_4dec=new Set();
let bytes=0;
return lista.map(l=>{
if(!l||typeof l!=='object'||Array.isArray(l)||Object.keys(l).length!==4||typeof l.audio!=='string'||l.audio.length>limiteDublagens||!/^data:audio\/wav;base64,[A-Za-z0-9+/]+={0,2}$/.test(l.audio))throw erro();
const chave=chaveLegenda(l);
bytes+=l.audio.length;
if(!_0502.has(chave)||_4dec.has(chave)||bytes>limiteDublagens||(l.audio.length-22)%4!==0)throw erro();
_4dec.add(chave);return{inicio:l.inicio,fim:l.fim,texto:l.texto,audio:l.audio};
});
}
function dublagensAtivas(p){
const obter=(q,_57e3)=>{
const s=q.settings;
return(s.dublagensLegendas||[]).filter(l=>l.inicio<s.duration).map(l=>({...l,inicio:_57e3+l.inicio,fim:_57e3+Math.min(l.fim,s.duration)}));
};
if(p.tipo==="\x73e\x71ue\x6ecia"){let _6c13=0;return p.cenas.flatMap(c=>{const lista=obter(c.projeto,_6c13);_6c13+=c.projeto.settings.duration;return lista;}).sort((a,b)=>a.inicio-b.inicio);}
return obter(p,0).sort((a,b)=>a.inicio-b.inicio);
}
function temAudioProjeto(p){return !!p.settings.audio||dublagensAtivas(p).length>0;}
function dublagemNoInstante(lista,t){
let a=0,b=lista.length;
while(a<b){const m=(a+b)>>1;if(lista[m].inicio<=t)a=m+1;else b=m;}
const l=lista[a-1];return l&&t<l.fim?l:null;
}
function criarReprodutorDublagem(erro=()=>{}){
let faixa=null,_688c=null,tempo=0,ativo=false,_219d=1,_7d79=false;
function limpar(){if(faixa){faixa.pause();faixa.removeAttribute('src');faixa.load();}faixa=null;_688c=null;_7d79=false;}
function sincronizar(lista,t,_4c86,_845a=false,v=1){
tempo=t;ativo=_4c86;_219d=v;
const l=dublagemNoInstante(lista,t);
if(!l||!ativo){limpar();return !!l;}
if(!_688c||_688c.audio!==l.audio||_688c.inicio!==l.inicio||_688c.fim!==l.fim){
limpar();_688c=l;const atual=faixa=new Audio(l.audio);atual.preload='auto';
atual.addEventListener("loadedm\x65\x74adata",()=>{if(faixa===atual&&ativo)sincronizar([_688c],tempo,ativo,true,_219d);},{once:true});
atual.addEventListener('error',()=>{if(faixa===atual)erro();},{once:true});_845a=true;
}
const d=faixa.duration,alvo=t-l.inicio;
faixa.volume=.8;faixa.playbackRate=v;
if(Number.isFinite(d)&&alvo>=d){faixa.pause();return true;}
if(faixa.readyState>=1){
try{if(_845a||Math.abs(faixa.currentTime-alvo)>.15)faixa.currentTime=alvo;}catch{}
if(faixa.paused&&(!_7d79||_845a)){_7d79=true;const atual=faixa;faixa.play().catch(()=>{if(ativo&&faixa===atual)erro();});}
}
return true;
}
return{sincronizar,limpar};
}
function referenciasContextoComparacao(s,_e980,ids){
const _e9ae = new Set(_e980),_f7d1 = new Set(ids);
const _6e69 =[],_cca0 = new Set();
const _b583 = Array.isArray(s.anotacoesComparacao)? s.anotacoesComparacao.slice(0,limiteEixoProjeto):[];
for(const a of _b583){
if(!a || typeof a !== 'object' || Array.isArray(a)|| Object.keys(a).length !== 3 ||
typeof a.participanteId !== 'string' ||(a.participanteId !== '' && !_f7d1.has(a.participanteId))||
!_e9ae.has(a.periodo)|| typeof a.texto !== 'string' || !a.texto.trim()|| a.texto.length > 120)continue;
const chave = JSON.stringify([a.participanteId,a.periodo]);
if(_cca0.has(chave))continue;
_cca0.add(chave);
_6e69.push({participanteId:a.participanteId,periodo:a.periodo,texto:a.texto});
}
const _8616 = Array.isArray(s.idsContextoComparacao)? s.idsContextoComparacao :[];
return{anotacoesComparacao:_6e69,idsContextoComparacao:[...new Set(_8616.filter(id=>_f7d1.has(id)))]};
}
function validarEstruturaProjetoExterno(raw){
if(raw?.tipo==="se\x71\x75enc\x69a"){
if(raw.versao!==2 || !Array.isArray(raw.cenas)|| !raw.cenas.length)throw Error('Sequência inválida.');
conferirCapacidadeCenas(raw.cenas);
for(const c of raw.cenas){
if(!c?.projeto || c.projeto.tipo==="se\x71\x75encia")throw Error('Cena inválida.');
validarEstruturaProjetoExterno(c.projeto);
}
return raw;
}
const pt=Array.isArray(raw?.periodos),_f617=pt?raw.periodos:raw?.periods,itens=pt?raw.participantes:raw?.items;
if(!Array.isArray(_f617)||!_f617.length||!Array.isArray(itens)||!itens.length)throw Error('JSON inválido.');
conferirCapacidadeTabela(itens.length,_f617.length);
const _d0af=_f617.map(x=>typeof x==='string'||!pt&&typeof x==='number'&&Number.isFinite(x)?String(x).trim():'');
if(_d0af.some(x=>!x||x.length>60)||new Set(_d0af).size!==_d0af.length)throw Error('Os períodos devem ter nomes únicos e não vazios.');
const ids=new Set();
for(const r of itens){
const nome=pt?r?.nome:r?.name,_6629=pt?r?.valores:r?.values;
if(typeof nome!=='string'||!nome.trim()||!Array.isArray(_6629)||_6629.length!==_f617.length)throw Error('JSON inválido.');
if(r.id!=null&&r.id!==''){
if(typeof r.id!=='string'||!/^[a-z0-9_-]{1,40}$/i.test(r.id)||ids.has(r.id))throw Error('ID duplicado ou inválido.');
ids.add(r.id);
}
for(const v of _6629){
if(v===null)continue;
const n=typeof v==='number'?v:!pt&&typeof v==='string'&&v.trim()?Number(v.trim().replace(',','.')):NaN;
if(!Number.isFinite(n)||n<0||n>1e18)throw Error('Valores inválidos: use números de 0 a 1e18 ou null.');
}
}
const s =(pt ? raw.configuracoes : raw.settings)||{};
const _02b7=pt?s.dadosVisuaisAvancados:s.visualMeta;
if(_02b7!==undefined){if(typeof _02b7!=='string')throw Error('Dados visuais complementares devem ser texto JSON.');lerDadosVisuaisExtras(_02b7,_f617.length);}
if(Object.hasOwn(s,"\x64ublage\x6esL\x65gendas"))validarDublagens(s);
const ref = referenciasContextoComparacao(s,_d0af,ids);
for(const k of["an\x6ftacoesC\x6fmp\x61racao","id\x73Con\x74extoCo\x6dparacao"]){
if(Object.hasOwn(s,k)&&(!Array.isArray(s[k])|| s[k].length !== ref[k].length))
throw Error(frase('Anotações ou seleção de participantes inválidas. Verifique IDs, períodos, textos e duplicidades.','Invalid annotations or participant selection. Check IDs, periods, texts and duplicates.','Anotaciones o selección de participantes no válidas. Comprueba IDs, períodos, textos y duplicados.',s.idiomaNumeros));
}
return raw;
}
function normalizarProjeto(raw){
raw = lerProjetoJSON(raw);
if(!raw || !Array.isArray(raw.periods)|| !Array.isArray(raw.items)|| !raw.periods.length || !raw.items.length || raw.items.some(r=>!r || typeof r !== 'object' || Array.isArray(r)))
throw Error('O projeto precisa de pelo menos um período e um participante.');
conferirCapacidadeTabela(raw.items.length,raw.periods.length);
const _4e87 = raw.periods.map(x => typeof x === 'string' ||(typeof x === 'number' && Number.isFinite(x))? String(x).trim().slice(0,60): '');
if(_4e87.some(x => !x)|| new Set(_4e87).size !== _4e87.length)
throw Error('Os períodos devem ter nomes únicos e não vazios.');
const s ={...defaults};
for(const[k,v]of Object.entries(raw.settings ||{})){
if(!Object.hasOwn(s,k)|| typeof v !== typeof s[k])
continue;
if(typeof v === 'number' && !Number.isFinite(v))
continue;
s[k]= v;
}
for(const k of[
'bg',
'bg2',
'fg',
'muted',
"\x67ri\x64C\x6flor",
'accent'
])
if(!isColor(s[k]))
s[k]= defaults[k];
for(const[k,a,b]of limitesConfiguracao)
s[k]= clamp(s[k],a,b);
for(const[chave,opcoes]of Object.entries(valoresConfiguracao)){
if(chave === 'format' || chave === "vid\x65oFo\x72mat")continue;
if(!Object.hasOwn(opcoes,s[chave]))s[chave]= defaults[chave];
}
if(!opcoesFontes.some(([v])=> v === s.font))s.font = 'Arial';
if(s.fonteValores !== 'herdar' && !opcoesFontes.some(([v])=> v === s.fonteValores))s.fonteValores = 'herdar';
s.fonteGooglePersonalizada = nomeFonteGoogle(s.fonteGooglePersonalizada);
if(!['todos','visiveis'].includes(s.escopoTotal))s.escopoTotal = 'todos';
if(!['reduzir','quebrar',"r\x65\x74\x69cencias"].includes(s.ajustarRotulos))s.ajustarRotulos = 'reduzir';
if(!['pt-BR','en-US','es-ES'].includes(s.idiomaNumeros))s.idiomaNumeros = 'pt-BR';
if(!estilosGrafico.some(([interno])=> interno === s.layout))s.layout = defaults.layout;
if(s.visualMeta.length>50000)throw Error('Dados complementares acima do limite.');
lerDadosVisuaisExtras(s.visualMeta,_4e87.length);
s.visualVelocidade=clamp(s.visualVelocidade,.5,3);
s.width = Math.round(s.width / 2)* 2;
s.height = Math.round(s.height / 2)* 2;
if(!Object.hasOwn(valoresConfiguracao.modoDensidade,raw.settings?.modoDensidade)){
s.modoDensidade = s.adaptarDensidade ? 'legado' : 'fixo';
s.top = Math.min(30,s.top);
}
if(!suportaDensidadeInteligente(s.layout))s.top = Math.min(30,s.top);
if(!_4e87.includes(s.periodoComparacao))s.periodoComparacao = '';
s.limiteLideresComparacao = Math.round(s.limiteLideresComparacao);
s.colunasCamera = Math.round(s.colunasCamera);
s.textoContextoComparacao = s.textoContextoComparacao.slice(0,120);
s.top = Math.round(s.top);
s.decimals = Math.round(s.decimals);
s.periodosVisiveis = Math.round(s.periodosVisiveis);
if(!Object.hasOwn(formats,s.format))s.format = 'custom';
if(!['auto','mp4','webm'].includes(s.videoFormat))s.videoFormat = 'auto';
if(![
24,
25,
30,
50,
60,
90,
120,
144,
240
].includes(s.fps))
s.fps = 30;
interpretarLegendas(s.legendasSRT);
s.dublagensLegendas=validarDublagens({...s,dublagensLegendas:Object.hasOwn(raw.settings||{},"dubla\x67\x65n\x73Legendas")?raw.settings.dublagensLegendas:[]});
s.brandText = s.brandText.slice(0,100);
s.brandImage = normalizarImagem(s.brandImage);
if(!isColor(s.brandColor))s.brandColor = defaults.brandColor;
s.background = normalizarImagem(s.background);
if(!isAudio(s.audio))
s.audio = '';
const used = new Set();
const items = raw.items.map((r,i)=>{
let id = typeof r.id === 'string' && /^[a-z0-9_-]{1,40}$/i.test(r.id)&& !used.has(r.id)? r.id : uid();
used.add(id);
return{
id,
name:(typeof r.name === 'string' || typeof r.name === 'number' ? String(r.name).trim(): '').slice(0,150)|| `Item ${i + 1}`,
color: isColor(r.color)? r.color : _605a[i % _605a.length],
...(isColor(r.corSecundaria)?{corSecundaria:r.corSecundaria}:{}),
image: normalizarImagem(r.image)|| _9eee(r.imageUrl),
...((_9eee(r.image)|| _9eee(r.imageUrl))?{imageUrl:_9eee(r.image)|| _9eee(r.imageUrl)}:{}),
...(typeof r.pesquisaImagem === 'string' && r.pesquisaImagem.trim()?{pesquisaImagem:r.pesquisaImagem.trim().slice(0,240)}:{}),
...(['icone','logo','foto'].includes(r.tipoImagem)?{tipoImagem:r.tipoImagem}:{}),
values: raw.periods.map((_,j)=> normalizarNumero(r.values?.[j]))
};
});
s.idsEntrada =[...new Set(s.idsEntrada.split(',').filter(id => used.has(id)))].join(',');
Object.assign(s,referenciasContextoComparacao(s,_4e87,used));
return{
version: 1,
settings: s,
periods: _4e87,
items
};
}
const _8c9c = new Map(),_679d =[],_d32d = new Map();
const _96be = 4,_9e6c = 650;
let _c075 = 0;
function _dae8(){
return Math.min(512,Math.max(128,(navigator.deviceMemory || 4)* 128))* 1024 * 1024;
}
function _aa15(im){
return im?.naturalWidth && im.naturalHeight ? im.naturalWidth * im.naturalHeight * 4 : 0;
}
function estadoImagem(src){
const r = _8c9c.get(src),im = images.get(src);
if(r && r.im === im)return{estado:r.estado,largura:im.naturalWidth || 0,altura:im.naturalHeight || 0,bytes:_aa15(im)};
return{estado:im?.complete ?(im.naturalWidth ? 'pronta' : 'falha'): 'pendente',largura:im?.naturalWidth || 0,altura:im?.naturalHeight || 0,bytes:_aa15(im)};
}
function _9f02(src){
const r = _8c9c.get(src);
if(r &&['fila',"\x63arrega\x6e\x64o"].includes(r.estado))r.concluir("c\x61nc\x65lada");
_8c9c.delete(src);images.delete(src);
}
function _6a63(_1d07 = false){
let total = _1d07 ?[...images.values()].reduce((s,im)=>s+_aa15(im),0): 0;
for(const[src,im]of images){
if(images.size <= _9e6c &&(!_1d07 || total <= _dae8()))break;
if(_d32d.has(src)||['fila',"ca\x72reg\x61\x6edo"].includes(_8c9c.get(src)?.estado))continue;
total -= _aa15(im);_9f02(src);
}
}
function _2f05(){
while(_c075 < _96be && _679d.length){
const r = _679d.shift();
if(r.estado !== 'fila')continue;
r.estado = "carr\x65gan\x64\x6f";_c075++;
r.limite = setTimeout(()=>r.concluir('tempo'),15000);
r.im.onload = async()=>{
try{if(typeof r.im.decode === 'function')await r.im.decode();r.concluir(r.im.naturalWidth ? 'pronta' : 'falha');}
catch{r.concluir('falha');}
};
r.im.onerror =()=> r.concluir('falha');
try{r.im.src = r.src;}catch{r.concluir('falha');}
}
}
function _703b(src,_809d = false){
const _8ebc = _8c9c.get(src);
if(_8ebc && images.get(src)=== _8ebc.im)return _8ebc;
const im = new Image();
if(src.startsWith('https:')){im.crossOrigin = "\x61n\x6fnymo\x75s";im.referrerPolicy = "no\x2dre\x66er\x72er";}
let _e1d5;
const r ={src,im,estado:'fila',limite:0,promessa:new Promise(_d8bd=>_e1d5=_d8bd)};
r.concluir = _a76c =>{
if(!['fila',"c\x61rreg\x61nd\x6f"].includes(r.estado))return;
if(r.estado === "carre\x67\x61nd\x6f")_c075--;
r.estado = _a76c;clearTimeout(r.limite);im.onload = im.onerror = null;
if(_a76c !== 'pronta')im.removeAttribute('src');
_e1d5(_a76c);
if(_a76c === "c\x61\x6e\x63elada" && _8c9c.get(src)=== r){
_8c9c.delete(src);images.delete(src);
}
queueMicrotask(()=>{_2f05();_6a63();if(_a76c!=="\x63\x61nce\x6cada")_969a();});
};
_8c9c.set(src,r);images.set(src,im);
if(_809d)_679d.unshift(r);else _679d.push(r);
_2f05();
return r;
}
function obterImagem(src){
if(!src)return null;
if(!images.has(src))_703b(src);
const im = images.get(src);
if(im && im.complete && im.naturalWidth){
images.delete(src);images.set(src,im);return im;
}
return null;
}
function cancelarEsperaImagem(_e4f1,sinal){
if(!sinal)return _e4f1;
return new Promise((_bd61,_06b4)=>{
const _29e7=()=>_06b4(new DOMException("\x43an\x63el\x61do","Ab\x6fr\x74\x45rror"));
if(sinal.aborted){_29e7();return;}
sinal.addEventListener('abort',_29e7,{once:true});
_e4f1.then(_bd61,_06b4).finally(()=>sinal.removeEventListener('abort',_29e7));
});
}
async function prepararImagens(_830f,{sinal,progresso =()=>{},repetir = false}={}){
const urls=[...new Set(_830f.filter(Boolean))];
if(urls.length > _9e6c)throw Error('Limite de 650 imagens únicas por preparação. Divida a sequência.');
const _317a=new AbortController(),_e71d=()=>_317a.abort(),_bea5=new Set();
if(sinal?.aborted)throw new DOMException("Ca\x6ecelado","\x41bo\x72tErro\x72");
sinal?.addEventListener('abort',_e71d,{once:true});
for(const src of urls)_d32d.set(src,(_d32d.get(src)||0)+1);
let _a0c9=false;
const liberar=()=>{
if(_a0c9)return;_a0c9=true;
for(const src of urls){const n=_d32d.get(src)||0;if(n<=1)_d32d.delete(src);else _d32d.set(src,n-1);}
_6a63(true);
};
const resultados=new Map();let _3c46=0,_52ed=0;
try{
const _b308=new Set(urls);_679d.sort((a,b)=>Number(_b308.has(b.src))-Number(_b308.has(a.src)));
progresso(0,urls.length);
const _be90=async()=>{
while(_3c46<urls.length){
if(_317a.signal.aborted)throw new DOMException("\x43anc\x65la\x64o","\x41\x62ortErro\x72");
const src=urls[_3c46++];
if(repetir &&['falha','tempo'].includes(estadoImagem(src).estado)&& _d32d.get(src)===1)_9f02(src);
if(!images.has(src)){_bea5.add(src);_703b(src,true);}
const r=_8c9c.get(src);
if(r &&['fila',"carre\x67an\x64\x6f"].includes(r.estado))await cancelarEsperaImagem(r.promessa,_317a.signal);
if(_317a.signal.aborted)throw new DOMException("Canc\x65\x6c\x61do","\x41b\x6fr\x74Error");
const _de95=estadoImagem(src);resultados.set(src,_de95);_52ed+=_de95.bytes;
if(_52ed>_dae8())throw Error('Imagens acima do limite estimado de memória. Reduza as dimensões ou divida a sequência.');
progresso(resultados.size,urls.length);_6a63(true);
}
};
await Promise.all(Array.from({length:Math.min(_96be,urls.length)},_be90));
return{resultados,bytes:_52ed,liberar};
}catch(e){
_317a.abort();
for(const src of _bea5){
const r=_8c9c.get(src);
if(_d32d.get(src)===1 && r &&['fila',"car\x72egan\x64\x6f"].includes(r.estado))_9f02(src);
}
liberar();throw e;
}finally{sinal?.removeEventListener('abort',_e71d);}
}
function limparCacheImagens(_d369 =[]){
const _0db3=new Set(_d369);let _4541=0;
for(const src of images.keys()){
if(_0db3.has(src)||_d32d.has(src)||['fila',"carr\x65g\x61nd\x6f"].includes(_8c9c.get(src)?.estado))continue;
_9f02(src);_4541++;
}
return _4541;
}
function resumoCacheImagens(){
return{quantidade:images.size,carregando:_c075,naFila:_679d.filter(r=>r.estado==='fila').length,bytes:[...images.values()].reduce((s,im)=>s+_aa15(im),0),limiteBytes:_dae8()};
}
const _c089 =['format','width','height','fps',"vid\x65\x6fForm\x61t",'quality','audio',"a\x75\x64io\x4eame",'volume',"audioLoo\x70","fadeA\x75d\x69o",'title'];
function normalizarSequencia(raw){
if(!raw || raw.tipo !== "s\x65qu\x65n\x63ia" || raw.versao !== 2 || !Array.isArray(raw.cenas)|| raw.cenas.length < 1)
throw Error('Sequência: use pelo menos uma cena e versao 2.');
conferirCapacidadeCenas(raw.cenas);
const cenas = raw.cenas.map(c =>{
if(!c || !c.projeto || c.projeto.tipo === "s\x65quenc\x69a")throw Error('Cena inválida ou sequência aninhada.');
const q = c.projeto;
if(Array.isArray(q.periodos)&&(!Array.isArray(q.participantes)|| q.participantes.some(r=>!r || typeof r.nome!=='string' || !r.nome.trim()|| !Array.isArray(r.valores)|| r.valores.length!==q.periodos.length || r.valores.some(v=>v!==null &&(typeof v!=='number' || !Number.isFinite(v)|| v<0)))))
throw Error('Cada cena deve ter participantes e exatamente um número não negativo ou null por período.');
if(c.transicao!==undefined && !['corte','fade'].includes(c.transicao))throw Error('Transição desconhecida. Use corte ou fade.');
return{projeto:normalizarProjeto(q),transicao:c.transicao === 'fade' ? 'fade' : 'corte'};
});
const _e520 = cenas[0].projeto;
const saida ={..._e520.settings,audio:'',audioName:'',dublagensLegendas:[],title:'Sequência ChartVid'};
const cfg = raw.configuracoes ||{};
for(const k of _c089){
const pt = chavesConfiguracao[k];
if(Object.hasOwn(cfg,pt))saida[k]= Object.entries(valoresConfiguracao[k]||{}).find(([,v])=>v===cfg[pt])?.[0]?? cfg[pt];
}
if(Object.hasOwn(cfg,"\x70\x72oporcao")&& formats[saida.format]&& !Object.hasOwn(cfg,'largura')&& !Object.hasOwn(cfg,'altura'))
[saida.width,saida.height]=formats[saida.format];
const settings = normalizarProjeto({..._e520,settings:saida}).settings;
if(formats[settings.format]&&(formats[settings.format][0]!==settings.width || formats[settings.format][1]!==settings.height))settings.format='custom';
if(settings.width*settings.height>7680*4320)throw Error('Área máxima: 33,2 milhões de pixels (8K UHD).');
const _5021 = cenas.reduce((s,c)=>s+c.projeto.settings.duration,0);
if(_5021 > capacidadeCriacao.duracao+1e-8)throw Error(frase('A duração acumulada excede a faixa temporal do MP4.','The total duration exceeds the MP4 time range.','La duración acumulada supera el rango temporal del MP4.'));
settings.duration = _5021;
return{tipo:"se\x71u\x65ncia",version:2,settings,cenas};
}
function sequenciaEmPortugues(p){
const s = p.settings;
return{versao:2,tipo:"\x73equenc\x69a",configuracoes:Object.fromEntries(_c089.map(k=>[chavesConfiguracao[k],valoresConfiguracao[k]?.[s[k]]??s[k]])),cenas:p.cenas.map(c=>({transicao:c.transicao,projeto:projetoEmPortugues(c.projeto)}))};
}
function _6715(p){
let inicio = 0;
const cenas = p.cenas.map(c=>{
const s ={...c.projeto.settings,format:p.settings.format,width:p.settings.width,height:p.settings.height};
const modelo = criarModelo({...c.projeto,settings:s});
const _7df4 ={inicio,fim:inicio+s.duration,modelo,transicao:c.transicao};
inicio = _7df4.fim;return _7df4;
});
return{sequencia:true,s:p.settings,cenas};
}
function _c1e0(_aa96,m,t,_e8c8){
t=clamp(t,0,m.s.duration);
const _348a=m.cenas.findIndex(c=>t<c.fim),i=_348a<0?m.cenas.length-1:_348a,c=m.cenas[i];
const local=clamp(t-c.inicio,0,c.fim-c.inicio);
const _dda3=desenharQuadro(_aa96,c.modelo,local,_e8c8);
let alpha=0;
if(i>0 && c.transicao==='fade')alpha=Math.max(alpha,1-local/.35);
if(i+1<m.cenas.length && m.cenas[i+1].transicao==='fade')alpha=Math.max(alpha,1-(c.fim-t)/.35);
if(alpha>0){const ctx=_aa96.getContext('2d');ctx.save();ctx.globalAlpha=clamp(alpha,0,1);ctx.fillStyle='#000000';ctx.fillRect(0,0,_aa96.width,_aa96.height);ctx.restore();}
return{..._dda3,cena:i+1};
}
const suportaEncerramento = _4687 =>["\x68o\x72izontal",'vertical','list','contador','podio','corrida'].includes(_4687);
function resultadoEncerramento(p){
const s = p.settings;
if(!s.encerramentoVencedor || !suportaEncerramento(s.layout))return{motivo:'inativo'};
if(s.layout === 'corrida' && p.periods.length !== 1)return{motivo:'colunas'};
const _8f11 = p.periods.length - 1;
const _6472 = p.items.map(r =>({participante:r,valor:r.values[_8f11]}));
if(_6472.some(r => r.valor == null || !Number.isFinite(r.valor)))return{motivo:'lacunas'};
const _75bd = _6472.filter(r => s.layout === 'corrida' || s.showZero || r.valor > 0);
if(!_75bd.length)return{motivo:'vazio'};
const _c33e = s.layout !== 'corrida' && s.sort === 'asc';
_75bd.sort((a,b)=> _c33e ? a.valor-b.valor : b.valor-a.valor);
if(_75bd.length > 1 && _75bd[0].valor === _75bd[1].valor)return{motivo:'empate'};
const duracao = Math.min(s.duration * .4,s.duracaoEncerramento);
return{..._75bd[0],duracao,inicio:s.duration-duracao,periodo:p.periods[_8f11]};
}
function pausaFinalEfetiva(m){
return Math.min(m.s.duration * .4,Math.max(m.s.holdEnd,m.encerramento?.duracao || 0));
}
function participantesPorEntrada(itens,s){
if(!s.ordemEntrada || s.ordemEntrada === 'tabela')return itens;
if(s.ordemEntrada === "perso\x6ealizad\x61"){
const _f3ca = new Map((s.idsEntrada || '').split(',').map((id,i)=>[id,i]));
return[...itens].sort((a,b)=>(_f3ca.get(a.id)?? itens.length)-(_f3ca.get(b.id)?? itens.length));
}
const _2b1a = s.ordemEntrada === "c\x72e\x73ce\x6ete" ? 1 : -1;
return[...itens].sort((a,b)=>{
const x = a.values[0],y = b.values[0];
if(x == null || y == null)return Number(x == null)- Number(y == null);
return _2b1a *(x-y);
});
}
function inicioCalendario(m){
const s = m.s;
const pausa = Math.min(s.holdStart,s.duration * .4);
if(s.layout !== "\x65sc\x61la-\x6fbjetos" || !s.evoluirComparacao || !s.calendarioAposEntrada || m.data.length < 2)return pausa;
return Math.max(pausa,Math.min(s.duration,s.duracaoEntradaParticipantes));
}
function pausaFinalCalendario(m){
const pausa = pausaFinalEfetiva(m);
if(m.s.layout !== "\x65sca\x6ca-objetos" || !m.s.evoluirComparacao || !m.s.calendarioAposEntrada)return pausa;
return Math.min(pausa,(m.s.duration-inicioCalendario(m))*.8);
}
function criarModelo(p){
if(p.tipo === "\x73eq\x75encia")return _6715(p);
if(!(p.settings.layout === "\x65s\x63ala-ob\x6aetos" && p.settings.evoluirComparacao)&& p.settings.periodoComparacao &&["escala\x2dobje\x74os","\x64\x75elo-seque\x6ecial"].includes(p.settings.layout)){
const _dfe5 = p.periods.indexOf(p.settings.periodoComparacao);
if(_dfe5 >= 0){
p ={...p,periods:[p.periods[_dfe5]],items: p.items.map(item =>({
...item,values:[item.values[_dfe5]]
}))};
}
}
const s = p.settings,n = p.periods.length,raw = p.periods.map(x => x.trim()=== '' ? NaN : Number(x));
const _3fba = raw[n-1]- raw[0];
const numeric = raw.every(Number.isFinite)&& raw.every((x,i)=> i === 0 || x > raw[i - 1])&&(n === 1 || Number.isFinite(_3fba)&& _3fba > 0);
const _3706 = numeric && n > 1 ? raw.map(v =>(v-raw[0])/_3fba):[];
const _0a1c = _3706.every((v,i)=>Number.isFinite(v)&&(i===0 || v>_3706[i-1]));
const coords = n === 1 ?[0]: s.periodMode === 'numeric' && numeric && _0a1c ? _3706 : raw.map((_,i)=> i /(n - 1));
const data = p.items.map((r,i)=>{
let vals = r.values.map(normalizarNumero);
if(s.missing === 'zero')
vals = vals.map(x => x ?? 0);
else if(s.missing === 'carry'){
let prev = 0;
vals = vals.map(x =>{
if(x !== null)
prev = x;
return prev;
});
}
else{
let prev = -1;
for(let j = 0;j < n;j++){
if(vals[j]!== null){
if(prev >= 0){
for(let k = prev + 1;k < j;k++)
vals[k]= mix(vals[prev],vals[j],(coords[k]- coords[prev])/(coords[j]- coords[prev]));
}
prev = j;
}
}
let last = 0;
vals = vals.map(x =>{
if(x !== null){
last = x;
return x;
}
return last;
});
}
return{
...r,
index: i,
vals
};
});
const _a74c = data.map(r => Math.max(...r.vals));
const seriesHistoricas =[...data].sort((a,b)=> _a74c[b.index]- _a74c[a.index]|| a.index - b.index);
const tetoEmpilhado = Math.max(0,...Array.from({length: n},(_,j)=> data.reduce((total,r)=> total + r.vals[j],0)))|| 1;
return{
p,
s,
n,
visuaisExtras:lerDadosVisuaisExtras(s.visualMeta,n),
encerramento: resultadoEncerramento(p),
raw,
seriesHistoricas,
ordemColunas: s.layout==='vertical' && s.cameraColunas!=="des\x6ci\x67ada" ? _e156(data,s,n): null,
dadosConstantes: p.items.every(r=>r.values.every(v=>v===r.values[0])),
participantesEntrada: s.layout === "\x65\x73cal\x61-objetos" && s.evoluirComparacao ? participantesPorEntrada(data,s): null,
anotacoesComparacao: new Map((s.anotacoesComparacao ||[]).map(a=>[JSON.stringify([a.participanteId,a.periodo]),a.texto])),
idsContextoComparacao: new Set(s.idsContextoComparacao ||[]),
sequenciaComparacao:["es\x63\x61la-objet\x6fs","\x64uelo-sequ\x65\x6ecial"].includes(s.layout)? data.filter(r => r.values[0]!= null && r.values[0]> 0).sort((a,b)=>(s.sort === 'asc' ? a.values[0]-b.values[0]: b.values[0]-a.values[0])|| a.index-b.index):[],
tetoEmpilhado,
numeric,
coords,
data,
max: Math.max(0,...data.map(r => Math.max(0,...r.vals)))|| 1,
tetoTotal: data.reduce((soma,r)=> soma + Math.max(0,...r.vals),0)
};
}
function informacaoTemporal(m,t){
const s = m.s,hs = inicioCalendario(m);
const he = pausaFinalCalendario(m);
const _477c = s.duration-hs-he;
const progress = _477c <= 0 ? 0 : m.encerramento?.participante && t >= s.duration-he ? 1 : clamp((t-hs)/Math.max(.01,_477c),0,1);
let j = 0;
while(j < m.n - 2 && m.coords[j + 1]<= progress)
j++;
const q = m.n < 2 ? 0 : clamp((progress - m.coords[j])/(m.coords[j + 1]- m.coords[j]),0,1);
const f = m.s.interpolation === 'step' ?(q >= 1 ? 1 : 0): m.s.interpolation === 'smooth' ? _84ab(q): q;
let label = m.p.periods[j +(q >= 1 && m.n > 1 ? 1 : 0)]|| '';
if(m.numeric && m.n > 1 && s.yearMode === "\x63\x6f\x6etinuous" && s.layout !== "cr\x6fno\x6cogi\x61")
label = String(Math.floor(mix(m.raw[j],m.raw[j + 1],q)+ 1e-7));
return{
j,
q,
f,
label,
progress
};
}
function dadosNoInstante(m,t){
const a = informacaoTemporal(m,t);
const values = m.data.map(r => m.n === 1 ? r.vals[0]: mix(r.vals[a.j],r.vals[a.j + 1],a.f));
const order = m.data.map((r,i)=> i).filter(i => m.s.showZero || values[i]> 0).sort((a,b)=>(m.s.sort === 'asc' ? values[a]- values[b]: values[b]- values[a])|| a - b);
const ranks = Array(values.length).fill(Math.max(m.s.top + 1,m.data.length + 1));
order.forEach((x,i)=> ranks[x]= i);
return{
...a,
values,
order,
ranks
};
}
const _232d = Object.freeze({
automatico:{janela:1,revelacao:1,efeitos:true,camera:false},
suave:{janela:1.25,revelacao:1.25,efeitos:true,camera:false},
dinamico:{janela:.65,revelacao:.65,efeitos:true,camera:true},
cinematografico:{janela:1.5,revelacao:1.5,efeitos:true,camera:true},
minimalista:{janela:.5,revelacao:.5,efeitos:false,camera:false},
instantaneo:{janela:0,revelacao:0,efeitos:false,camera:false}
});
const _9b6f = s => _232d[s.perfilAnimacao]|| _232d.automatico;
function _3a6a(s,_4458,_a0ab=0,_1679=.3){
const p=_9b6f(s);
return p.revelacao===0?Number(_4458>=_a0ab):_84ab(clamp((_4458-_a0ab)/Math.max(.001,Math.min(1-_a0ab,_1679*p.revelacao)),0,1));
}
function _735e(s,f,_7283,_705c){
if(!f.apresentacao || _9b6f(s).revelacao===0)return 1;
const n=Math.max(1,_705c),ritmo=_9b6f(s).revelacao;
const fim=.86,_cacc=fim/Math.max(1,n),_3889=Math.min(fim,Math.max(.11,_cacc*1.65)*ritmo);
const _aeeb=n===1?0:clamp(_7283,0,n-1)*(fim-_3889)/(n-1);
const q=_84ab(clamp((f.progress-_aeeb)/_3889,0,1));
return _7283===0?.40+.60*q:q;
}
function _40e3(_fa99,_93ae){
return _fa99 >= 1 ? 1 : clamp(_fa99,0,1)*Math.max(1,_93ae)%1;
}
function _87c0(s,_f7a8,_a745){
const _a3a6=_9b6f(s);
return _a3a6.efeitos ? 1-_3a6a(s,_40e3(_f7a8,_a745),0,.55): 0;
}
function _e156(data,s,n){
const _1aab=data.map((_,i)=>i);
if(s.ordemCameraColunas==='tabela')return _1aab;
const j=s.ordemCameraColunas==='inicial'?0:n-1;
return _1aab.sort((a,b)=>{
const va=data[a].values[j],vb=data[b].values[j];
if(va==null||vb==null)return Number(va==null)-Number(vb==null)||a-b;
return(s.sort==='asc'?va-vb:vb-va)||a-b;
});
}
function _054f(m,t,a,_7ffd){
const s=m.s,total=m.data.length,n=Math.max(1,Math.min(total,_7ffd));
const _c234=Math.max(0,total-n),pausa=s.pausaCameraColunas/100;
const _f6a6=clamp((t/(m.encerramento?.inicio||s.duration)-pausa)/Math.max(.01,1-2*pausa),0,1);
let deslocamento=_c234*_f6a6;
if(s.cameraColunas==='paginas' && _c234>0){
const _2c81=Math.ceil(_c234/n),q=_f6a6*(_2c81+1),i=Math.min(_2c81,Math.floor(q));
const _4383=s.transicaoCameraColunas/100;
const _4d18=i===_2c81?0:_4383===0?0:_84ab(clamp((q-i-1+_4383)/_4383,0,1));
deslocamento=mix(Math.min(_c234,i*n),Math.min(_c234,(i+1)*n),_4d18);
}
const _74ab=m.ordemColunas||_e156(m.data,s,m.n);
const opacidades=a.values.map(v=>s.showZero||v>0?1:0);
const entries=_74ab.flatMap((i,pos)=>pos+1>deslocamento&&pos<deslocamento+n&&opacidades[i]
?[{...m.data[i],v:a.values[i],rank:a.ranks[i],opacidade:opacidades[i],pos}]:[]);
const max=s.scale==='global'?m.max:s.scale==='fixed'?Math.max(1,s.scaleMax):Math.max(0,...a.values)||1;
return{...a,n,max,opacidades,entries,apresentacao:false,
cameraColunas:{deslocamento,total,indicesVisiveis:entries.map(r=>r.index)}};
}
function calcularQuadro(m,t,_b103 = quantidadeComposicao(m.p).visiveis,_0adc = false){
if(m.s.layout==='vertical'&&m.s.cameraColunas!=="desli\x67ada")
return _054f(m,t,dadosNoInstante(m,t),_b103);
const s = m.s,a = dadosNoInstante(m,t),n = Math.max(1,Math.min(_b103,m.data.length)),ranks = a.ranks.map(r => Math.min(n + 1,r));
const opacidades = a.values.map(v => s.showZero || v > 0 ? 1 : 0);
const _ec1e = Math.min(4,s.transition*(["horiz\x6fn\x74a\x6c","vertical","list","contador","podio"].includes(s.layout)?_9b6f(s).janela:1));
if(!(s.evoluirComparacao && s.layout === "es\x63ala-\x6fbj\x65tos")&& !_6d3e.has(s.layout)&& _ec1e > 0 && m.n > 1 && t>0 && t<s.duration){
const _cf27 = 120,_fbdf =(t - _ec1e / 2)* _cf27,fim =(t + _ec1e / 2)* _cf27;
const somas = ranks.map(()=> 0);
const _5992 = ranks.map(()=> 0);
const cache = m.amostrasPosicao ||(m.amostrasPosicao = new Map());
for(let k = Math.floor(_fbdf);k < Math.ceil(fim);k++){
const peso = Math.max(0,Math.min(fim,k + 1)- Math.max(_fbdf,k));
if(!peso)
continue;
const chave = clamp(k,-1,Math.ceil(s.duration * _cf27));
let _687b = cache.get(chave);
if(!_687b){
const _ef99 = dadosNoInstante(m,clamp((chave + .5)/ _cf27,0,s.duration));
_687b ={posicoes: _ef99.ranks,presentes: _ef99.values.map(v => s.showZero || v > 0)};
cache.set(chave,_687b);
}
if(_0adc){
if(_687b.limiteExportacao !== n){
_687b.limiteExportacao = n;
_687b.posicoesLimitadas = Uint16Array.from(_687b.posicoes,v => Math.min(n + 1,v));
_687b.presencasNumericas = s.transicaoZeros ? Uint8Array.from(_687b.presentes,Number): null;
}
const _5dd5 = _687b.posicoesLimitadas,_84a9 = _687b.presencasNumericas;
for(let i = 0;i < somas.length;i++)somas[i]+= _5dd5[i]* peso;
if(_84a9)for(let i = 0;i < _5992.length;i++)_5992[i]+= _84a9[i]* peso;
}else{
for(let i = 0;i < somas.length;i++){
somas[i]+= Math.min(n + 1,_687b.posicoes[i])* peso;
_5992[i]+= Number(_687b.presentes[i])* peso;
}
}
}
if(cache.size > 1200){
for(const chave of cache.keys()){
if(chave < _fbdf - 240 || chave > fim + 240)
cache.delete(chave);
}
}
for(let i = 0;i < ranks.length;i++)
{
ranks[i]= somas[i]/(fim - _fbdf);
if(s.transicaoZeros)opacidades[i]= _84ab(clamp(_5992[i]/(fim - _fbdf),0,1));
}
}
const maxAt = Math.max(0,...a.values)|| 1;
const max = s.scale === 'global' ? m.max : s.scale === 'fixed' ? Math.max(1,s.scaleMax): maxAt;
return{
...a,
apresentacao: m.dadosConstantes,
n,
max,
opacidades,
entries: m.data.map((r,i)=>({
...r,
v: a.values[i],
rank: opacidades[i]< 1 && a.ranks[i]>= n ? Math.min(n - 1,Math.max(0,Math.round(ranks[i]))): a.ranks[i],
opacidade: opacidades[i],
pos: ranks[i]
})).filter(r => r.pos < n + .5 && r.opacidade > 0).sort((a,b)=> b.pos - a.pos)
};
}
function rr(ctx,x,y,w,h,r){
if(w <= 0 || h <= 0)
return;
ctx.beginPath();
ctx.roundRect ? ctx.roundRect(x,y,w,h,Math.min(Math.max(0,r),w / 2,h / 2)): ctx.rect(x,y,w,h);
ctx.fill();
}
const _2228 = new Set(["ho\x72iz\x6fnta\x6c",'vertical','list',"\x63ompara\x74ivo",'contador','podio',"r\x61\x6eking-camer\x61","\x72e\x76elac\x61o","duelo-\x61t\x72ibu\x74os","duelo-se\x71uenc\x69al","\x61n\x74es-\x64epois",'piramide']);
function suportaCorSecundaria(_0d1a){return _2228.has(_0d1a);}
function _f646(c){
const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
function _d339(a,b){
const x=_f646(a),y=_f646(b);
return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function _d077(c){
const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
return Math.max(...rgb)-Math.min(...rgb)<=24;
}
function _2dca(c,s){
return _d077(c)&&(_d339(c,s.bg)<2||_d339(c,s.bg2)<2)? s.fg : c;
}
function _165f(r,s){
return suportaCorSecundaria(s.layout)&&isColor(r.corSecundaria)&&r.corSecundaria.toLowerCase()!==r.color.toLowerCase();
}
function _4dca(ctx,r,s,x,y,w,h,_b046=false){
if(!_165f(r,s)||w<=0||h<=0)return r.color;
const g=ctx.createLinearGradient(x,_b046?y+h:y,_b046?x:x+w,y);
g.addColorStop(0,r.color);g.addColorStop(1,r.corSecundaria);return g;
}
function _e45a(ctx,r,s,x,y,w,h,raio,_4a86=false){
if(w<=0||h<=0)return;
ctx.fillStyle=_4dca(ctx,r,s,x,y,w,h,_4a86);
rr(ctx,x,y,w,h,raio);
const cores=_165f(r,s)?[r.color,r.corSecundaria]:[r.color];
const _7416=cores.find(c=>_d077(c)&&(_d339(c,s.bg)<2||_d339(c,s.bg2)<2));
if(_7416){
ctx.save();ctx.strokeStyle=corContraste(_7416);ctx.globalAlpha*=.65;
ctx.lineWidth=Math.min(w,h,Math.max(1,Math.min(ctx.canvas.width,ctx.canvas.height)*.0015));
ctx.stroke();ctx.restore();
}
}
function _62c9(a,b,t){
return '#' +[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
}
function _4ca7(ctx,r,s,x,y,w,h,_effd=false){
const cor=_165f(r,s)?_62c9(r.color,r.corSecundaria,.5):r.color;
return corContraste(cor);
}
function font(ctx,size,s,_b95e = 500,uso = 'geral',_3011 = null){
let _7e9c = familiaFonte(s,uso);
if(!fontesLocais.includes(_7e9c)){
if(!_05fb.has(_7e9c)){
if(_1825())carregarFonte(_7e9c);
_7e9c = 'Arial';
}
}
let _fa5e = Math.max(1,size);
const _cced =()=>{ctx.font = `${_b95e} ${_fa5e}px ${["sys\x74\x65m-u\x69","mo\x6e\x6fspa\x63e"].includes(_7e9c)? _7e9c : '"' + _7e9c + '"'}, sans-serif`;};
_cced();
if(_3011){
for(let i = 0;i < 5;i++){
const _aa61 = Math.max(larguraValores(ctx,s,_3011.maximo),ctx.measureText(_3011.textoExtra || '').width);
if(_aa61 <= _3011.largura - .1 || _fa5e <= 1)break;
_fa5e = Math.max(1,_fa5e * Math.max(.1,_3011.largura - .2)/ Math.max(1,_aa61)* .99);
_cced();
}
}
return _fa5e;
}
const _28dc = new WeakMap();
const _d494 = new Map();
function medirTextoNumerico(ctx,texto,_8323 = null,y = 0,_ef29 = false){
let _c05e = _d494.get(ctx.font);
if(!_c05e){
const digitos = Array.from('0123456789',d => ctx.measureText(d).width);
_c05e ={digitos,celula: Math.max(...digitos)};
if(_d494.size >= 512)_d494.clear();
_d494.set(ctx.font,_c05e);
}
let _8fc3 = 0;
const _30a1 =(_9922,_bb4e = null,_954e = true)=>{
const _dfa7 = _954e &&(_bb4e === null || _8323 !== null)
?(/^[0-9]$/.test(_9922)? _c05e.digitos[Number(_9922)]: ctx.measureText(_9922).width): 0;
const _0f19 = _bb4e === null ? _dfa7 : _bb4e;
if(_954e && _8323 !== null && _9922){
const x = _8323 + _8fc3 +(_0f19 - _dfa7)/ 2;
if(_ef29)ctx.strokeText(_9922,x,y);
ctx.fillText(_9922,x,y);
}
_8fc3 += _0f19;
};
const _9955 = _a0cb =>{
for(const d of _a0cb)_30a1(d,_c05e.celula);
};
if(typeof texto === 'object' && texto !== null && Array.isArray(texto.partes)){
let _3cc3 = false;
const _acf4 =()=>{
if(_3cc3 || !texto.decimais)return;
_30a1('',ctx.measureText(texto.separadorDecimal).width,false);
_30a1('',texto.decimais * _c05e.celula,false);
_3cc3 = true;
};
let _7445 = -1;
texto.partes.forEach((parte,i)=>{if(parte.type === 'integer')_7445 = i;});
texto.partes.forEach((parte,i)=>{
if(parte.type === 'integer' || parte.type === 'fraction'){
_9955(parte.value);
if(parte.type === 'fraction'){
_30a1('',Math.max(0,texto.decimais - parte.value.length)* _c05e.celula,false);
_3cc3 = true;
}
}else _30a1(parte.value);
if(i === _7445 && texto.partes[i + 1]?.type !== 'decimal')_acf4();
});
return _8fc3;
}
for(const _87d5 of _8cab(texto).match(/[0-9]|[^0-9]+/g)||[]){
if(/^[0-9]$/.test(_87d5))_9955(_87d5);
else _30a1(_87d5);
}
return _8fc3;
}
function larguraValores(ctx,s,_75ef){
let cache = _28dc.get(s);
if(!cache){cache = new Map();_28dc.set(s,cache);}
const chave = JSON.stringify([ctx.font,_75ef,s.prefix,s.suffix,s.numberFormat,s.decimals,s.decimaisFixos,s.idiomaNumeros]);
if(cache.has(chave))return cache.get(chave);
const teto = Math.max(0,_75ef);
const _21b2 =[0,teto,teto * .999,teto * .888,teto * .555];
for(let _f2c2 = .001;_f2c2 <= teto && _f2c2 <= 1e21;_f2c2 *= 10){
_21b2.push(_f2c2,Math.max(0,_f2c2 * .999),Math.min(teto,_f2c2 * 8.88));
}
const _94d0 = Math.max(..._21b2.map(v => medirTextoNumerico(ctx,formatarValor(v,s,true,true))));
if(cache.size >= 80)cache.clear();
cache.set(chave,_94d0);
return _94d0;
}
function ajustarTexto(ctx,text,width){
text = String(text);
if(width <= 0)
return '';
if(ctx.measureText(text).width <= width)
return text;
let a = Array.from(text),lo = 0,hi = a.length;
while(lo < hi){
const mid = Math.ceil((lo + hi)/ 2);
if(ctx.measureText(a.slice(0,mid).join('')+ '…').width <= width)
lo = mid;
else
hi = mid - 1;
}
return ctx.measureText('…').width <= width ? a.slice(0,lo).join('')+ '…' : '';
}
function _8cab(valor){
if(valor == null)return '';
if(typeof valor === 'object')return typeof valor.texto === 'string' && Array.isArray(valor.partes)? valor.texto : '';
return String(valor);
}
function desenharTexto(ctx,text,x,y,max,align = 'left',_76ac = 'reduzir',_0f88 = 75,_f10a = 0,_b7e4 = 0,_bcf8 = false){
if(max <= 0)return;
ctx.save();
ctx.textAlign = align;
const _86b2=(texto,px,py)=>{if(_bcf8)ctx.strokeText(texto,px,py);ctx.fillText(texto,px,py);};
const _56a2 = ctx.font,_6fe3 = /([0-9.]+)px/.exec(_56a2);
let _e019 = _6fe3 ? Number(_6fe3[1]): 16;
const frase = _8cab(text);
if(_b7e4 > 0){
const _d11e = Math.min(max,_b7e4);
const _2625 = medirTextoNumerico(ctx,text);
if(_2625 <= _d11e + .01){
const _94cc = align === 'right' ? x : align === 'center' ? x + _d11e / 2 : x + _d11e;
ctx.textAlign = 'left';
medirTextoNumerico(ctx,text,_94cc - _2625,y,_bcf8);
ctx.restore();
return;
}
}
const _e614 = ctx.measureText(frase).width;
if(_e614 <= max)_86b2(frase,x,y);
else{
const piso = _e019 * _0f88 / 100;
if(_76ac !== "ret\x69cen\x63i\x61s" && _6fe3 && _f10a >= piso * 2.3 &&(_76ac === 'quebrar' || _e019 * max / _e614 < piso)){
const _c816 = Array.from(frase);
const _e73f = fs =>{
ctx.font = _56a2.replace(_6fe3[0],fs + 'px');
if(_f10a < fs * 2.3)return null;
let lo = 0,hi = _c816.length;
while(lo < hi){
const meio = Math.ceil((lo + hi)/ 2);
if(ctx.measureText(_c816.slice(0,meio).join('')).width <= max)lo = meio;
else hi = meio - 1;
}
if(!lo)return null;
const _cb35 = _c816.slice(0,lo).join('');
const _fbb3 = _cb35.lastIndexOf(' ');
const _5509 = _fbb3 > _cb35.length * .45 ? Array.from(_cb35.slice(0,_fbb3)).length : lo;
const corte = ctx.measureText(_c816.slice(_5509).join('').trim()).width <= max ? _5509 : lo;
const _d2ef =[_c816.slice(0,corte).join('').trim(),_c816.slice(corte).join('').trim()];
return ctx.measureText(_d2ef[1]).width <= max ? _d2ef : null;
};
const _1933 = Math.min(_e019,_f10a / 2.3);
let _d4d8 = _e73f(_1933),fs = _1933;
if(!_d4d8){
let _fe91 = piso,teto = _1933;
_d4d8 = _e73f(_fe91);fs = _fe91;
if(_d4d8)for(let i = 0;i < 7;i++){
const meio =(_fe91 + teto)/ 2,_f787 = _e73f(meio);
if(_f787){_d4d8 = _f787;fs = meio;_fe91 = meio;}
else teto = meio;
}
}
if(_d4d8 && _d4d8[1]){
ctx.font = _56a2.replace(_6fe3[0],fs + 'px');
_86b2(_d4d8[0],x,y - fs * .56);
_86b2(_d4d8[1],x,y + fs * .56);
ctx.restore();return;
}
ctx.font = _56a2;
}
if(_76ac !== "r\x65t\x69cenci\x61s" && _6fe3){
_e019 = Math.max(piso,_e019 * max / _e614);
ctx.font = _56a2.replace(_6fe3[0],_e019 + 'px');
}
if(_76ac !== "retic\x65\x6ecia\x73" && _f10a >= _e019 * 2.3 && ctx.measureText(frase).width > max){
const _7644 = Array.from(frase);
let corte = 0;
while(corte < _7644.length && ctx.measureText(_7644.slice(0,corte + 1).join('')).width <= max)corte++;
const _2c97 = _7644.slice(0,corte).join('');
const _5a1d = _2c97.lastIndexOf(' ');
if(_5a1d > _2c97.length * .45)corte = Array.from(_2c97.slice(0,_5a1d)).length;
if(corte === 0)_86b2(ajustarTexto(ctx,frase,max),x,y);
else{
_86b2(_7644.slice(0,corte).join('').trim(),x,y - _e019 * .56);
_86b2(ajustarTexto(ctx,_7644.slice(corte).join('').trim(),max),x,y + _e019 * .56);
}
}else _86b2(ajustarTexto(ctx,frase,max),x,y);
}
ctx.restore();
}
const _c440 = new Map();
function formatarValor(v,s,units = true,_0f49 = false){
const decimais = Math.round(clamp(Number(s.decimals)|| 0,0,3));
const key =[s.numberFormat,decimais,s.idiomaNumeros,s.decimaisFixos].join('-');
let fmt = _c440.get(key);
if(!fmt){
fmt = new Intl.NumberFormat(s.idiomaNumeros || 'pt-BR',{
maximumFractionDigits: decimais,
minimumFractionDigits: s.decimaisFixos ? decimais : 0,
notation: s.numberFormat === 'compact' ? 'compact' : 'standard',
useGrouping: !['raw','puro'].includes(s.numberFormat)
});
_c440.set(key,fmt);
}
const partes = _0f49 ? fmt.formatToParts(v): null;
const n = partes ? partes.map(parte => parte.value).join(''): fmt.format(v);
const _b0a8 = units && s.numberFormat !== 'puro';
const texto = _b0a8 ? s.prefix + n + s.suffix : n;
if(!_0f49)return texto;
if(_b0a8 && s.prefix)partes.unshift({type: 'prefixo',value: s.prefix});
if(_b0a8 && s.suffix)partes.push({type: 'sufixo',value: s.suffix});
const _4f56 = s.idiomaNumeros || 'pt-BR';
return{texto,partes,decimais,separadorDecimal: _4f56 === 'en-US' ? '.' : ','};
}
function corContraste(c){
const[r,g,b]=[1,3,5].map(i => parseInt(c.slice(i,i + 2),16));
return .299 * r + .587 * g + .114 * b > 155 ? '#111827' : '#ffffff';
}
function desenharLogo(ctx,r,x,y,sz,s,_3538 = sz,_79c0 = 'centro'){
if(sz <= 1 || _3538 <= 1)
return;
const _383d = _79c0 === 'base' ? 1 : _79c0 === 'topo' ? 0 : .5;
const im = obterImagem(r.image);
if(s.logoShape === 'original'){
ctx.save();
if(im){
const fator = Math.min(sz / im.naturalWidth,_3538 / im.naturalHeight);
const _d53d = im.naturalWidth * fator,h = im.naturalHeight * fator;
ctx.drawImage(im,x +(sz - _d53d)/ 2,y +(_3538 - h)* _383d,_d53d,h);
}else{
ctx.fillStyle = s.fg;
const lado = Math.min(sz,_3538);
font(ctx,lado * .43,s,600);
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText((r.name.trim().split(/\s+/).slice(0,2).map(t => Array.from(t)[0]|| '').join('')|| '?').toUpperCase(),x + sz / 2,y +(_3538 - lado)*_383d + lado/2);
}
ctx.restore();
return;
}
const lado = Math.min(sz,_3538);
x +=(sz-lado)/2;y +=(_3538-lado)*_383d;sz=lado;
ctx.save();
ctx.beginPath();
const rad = s.logoShape === 'circle' ? sz / 2 : s.logoShape === 'rounded' ? sz * .2 : 0;
if(ctx.roundRect)
ctx.roundRect(x,y,sz,sz,rad);
else
ctx.rect(x,y,sz,sz);
ctx.clip();
ctx.fillStyle = r.color;
ctx.fillRect(x,y,sz,sz);
if(im){
ctx.fillStyle = '#ffffff';
ctx.fillRect(x,y,sz,sz);
const _81aa = Math.min(sz / im.naturalWidth,sz / im.naturalHeight),w = im.naturalWidth * _81aa,h = im.naturalHeight * _81aa;
ctx.drawImage(im,x +(sz - w)/ 2,y +(sz - h)/ 2,w,h);
}
else{
ctx.fillStyle = corContraste(r.color);
font(ctx,sz * .43,s,700);
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText((r.name.trim().split(/\s+/).slice(0,2).map(t => Array.from(t)[0]|| '').join('')|| '?').toUpperCase(),x + sz / 2,y + sz / 2);
}
ctx.restore();
}
function _4e78(ctx,r,s,x,y,w,h,base=false){
if(!s.showLogos || w<=1 || h<=1)return false;
const im=obterImagem(r.image);
if(!im||!im.naturalWidth||!im.naturalHeight)return false;
const fator=Math.min(w/im.naturalWidth,h/im.naturalHeight);
const _3a39=im.naturalWidth*fator,_f4a0=im.naturalHeight*fator;
ctx.save();ctx.drawImage(im,x+(w-_3a39)*.5,base?y+h-_f4a0:y+(h-_f4a0)*.5,_3a39,_f4a0);ctx.restore();
return true;
}
function desenharFundo(ctx,s,W,H,_1721){
if(!_1721){
ctx.fillStyle = s.bg;
if(s.theme === 'gradient'){
const grad = ctx.createLinearGradient(0,0,W,H);
grad.addColorStop(0,s.bg);
grad.addColorStop(1,s.bg2);
ctx.fillStyle = grad;
}
ctx.fillRect(0,0,W,H);
}
const im = obterImagem(s.background);
if(im){
ctx.save();
ctx.globalAlpha = s.bgOpacity / 100;
let w = W,h = H;
if(s.bgFit !== 'stretch'){
const ratio = s.bgFit === 'contain' ? Math.min(W / im.naturalWidth,H / im.naturalHeight): Math.max(W / im.naturalWidth,H / im.naturalHeight);
w = im.naturalWidth * ratio;
h = im.naturalHeight * ratio;
}
ctx.drawImage(im,(W - w)/ 2,(H - h)/ 2,w,h);
ctx.restore();
}
}
const _2ad0 = new Set(["hor\x69zo\x6e\x74al",'vertical','list','contador','podio','corrida']);
const suportaImagemLider=_f953=>_2ad0.has(_f953);
const _9c39 = new WeakMap();
function _b47c(im,_9170,pos,_4234){
if(!_4234&&_9170==='conter')return im;
const chave=`${_9170}|${pos}|${_4234}`;
const salvo=_9c39.get(im);
if(salvo?.chave===chave)return salvo.canvas;
const _f42a=_9170==="pr\x65en\x63\x68er",_5370=im.naturalWidth,_4db6=im.naturalHeight;
const _280c=Math.min(_5370,_4db6),sw=_f42a?_280c:_5370,sh=_f42a?_280c:_4db6;
const _76c9=Math.min(1,1024/Math.max(sw,sh));
const c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*_76c9));c.height=Math.max(1,Math.round(sh*_76c9));
const g=c.getContext('2d');g.imageSmoothingQuality='high';
g.drawImage(im,(_5370-sw)/2,(_4db6-sh)/2,sw,sh,0,0,c.width,c.height);
if(_4234){
const _b53d=1-_4234/100;
const grad=g.createLinearGradient(0,0,c.width,0);
const cor=a=>`rgba(0,0,0,${a})`;
if(pos==='direita'){grad.addColorStop(0,cor(_b53d));grad.addColorStop(.65,cor(1));grad.addColorStop(1,cor(1));}
else if(pos==='esquerda'){grad.addColorStop(0,cor(1));grad.addColorStop(.35,cor(1));grad.addColorStop(1,cor(_b53d));}
else{grad.addColorStop(0,cor(_b53d));grad.addColorStop(.5,cor(1));grad.addColorStop(1,cor(_b53d));}
g.globalCompositeOperation="des\x74in\x61tion\x2din";g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);
}
if(!_848f.includes(im))_848f.push(im);
if(_848f.length>8)_9c39.delete(_848f.shift());
_9c39.set(im,{chave,canvas:c});return c;
}
const _848f=[];
function _4462(ctx,m,t,f,W,H,pad){
const s=m.s;
if(!s.imagemLider || !suportaImagemLider(s.layout)|| !s.opacidadeImagemLider)return;
const _16e4=s.perfilAnimacao==="\x69nst\x61n\x74aneo"||s.transicaoImagemLider==='corte'?0:
s.transicaoImagemLider==="per\x73onaliz\x61d\x61"?s.duracaoTransicaoImagemLider:Math.min(.65,Math.max(.12,s.transition||.4));
const _88a9=s.duration-Math.max(.8,pausaFinalEfetiva(m)||Math.min(s.duration*.4,1));
const _4e4d=s.imagemLiderFinal?_84ab(clamp((t-_88a9)/Math.min(.5,Math.max(.1,s.duration-_88a9)),0,1)):1;
if(!_4e4d)return;
const pesos=new Map();
const lider=_1a37=>dadosNoInstante(m,Math.max(0,_1a37)).order[0];
const somar=(idx,peso)=>{if(idx!==undefined&&peso>0)pesos.set(idx,(pesos.get(idx)||0)+peso);};
if(s.layout==='corrida'){
const _2da7=m.data.filter(r=>r.values[0]!=null).sort((a,b)=>b.values[0]-a.values[0]||a.index-b.index)[0];
somar(_2da7?.index,1);
}else if(!_16e4){somar(f.order[0],1);}
else{
const n=s.transicaoImagemLider==="p\x65\x72sona\x6cizada"?Math.max(8,Math.ceil(_16e4*16)):8;
const peso=(a,b)=>_84ab(b)-_84ab(a);let _5f58=f.order[0];
for(let i=0;i<n;i++){
const a=i/n,b=(i+1)/n,_8272=lider(t-_16e4*b);
if(_5f58===_8272)somar(_5f58,peso(a,b));
else{
let l=a,r=b;for(let k=0;k<10;k++){const meio=(l+r)/2;if(lider(t-_16e4*meio)===_5f58)l=meio;else r=meio;}
const corte=(l+r)/2;somar(_5f58,peso(a,corte));somar(_8272,peso(corte,b));
}
_5f58=_8272;
}
}
const pos=s.posicaoImagemLider==="automa\x74\x69co"?'direita':s.posicaoImagemLider;
const lado=Math.min(W,H)*s.tamanhoImagemLider/100;
for(const[idx,peso]of pesos){
const im=obterImagem(m.data[idx]?.image);if(!im)continue;
const foto=_b47c(im,s.encaixeImagemLider,pos,s.protecaoImagemLider);
const fw=s.encaixeImagemLider==="pr\x65\x65nche\x72"?1:im.naturalWidth,fh=s.encaixeImagemLider==="p\x72e\x65n\x63her"?1:im.naturalHeight;
const _e98e=lado/Math.max(fw,fh),w=fw*_e98e,h=fh*_e98e;
const x=pos==='esquerda'?pad:pos==='centro'?(W-w)/2:W-pad-w;
const y=s.alinhamentoVerticalImagemLider==='superior'?pad:s.alinhamentoVerticalImagemLider==='inferior'?H-pad-h:(H-h)*.5;
const _9321=s.perfilAnimacao==="ins\x74an\x74an\x65o"?0:_84ab(clamp(t/s.duration,0,1));
const zoom=1+s.zoomImagemLider/100*_9321;
const _e379=lado*s.deslocamentoImagemLider/100*_9321;
const _d56d=(s.encaixeImagemLider==="preen\x63her"?Math.min(_e379,w*(zoom-1)/2):_e379)*(pos==='esquerda'?1:-1);
ctx.save();ctx.globalAlpha=s.opacidadeImagemLider/100*peso*_4e4d;
if(s.encaixeImagemLider==="\x70r\x65\x65ncher"){ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();}
if(s.desfoqueImagemLider&&typeof ctx.filter==='string'){
const tr=ctx.getTransform(),_5a63=Math.min(Math.hypot(tr.a,tr.b),Math.hypot(tr.c,tr.d));
ctx.filter=`blur(${s.desfoqueImagemLider*Math.min(W,H)*_5a63/1080}px)`;
}
ctx.drawImage(foto,x+(w-w*zoom)/2+_d56d,y+(h-h*zoom)/2,w*zoom,h*zoom);ctx.restore();
}
}
function _418c(ctx,m,t,g){
const r = m.encerramento,s = m.s;
if(!r?.participante || t < r.inicio)return;
const{pad,iw,y,chartH,B}= g;
if(chartH < B*.055 || iw < B*.055)return;
const _ee8f = clamp((t-r.inicio)/r.duracao,0,1);
const _624e = s.perfilAnimacao === "\x69nstan\x74a\x6eeo" ? 1 : _84ab(clamp(_ee8f/.32,0,1));
if(!_624e)return;
ctx.save();
ctx.beginPath();ctx.rect(pad,y,iw,chartH);ctx.clip();
if(s.escurecerEncerramento){
ctx.globalAlpha = .70*_624e;ctx.fillStyle='#000000';ctx.fillRect(pad,y,iw,chartH);
}
const largo = iw > chartH*1.25;
const w = iw*(largo?.76:.94),h = chartH*(largo?.77:.86);
const x = pad+(iw-w)/2,cy = y+(chartH-h)/2+(1-_624e)*chartH*.05;
const _2d3a = Math.min(w,h)*.065;
ctx.globalAlpha = _624e;
ctx.fillStyle='#101827';rr(ctx,x,cy,w,h,Math.min(w,h)*.055);
ctx.fillStyle=r.participante.color;rr(ctx,x+_2d3a,cy+_2d3a,w-2*_2d3a,Math.min(h*.012,w*.025),h*.006);
const im = s.imagemEncerramento ? obterImagem(r.participante.image): null;
const lado = im ? Math.min(largo?w*.36:w*.78,largo?h*.65:h*.40): 0;
const _8e3e = largo ? x+_2d3a+lado/2 : x+w/2;
const _d939 = largo ? cy+h*.51 : cy+h*.30;
if(im){
const _cbf3 = lado/Math.max(im.naturalWidth,im.naturalHeight)*mix(.84,1,s.perfilAnimacao==="\x69ns\x74antaneo"?1:_84ab(_ee8f));
const _251c=im.naturalWidth*_cbf3,_9dc5=im.naturalHeight*_cbf3;
ctx.drawImage(im,_8e3e-_251c/2,_d939-_9dc5/2,_251c,_9dc5);
}
const _3948 = im&&largo ? x+_2d3a+lado+_2d3a : x+_2d3a;
const _7062 = x+w-_2d3a-_3948,_add9 = _3948+_7062/2;
const topo = im&&!largo ? cy+h*.53 : cy+h*.16;
const _f7d5 = cy+h*.94-topo;
const base = Math.min(_7062,_f7d5);
const _f90f=frase('1º lugar','1st place','1.er lugar',s.idiomaNumeros);
font(ctx,Math.min(base*.14,B*.055),s,750);ctx.fillStyle='#d2dbe9';
desenharTexto(ctx,_f90f,_add9,topo+_f7d5*.12,_7062,'center','reduzir',55);
font(ctx,Math.min(base*.23,B*.095),s,800);ctx.fillStyle='#ffffff';
desenharTexto(ctx,r.participante.name,_add9,topo+_f7d5*.43,_7062,'center','quebrar',45,_f7d5*.44);
font(ctx,Math.min(base*.20,B*.082),s,750,'valor');ctx.fillStyle='#ffffff';
desenharTexto(ctx,formatarValor(r.valor,s,true,true),_add9,topo+_f7d5*.76,_7062,'center','reduzir',35);
font(ctx,Math.min(base*.095,B*.038),s,500);ctx.fillStyle='#d2dbe9';
desenharTexto(ctx,r.periodo,_add9,topo+_f7d5*.94,_7062,'center','reduzir',50);
ctx.restore();
}
function calcularAreaSegura(s,_d5c2,_3c37){
let _1312 =[0,0,0,0];
let modo = s.zonaSegura;
if(modo === "au\x74om\x61tic\x61")modo = _3c37 / _d5c2 >= 1.5 ? 'vertical' : "h\x6frizo\x6et\x61l";
if(modo === 'vertical')_1312 =[5,16,9,19];
if(modo === "ho\x72izo\x6et\x61l")_1312 =[4,4,5,7];
if(modo === 'manual')_1312 =[s.margemSeguraEsquerda,s.margemSeguraDireita,s.margemSeguraSuperior,s.margemSeguraInferior];
const[esq,dir,sup,inf]= _1312.map(v => clamp(Number(v)|| 0,0,25)/ 100);
return{x: _d5c2 * esq,y: _3c37 * sup,largura: _d5c2 *(1 - esq - dir),altura: _3c37 *(1 - sup - inf)};
}
function suportaDensidadeInteligente(_91f5){
return["ho\x72izo\x6eta\x6c",'vertical','list','contador'].includes(_91f5);
}
function _1ccb(s,B,_b9ad,_6a78){
const nome = s.mostrarNomes ? B * s.labelSize / 100 : 0;
const valor = s.showValues ? B * s.valueSize / 100 : 0;
const _20d4 = s.showRank ? B * s.labelSize / 100 * s.tamanhoPosicao / 100 : 0;
if(s.layout === 'vertical'){
let _f187 = Math.max(B * .115,nome * .65 / .19,valor * .65 / .20,
_20d4 * .65 / .19,s.showLogos ? B * .10 * Math.max(.7,s.logoSize/100): 0);
if(s.showLogos && s.posicaoImagemColuna !== 'padrao'){
const _0363 =['esquerda','direita'].includes(s.posicaoImagemColuna);
const _f7a6 = s.larguraImagemColuna/100;
const _8efc = Math.max(.1,.91*(1-_f7a6)-.035);
_f187 = Math.max(B*.115,nome*.65/.19,_20d4*.65/.19,B*s.larguraMinimaColuna/100,
_0363 ? Math.max(B*.075/(.91*_f7a6),B*.045/_8efc,
s.valuePosition==='fixed'?valor*.65/.20:valor*.65/(.20*_8efc)): Math.max(B*.12,valor*.65/.20));
}
if(s.cameraColunas!=="\x64esl\x69gad\x61")_f187=Math.max(_f187,B*s.larguraMinimaColuna/100);
return Math.max(1,Math.floor(_b9ad / _f187));
}
const _7f80 = s.layout === 'contador';
const _2043 = Math.max(B *(_7f80 ? .075 : .065),
nome * .65 /(_7f80 ? .25 : .52),valor * .65 *(_7f80 ? 1.8 : 1)/(_7f80 ? .5 : .53),
_20d4 * .65 /(_7f80 ? .25 : .52),
!_7f80 && s.showLogos ? B * .055 * Math.max(.7,s.logoSize/100): 0);
return Math.max(1,Math.floor(_6a78 / _2043));
}
function limiteComposicao(s,B,_cde1,_bbff){
const teto = s.layout === 'podio' ? 3 : s.layout === "\x63\x6fmpara\x74ivo" ? 2 : s.layout === "cron\x6fl\x6f\x67ia" ? 1 : s.top;
if(!s.adaptarDensidade)return Math.min(s.top,teto);
if(['podio',"c\x6f\x6dp\x61rativo","\x63rono\x6cogia"].includes(s.layout))return Math.min(s.top,teto);
const _0f94 = Math.max(B * .065,B * Math.max(s.labelSize,s.valueSize)/ 100 * 2.25);
if(s.layout === 'vertical')return Math.max(1,Math.floor(_cde1 / Math.max(B * .17,_0f94 * 2)));
if(s.layout === 'rosca')return Math.max(1,Math.floor(_bbff *(_cde1 < _bbff * 1.15 ? .42 : 1)/ _0f94)- 1);
if(['linhas','area',"emp\x69lhada\x73"].includes(s.layout))return Math.max(1,Math.floor(_bbff *(_cde1 < _bbff * 1.2 ? .45 : 1)/(_0f94 * 1.3)));
if(['bolhas',"indi\x63ado\x72es"].includes(s.layout))return Math.max(1,Math.floor(_cde1 /(_0f94 * 2.8))* Math.max(1,Math.floor(_bbff /(_0f94 * 2.2))));
return Math.max(1,Math.floor(_bbff / _0f94));
}
function _cbff(s,_a9bb,_5951,_e6d8){
const area = calcularAreaSegura(s,_a9bb,_5951);
const faixa = _e6d8 ? Math.min(area.altura*.16,Math.min(area.largura,area.altura)*.14): 0;
const W=area.largura,H=area.altura-faixa,B=Math.min(W,H),pad=B*s.padding/100,iw=W-2*pad;
const titleSz=Math.min(B*s.titleSize/100,H*.075),subSz=Math.min(B*.025,H*.035);
const _d948=Number(!!s.watermark)+Number(!!(s.showSource&&s.source))+Number(!!(s.showLeader&&["ho\x72i\x7ao\x6etal",'vertical','list','linhas','rosca'].includes(s.layout)));
const footerH=Math.min(H*.26,Math.max(B*(_d948?.024+_d948*.031:.035),s.showYear?B*s.yearSize/100*1.12:0));
const util=Math.max(B*.05,H-2*pad-footerH-(s.title?titleSz*2.45:0)-(s.subtitle?subSz*1.5:0)-(s.gancho?B*.046:0)-(s.mostrarTotal?B*.052:0)-B*.04);
return{area,faixa,W,H,B,pad,iw,titleSz,subSz,footerH,util};
}
function _3cfb(s){
return s.contextoComparacao !== 'nenhum' ||(s.mostrarAnotacoesComparacao && s.anotacoesComparacao.some(a=>a.participanteId !== ''));
}
function _b2ed(s,g){
return s.mostrarAnotacoesComparacao && s.anotacoesComparacao.some(a=>a.participanteId === '')
? Math.min(g.B*.09,(g.chartH ?? g.util)*.19): 0;
}
function _5fb8(s,g){
const _051d = _3cfb(s);
const fonte = Math.max(s.mostrarNomes ? s.labelSize : 0,s.showValues ? s.valueSize : 0,_051d ? s.tamanhoContextoComparacao : 0)/ 100;
const _bbea = g.B * Math.max(.17,fonte * 4,_051d ? .23 : 0);
const _52a0 = g.B * Math.max(.19,fonte *(2 + Number(s.mostrarNomes)+ Number(s.showValues)+ Number(_051d)));
return Math.max(1,Math.floor(g.iw/_bbea)*Math.floor((g.util-_b2ed(s,g))/_52a0));
}
function quantidadeComposicao(p,_cc76 = null){
const s=_6d3e.has(p.settings.layout)?{...p.settings,mostrarTotal:false,showYear:false,showLeader:false}:p.settings;
const g=_cc76 || _cbff(s,s.width,s.height,interpretarLegendas(s.legendasSRT||'').length>0);
const total=p.items.length,suportado=suportaDensidadeInteligente(s.layout);
if(s.layout === "e\x73cala\x2dobj\x65tos" && s.evoluirComparacao){
const recomendado = Math.min(total,_5fb8(s,g));
const referencia = Math.min(total,s.limiteLideresComparacao || recomendado);
const visiveis = s.participantesComparacao === 'lideres' ? referencia : total;
return{total,referencia,recomendado,visiveis,suportado:false};
}
if(s.layout==='vertical' && s.cameraColunas!=="des\x6c\x69ga\x64a"){
const recomendado=Math.max(1,Math.min(total,_1ccb(s,g.B,g.iw,g.util)));
const referencia=Math.max(1,Math.min(total,s.colunasCamera||recomendado));
return{total,referencia,recomendado,visiveis:referencia,suportado:true,camera:true};
}
const referencia=Math.min(total,s.top,suportado?limiteEixoProjeto:30);
const recomendado=Math.min(total,_1ccb(s,g.B,g.iw,g.util));
let _0184;
if(suportado && s.modoDensidade==="au\x74omati\x63o")_0184=recomendado;
else if(suportado && s.modoDensidade==='flexivel')_0184=Math.max(referencia,recomendado);
else if(suportado && s.modoDensidade==='fixo')_0184=referencia;
else _0184=Math.min(referencia,limiteComposicao(s,g.B,g.iw,g.util));
return{total,referencia,recomendado,visiveis:Math.max(1,_0184),suportado};
}
function _97eb(tempo,_7c7a,_944d,_313f){
if(!(_944d > 0))return 0;
const fase=((_7c7a+tempo*_313f)%(2*_944d)+2*_944d)%(2*_944d);
return fase<=_944d?fase:2*_944d-fase;
}
function _7187(s,W,H,t,_cbf6,_0527){
const _42d8=s.brandRotation*Math.PI/180;
const _520c=(Math.abs(Math.cos(_42d8))*_cbf6+Math.abs(Math.sin(_42d8))*_0527)/2;
const _e8b6=(Math.abs(Math.sin(_42d8))*_cbf6+Math.abs(Math.cos(_42d8))*_0527)/2;
const _03fe=Math.min(W,H)*.025;
const minX=Math.min(W/2,_03fe+_520c),maxX=Math.max(minX,W-minX);
const minY=Math.min(H/2,_03fe+_e8b6),maxY=Math.max(minY,H-minY);
const _1f84={
'top-left':[0,0],'top-center':[.5,0],'top-right':[1,0],center:[.5,.5],
'bottom-left':[0,1],'bottom-center':[.5,1],'bottom-right':[1,1]
};
const[fx,fy]=_1f84[s.brandPosition]||[s.brandX/100,s.brandY/100];
const _00a6=maxX-minX,_c2d1=maxY-minY;
if(s.brandMotion!=='bounce')return{x:minX+_00a6*fx,y:minY+_c2d1*fy};
const v=Math.min(W,H)*(s.brandSpeed/100);
return{x:minX+_97eb(t,_00a6*fx,_00a6,v*.87),
y:minY+_97eb(t,_c2d1*fy,_c2d1,v*.61)};
}
function _97b7(ctx,s,t,W,H){
if(!s.brandEnabled)return;
const _8aad=s.brandKind==='image'?obterImagem(s.brandImage):null;
const texto=s.brandKind==='text'?s.brandText.trim():'';
if(!_8aad&&!texto)return;
const B=Math.min(W,H),maxL=Math.min(W*.65,B*s.brandSize/100*2.5);
ctx.save();
ctx.globalAlpha=clamp(s.brandOpacity/100,.05,1);
ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=B*.007;
ctx.shadowOffsetY=B*.002;
let _6f4b,_90c3;
if(_8aad){
const fator=Math.min(maxL/_8aad.naturalWidth,B*.32/_8aad.naturalHeight);
_6f4b=_8aad.naturalWidth*fator;_90c3=_8aad.naturalHeight*fator;
}else{
const _f06b=Math.max(9,B*Math.max(.017,s.brandSize/100*.23));
font(ctx,_f06b,s,700);
_6f4b=Math.min(maxL,ctx.measureText(texto).width);_90c3=_f06b*1.35;
}
const _36a6=_7187(s,W,H,t,_6f4b,_90c3);
ctx.translate(_36a6.x,_36a6.y);
ctx.rotate(s.brandRotation*Math.PI/180);
if(_8aad)ctx.drawImage(_8aad,-_6f4b/2,-_90c3/2,_6f4b,_90c3);
else{ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=s.brandColor;
ctx.fillText(ajustarTexto(ctx,texto,_6f4b),0,0,_6f4b);
}
ctx.restore();
}
function desenharQuadro(_f8e2,m,t,{transparent = false,guias = false,resolucaoReferencia = false,somenteGrafico = false,otimizarExportacao = false}={}){
if(m.sequencia)return _c1e0(_f8e2,m,t,{transparent,guias,resolucaoReferencia,otimizarExportacao});
const s = _6d3e.has(m.s.layout)?{...m.s,mostrarTotal:false,showYear:false,showLeader:false}: m.s,ctx = _f8e2.getContext('2d',{alpha: true});
const _9e90 = resolucaoReferencia ? s.width : _f8e2.width;
const _6226 = resolucaoReferencia ? s.height : _f8e2.height;
const _8d14=m.legendasSRT ||(m.legendasSRT=interpretarLegendas(s.legendasSRT || ''));
let fixa = otimizarExportacao ? m.composicaoExportacao : null;
if(otimizarExportacao &&(!fixa || fixa.largura !== _9e90 || fixa.altura !== _6226)){
const geometria = _cbff(s,_9e90,_6226,_8d14.length > 0);
fixa = m.composicaoExportacao ={largura:_9e90,altura:_6226,geometria,composicao:quantidadeComposicao(m.p,geometria)};
}
const _227b=fixa ? fixa.geometria : _cbff(s,_9e90,_6226,_8d14.length>0);
const{area,faixa,W,H,B,pad,iw,titleSz,subSz,footerH}=_227b;
ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = 'high';
ctx.clearRect(0,0,_f8e2.width,_f8e2.height);
desenharFundo(ctx,s,_f8e2.width,_f8e2.height,transparent);
ctx.save();
ctx.scale(_f8e2.width / _9e90,_f8e2.height / _6226);
ctx.translate(area.x,area.y);
ctx.beginPath();ctx.rect(0,0,W,H+faixa);ctx.clip();
ctx.textBaseline = 'middle';
const align=s.titleAlign,_10df=align==='center'?W/2:align==='right'?W-pad:pad;
const _f685=fixa ? fixa.composicao : quantidadeComposicao(m.p,_227b);
const f=calcularQuadro(m,t,_f685.visiveis,otimizarExportacao);
f.composicao=_f685;
f.tempoVideo=t;
if(!somenteGrafico)_4462(ctx,m,t,f,W,H,pad);
let y = pad;
if(s.title){
font(ctx,titleSz,s,750);
ctx.fillStyle = s.fg;
const _4c78 = s.tituloDuasLinhas && ctx.measureText(s.title).width > iw;
const _0ffb = titleSz *(_4c78 ? 2.4 : 1.25);
desenharTexto(ctx,s.title,_10df,y + _0ffb / 2,iw,align,_4c78 ? 'quebrar' : 'reduzir',s.fonteMinima,_0ffb);
y += _0ffb;
}
if(s.subtitle){
font(ctx,subSz,s,500);
ctx.fillStyle = s.muted;
desenharTexto(ctx,s.subtitle,_10df,y + subSz * .55,iw,align);
y += subSz * 1.45;
}
if(s.gancho && t < s.duracaoGancho){
font(ctx,B * .031,s,750);
ctx.fillStyle = s.accent;
desenharTexto(ctx,s.gancho,_10df,y + B * .019,iw,align);
}
if(s.gancho)y += B * .046;
if(s.mostrarTotal && !["\x65sc\x61la-obje\x74os","duel\x6f\x2dsequ\x65ncial"].includes(s.layout)){
const _eb7e =['linhas','area','rosca',"em\x70ilh\x61\x64as",'bolhas',"com\x70ar\x61tivo","indic\x61\x64ore\x73","cr\x6fnol\x6f\x67ia"].includes(s.layout);
const _2ff9 = s.escopoTotal === 'visiveis' ?(f.cameraColunas ? f.cameraColunas.indicesVisiveis : _eb7e ? m.seriesHistoricas.slice(0,f.n).map(r=>r.index): f.order.slice(0,f.n)): m.data.map((_,i)=> i);
const _a946 = _2ff9.map(i =>{
const dados = m.data[i].values;
const a = dados[f.j],b = dados[f.j + 1];
if(s.layout === "c\x72onol\x6f\x67ia")return dados[f.j +(f.q >= 1 && m.n > 1 ? 1 : 0)];
if(m.n === 1 || f.f === 0)return a;
if(f.f === 1)return b;
return a == null || b == null ? null : mix(a,b,f.f);
});
const _9e48 = _a946.filter(v => v != null);
const _da3b = _9e48.length !== _a946.length;
const total = _9e48.length ? formatarValor(_9e48.reduce((a,b)=> a+b,0),s,true,true): _31b7('Sem dados',s.idiomaNumeros);
font(ctx,B * .033,s,700,'valor');ctx.fillStyle = s.accent;
const _8d00 = m.tetoTotal;
const _1899 =(s.rotuloTotal || _31b7('Total',s.idiomaNumeros))+ ': ';
const _19b3 =(s.escopoTotal === 'visiveis' ? _31b7(' (seleção)',s.idiomaNumeros): '')+(_da3b ? _31b7(' · parcial',s.idiomaNumeros): '')+(s.layout !== "cr\x6fn\x6flog\x69a" && f.f > 0 && f.f < 1 ? _31b7(' · transição',s.idiomaNumeros): '');
const _9bbc =(s.escopoTotal === 'visiveis' ? _31b7(' (seleção)',s.idiomaNumeros): '')+ _31b7(' · parcial',s.idiomaNumeros)+(s.layout !== "c\x72\x6fnologia" ? _31b7(' · transição',s.idiomaNumeros): '');
const _318a =()=>[ctx.measureText(_1899).width,Math.max(larguraValores(ctx,s,_8d00),ctx.measureText(_31b7('Sem dados',s.idiomaNumeros)).width),ctx.measureText(_9bbc).width];
const _85bd = _318a().reduce((a,b)=>a+b,0);
font(ctx,Math.min(B * .033,B * .033 * iw / Math.max(1,_85bd)),s,700,'valor');
const[larguraRotulo,larguraTotal,larguraLegenda]= _318a();
const _1cdb = align === 'center' ? W / 2 -(larguraRotulo+larguraTotal+larguraLegenda)/2 : align === 'right' ? W-pad-larguraRotulo-larguraTotal-larguraLegenda : pad;
desenharTexto(ctx,_1899,_1cdb,y+B*.022,larguraRotulo+.01);
desenharTexto(ctx,total,_1cdb+larguraRotulo+larguraTotal,y+B*.022,larguraTotal+.01,'right','reduzir',s.fonteMinima,0,larguraTotal+.01);
desenharTexto(ctx,_19b3,_1cdb+larguraRotulo+larguraTotal,y+B*.022,larguraLegenda+.01);
y += B * .052;
}
y += B * .025;
if(s.mostrarEixo && s.showGrid && s.layout === "\x68ori\x7a\x6fntal")y += B * .023;
const bottom = Math.max(y + 1,H - pad - footerH),chartH = bottom - y,slot = chartH / Math.max(1,f.n),lh = Math.min(B * s.labelSize / 100,slot * .52),vh = Math.min(B * s.valueSize / 100,slot * .53);
if(!["\x68\x6frizontal",'vertical','list'].includes(s.layout))
desenharGrafico(ctx,s,f,m,{W,H,B,pad,iw,y,bottom,chartH});
else if(s.layout === 'vertical')
desenharVertical(ctx,s,f,{
W,
H,
B,
pad,
iw,
y,
bottom,
chartH,
maximoProjeto: m.max
});
else
desenharHorizontal(ctx,s,f,{
W,
H,
B,
pad,
iw,
y,
bottom,
chartH,
slot,
lh,
vh,
nomes: m.data.map(r => r.name),
maximoProjeto: m.max
});
if(somenteGrafico){
ctx.clearRect(0,0,W,y);ctx.clearRect(0,bottom,W,H+faixa-bottom);ctx.restore();return;
}
_418c(ctx,m,t,{pad,iw,y,chartH,B});
const _21cb = H - pad -(s.showProgress ? B * .018 : 0),_6148 = Math.min(B * s.yearSize / 100,Math.max(1,footerH - B * .022)* .87);
if(s.showYear){
font(ctx,_6148,s,800,'valor');
const chave = ctx.font;
if(!m.largurasPeriodo)m.largurasPeriodo = new Map();
if(!m.largurasPeriodo.has(chave))m.largurasPeriodo.set(chave,Math.max(1,...m.p.periods.map(p=>medirTextoNumerico(ctx,p))));
const _6bd2 = Math.min(_6148,Math.max(_6148*s.fonteMinima/100,_6148*iw*.52/m.largurasPeriodo.get(chave)*.99));
font(ctx,_6bd2,s,800,'valor');
ctx.fillStyle = s.accent;
desenharTexto(ctx,s.layout === "esc\x61la-o\x62jeto\x73" && s.evoluirComparacao ? m.p.periods[f.j +(f.q >= 1 ? 1 : 0)]:["\x65scala-objet\x6fs","d\x75e\x6co-seque\x6ecial"].includes(s.layout)? m.p.periods[0]: f.label,W - pad,_21cb - _6148 * .48,iw * .52,'right',"re\x74i\x63encia\x73",s.fonteMinima);
}
const _42d4 = s.showYear ? iw * .46 : iw;
let lines =[];
const _986c = s.showLeader &&["\x68or\x69zo\x6etal",'vertical','list','linhas','rosca'].includes(s.layout);
if(_986c){
lines.push(f.order.length ? frase('Líder: ','Leader: ','Líder: ',s.idiomaNumeros)+ m.data[f.order[0]].name : '');
}
if(s.showSource && s.source)
lines.push(s.source);
if(s.watermark)
lines.push(s.watermark);
const _8546 = Math.min(B * .022,Math.max(1,footerH - B * .024)/(Math.max(1,lines.length)* 1.4));
for(let i = 0;i < lines.length;i++){
font(ctx,_8546,s,i === 0 && _986c ? 650 : 400);
ctx.fillStyle = i === 0 && _986c ? s.fg : s.muted;
desenharTexto(ctx,lines[i],pad,_21cb -(lines.length - i - .5)* _8546 * 1.25,_42d4);
}
if(s.showProgress){
ctx.fillStyle = s.gridColor;
ctx.globalAlpha = .45;
rr(ctx,pad,H - pad - B * .006,iw,B * .006,B * .003);
ctx.globalAlpha = 1;
ctx.fillStyle = s.accent;
rr(ctx,pad,H - pad - B * .006,iw * clamp(t / s.duration,0,1),B * .006,B * .003);
}
if(faixa){
const ativa=_8d14.find(l=>t>=l.inicio&&t<l.fim);
if(ativa){
const _cd49=Math.min(faixa*.29,B*.037),_231c=faixa*.83;
ctx.fillStyle='#101018';ctx.globalAlpha=.92;rr(ctx,pad,H+faixa*.07,iw,_231c,faixa*.08);ctx.globalAlpha=1;
font(ctx,_cd49,s,600);ctx.fillStyle='#ffffff';
desenharTexto(ctx,ativa.texto,W/2,H+faixa*.485,iw*.94,'center','quebrar',65,_231c*.93);
}
}
_97b7(ctx,s,t,W,H);
ctx.restore();
if(guias && s.exibirGuiasSeguranca && s.zonaSegura !== 'nenhuma'){
ctx.save();
ctx.strokeStyle = '#ffffff';ctx.lineWidth = Math.max(1,Math.min(_f8e2.width,_f8e2.height)* .002);
ctx.setLineDash([ctx.lineWidth * 4,ctx.lineWidth * 3]);
const _2928 = calcularAreaSegura(s,_f8e2.width,_f8e2.height);
ctx.strokeRect(_2928.x + ctx.lineWidth,_2928.y + ctx.lineWidth,_2928.largura - 2 * ctx.lineWidth,_2928.altura - 2 * ctx.lineWidth);
ctx.restore();
}
ctx.textAlign = 'left';
return f;
}
function _b829(ctx,s,texto,x,y,_d4b5,_6e37,_1c72,barra){
const{esquerda,topo,largura: larguraBarra,altura,cor}= barra;
const _3f7f = Math.min(_d4b5,medirTextoNumerico(ctx,texto));
const _1b56 = _6e37 === 'right' ? x : _6e37 === 'center' ? x + _1c72/2 : x + _1c72;
const _93c7 = _1b56 - _3f7f;
const fonte = Number(/([0-9.]+)px/.exec(ctx.font)?.[1])|| 16;
const alto = y - fonte*.55,baixo = y + fonte*.55;
const _56fa = esquerda + larguraBarra,_2bf7 = topo + altura;
const cruza = larguraBarra>0 && altura>0 && _1b56>esquerda && _93c7<_56fa && baixo>topo && alto<_2bf7;
const _d47e = cruza && _93c7>=esquerda && _1b56<=_56fa && alto>=topo && baixo<=_2bf7;
let tinta=s.fg,_ee5f=false;
if(cruza){
const _2ed9=barra.participante && _165f(barra.participante,s);
const eixo=barra.vertical ?[1-(baixo-topo)/altura,1-(alto-topo)/altura]:[(_93c7-esquerda)/larguraBarra,(_1b56-esquerda)/larguraBarra];
const _3b24=s.barOpacity/100;
const _ce74=eixo.map(t=>_62c9(s.bg,_2ed9?_62c9(cor,barra.participante.corSecundaria,clamp(t,0,1)):cor,_3b24));
if(!_d47e)_ce74.push(s.bg,s.bg2);
const _aab8=c=>Math.min(..._ce74.map(a=>_d339(c,a)));
const clara='#ffffff',_b62b='#111827';
tinta=_aab8(clara)>=_aab8(_b62b)?clara:_b62b;
_ee5f=_aab8(tinta)<4.5 || !_d47e;
}
ctx.save();
ctx.fillStyle=tinta;
if(_ee5f){
ctx.strokeStyle=corContraste(tinta);
ctx.lineWidth=Math.max(.7,fonte*.065);
ctx.lineJoin='round';
}
desenharTexto(ctx,texto,x,y,_d4b5,_6e37,'reduzir',s.fonteMinima,0,_1c72,_ee5f);
ctx.restore();
}
function _224c(_45e9,_54b3,_f929){
const _0fa8 = clamp(_f929,.01,1);
let _5946 = _0fa8;
for(const outra of _54b3.entries){
if(outra === _45e9 || outra.opacidade <= .05 || outra.pos >= _54b3.n + .35)continue;
_5946 = Math.min(_5946,Math.abs(_45e9.pos - outra.pos));
}
return 1 - .45 * _84ab(clamp(1 - _5946 / _0fa8,0,1));
}
function desenharHorizontal(ctx,s,f,g){
const{W,B,pad,iw,y,bottom,slot,lh,vh}= g;
const list = s.layout === 'list',_2f3a = s.namePosition !== 'inside',rankW = s.showRank ? Math.min(B * .054,iw * .085): 0,logo = Math.min(slot * .76,B * .065)* s.logoSize / 100,logoW = s.showLogos ? Math.min(logo,slot * .86)+ B * .012 : 0;
font(ctx,lh,s,650);
const _fdce = Math.max(0,...g.nomes.map(nome => ctx.measureText(nome).width));
const _b130 = s.mostrarNomes ? iw * Math.max(s.larguraNomes / 100,s.namePosition === "\x61u\x74omati\x63o" ? Math.min(.55,_fdce / iw * s.fonteMinima / 100): 0): 0;
font(ctx,vh,s,700,'valor');
const _a03d = B * .012;
const _cbcd = s.showValues ? larguraValores(ctx,s,g.maximoProjeto): 0;
const _dbe9 = s.showValues ? Math.min(iw * .40,Math.max(iw * .12,_cbcd + _a03d * 2)): _a03d;
const _4323 = s.showValues ? font(ctx,vh,s,700,'valor',{largura:Math.max(1,_dbe9-_a03d*2),maximo:g.maximoProjeto}): vh;
const _46d3 = Math.max(0,Math.min(_b130,iw - rankW - logoW - _dbe9 - iw * .15 - B * .012));
const bx = pad + rankW + logoW +(list ? 0 : _46d3 + _a03d),bw = Math.max(1,W - pad - _dbe9 - bx),bh = Math.max(1,slot * s.barHeight / 100 * .92);
if(s.showGrid && !list){
ctx.save();
ctx.strokeStyle = s.gridColor;
ctx.globalAlpha = .24;
ctx.lineWidth = Math.max(1,B * .001);
for(let k = 0;k <= 4;k++){
const x = bx + bw * k / 4;
ctx.beginPath();
ctx.moveTo(x,y);
ctx.lineTo(x,bottom);
ctx.stroke();
if(s.mostrarEixo){
ctx.globalAlpha = .8;
font(ctx,Math.min(lh * .68,B * .017),s);
ctx.fillStyle = s.muted;
desenharTexto(ctx,formatarValor(f.max * k / 4,s,false),x,y - lh * .65,bw / 5,k === 0 ? 'left' : k === 4 ? 'right' : 'center');
ctx.globalAlpha = .24;
}
}
ctx.restore();
}
ctx.save();
ctx.beginPath();
ctx.rect(pad,y,W - pad * 2,bottom - y);
ctx.clip();
const _1107 = Math.max(bh,s.showLogos ? Math.min(logo,slot * .86): 0,
s.mostrarNomes ? lh * 1.5 : 0,s.showValues ? _4323 * 1.3 : 0,
s.showRank ? Math.min(lh * s.tamanhoPosicao / 100,slot * .70): 0)/ slot;
for(const r of f.entries){
const _b8fe=_735e(s,f,r.rank,f.n);
if(_b8fe<=0)continue;
let cy = y +(r.pos + .5)* slot,alpha = clamp((f.n + .35 - r.pos)/ .6,0,1)* r.opacidade * _b8fe * _224c(r,f,_1107);
ctx.save();
if(_b8fe<1){ctx.beginPath();ctx.rect(pad,cy-slot/2,iw,slot);ctx.clip();cy+=slot*.055*(1-_b8fe);}
ctx.globalAlpha = alpha;
const _9df5 = Math.max(0,Math.min(bw,bw * r.v / f.max));
const barX = list ? pad + rankW + logoW : bx,barW = list ? W - pad - barX : _9df5;
const top = cy - bh / 2;
if(list){
ctx.fillStyle = s.gridColor;
ctx.globalAlpha = alpha * .14;
rr(ctx,pad,top,iw,bh,bh * .18);
ctx.globalAlpha = alpha;
ctx.fillStyle = r.color;
_e45a(ctx,r,s,pad,top,Math.max(2,B*.005),bh,bh*.1,true);
const _28b7 = Math.max(1,barW - _dbe9 - B * .02);
ctx.globalAlpha = alpha * .8;
if(s.mostrarMedidor)_e45a(ctx,r,s,barX,cy + bh * .27,_28b7 * r.v / f.max > _28b7 ? _28b7 : _28b7 * r.v / f.max,Math.max(2,bh * .055),bh * .05);
ctx.globalAlpha = alpha;
}
else{
ctx.fillStyle = r.color;
ctx.globalAlpha = alpha * s.barOpacity / 100;
_e45a(ctx,r,s,bx,top,_9df5,bh,bh*s.roundness/200);
ctx.globalAlpha = alpha;
}
if(s.showLeader&&r.rank===0&&_9b6f(s).efeitos){ctx.globalAlpha=alpha*.65;ctx.fillStyle=s.accent;rr(ctx,pad,top,Math.max(1,B*.003),bh,B*.002);ctx.globalAlpha=alpha;}
ctx.globalAlpha = alpha;
if(alpha<=0){ctx.restore();continue;}
if(s.showRank){
ctx.fillStyle = r.rank === 0 && s.showLeader ? s.accent : s.muted;
font(ctx,Math.min(lh * s.tamanhoPosicao / 100,slot*.70),s,700,'valor');
desenharTexto(ctx,s.prefixoPosicao + String(r.rank + 1).padStart(s.zerosPosicao ? 2 : 1,'0'),pad + rankW * .45,cy,rankW * .95,'center');
}
if(s.showLogos){
let z = Math.min(logo,slot * .86);
desenharLogo(ctx,r,pad + rankW,cy - z / 2,z,s);
}
font(ctx,lh,s,650);
ctx.fillStyle = s.fg;
const nx = pad + rankW + logoW;
const _1058 = list ? Math.max(1,barW - _dbe9 - _a03d * 2): _46d3;
if(s.mostrarNomes){
const _e7ea = Math.min(_1058,ctx.measureText(r.name).width);
const _9ec0 = s.showValues &&['inside',"a\x75\x74omatic\x6f"].includes(s.valuePosition)? _dbe9 : 0;
const _663d = Math.max(_e7ea,_1058)+ _9ec0 + _a03d * 3;
const _a7a0 = !_2f3a && !list ? _84ab(clamp((_9df5 - _663d)/ Math.max(1,B * .07),0,1)): 0;
if(_a7a0 < 1){
ctx.globalAlpha = alpha *(1 - _a7a0);
desenharTexto(ctx,r.name,nx,cy,_1058,'left',s.ajustarRotulos,s.fonteMinima,slot * .95);
}
if(_a7a0 > 0){
ctx.globalAlpha = alpha * _a7a0;
ctx.fillStyle = s.barOpacity >= 75 ? _4ca7(ctx,r,s,bx,top,_9df5,bh): s.fg;
desenharTexto(ctx,r.name,bx + _a03d,cy,_1058,'left',s.ajustarRotulos,s.fonteMinima,slot * .95);
}
ctx.globalAlpha = alpha;
}
if(s.showValues){
font(ctx,_4323,s,700,'valor');
const value = formatarValor(r.v,s,true,true);
const _6369 = Math.max(1,_dbe9 - _a03d * 2);
const fora = list || s.valuePosition === 'fixed' ? W - pad - _a03d - _6369 : bx + _9df5 + _a03d;
const _b202 = _6369 + _a03d * 2;
const _bb3d = !list &&['inside',"auto\x6da\x74ico"].includes(s.valuePosition)
? _84ab(clamp((_9df5 - _b202)/ Math.max(1,B *(s.valuePosition === "aut\x6fm\x61ti\x63o" ? .12 : .055)),0,1)): 0;
const _2d1f = bx + _9df5 - _a03d - _6369;
const vx = mix(fora,_2d1f,_bb3d);
const x = vx + _6369;
if(list){
ctx.fillStyle = s.fg;
desenharTexto(ctx,value,x,cy,_6369,'right','reduzir',s.fonteMinima,0,_6369);
}else{
_b829(ctx,s,value,x,cy,_6369,'right',_6369,{
esquerda: bx,topo: top,largura: _9df5,altura: bh,
raio: bh * s.roundness / 200,cor: r.color,participante:r
});
}
}
ctx.restore();
}
ctx.restore();
}
function desenharVertical(ctx,s,f,g){
const{W,B,pad,iw,y,bottom,chartH}= g;
const slot = iw / Math.max(1,f.n),label = Math.min(B * s.labelSize / 100,slot * .19,chartH * .075);
const _12b7 = s.showLogos && s.posicaoImagemColuna !== 'padrao';
const _7c1c = _12b7 &&['esquerda','direita'].includes(s.posicaoImagemColuna);
const acima = _12b7 && s.posicaoImagemColuna === 'acima';
const _9ac7 = _12b7 && s.posicaoImagemColuna === 'abaixo';
const _b62e = _7c1c ? slot*.91*s.larguraImagemColuna/100 : slot*.91;
const _81bd = _7c1c ? slot*.91-_b62e-slot*.035 : slot;
const _39d7 = _7c1c ?(_b62e+slot*.035)/2*(s.posicaoImagemColuna==='esquerda'?1:-1): 0;
const _4487 = _7c1c && s.valuePosition!=='fixed' ? _81bd*.94 : slot*.94;
const _9113 = Math.min(B * s.valueSize / 100,slot * .20,chartH * .07);
font(ctx,_9113,s,700,'valor');
const value = s.showValues ? font(ctx,_9113,s,700,'valor',{largura:_4487,maximo:g.maximoProjeto}): _9113;
const logo = s.showLogos && !_12b7 ? Math.min(slot * .55,chartH * .13,B * .07)* s.logoSize / 100 : 0;
const _f968 =(acima || _9ac7)? chartH*.38*s.tamanhoImagemColuna/100 : 0;
const foot =(s.mostrarNomes ? label * 2.5 : 0)+(s.showRank ? label * 1.2 : 0)+
(s.showLogos && !_12b7 ? Math.min(logo,slot * .7)+ label * .35 : _9ac7 ? _f968+label*.35 : 0)+ label * .8;
const _2891 = acima ? _f968+label*.35 : 0;
const base = bottom - foot,top = y + value * 1.5 + _2891,range = Math.max(1,base - top),barW = _81bd * s.barHeight / 100 * .85;
const _16e1 = _7c1c ? range*s.tamanhoImagemColuna/100 : 0;
if(s.showGrid){
ctx.save();
ctx.strokeStyle = s.gridColor;
ctx.globalAlpha = .25;
ctx.lineWidth = Math.max(1,B * .001);
for(let k = 0;k <= 4;k++){
let yy = base - range * k / 4;
ctx.beginPath();
ctx.moveTo(pad,yy);
ctx.lineTo(W - pad,yy);
ctx.stroke();
}
ctx.restore();
}
ctx.save();
ctx.beginPath();
ctx.rect(pad,y,iw,bottom - y);
ctx.clip();
const _2cc6 = Math.max(barW / slot,s.mostrarNomes ? .96 : 0,
s.showValues ? .94 : 0,s.showLogos ? _12b7 ? .96 : Math.min(logo,slot * .7)/ slot : 0,
s.showRank ? .95 : 0);
for(const r of f.entries){
const _1ac7=_735e(s,f,r.rank,f.n);
if(_1ac7<=0)continue;
const _3bca=pad+(r.pos+.5-(f.cameraColunas?.deslocamento||0))*slot,x=_3bca+slot*.055*(1-_1ac7),bh = range * clamp(r.v / f.max,0,1);
let alpha = f.cameraColunas ? r.opacidade : clamp((f.n + .35 - r.pos)/ .6,0,1)* r.opacidade * _1ac7 * _224c(r,f,_2cc6);
ctx.save();
if(_1ac7<1){ctx.beginPath();ctx.rect(_3bca-slot/2,y,slot,bottom-y);ctx.clip();}
const _b6e8 = x+_39d7;
ctx.globalAlpha = alpha * s.barOpacity / 100;
ctx.fillStyle = r.color;
_e45a(ctx,r,s,_b6e8-barW/2,base-bh,barW,bh,barW*s.roundness/200,true);
ctx.globalAlpha = alpha;
if(alpha<=0){ctx.restore();continue;}
if(s.showValues){
font(ctx,value,s,700,'valor');
const texto = formatarValor(r.v,s,true,true);
const _b566 = Math.min(_4487,larguraValores(ctx,s,g.maximoProjeto));
const _eb25 = value * 2.6 +(s.mostrarNomes && s.namePosition === 'inside' ? label * 2.6 : 0);
const _3ec4 =['inside',"\x61u\x74omat\x69co"].includes(s.valuePosition)&& _b566 <= barW * .92
? _84ab(clamp((bh - _eb25)/ Math.max(1,value *(s.valuePosition === "autom\x61t\x69\x63o" ? 3 : 1.5)),0,1)): 0;
let yy = mix(base - bh - value * .7,base - bh + value,_3ec4);
if(s.valuePosition === 'fixed')yy = y + _2891 + value * .55;
_b829(ctx,s,texto,s.valuePosition === 'fixed' ? x : _b6e8,yy,_4487,'center',_b566,{
esquerda: _b6e8 - barW / 2,topo: base - bh,largura: barW,altura: bh,
raio: barW * s.roundness / 200,cor: r.color,participante:r,vertical:true
});
}
let yy = base + label * .4;
if(_12b7){
const _e269 = s.alinhamentoImagemColuna;
const _d460 = _e269==='base'?1:_e269==='topo'?0:.5;
ctx.globalAlpha = alpha*s.opacidadeImagemColuna/100;
if(_7c1c){
const xi = s.posicaoImagemColuna==='esquerda' ? x-slot*.455 : x+slot*.455-_b62e;
desenharLogo(ctx,r,xi,top+(range-_16e1)*_d460,_b62e,s,_16e1,_e269);
}else{
desenharLogo(ctx,r,x-_b62e/2,acima?y:yy,_b62e,s,_f968,acima?'base':'topo');
if(_9ac7)yy += _f968+label*.35;
}
ctx.globalAlpha=alpha;
}else if(s.showLogos){
const z = Math.min(logo,slot * .7);
desenharLogo(ctx,r,x - z / 2,yy,z,s);
yy += z + label * .35;
}
if(s.mostrarNomes){
font(ctx,label,s,650);
const _e149 = s.namePosition === 'inside' && ctx.measureText(r.name).width <= barW * .92
? _84ab(clamp((bh - label * 2.6 -(s.showValues ? value * 2.6 : 0))/ Math.max(1,label * 2),0,1)): 0;
ctx.globalAlpha = alpha *(1 - _e149);ctx.fillStyle = s.fg;
desenharTexto(ctx,r.name,x,yy + label,slot * .96,'center',s.ajustarRotulos,s.fonteMinima,label * 2.4);
if(_e149 > 0){
ctx.globalAlpha = alpha * _e149;
ctx.fillStyle = s.barOpacity >= 75 ? _4ca7(ctx,r,s,_b6e8-barW/2,base-bh,barW,bh,true): s.fg;
desenharTexto(ctx,r.name,_b6e8,base - label,barW * .92,'center',s.ajustarRotulos,s.fonteMinima);
}
ctx.globalAlpha = alpha;
yy += label * 2.3;
}
if(s.showRank){
font(ctx,Math.min(label * s.tamanhoPosicao / 100,label * 1.2),s,650,'valor');
ctx.fillStyle = r.rank === 0 && s.showLeader ? s.accent : s.muted;
desenharTexto(ctx,s.prefixoPosicao + String(r.rank + 1).padStart(s.zerosPosicao ? 2 : 1,'0'),x,yy + label * .55,slot * .95,'center');
}
ctx.restore();
}
ctx.restore();
}
const _2224 = new Set(["\x72anki\x6eg-camer\x61","\x72eve\x6cac\x61o",'corrida',"escala-a\x63umul\x61tiv\x61","r\x61rid\x61des","dis\x74an\x63ias",'altitude',"pr\x6ff\x75ndid\x61de",'mosaico','piramide',"pilha\x2dobj\x65t\x6fs"]);
const _6d3e = new Set([..._2224,"\x65v\x6flucao-visu\x61l","due\x6co-atr\x69but\x6fs",'radar',"\x61ntes-depoi\x73","dis\x70er\x73a\x6f","mapa","c\x61len\x64a\x72io","quiz","camp\x65o\x6e\x61to","sankey","contadores-\x73imu\x6ctaneo\x73","c\x72e\x73cimen\x74o"]);
/*! @license Natural Earth 1:110m — public domain / domínio público.
 * Recorte simplificado da base local naturalearth_lowres.
 * https://www.naturalearthdata.com/about/terms-of-use/ */
const _24cb =[
["FJI","Fiji",[[[[180.0,-16.07],[180.0,-16.56],[178.73,-17.01],[178.6,-16.64],[180.0,-16.07]]],[[[177.67,-17.38],[178.37,-17.34],[178.72,-17.63],[178.55,-18.15],[177.38,-18.16],[177.29,-17.72],[177.67,-17.38]]],[[[-179.79,-16.02],[-179.92,-16.5],[-180.0,-16.56],[-180.0,-16.07],[-179.79,-16.02]]]]],
["TZA","Tanzania",[[[[33.9,-0.95],[37.7,-3.1],[37.77,-3.68],[39.2,-4.68],[38.74,-5.91],[38.8,-6.48],[39.44,-6.84],[39.19,-8.49],[39.95,-10.1],[40.32,-10.32],[39.52,-10.9],[36.51,-11.72],[34.56,-11.52],[34.28,-10.16],[33.74,-9.42],[30.74,-8.34],[30.2,-7.08],[29.62,-6.52],[29.34,-4.5],[29.75,-4.45],[30.75,-3.36],[30.47,-2.41],[30.76,-2.29],[30.82,-1.7],[30.42,-1.13],[33.9,-0.95]]]]],
["ESH","W. Sahara",[[[[-8.67,27.66],[-8.69,25.88],[-11.97,25.93],[-11.94,23.37],[-12.87,23.28],[-13.12,22.77],[-12.93,21.33],[-16.85,21.33],[-17.06,21.0],[-17.02,21.42],[-14.75,21.5],[-14.22,22.31],[-13.89,23.69],[-12.5,24.77],[-12.03,26.03],[-11.72,26.1],[-11.39,26.88],[-8.79,27.12],[-8.67,27.66]]]]],
["CAN","Canada",[[[[-122.84,49.0],[-125.62,50.42],[-127.44,50.83],[-127.99,51.72],[-127.85,52.33],[-129.13,52.76],[-129.31,53.56],[-130.51,54.29],[-130.54,54.8],[-129.98,55.29],[-130.01,55.92],[-131.71,56.55],[-133.36,58.41],[-135.48,59.79],[-137.45,58.91],[-139.04,60.0],[-141.0,60.31],[-140.99,69.71],[-136.5,68.9],[-134.41,69.63],[-132.93,69.51],[-129.79,70.19],[-129.11,69.78],[-128.36,70.01],[-128.14,70.48],[-125.76,69.48],[-124.42,70.16],[-124.29,69.4],[-122.68,69.86],[-121.47,69.8],[-117.6,69.01],[-115.25,68.91],[-113.9,68.4],[-115.3,67.9],[-113.5,67.69],[-109.95,67.98],[-108.88,67.38],[-107.79,67.89],[-108.81,68.31],[-108.17,68.65],[-106.15,68.8],[-104.34,68.02],[-103.22,68.1],[-101.45,67.65],[-98.44,67.78],[-98.56,68.4],[-97.67,68.58],[-96.12,68.24],[-96.13,67.29],[-95.49,68.09],[-94.69,68.06],[-94.23,69.07],[-96.47,70.09],[-96.39,71.19],[-95.21,71.92],[-92.88,71.32],[-91.52,70.19],[-92.41,69.7],[-90.55,69.5],[-90.55,68.47],[-89.22,69.26],[-88.02,68.62],[-88.32,67.87],[-87.35,67.2],[-85.58,68.78],[-85.52,69.88],[-82.62,69.66],[-81.28,69.16],[-81.22,68.67],[-81.96,68.13],[-81.26,67.6],[-81.39,67.11],[-83.34,66.41],[-84.74,66.26],[-85.77,66.56],[-87.32,64.78],[-88.48,64.1],[-89.91,64.03],[-90.7,63.61],[-90.77,62.96],[-91.93,62.84],[-94.24,60.9],[-94.63,60.11],[-94.68,58.95],[-93.22,58.78],[-92.3,57.09],[-90.9,57.28],[-89.04,56.85],[-85.01,55.3],[-82.27,55.15],[-82.44,54.28],[-82.13,53.28],[-81.4,52.16],[-79.91,51.21],[-79.14,51.53],[-78.6,52.56],[-79.12,54.14],[-79.83,54.67],[-78.23,55.14],[-77.1,55.84],[-76.54,56.53],[-76.62,57.2],[-77.3,58.05],[-78.52,58.8],[-77.34,59.85],[-78.11,62.32],[-77.41,62.55],[-74.67,62.18],[-73.84,62.44],[-71.68,61.53],[-71.37,61.14],[-69.59,61.06],[-69.29,58.96],[-68.37,58.8],[-67.65,58.21],[-66.2,58.77],[-64.58,60.34],[-61.4,56.97],[-61.8,56.34],[-59.57,55.2],[-57.33,54.63],[-56.94,53.78],[-56.16,53.65],[-55.76,53.27],[-55.68,52.15],[-57.13,51.42],[-58.77,51.06],[-60.03,50.24],[-66.4,50.23],[-67.24,49.51],[-68.51,49.07],[-71.1,46.82],[-70.26,46.99],[-68.65,48.3],[-66.55,49.13],[-65.06,49.23],[-64.17,48.74],[-65.12,48.07],[-64.47,46.24],[-63.17,45.74],[-61.52,45.88],[-60.52,47.01],[-60.45,46.28],[-59.8,45.92],[-61.04,45.27],[-64.25,44.27],[-65.36,43.55],[-66.12,43.62],[-66.16,44.47],[-64.43,45.29],[-67.14,45.14],[-67.79,45.7],[-67.79,47.07],[-69.24,47.45],[-70.0,46.69],[-70.66,45.46],[-71.51,45.01],[-74.87,45.0],[-76.82,43.63],[-78.72,43.63],[-79.17,43.47],[-78.94,42.86],[-82.44,41.68],[-83.14,41.98],[-82.14,43.57],[-82.55,45.35],[-83.59,45.82],[-83.47,45.99],[-84.14,46.51],[-84.6,46.44],[-84.88,46.9],[-88.38,48.3],[-89.27,48.02],[-91.64,48.14],[-94.33,48.67],[-94.82,49.39],[-95.16,49.38],[-95.16,49.0],[-122.84,49.0]]],[[[-83.99,62.45],[-83.25,62.91],[-81.88,62.9],[-83.07,62.16],[-83.77,62.18],[-83.99,62.45]]],[[[-79.78,72.8],[-80.88,73.33],[-80.83,73.69],[-78.06,73.65],[-76.34,73.1],[-76.25,72.83],[-79.78,72.8]]],[[[-80.32,62.09],[-79.93,62.39],[-79.27,62.16],[-79.66,61.63],[-80.1,61.72],[-80.32,62.09]]],[[[-93.61,74.98],[-94.16,74.59],[-96.82,74.93],[-96.29,75.38],[-94.85,75.65],[-93.61,74.98]]],[[[-93.84,77.52],[-96.17,77.56],[-96.44,77.83],[-94.42,77.82],[-93.84,77.52]]],[[[-98.63,78.87],[-95.56,78.42],[-95.83,78.06],[-97.31,77.85],[-98.12,78.08],[-98.63,78.87]]],[[[-88.15,74.39],[-92.42,74.84],[-92.89,75.88],[-93.89,76.32],[-97.12,76.75],[-96.75,77.16],[-91.61,76.78],[-90.74,76.45],[-90.97,76.07],[-89.19,75.61],[-81.13,75.71],[-80.06,75.34],[-79.83,74.92],[-81.95,74.44],[-88.15,74.39]]],[[[-111.26,78.15],[-109.85,78.0],[-110.19,77.7],[-112.05,77.41],[-113.53,77.73],[-111.26,78.15]]],[[[-111.5,78.85],[-109.66,78.6],[-112.54,78.41],[-111.5,78.85]]],[[[-55.41,51.59],[-56.8,49.81],[-56.14,50.15],[-55.47,49.94],[-55.82,49.59],[-53.48,49.25],[-53.79,48.52],[-53.09,48.69],[-52.65,47.54],[-53.07,46.66],[-54.18,46.81],[-53.96,47.63],[-54.24,47.75],[-55.4,46.88],[-56.0,46.92],[-55.29,47.39],[-56.25,47.63],[-59.27,47.6],[-59.42,47.9],[-58.8,48.25],[-59.23,48.52],[-58.39,49.13],[-57.36,50.72],[-55.87,51.63],[-55.41,51.59]]],[[[-84.46,65.37],[-81.64,64.46],[-81.55,63.98],[-80.82,64.06],[-80.1,63.73],[-80.99,63.41],[-82.55,63.65],[-83.11,64.1],[-85.52,63.05],[-85.87,63.64],[-87.22,63.54],[-86.35,64.04],[-85.88,65.74],[-85.16,65.66],[-84.98,65.22],[-84.46,65.37]]],[[[-80.75,72.06],[-77.82,72.75],[-74.23,71.77],[-74.1,71.33],[-72.24,71.56],[-71.2,70.92],[-68.79,70.53],[-67.91,70.12],[-66.97,69.19],[-68.81,68.72],[-64.86,67.85],[-63.42,66.93],[-61.85,66.86],[-62.16,66.16],[-63.92,65.0],[-66.72,66.39],[-68.02,66.26],[-68.14,65.69],[-65.32,64.38],[-64.67,63.39],[-65.01,62.67],[-68.78,63.75],[-66.33,62.28],[-66.17,61.93],[-68.88,62.33],[-71.02,62.91],[-72.24,63.4],[-71.89,63.68],[-74.83,64.68],[-74.82,64.39],[-77.71,64.23],[-78.56,64.57],[-77.9,65.31],[-73.96,65.45],[-74.29,65.81],[-73.94,66.31],[-72.65,67.28],[-73.31,68.07],[-76.87,68.89],[-76.23,69.15],[-77.29,69.77],[-78.96,70.17],[-79.49,69.87],[-81.31,69.74],[-88.68,70.41],[-89.51,70.76],[-88.47,71.22],[-89.89,71.22],[-90.21,72.24],[-89.44,73.13],[-88.41,73.54],[-85.83,73.8],[-86.56,73.16],[-85.77,72.53],[-84.85,73.34],[-82.32,73.75],[-80.6,72.72],[-80.75,72.06]]],[[[-94.5,74.13],[-92.42,74.1],[-90.51,73.86],[-92.0,72.97],[-93.2,72.77],[-94.27,72.02],[-95.41,72.06],[-96.03,72.94],[-96.02,73.44],[-94.5,74.13]]],[[[-122.85,76.12],[-119.1,77.51],[-116.2,77.65],[-116.34,76.88],[-117.11,76.53],[-121.5,75.9],[-122.85,76.12]]],[[[-133.18,54.17],[-131.75,54.12],[-132.05,52.98],[-131.18,52.18],[-131.58,52.18],[-133.05,53.41],[-133.18,54.17]]],[[[-105.49,79.3],[-100.83,78.8],[-99.67,77.91],[-105.18,78.38],[-104.21,78.68],[-105.42,78.92],[-105.49,79.3]]],[[[-123.51,48.51],[-124.01,48.37],[-125.66,48.83],[-127.03,49.81],[-128.06,49.99],[-128.36,50.77],[-125.76,50.3],[-123.51,48.51]]],[[[-121.54,74.45],[-117.56,74.19],[-115.51,73.48],[-119.22,72.52],[-120.46,71.82],[-120.46,71.38],[-123.09,70.9],[-123.62,71.34],[-125.93,71.87],[-123.94,73.68],[-124.92,74.29],[-121.54,74.45]]],[[[-107.82,75.85],[-105.88,75.97],[-105.7,75.48],[-106.31,75.01],[-109.7,74.85],[-112.22,74.42],[-113.74,74.39],[-113.87,74.72],[-111.79,75.16],[-117.71,75.22],[-116.35,76.2],[-115.4,76.48],[-112.59,76.14],[-110.81,75.55],[-109.07,75.47],[-110.5,76.43],[-109.58,76.79],[-108.55,76.68],[-107.82,75.85]]],[[[-106.52,73.08],[-105.4,72.67],[-104.46,70.99],[-100.98,70.02],[-101.09,69.58],[-102.73,69.5],[-102.09,69.12],[-102.43,68.75],[-105.96,69.18],[-113.31,68.54],[-113.85,69.01],[-116.11,69.17],[-117.34,69.96],[-112.42,70.37],[-117.9,70.54],[-118.43,70.91],[-116.11,71.31],[-119.4,71.56],[-117.87,72.71],[-115.19,73.31],[-114.17,73.12],[-114.67,72.65],[-112.44,72.96],[-111.05,72.45],[-109.92,72.96],[-109.01,72.63],[-108.19,71.65],[-107.69,72.07],[-108.4,73.09],[-106.52,73.08]]],[[[-100.44,72.71],[-101.54,73.36],[-100.36,73.84],[-97.38,73.76],[-97.12,73.47],[-98.05,72.99],[-96.54,72.56],[-96.72,71.66],[-98.36,71.27],[-99.32,71.36],[-102.5,72.51],[-102.48,72.83],[-100.44,72.71]]],[[[-106.94,73.46],[-105.26,73.64],[-104.5,73.42],[-105.38,72.76],[-106.94,73.46]]],[[[-98.5,76.72],[-97.74,76.26],[-97.7,75.74],[-98.16,75.0],[-99.81,74.9],[-100.88,75.06],[-100.86,75.64],[-102.5,75.56],[-102.57,76.34],[-98.5,76.72]]],[[[-96.02,80.6],[-94.3,80.98],[-94.74,81.21],[-92.41,81.26],[-91.13,80.72],[-87.81,80.32],[-87.02,79.66],[-85.81,79.34],[-89.04,78.29],[-92.88,78.34],[-93.95,78.75],[-93.94,79.11],[-93.15,79.38],[-94.97,79.37],[-96.71,80.16],[-96.02,80.6]]],[[[-91.59,81.89],[-86.97,82.28],[-85.5,82.65],[-83.18,82.32],[-82.42,82.86],[-79.31,83.13],[-72.83,83.23],[-65.83,83.03],[-61.85,82.63],[-61.89,82.36],[-67.66,81.5],[-65.48,81.51],[-69.47,80.62],[-71.18,79.8],[-76.91,79.32],[-75.53,79.2],[-76.22,79.02],[-75.39,78.53],[-79.76,77.21],[-79.62,76.98],[-77.91,77.02],[-77.89,76.78],[-80.56,76.18],[-83.17,76.45],[-89.49,76.47],[-89.62,76.95],[-87.77,77.18],[-88.26,77.9],[-84.98,77.54],[-86.34,78.18],[-87.96,78.37],[-87.15,78.76],[-85.38,79.0],[-85.09,79.35],[-86.51,79.74],[-86.93,80.25],[-83.41,80.1],[-81.85,80.46],[-87.6,80.52],[-89.37,80.86],[-91.37,81.55],[-91.59,81.89]]],[[[-75.22,67.44],[-76.99,67.1],[-77.24,67.59],[-76.81,68.15],[-75.9,68.29],[-75.11,68.01],[-75.22,67.44]]],[[[-98.22,70.14],[-95.65,69.11],[-96.27,68.76],[-97.62,69.06],[-98.43,68.95],[-99.8,69.4],[-98.22,70.14]]],[[[-64.52,49.87],[-62.86,49.71],[-61.81,49.11],[-63.59,49.4],[-64.52,49.87]]],[[[-64.01,47.04],[-63.66,46.55],[-62.01,46.44],[-62.87,45.97],[-64.14,46.39],[-64.39,46.73],[-64.01,47.04]]]]],
["USA","United States of America",[[[[-122.84,49.0],[-95.16,49.0],[-95.16,49.38],[-94.82,49.39],[-94.33,48.67],[-91.64,48.14],[-89.27,48.02],[-88.38,48.3],[-84.88,46.9],[-84.6,46.44],[-84.14,46.51],[-83.47,45.99],[-83.59,45.82],[-82.55,45.35],[-82.14,43.57],[-83.12,42.08],[-82.69,41.68],[-78.94,42.86],[-79.17,43.47],[-78.72,43.63],[-76.82,43.63],[-74.87,45.0],[-71.51,45.01],[-70.66,45.46],[-70.0,46.69],[-69.24,47.45],[-67.79,47.07],[-67.79,45.7],[-66.96,44.81],[-70.12,43.68],[-70.81,42.87],[-70.82,42.33],[-70.49,41.81],[-70.08,41.78],[-70.19,42.15],[-69.88,41.92],[-69.97,41.64],[-73.71,40.93],[-72.24,41.12],[-71.94,40.93],[-73.95,40.75],[-74.26,40.47],[-73.96,40.43],[-74.18,39.71],[-74.91,38.94],[-75.53,39.5],[-75.06,38.4],[-75.94,37.22],[-75.72,37.94],[-76.23,38.32],[-76.35,39.15],[-76.54,38.72],[-76.33,38.08],[-76.99,38.24],[-76.3,37.92],[-76.26,36.97],[-75.97,36.9],[-75.73,35.55],[-76.36,34.81],[-77.4,34.51],[-79.06,33.49],[-81.34,31.44],[-81.31,30.04],[-80.06,26.88],[-80.38,25.21],[-81.17,25.2],[-81.71,25.87],[-82.86,27.89],[-82.65,28.55],[-83.71,29.94],[-84.1,30.09],[-85.11,29.64],[-86.4,30.4],[-89.59,30.16],[-89.22,29.29],[-89.41,29.16],[-90.88,29.15],[-91.63,29.68],[-92.5,29.55],[-93.23,29.78],[-94.69,29.48],[-97.14,27.83],[-97.38,26.69],[-97.14,25.87],[-97.53,25.84],[-99.02,26.37],[-99.52,27.54],[-100.96,29.38],[-101.66,29.78],[-102.48,29.76],[-103.11,28.97],[-103.94,29.27],[-104.46,29.57],[-105.04,30.64],[-106.51,31.75],[-108.24,31.75],[-108.24,31.34],[-111.02,31.33],[-114.81,32.53],[-114.72,32.72],[-117.13,32.54],[-117.3,33.05],[-118.52,34.03],[-120.62,34.61],[-120.74,35.16],[-121.71,36.16],[-122.51,37.78],[-123.73,38.95],[-123.87,39.77],[-124.4,40.31],[-124.21,42.0],[-124.53,42.77],[-123.9,45.52],[-124.08,46.86],[-124.69,48.18],[-124.57,48.38],[-123.12,48.04],[-122.59,47.1],[-122.34,47.36],[-122.84,49.0]]],[[[-155.86,20.27],[-154.81,19.51],[-155.69,18.92],[-156.07,19.7],[-155.86,20.27]]],[[[-156.0,20.76],[-156.41,20.57],[-156.71,20.93],[-156.61,21.01],[-156.0,20.76]]],[[[-157.25,21.22],[-156.79,21.07],[-157.33,21.1],[-157.25,21.22]]],[[[-158.03,21.72],[-157.65,21.32],[-157.71,21.26],[-158.13,21.31],[-158.29,21.58],[-158.03,21.72]]],[[[-159.37,22.21],[-159.46,21.88],[-159.8,22.07],[-159.6,22.24],[-159.37,22.21]]],[[[-167.46,60.21],[-165.67,60.29],[-165.58,59.91],[-166.19,59.75],[-167.46,60.21]]],[[[-153.23,57.97],[-152.14,57.59],[-154.01,56.73],[-154.52,56.99],[-154.67,57.46],[-153.23,57.97]]],[[[-140.99,69.71],[-141.0,60.31],[-139.04,60.0],[-137.45,58.91],[-135.48,59.79],[-133.36,58.41],[-131.71,56.55],[-130.01,55.92],[-129.98,55.29],[-130.54,54.8],[-131.97,55.5],[-132.25,56.37],[-133.54,57.18],[-134.08,58.12],[-136.63,58.21],[-139.87,59.54],[-142.57,60.08],[-143.96,60.0],[-147.11,60.88],[-148.22,60.67],[-148.02,59.98],[-151.72,59.16],[-151.86,59.74],[-151.41,60.73],[-150.35,61.03],[-150.62,61.28],[-154.02,59.35],[-153.29,58.86],[-154.23,58.15],[-156.31,57.42],[-156.56,56.98],[-158.12,56.46],[-158.43,55.99],[-163.07,54.69],[-164.94,54.57],[-161.8,55.89],[-160.56,56.01],[-158.68,57.02],[-157.72,57.57],[-157.55,58.33],[-157.04,58.92],[-158.19,58.62],[-158.52,58.79],[-159.06,58.42],[-159.71,58.93],[-159.98,58.57],[-160.36,59.07],[-161.97,58.67],[-161.87,59.63],[-162.52,59.99],[-163.82,59.8],[-165.35,60.51],[-165.35,61.07],[-166.12,61.5],[-165.73,62.07],[-164.56,63.15],[-163.07,63.06],[-162.26,63.54],[-161.53,63.46],[-160.77,63.77],[-160.96,64.22],[-161.52,64.4],[-160.78,64.79],[-162.76,64.34],[-163.55,64.56],[-164.96,64.45],[-166.43,64.69],[-168.11,65.67],[-164.47,66.58],[-163.65,66.58],[-163.79,66.08],[-161.68,66.12],[-165.39,68.04],[-166.76,68.36],[-166.2,68.88],[-164.43,68.92],[-163.17,69.37],[-162.93,69.86],[-161.91,70.33],[-159.04,70.89],[-158.12,70.82],[-156.58,71.36],[-155.07,71.15],[-154.34,70.7],[-152.21,70.83],[-152.27,70.6],[-150.74,70.43],[-144.92,69.99],[-143.59,70.15],[-140.99,69.71]]],[[[-171.73,63.78],[-170.49,63.69],[-168.69,63.3],[-169.53,62.98],[-170.67,63.38],[-171.55,63.32],[-171.79,63.41],[-171.73,63.78]]]]],
["KAZ","\x4bazak\x68st\x61n",[[[[87.36,49.21],[86.6,48.55],[85.77,48.46],[85.72,47.45],[85.16,47.0],[83.18,47.33],[82.46,45.54],[79.97,44.92],[80.87,43.18],[80.18,42.92],[80.26,42.35],[79.14,42.86],[75.64,42.88],[74.21,43.3],[73.65,43.09],[73.49,42.5],[71.84,42.85],[71.19,42.7],[70.96,42.27],[69.07,41.38],[68.63,40.67],[68.26,40.66],[67.99,41.14],[66.71,41.17],[66.51,41.99],[66.02,41.99],[66.1,43.0],[64.9,43.73],[62.01,43.5],[61.06,44.41],[58.5,45.59],[55.93,45.0],[55.97,41.31],[55.46,41.26],[54.76,42.04],[54.08,42.32],[52.5,41.78],[52.69,42.44],[52.5,42.79],[51.34,43.13],[50.31,44.61],[51.28,44.51],[51.32,45.25],[53.04,45.26],[53.04,46.85],[51.19,47.05],[49.1,46.4],[48.59,46.56],[48.69,47.08],[48.06,47.74],[47.32,47.72],[46.47,48.39],[47.04,49.15],[46.75,49.36],[47.55,50.45],[48.58,49.87],[48.7,50.61],[50.77,51.69],[52.33,51.72],[55.72,50.62],[56.78,51.04],[58.36,51.06],[59.64,50.55],[59.93,50.84],[61.34,50.8],[61.59,51.27],[59.97,51.96],[60.93,52.45],[60.74,52.72],[61.7,52.98],[60.98,53.66],[61.44,54.01],[65.18,54.35],[69.07,55.39],[70.87,55.17],[71.18,54.13],[72.22,54.38],[73.51,54.04],[73.43,53.49],[74.38,53.55],[76.89,54.49],[76.53,54.18],[77.8,53.4],[80.04,50.86],[80.57,51.39],[81.95,50.81],[83.38,51.07],[85.54,49.69],[86.83,49.83],[87.36,49.21]]]]],
["UZB","\x55z\x62ekist\x61n",[[[[55.97,41.31],[55.93,45.0],[58.5,45.59],[61.06,44.41],[62.01,43.5],[64.9,43.73],[66.1,43.0],[66.02,41.99],[66.51,41.99],[66.71,41.17],[67.99,41.14],[68.26,40.66],[68.63,40.67],[69.07,41.38],[70.96,42.27],[71.26,42.17],[70.42,41.52],[71.16,41.14],[71.87,41.39],[73.06,40.87],[71.77,40.15],[70.6,40.22],[70.67,40.96],[69.33,40.73],[68.54,39.53],[67.7,39.58],[67.44,39.14],[68.18,38.9],[68.39,38.16],[67.83,37.14],[66.52,37.36],[66.55,37.97],[64.17,38.89],[62.37,40.05],[61.88,41.08],[60.47,41.22],[60.08,41.43],[59.98,42.22],[58.63,42.75],[56.93,41.83],[57.1,41.32],[55.97,41.31]]]]],
["PNG","Papua New Guinea",[[[[141.0,-2.6],[144.58,-3.86],[145.83,-4.88],[145.98,-5.47],[147.65,-6.08],[147.89,-6.61],[146.97,-6.72],[147.19,-7.39],[148.08,-8.04],[148.73,-9.1],[149.31,-9.07],[149.27,-9.51],[150.04,-9.68],[149.74,-9.87],[150.8,-10.29],[150.69,-10.58],[147.91,-10.13],[146.57,-8.94],[146.05,-8.07],[144.74,-7.63],[143.29,-8.25],[143.41,-8.98],[142.63,-9.33],[141.03,-9.12],[141.0,-2.6]]],[[[152.64,-3.66],[153.14,-4.5],[152.83,-4.77],[152.41,-3.79],[150.66,-2.74],[150.94,-2.5],[152.64,-3.66]]],[[[151.98,-5.48],[149.71,-6.32],[148.32,-5.75],[148.4,-5.44],[149.85,-5.51],[150.14,-5.0],[150.24,-5.53],[150.81,-5.46],[151.65,-4.76],[151.54,-4.17],[152.14,-4.15],[152.32,-4.87],[151.98,-5.48]]],[[[154.51,-5.14],[156.02,-6.54],[155.88,-6.82],[155.6,-6.92],[155.17,-6.54],[154.51,-5.14]]]]],
["IDN","Indone\x73i\x61",[[[[141.0,-2.6],[141.03,-9.12],[140.14,-8.3],[139.13,-8.1],[138.88,-8.38],[137.61,-8.41],[138.04,-7.6],[138.67,-7.32],[137.93,-5.39],[135.99,-4.55],[135.16,-4.46],[133.66,-3.54],[133.37,-4.02],[132.98,-4.11],[132.75,-3.31],[131.99,-2.82],[133.78,-2.48],[133.7,-2.21],[132.23,-2.21],[131.84,-1.62],[130.94,-1.43],[130.52,-0.94],[132.38,-0.37],[133.99,-0.78],[134.42,-2.77],[135.46,-3.37],[136.29,-2.31],[137.44,-1.7],[138.33,-1.7],[141.0,-2.6]]],[[[124.97,-8.89],[125.09,-9.39],[124.44,-10.14],[123.46,-10.24],[123.98,-9.29],[124.97,-8.89]]],[[[134.21,-6.9],[134.11,-6.14],[134.5,-5.45],[134.72,-6.21],[134.21,-6.9]]],[[[117.88,4.14],[117.31,3.23],[118.05,2.29],[117.88,1.83],[119.0,0.9],[117.81,0.78],[117.48,0.1],[117.52,-0.8],[116.56,-1.49],[116.15,-4.01],[116.0,-3.66],[114.86,-4.11],[114.47,-3.5],[113.26,-3.12],[112.07,-3.48],[111.7,-2.99],[110.22,-2.93],[110.07,-1.59],[109.57,-1.31],[109.09,-0.46],[108.95,0.42],[109.07,1.34],[109.66,2.01],[109.83,1.34],[110.51,0.77],[111.8,0.9],[112.86,1.5],[113.81,1.22],[114.62,1.43],[115.87,4.31],[117.88,4.14]]],[[[128.14,-2.84],[130.47,-3.09],[130.83,-3.86],[129.99,-3.45],[127.9,-3.39],[128.14,-2.84]]],[[[126.87,-3.79],[126.18,-3.61],[125.99,-3.18],[127.0,-3.13],[127.25,-3.46],[126.87,-3.79]]],[[[127.93,2.17],[128.0,1.63],[128.59,1.54],[128.69,1.13],[128.64,0.26],[128.12,0.36],[127.97,-0.25],[128.38,-0.78],[128.1,-0.9],[127.4,1.01],[127.93,2.17]]],[[[122.93,0.88],[124.08,0.92],[125.07,1.64],[125.24,1.42],[124.44,0.43],[123.69,0.24],[122.72,0.43],[120.18,0.24],[120.04,-0.52],[120.94,-1.41],[121.48,-0.96],[123.34,-0.62],[123.26,-1.08],[122.82,-0.93],[122.39,-1.52],[121.51,-1.9],[122.45,-3.19],[122.27,-3.53],[123.17,-4.68],[123.16,-5.34],[122.63,-5.63],[122.24,-5.28],[122.72,-4.46],[121.74,-4.85],[121.49,-4.57],[121.62,-4.19],[120.9,-3.6],[120.97,-2.63],[120.31,-2.93],[120.43,-5.53],[119.8,-5.67],[119.37,-5.38],[119.65,-4.46],[119.5,-3.49],[119.08,-3.49],[118.77,-2.8],[119.83,0.15],[120.89,1.31],[122.93,0.88]]],[[[120.72,-10.24],[118.97,-9.56],[119.9,-9.36],[120.78,-9.97],[120.72,-10.24]]],[[[121.34,-8.54],[122.01,-8.46],[122.9,-8.09],[122.76,-8.65],[121.25,-8.93],[119.92,-8.81],[119.92,-8.44],[120.72,-8.24],[121.34,-8.54]]],[[[118.26,-8.36],[118.88,-8.28],[119.13,-8.71],[116.74,-9.03],[117.08,-8.46],[117.63,-8.45],[117.9,-8.1],[118.26,-8.36]]],[[[108.49,-6.42],[108.62,-6.78],[110.54,-6.88],[110.76,-6.47],[112.61,-6.95],[112.98,-7.59],[114.48,-7.78],[115.71,-8.37],[114.56,-8.75],[113.46,-8.35],[108.28,-7.77],[106.45,-7.35],[106.28,-6.92],[105.37,-6.85],[106.05,-5.9],[107.27,-5.95],[108.49,-6.42]]],[[[104.37,-1.08],[104.89,-2.34],[105.62,-2.43],[106.11,-3.06],[105.82,-5.85],[104.71,-5.87],[102.58,-4.22],[100.14,-0.65],[99.26,0.18],[98.6,1.82],[95.38,4.97],[95.29,5.48],[97.48,5.25],[100.64,2.1],[101.66,2.08],[102.5,1.4],[103.08,0.56],[103.84,0.1],[103.44,-0.71],[104.37,-1.08]]]]],
["ARG","\x41rgen\x74ina",[[[[-68.63,-52.64],[-67.75,-53.85],[-66.45,-54.45],[-65.05,-54.7],[-65.5,-55.2],[-66.45,-55.25],[-66.96,-54.9],[-68.63,-54.87],[-68.63,-52.64]]],[[[-57.63,-30.22],[-58.5,-34.43],[-57.23,-35.29],[-57.36,-35.98],[-56.74,-36.41],[-56.79,-36.9],[-57.75,-38.18],[-59.23,-38.72],[-62.34,-38.83],[-62.15,-40.68],[-62.75,-41.03],[-63.77,-41.17],[-64.73,-40.8],[-65.12,-41.06],[-64.98,-42.06],[-64.3,-42.36],[-63.76,-42.04],[-63.46,-42.56],[-65.18,-43.5],[-65.57,-45.04],[-66.51,-45.04],[-67.29,-45.55],[-67.58,-46.3],[-66.6,-47.03],[-65.64,-47.24],[-65.99,-48.13],[-67.17,-48.7],[-67.82,-49.87],[-69.14,-50.73],[-68.82,-51.77],[-68.15,-52.35],[-71.91,-52.01],[-72.33,-51.43],[-72.31,-50.68],[-72.98,-50.74],[-73.33,-50.38],[-73.42,-49.32],[-72.65,-48.88],[-72.33,-48.24],[-72.45,-47.74],[-71.55,-45.56],[-71.66,-44.97],[-71.22,-44.78],[-71.33,-44.41],[-71.79,-44.21],[-71.46,-43.79],[-71.92,-43.41],[-72.15,-42.25],[-71.75,-42.05],[-71.92,-40.83],[-71.41,-38.92],[-70.81,-38.55],[-71.12,-36.66],[-70.36,-36.01],[-70.39,-35.17],[-69.82,-34.19],[-69.81,-33.27],[-70.54,-31.37],[-69.92,-30.34],[-70.01,-29.37],[-69.66,-28.46],[-68.3,-26.9],[-68.59,-26.51],[-68.42,-24.52],[-67.33,-24.03],[-67.11,-22.74],[-66.27,-21.83],[-64.96,-22.08],[-64.38,-22.8],[-63.99,-21.99],[-62.85,-22.03],[-60.85,-23.88],[-57.78,-25.16],[-57.63,-25.6],[-58.62,-27.12],[-56.49,-27.55],[-55.7,-27.39],[-54.79,-26.62],[-54.63,-25.74],[-54.13,-25.55],[-53.63,-26.12],[-53.65,-26.92],[-55.16,-27.88],[-57.63,-30.22]]]]],
["CHL","Chile",[[[[-68.63,-52.64],[-68.63,-54.87],[-66.96,-54.9],[-68.15,-55.61],[-71.01,-55.05],[-73.29,-53.96],[-74.66,-52.84],[-71.11,-54.07],[-70.27,-52.93],[-69.35,-52.52],[-68.63,-52.64]]],[[[-69.59,-17.58],[-68.97,-18.98],[-68.44,-19.41],[-68.76,-20.37],[-67.83,-22.87],[-67.11,-22.74],[-66.99,-22.99],[-67.33,-24.03],[-68.42,-24.52],[-68.59,-26.51],[-68.3,-26.9],[-69.66,-28.46],[-70.01,-29.37],[-69.92,-30.34],[-70.54,-31.37],[-69.81,-33.27],[-69.82,-34.19],[-70.39,-35.17],[-70.36,-36.01],[-71.12,-36.66],[-70.81,-38.55],[-71.41,-38.92],[-71.92,-40.83],[-71.75,-42.05],[-72.15,-42.25],[-71.92,-43.41],[-71.46,-43.79],[-71.79,-44.21],[-71.33,-44.41],[-71.22,-44.78],[-71.66,-44.97],[-71.55,-45.56],[-72.45,-47.74],[-72.33,-48.24],[-72.65,-48.88],[-73.42,-49.32],[-73.33,-50.38],[-72.98,-50.74],[-72.31,-50.68],[-72.33,-51.43],[-71.91,-52.01],[-68.57,-52.3],[-69.46,-52.29],[-70.85,-52.9],[-71.01,-53.83],[-71.43,-53.86],[-74.95,-52.26],[-75.26,-51.63],[-74.98,-51.04],[-75.48,-50.38],[-75.61,-48.67],[-75.18,-47.71],[-74.13,-46.94],[-75.64,-46.65],[-74.69,-45.76],[-74.35,-44.1],[-73.24,-44.45],[-72.72,-42.38],[-73.39,-42.12],[-73.7,-43.37],[-74.33,-43.22],[-73.68,-39.94],[-73.22,-39.26],[-73.59,-37.16],[-73.17,-37.12],[-71.44,-32.42],[-71.67,-30.92],[-71.37,-30.1],[-71.49,-28.86],[-70.91,-27.64],[-70.09,-21.39],[-70.37,-18.35],[-69.59,-17.58]]]]],
["COD","Dem. Rep. Congo",[[[[29.02,-2.84],[29.62,-6.52],[30.2,-7.08],[30.74,-8.34],[28.73,-8.53],[28.45,-9.16],[28.67,-9.61],[28.37,-11.79],[29.34,-12.36],[29.62,-12.18],[29.7,-13.26],[28.93,-13.25],[28.16,-12.27],[27.39,-12.13],[27.16,-11.61],[26.55,-11.92],[25.75,-11.78],[25.42,-11.33],[24.31,-11.26],[24.26,-10.95],[22.16,-11.08],[22.21,-9.89],[21.88,-9.52],[21.73,-7.29],[20.51,-7.3],[20.6,-6.94],[20.09,-6.94],[19.42,-7.16],[19.02,-7.99],[17.47,-8.07],[16.33,-5.88],[12.32,-6.1],[12.18,-5.79],[12.63,-4.99],[13.26,-4.88],[13.6,-4.5],[14.14,-4.51],[14.58,-4.97],[16.01,-3.54],[15.97,-2.71],[16.41,-1.74],[17.64,-0.42],[18.54,4.2],[19.47,5.03],[20.93,4.32],[22.41,4.03],[22.84,4.71],[23.3,4.61],[24.41,5.11],[25.13,4.93],[25.65,5.26],[27.37,5.23],[27.98,4.41],[28.43,4.29],[29.72,4.6],[30.83,3.51],[30.77,2.34],[31.17,2.2],[29.88,0.6],[29.02,-2.84]]]]],
["SOM","Somalia",[[[[41.59,-1.68],[40.99,-0.86],[40.98,2.78],[42.13,4.23],[42.77,4.25],[43.66,4.96],[44.96,5.0],[48.94,9.45],[48.95,11.41],[51.11,12.02],[51.05,10.64],[50.55,9.2],[48.59,5.34],[46.56,2.86],[43.14,0.29],[41.59,-1.68]]]]],
["KEN","Kenya",[[[[39.2,-4.68],[37.77,-3.68],[37.7,-3.1],[33.9,-0.95],[33.89,0.11],[35.04,1.91],[34.01,4.25],[35.3,5.51],[35.82,5.34],[35.82,4.78],[36.16,4.45],[36.86,4.45],[38.12,3.6],[39.56,3.42],[40.77,4.26],[41.17,3.92],[41.86,3.92],[40.98,2.78],[40.99,-0.86],[41.59,-1.68],[40.26,-2.57],[39.6,-4.35],[39.2,-4.68]]]]],
["SDN","Sudan",[[[[24.57,8.23],[23.81,8.67],[23.46,8.95],[23.55,10.09],[22.98,10.71],[22.29,12.65],[21.94,12.59],[22.3,13.37],[22.18,13.79],[22.51,14.09],[22.3,14.33],[23.02,15.68],[23.89,15.61],[23.85,20.0],[25.0,20.0],[25.0,22.0],[36.87,22.0],[37.48,18.61],[38.41,18.0],[37.9,17.43],[36.85,16.96],[36.27,13.56],[34.73,10.91],[34.26,10.63],[33.97,8.68],[33.72,10.33],[33.21,10.72],[33.21,12.18],[32.74,12.25],[32.67,12.02],[32.07,11.97],[32.4,11.08],[31.35,9.81],[30.84,9.71],[30.0,10.29],[28.97,9.4],[27.11,9.64],[26.75,9.47],[25.79,10.41],[25.07,10.27],[24.54,8.92],[23.89,8.62],[24.57,8.23]]]]],
["TCD","Chad",[[[[23.84,19.58],[23.89,15.61],[23.02,15.68],[22.3,14.33],[22.51,14.09],[22.18,13.79],[22.3,13.37],[21.94,12.59],[22.29,12.65],[22.86,11.14],[21.72,10.57],[21.0,9.48],[20.06,9.01],[18.81,8.98],[18.91,8.63],[17.96,7.89],[15.28,7.42],[15.44,7.69],[14.98,8.8],[13.95,9.55],[14.17,10.02],[15.47,9.98],[14.92,10.89],[14.6,13.33],[13.95,13.35],[13.96,14.0],[13.54,14.37],[13.97,15.68],[15.25,16.63],[15.9,20.39],[15.1,21.31],[14.85,22.86],[15.86,23.41],[23.84,19.58]]]]],
["HTI","Haiti",[[[[-71.71,19.71],[-71.7,18.79],[-71.95,18.62],[-71.71,18.04],[-73.45,18.22],[-73.92,18.03],[-74.46,18.34],[-74.37,18.66],[-72.69,18.45],[-72.33,18.67],[-72.79,19.1],[-72.78,19.48],[-73.42,19.64],[-73.19,19.92],[-71.71,19.71]]]]],
["DOM","Dominican Rep.",[[[[-71.4,17.6],[-71.95,18.62],[-71.7,18.79],[-71.59,19.88],[-69.95,19.65],[-69.77,19.29],[-69.22,19.31],[-69.25,19.02],[-68.32,18.61],[-68.69,18.21],[-69.95,18.43],[-70.52,18.18],[-70.67,18.43],[-71.4,17.6]]]]],
["RUS","Russia",[[[[178.73,71.1],[180.0,71.52],[180.0,70.83],[178.9,70.78],[178.73,71.1]]],[[[49.1,46.4],[48.65,45.81],[47.68,45.64],[46.68,44.61],[47.59,43.66],[47.49,42.99],[48.58,41.81],[47.82,41.15],[45.78,42.09],[45.47,42.5],[43.93,42.55],[42.39,43.22],[39.96,43.43],[36.68,45.24],[37.4,45.4],[38.23,46.24],[37.67,46.64],[39.15,47.04],[39.12,47.26],[38.22,47.1],[38.26,47.55],[39.74,47.9],[39.9,48.23],[39.67,48.78],[40.07,49.6],[38.01,49.92],[37.39,50.38],[36.63,50.23],[35.36,50.58],[35.02,51.21],[34.22,51.26],[34.39,51.77],[33.75,52.34],[31.79,52.1],[31.31,53.07],[32.69,53.35],[31.73,53.79],[30.76,54.81],[30.87,55.55],[29.37,55.67],[28.18,56.17],[27.77,57.24],[27.29,57.47],[27.72,57.79],[27.42,58.72],[28.13,59.3],[27.98,59.48],[29.12,60.03],[28.07,60.5],[31.14,62.36],[31.52,62.87],[30.04,63.55],[30.44,64.2],[29.54,64.95],[30.22,65.81],[29.05,66.94],[29.98,67.7],[28.45,68.36],[28.59,69.06],[32.13,69.91],[33.78,69.3],[36.51,69.06],[40.29,67.93],[41.06,67.46],[41.13,66.79],[40.02,66.27],[38.38,66.0],[33.92,66.76],[33.18,66.63],[34.81,65.9],[34.94,64.41],[37.01,63.85],[37.14,64.33],[36.54,64.76],[37.18,65.14],[39.59,64.52],[40.44,64.76],[39.76,65.5],[42.09,66.48],[43.95,66.07],[44.53,66.76],[43.7,67.35],[44.19,67.95],[43.45,68.57],[46.25,68.25],[46.82,67.69],[45.56,67.57],[45.56,67.01],[46.35,66.67],[47.89,66.88],[48.14,67.52],[53.72,68.86],[54.47,68.81],[53.49,68.2],[54.73,68.1],[55.44,68.44],[57.32,68.47],[58.8,68.88],[59.94,68.28],[61.08,68.94],[60.03,69.52],[60.55,69.85],[63.5,69.55],[68.51,68.09],[69.18,68.62],[68.14,69.36],[66.93,69.45],[67.26,69.93],[66.69,71.03],[68.54,71.93],[69.2,72.84],[69.94,73.04],[72.59,72.78],[72.8,72.22],[71.85,71.41],[72.47,71.09],[72.79,70.39],[72.56,69.02],[73.67,68.41],[73.24,67.74],[71.28,66.32],[72.42,66.17],[72.82,66.53],[73.92,66.79],[74.19,67.28],[75.05,67.76],[74.47,68.33],[74.94,68.99],[73.84,69.07],[73.6,69.63],[74.4,70.63],[73.1,71.45],[74.89,72.12],[74.66,72.83],[75.16,72.85],[75.68,72.3],[75.29,71.34],[76.36,71.15],[75.9,71.87],[77.58,72.27],[79.65,72.32],[81.5,71.75],[80.61,72.58],[80.51,73.65],[86.82,73.94],[86.01,74.46],[87.17,75.12],[92.9,75.77],[93.23,76.05],[95.86,76.14],[96.68,75.92],[98.92,76.45],[100.76,76.43],[101.04,76.86],[101.99,77.29],[104.35,77.7],[106.07,77.37],[104.71,77.13],[106.97,76.97],[107.24,76.48],[108.15,76.72],[111.08,76.71],[114.13,75.85],[113.89,75.33],[109.4,74.18],[112.12,73.79],[113.02,73.98],[113.53,73.34],[115.57,73.75],[118.78,73.59],[119.02,73.12],[123.2,72.97],[123.26,73.74],[126.98,73.57],[128.59,73.04],[129.05,72.4],[128.46,71.98],[129.72,71.19],[131.29,70.79],[132.25,71.84],[133.86,71.39],[135.56,71.66],[137.5,71.35],[138.23,71.63],[139.87,71.49],[139.15,72.42],[140.47,72.85],[149.5,72.2],[150.35,71.61],[152.97,70.84],[159.0,70.87],[159.83,70.45],[159.71,69.72],[160.94,69.44],[167.84,69.58],[169.58,68.69],[170.82,69.01],[170.01,69.65],[170.45,70.1],[175.72,69.88],[180.0,68.96],[180.0,64.98],[178.71,64.53],[177.41,64.61],[179.37,62.98],[179.49,62.57],[179.23,62.3],[177.36,62.52],[173.68,61.65],[170.7,60.34],[170.33,59.88],[168.9,60.57],[166.29,59.79],[165.84,60.16],[164.88,59.73],[163.54,59.87],[163.22,59.21],[162.02,58.24],[162.05,57.84],[163.19,57.62],[163.06,56.16],[162.13,56.12],[161.7,55.29],[162.12,54.86],[160.37,54.34],[160.02,53.2],[158.53,52.96],[158.23,51.94],[156.79,51.01],[155.43,55.38],[155.91,56.77],[156.76,57.36],[156.81,57.83],[158.36,58.06],[161.87,60.34],[163.67,61.14],[164.47,62.55],[163.26,62.47],[162.66,61.64],[160.12,60.54],[159.3,61.77],[156.72,61.43],[154.22,59.76],[155.04,59.14],[151.27,58.78],[151.34,59.5],[149.78,59.66],[148.54,59.16],[145.49,59.34],[142.2,59.04],[135.13,54.73],[136.7,54.6],[137.19,53.98],[138.16,53.76],[138.8,54.25],[139.9,54.19],[141.35,53.09],[141.38,52.24],[140.6,51.24],[140.06,48.45],[138.55,47.0],[138.22,46.31],[134.87,43.4],[133.54,42.81],[132.91,42.8],[132.28,43.28],[130.94,42.55],[130.78,42.22],[130.63,42.9],[131.14,42.93],[131.29,44.11],[131.03,44.97],[131.88,45.32],[133.1,45.14],[135.03,48.48],[132.51,47.79],[130.99,47.79],[130.58,48.73],[129.4,49.44],[127.66,49.76],[125.95,52.79],[123.57,53.46],[121.0,53.25],[120.18,52.75],[120.73,52.52],[120.74,51.96],[119.28,50.58],[119.29,50.14],[117.88,49.51],[116.68,49.89],[115.49,49.81],[114.36,50.25],[112.9,49.54],[110.66,49.13],[108.48,49.28],[106.89,50.27],[105.89,50.41],[103.68,50.09],[102.26,50.51],[102.07,51.26],[98.86,52.05],[97.83,51.01],[98.23,50.42],[97.26,49.73],[94.82,50.01],[94.15,50.48],[92.23,50.8],[88.81,49.47],[87.36,49.21],[86.83,49.83],[85.54,49.69],[83.38,51.07],[81.95,50.81],[80.57,51.39],[80.04,50.86],[77.8,53.4],[76.53,54.18],[76.89,54.49],[74.38,53.55],[73.43,53.49],[73.51,54.04],[72.22,54.38],[71.18,54.13],[70.87,55.17],[69.07,55.39],[65.18,54.35],[61.44,54.01],[60.98,53.66],[61.7,52.98],[60.74,52.72],[60.93,52.45],[59.97,51.96],[61.59,51.27],[61.34,50.8],[59.93,50.84],[59.64,50.55],[58.36,51.06],[56.78,51.04],[55.72,50.62],[52.33,51.72],[50.77,51.69],[48.7,50.61],[48.58,49.87],[47.55,50.45],[46.75,49.36],[47.04,49.15],[46.47,48.39],[47.32,47.72],[48.06,47.74],[48.69,47.08],[48.59,46.56],[49.1,46.4]]],[[[93.78,81.02],[95.94,81.25],[100.19,79.78],[99.94,78.88],[97.76,78.76],[93.31,79.43],[92.55,80.14],[91.18,80.34],[93.78,81.02]]],[[[102.84,79.28],[105.37,78.71],[105.08,78.31],[99.44,77.92],[101.26,79.23],[102.84,79.28]]],[[[137.51,75.95],[141.47,76.09],[145.09,75.56],[144.3,74.82],[138.96,74.61],[136.97,75.26],[137.51,75.95]]],[[[146.36,75.5],[150.73,75.08],[149.58,74.69],[146.12,75.17],[146.36,75.5]]],[[[139.86,73.37],[140.81,73.77],[142.06,73.86],[143.48,73.48],[143.6,73.21],[139.86,73.37]]],[[[44.85,80.59],[48.32,80.78],[48.52,80.51],[50.04,80.92],[51.52,80.7],[47.59,80.01],[46.5,80.25],[47.07,80.56],[44.85,80.59]]],[[[22.73,54.33],[20.89,54.31],[19.66,54.43],[19.89,54.87],[21.27,55.19],[22.76,54.86],[22.73,54.33]]],[[[53.51,73.75],[55.9,74.63],[55.63,75.08],[61.17,76.25],[68.16,76.94],[68.85,76.54],[68.18,76.23],[61.58,75.26],[58.48,74.31],[55.42,72.37],[55.62,71.54],[57.54,70.72],[53.68,70.76],[53.41,71.21],[51.6,71.47],[51.46,72.01],[52.48,72.23],[52.44,72.77],[54.43,73.63],[53.51,73.75]]],[[[142.65,54.37],[143.26,52.74],[143.24,51.76],[144.65,48.98],[143.17,49.31],[142.56,47.86],[143.53,46.84],[143.51,46.14],[142.75,46.74],[142.09,45.97],[141.9,48.86],[142.18,50.95],[141.59,51.94],[141.68,53.3],[142.61,53.76],[142.21,54.23],[142.65,54.37]]],[[[-174.93,67.21],[-175.01,66.58],[-174.34,66.34],[-174.57,67.06],[-171.86,66.91],[-169.9,65.98],[-170.89,65.54],[-172.53,65.44],[-172.56,64.46],[-172.96,64.25],[-175.98,64.92],[-176.21,65.36],[-178.36,65.39],[-178.9,65.74],[-178.69,66.11],[-179.88,65.87],[-179.43,65.4],[-180.0,64.98],[-180.0,68.96],[-174.93,67.21]]],[[[-177.58,71.27],[-180.0,70.83],[-180.0,71.52],[-177.58,71.27]]],[[[33.44,45.97],[33.7,46.22],[34.73,45.97],[35.51,45.41],[36.53,45.47],[36.33,45.11],[33.88,44.36],[33.33,44.56],[33.55,45.03],[32.45,45.33],[33.59,45.85],[33.44,45.97]]]]],
["BHS","Bahamas",[[[[-78.98,26.79],[-77.85,26.84],[-77.82,26.58],[-78.91,26.42],[-78.98,26.79]]],[[[-77.79,27.04],[-77.0,26.59],[-77.17,25.88],[-77.34,26.53],[-77.79,27.04]]],[[[-78.19,25.21],[-77.89,25.17],[-77.53,23.76],[-77.78,23.71],[-78.41,24.58],[-78.19,25.21]]]]],
["FLK","Falkland Is.",[[[[-61.2,-51.85],[-60.0,-51.25],[-59.15,-51.5],[-58.55,-51.1],[-57.75,-51.55],[-58.05,-51.9],[-59.4,-52.2],[-59.85,-51.85],[-60.7,-52.3],[-61.2,-51.85]]]]],
["NOR","Norway",[[[[15.14,79.67],[15.52,80.02],[16.99,80.05],[21.54,78.96],[19.03,78.56],[18.47,77.83],[17.59,77.64],[17.12,76.81],[15.91,76.77],[13.76,77.38],[14.67,77.74],[13.17,78.02],[11.22,78.87],[10.44,79.65],[13.17,80.01],[13.72,79.66],[15.14,79.67]]],[[[31.1,69.56],[28.59,69.06],[29.02,69.77],[27.73,70.16],[26.18,69.83],[25.69,69.09],[24.74,68.65],[22.36,68.84],[21.24,69.37],[20.03,69.07],[19.88,68.41],[17.99,68.57],[17.73,68.01],[16.77,68.01],[13.56,64.79],[13.92,64.45],[13.57,64.05],[12.58,64.07],[11.93,63.13],[11.99,61.8],[12.63,61.29],[12.3,60.12],[11.03,58.86],[10.36,59.47],[8.38,58.31],[7.05,58.08],[5.67,58.59],[4.99,61.97],[5.91,62.61],[8.55,63.45],[10.53,64.49],[14.76,67.81],[19.18,69.82],[21.38,70.26],[23.02,70.2],[24.55,71.03],[28.17,71.19],[31.29,70.45],[30.01,70.19],[31.1,69.56]]],[[[27.41,80.06],[25.92,79.52],[23.02,79.4],[20.08,79.57],[19.9,79.84],[18.46,79.86],[17.37,80.32],[20.46,80.6],[21.91,80.36],[22.92,80.66],[27.41,80.06]]],[[[24.72,77.85],[22.49,77.44],[20.73,77.68],[21.42,77.94],[20.81,78.25],[22.88,78.45],[23.28,78.08],[24.72,77.85]]]]],
["GRL","\x47re\x65nl\x61nd",[[[[-46.76,82.63],[-43.41,83.23],[-39.9,83.18],[-38.62,83.55],[-27.1,83.52],[-20.85,82.73],[-22.69,82.34],[-31.9,82.2],[-24.84,81.79],[-22.9,82.09],[-22.07,81.73],[-23.17,81.15],[-15.77,81.91],[-12.77,81.72],[-12.21,81.29],[-16.85,80.35],[-20.05,80.18],[-17.73,80.13],[-19.7,78.75],[-19.67,77.64],[-18.47,76.99],[-21.68,76.63],[-19.83,76.1],[-19.6,75.25],[-20.67,75.16],[-19.37,74.3],[-21.59,74.22],[-20.43,73.82],[-20.76,73.46],[-23.57,73.31],[-22.31,72.63],[-22.3,72.18],[-24.28,72.6],[-24.79,72.33],[-22.13,71.47],[-21.75,70.66],[-23.54,70.47],[-25.54,71.43],[-25.2,70.75],[-26.36,70.23],[-22.35,70.13],[-27.75,68.47],[-31.78,68.12],[-32.81,67.74],[-34.2,66.68],[-36.35,65.98],[-39.81,65.46],[-40.67,64.84],[-40.68,64.14],[-41.19,63.48],[-42.82,62.68],[-42.42,61.9],[-43.38,60.1],[-44.79,60.04],[-46.26,60.85],[-48.26,60.86],[-49.23,61.41],[-49.9,62.38],[-51.63,63.63],[-52.14,64.28],[-52.28,65.18],[-53.66,66.1],[-53.3,66.84],[-53.97,67.19],[-52.98,68.36],[-51.48,68.73],[-50.87,69.93],[-53.46,69.28],[-54.68,69.61],[-54.75,70.29],[-54.36,70.82],[-51.39,70.57],[-54.0,71.55],[-55.0,71.41],[-55.83,71.65],[-54.72,72.59],[-57.32,74.71],[-58.6,75.1],[-58.59,75.52],[-61.27,76.1],[-68.5,76.06],[-71.4,77.01],[-66.76,77.38],[-73.3,78.04],[-73.16,78.43],[-65.71,79.39],[-65.32,79.76],[-68.02,80.12],[-67.15,80.52],[-62.23,81.32],[-62.65,81.77],[-57.21,82.19],[-54.13,82.2],[-53.04,81.89],[-50.39,82.44],[-44.52,81.66],[-46.9,82.2],[-46.76,82.63]]]]],
["ATF","Fr. S. Antarctic Lands",[[[[68.94,-48.63],[70.53,-49.07],[70.56,-49.26],[70.28,-49.71],[68.75,-49.78],[68.94,-48.63]]]]],
["TLS","T\x69mor\x2dLest\x65",[[[[124.97,-8.89],[125.95,-8.43],[127.34,-8.4],[125.09,-9.39],[124.97,-8.89]]]]],
["ZAF","South Africa",[[[[16.34,-28.58],[16.82,-28.08],[17.39,-28.78],[18.46,-29.05],[19.89,-28.46],[19.9,-24.77],[20.76,-25.87],[20.89,-26.83],[21.61,-26.73],[23.31,-25.27],[24.21,-25.67],[25.66,-25.49],[25.94,-24.7],[26.49,-24.62],[27.12,-23.57],[29.43,-22.09],[31.19,-22.25],[31.93,-24.37],[31.84,-25.84],[31.04,-25.73],[30.69,-26.74],[31.28,-27.29],[31.87,-27.18],[32.07,-26.73],[32.83,-26.74],[32.2,-28.75],[28.22,-32.77],[25.91,-33.67],[25.78,-33.94],[22.57,-33.86],[20.07,-34.8],[19.62,-34.82],[18.38,-34.14],[17.93,-32.61],[18.25,-32.43],[18.22,-31.66],[16.34,-28.58]],[[29.33,-29.26],[28.54,-28.65],[28.07,-28.85],[27.0,-29.88],[27.75,-30.65],[28.11,-30.55],[28.85,-30.07],[29.33,-29.26]]]]],
["LSO","Lesotho",[[[[28.54,-28.65],[29.33,-29.26],[28.85,-30.07],[28.11,-30.55],[27.75,-30.65],[27.0,-29.88],[28.07,-28.85],[28.54,-28.65]]]]],
["MEX","Mexico",[[[[-117.13,32.54],[-114.72,32.72],[-114.81,32.53],[-111.02,31.33],[-108.24,31.34],[-108.24,31.75],[-106.51,31.75],[-105.04,30.64],[-104.46,29.57],[-103.94,29.27],[-103.11,28.97],[-102.48,29.76],[-101.66,29.78],[-100.96,29.38],[-99.52,27.54],[-99.02,26.37],[-97.14,25.87],[-97.7,24.27],[-97.87,22.44],[-97.19,20.64],[-95.9,18.83],[-94.84,18.56],[-94.43,18.14],[-91.41,18.88],[-90.77,19.28],[-90.28,21.0],[-88.54,21.49],[-87.05,21.54],[-86.85,20.85],[-87.62,19.65],[-87.44,19.47],[-87.84,18.26],[-88.49,18.49],[-88.85,17.88],[-91.0,17.82],[-91.0,17.25],[-91.45,17.25],[-90.44,16.41],[-90.46,16.07],[-91.75,16.07],[-92.23,15.25],[-92.23,14.54],[-93.88,15.94],[-94.69,16.2],[-96.56,15.65],[-100.83,17.17],[-101.92,17.92],[-103.5,18.29],[-105.49,19.95],[-105.73,20.43],[-105.4,20.53],[-105.27,21.42],[-106.03,22.77],[-108.4,25.17],[-109.26,25.58],[-109.29,26.44],[-110.39,27.16],[-110.64,27.86],[-111.18,27.94],[-112.23,28.95],[-113.15,31.17],[-114.78,31.8],[-114.94,31.39],[-114.67,30.16],[-111.62,26.66],[-110.66,24.3],[-110.17,24.27],[-109.41,23.36],[-109.85,22.82],[-110.95,24.0],[-112.18,24.74],[-112.3,26.01],[-114.47,27.14],[-115.06,27.72],[-114.57,27.74],[-114.16,28.57],[-115.52,29.56],[-117.13,32.54]]]]],
["URY","Uruguay",[[[[-57.63,-30.22],[-56.98,-30.11],[-53.79,-32.05],[-53.21,-32.73],[-53.65,-33.2],[-53.37,-33.77],[-53.81,-34.4],[-54.94,-34.95],[-56.22,-34.86],[-57.14,-34.43],[-57.82,-34.46],[-58.43,-33.91],[-57.63,-30.22]]]]],
["BRA","Brazil",[[[[-53.37,-33.77],[-53.65,-33.2],[-53.21,-32.73],[-53.79,-32.05],[-56.98,-30.11],[-57.63,-30.22],[-55.16,-27.88],[-53.65,-26.92],[-53.63,-26.12],[-54.13,-25.55],[-54.63,-25.74],[-54.29,-24.02],[-55.4,-23.96],[-55.8,-22.36],[-56.47,-22.09],[-56.88,-22.28],[-57.94,-22.09],[-57.87,-20.73],[-58.17,-20.18],[-57.85,-19.97],[-57.95,-19.4],[-57.5,-18.17],[-57.73,-17.55],[-58.28,-17.27],[-58.24,-16.3],[-60.16,-16.26],[-60.54,-15.09],[-60.25,-15.08],[-60.5,-13.78],[-61.71,-13.49],[-63.2,-12.63],[-64.32,-12.46],[-65.4,-11.57],[-65.34,-9.76],[-66.65,-9.93],[-68.27,-11.01],[-70.55,-11.01],[-70.48,-9.49],[-71.3,-10.08],[-72.18,-10.05],[-72.56,-9.52],[-73.23,-9.46],[-73.02,-9.03],[-73.99,-7.52],[-73.72,-6.92],[-73.12,-6.63],[-73.22,-6.09],[-72.89,-5.27],[-70.79,-4.25],[-69.89,-4.3],[-69.42,-1.12],[-70.02,-0.19],[-70.02,0.54],[-69.25,0.6],[-69.22,0.99],[-69.8,1.09],[-69.82,1.71],[-67.87,1.69],[-67.54,2.04],[-67.07,1.13],[-66.88,1.25],[-66.33,0.72],[-65.55,0.79],[-63.37,2.2],[-63.42,2.41],[-64.27,2.5],[-64.37,3.8],[-64.82,4.06],[-63.09,3.77],[-60.97,4.54],[-60.6,4.92],[-60.73,5.2],[-59.98,5.01],[-60.11,4.57],[-59.54,3.96],[-59.97,2.76],[-59.65,1.79],[-59.03,1.32],[-58.54,1.27],[-57.34,1.95],[-56.0,1.82],[-55.97,2.51],[-52.94,2.12],[-51.66,4.16],[-51.32,4.2],[-50.51,1.9],[-49.97,1.74],[-49.95,1.05],[-50.7,0.22],[-50.39,-0.08],[-48.62,-0.24],[-48.58,-1.24],[-47.82,-0.58],[-44.91,-1.55],[-44.42,-2.14],[-44.58,-2.69],[-43.42,-2.38],[-41.47,-2.91],[-39.98,-2.87],[-37.22,-4.82],[-35.6,-5.15],[-35.24,-5.46],[-34.73,-7.34],[-35.13,-9.0],[-38.67,-13.06],[-38.95,-13.79],[-38.88,-15.67],[-39.27,-17.87],[-39.58,-18.26],[-39.76,-19.6],[-40.77,-20.9],[-40.94,-21.94],[-41.75,-22.37],[-41.99,-22.97],[-44.65,-23.35],[-47.65,-24.89],[-48.5,-25.88],[-48.47,-27.18],[-48.89,-28.67],[-53.37,-33.77]]]]],
["BOL","Bolivia",[[[[-69.53,-10.95],[-68.27,-11.01],[-66.65,-9.93],[-65.34,-9.76],[-65.4,-11.57],[-64.32,-12.46],[-63.2,-12.63],[-61.71,-13.49],[-60.5,-13.78],[-60.25,-15.08],[-60.54,-15.09],[-60.16,-16.26],[-58.24,-16.3],[-58.28,-17.27],[-57.73,-17.55],[-57.5,-18.17],[-57.95,-19.4],[-57.85,-19.97],[-58.17,-20.18],[-58.18,-19.87],[-59.12,-19.36],[-61.79,-19.63],[-62.69,-22.25],[-63.99,-21.99],[-64.38,-22.8],[-64.96,-22.08],[-66.27,-21.83],[-67.11,-22.74],[-67.83,-22.87],[-68.76,-20.37],[-68.44,-19.41],[-68.97,-18.98],[-69.59,-17.58],[-68.96,-16.5],[-69.39,-15.66],[-69.16,-15.32],[-69.34,-14.95],[-68.95,-14.45],[-68.67,-12.56],[-69.53,-10.95]]]]],
["PER","Peru",[[[[-69.89,-4.3],[-70.79,-4.25],[-72.89,-5.27],[-73.22,-6.09],[-73.12,-6.63],[-73.72,-6.92],[-73.99,-7.52],[-73.02,-9.03],[-73.23,-9.46],[-72.56,-9.52],[-72.18,-10.05],[-71.3,-10.08],[-70.48,-9.49],[-70.55,-11.01],[-69.53,-10.95],[-68.67,-12.56],[-68.95,-14.45],[-69.34,-14.95],[-69.16,-15.32],[-69.39,-15.66],[-68.96,-16.5],[-69.86,-18.09],[-70.37,-18.35],[-71.38,-17.77],[-71.46,-17.36],[-76.01,-14.65],[-76.42,-13.82],[-76.26,-13.54],[-79.76,-7.19],[-81.25,-6.14],[-80.93,-5.69],[-81.41,-4.74],[-81.1,-4.04],[-80.3,-3.4],[-80.44,-4.43],[-79.62,-4.45],[-79.21,-4.96],[-78.64,-4.55],[-77.84,-3.0],[-76.64,-2.61],[-75.54,-1.56],[-75.23,-0.91],[-75.37,-0.15],[-75.11,-0.06],[-73.66,-1.26],[-73.07,-2.31],[-70.81,-2.26],[-70.05,-2.73],[-70.69,-3.74],[-69.89,-4.3]]]]],
["COL","Colombia",[[[[-66.88,1.25],[-67.07,1.13],[-67.54,2.04],[-67.87,1.69],[-69.82,1.71],[-69.8,1.09],[-69.22,0.99],[-69.25,0.6],[-70.02,0.54],[-70.02,-0.19],[-69.42,-1.12],[-69.89,-4.3],[-70.69,-3.74],[-70.05,-2.73],[-70.81,-2.26],[-73.07,-2.31],[-73.66,-1.26],[-75.11,-0.06],[-75.37,-0.15],[-76.29,0.42],[-77.42,0.4],[-78.99,1.69],[-78.62,1.77],[-78.43,2.63],[-77.93,2.7],[-77.13,3.85],[-77.5,4.09],[-77.31,4.67],[-77.53,5.58],[-77.32,5.85],[-77.88,7.22],[-77.75,7.71],[-77.43,7.64],[-77.24,7.94],[-77.47,8.52],[-76.84,8.64],[-75.67,9.44],[-75.48,10.62],[-74.91,11.08],[-73.41,11.23],[-71.75,12.44],[-71.4,12.38],[-71.14,12.11],[-71.33,11.78],[-71.97,11.61],[-72.91,10.45],[-73.3,9.15],[-72.79,9.09],[-72.44,8.41],[-72.44,7.42],[-71.96,6.99],[-70.09,6.96],[-69.39,6.1],[-67.34,6.1],[-67.82,4.5],[-67.3,3.32],[-67.81,2.82],[-67.18,2.25],[-66.88,1.25]]]]],
["PAN","Panama",[[[[-77.35,8.67],[-77.24,7.94],[-77.43,7.64],[-77.75,7.71],[-77.88,7.22],[-78.43,8.05],[-78.18,8.32],[-79.12,9.0],[-80.38,8.3],[-80.48,8.09],[-80.0,7.55],[-80.89,7.22],[-81.06,7.82],[-81.52,7.71],[-81.72,8.11],[-82.82,8.29],[-82.85,8.07],[-82.97,8.23],[-82.72,8.93],[-82.93,9.48],[-82.55,9.57],[-82.21,9.0],[-81.44,8.79],[-79.57,9.61],[-79.02,9.55],[-78.06,9.25],[-77.35,8.67]]]]],
["CRI","Costa Rica",[[[[-82.55,9.57],[-82.93,9.48],[-82.72,8.93],[-82.97,8.23],[-83.51,8.45],[-83.63,9.05],[-84.98,10.09],[-85.11,9.56],[-85.66,9.93],[-85.66,10.75],[-85.94,10.9],[-85.56,11.22],[-83.9,10.73],[-83.66,10.94],[-82.55,9.57]]]]],
["NIC","Nic\x61ra\x67ua",[[[[-83.66,10.94],[-83.9,10.73],[-84.67,11.08],[-85.71,11.09],[-87.67,12.91],[-86.73,13.26],[-86.76,13.75],[-86.1,14.04],[-85.8,13.84],[-84.92,14.79],[-84.45,14.62],[-83.15,15.0],[-83.86,11.37],[-83.66,10.94]]]]],
["HND","Honduras",[[[[-83.15,15.0],[-84.45,14.62],[-84.92,14.79],[-85.8,13.84],[-86.1,14.04],[-86.76,13.75],[-86.73,13.26],[-87.32,12.98],[-87.79,13.38],[-87.86,13.89],[-88.5,13.85],[-89.35,14.42],[-89.15,15.07],[-87.9,15.86],[-84.98,16.0],[-83.15,15.0]]]]],
["SLV","El Salvador",[[[[-89.35,14.42],[-88.5,13.85],[-87.72,13.79],[-87.9,13.15],[-90.1,13.74],[-89.35,14.42]]]]],
["GTM","\x47uatem\x61la",[[[[-92.23,14.54],[-92.23,15.25],[-91.75,16.07],[-90.46,16.07],[-90.44,16.41],[-91.45,17.25],[-91.0,17.25],[-91.0,17.82],[-89.14,17.81],[-89.23,15.89],[-88.23,15.73],[-89.15,15.07],[-89.35,14.42],[-90.1,13.74],[-91.23,13.93],[-92.23,14.54]]]]],
["BLZ","Belize",[[[[-89.14,17.81],[-88.49,18.49],[-88.11,18.35],[-88.36,16.53],[-88.93,15.89],[-89.23,15.89],[-89.14,17.81]]]]],
["VEN","V\x65ne\x7auel\x61",[[[[-61.41,5.96],[-60.6,4.92],[-60.97,4.54],[-63.09,3.77],[-64.82,4.06],[-64.37,3.8],[-64.27,2.5],[-63.42,2.41],[-63.37,2.2],[-65.55,0.79],[-66.33,0.72],[-66.88,1.25],[-67.18,2.25],[-67.81,2.82],[-67.3,3.32],[-67.82,4.5],[-67.34,6.1],[-69.39,6.1],[-70.09,6.96],[-71.96,6.99],[-72.44,7.42],[-72.44,8.41],[-72.79,9.09],[-73.3,9.15],[-72.91,10.45],[-71.97,11.61],[-71.33,11.78],[-71.36,11.54],[-71.95,11.42],[-71.63,10.45],[-72.07,9.87],[-71.7,9.07],[-71.26,9.14],[-71.04,9.86],[-71.35,10.21],[-71.4,10.97],[-70.16,11.38],[-70.29,11.85],[-69.94,12.16],[-69.58,11.46],[-68.88,11.44],[-68.19,10.55],[-66.23,10.65],[-65.66,10.2],[-64.89,10.08],[-64.32,10.64],[-61.88,10.72],[-62.73,10.42],[-62.39,9.95],[-61.59,9.87],[-60.83,9.38],[-60.67,8.58],[-59.76,8.37],[-60.55,7.78],[-60.64,7.41],[-60.3,7.04],[-61.16,6.7],[-61.41,5.96]]]]],
["GUY","Guyana",[[[[-56.54,1.9],[-57.34,1.95],[-58.54,1.27],[-59.65,1.79],[-59.97,2.76],[-59.54,3.96],[-60.11,4.57],[-59.98,5.01],[-60.73,5.2],[-61.41,5.96],[-61.16,6.7],[-60.3,7.04],[-60.64,7.41],[-60.55,7.78],[-59.76,8.37],[-58.48,7.35],[-58.45,6.83],[-58.08,6.81],[-57.15,5.97],[-57.31,5.07],[-57.91,4.81],[-58.04,4.06],[-57.6,3.33],[-57.28,3.33],[-56.54,1.9]]]]],
["SUR","Suriname",[[[[-54.52,2.31],[-55.97,2.51],[-56.0,1.82],[-56.54,1.9],[-57.28,3.33],[-57.6,3.33],[-58.04,4.06],[-57.91,4.81],[-57.31,5.07],[-57.15,5.97],[-55.95,5.77],[-55.03,6.03],[-53.96,5.76],[-54.48,4.9],[-54.01,3.62],[-54.52,2.31]]]]],
["FRA","France",[[[[-51.66,4.16],[-52.94,2.12],[-54.52,2.31],[-54.01,3.62],[-54.48,4.9],[-53.96,5.76],[-52.88,5.41],[-51.66,4.16]]],[[[4.8,49.99],[8.1,49.02],[7.47,47.62],[6.74,47.54],[6.77,47.29],[6.04,46.73],[6.02,46.27],[6.5,46.43],[6.84,45.99],[7.1,45.33],[6.75,45.03],[7.01,44.25],[7.55,44.13],[7.44,43.69],[6.53,43.13],[4.56,43.4],[3.1,43.08],[2.99,42.47],[1.83,42.34],[0.7,42.8],[0.34,42.58],[-1.5,43.03],[-1.9,43.42],[-1.38,44.02],[-1.19,46.01],[-2.96,47.57],[-4.49,47.95],[-4.59,48.68],[-3.3,48.9],[-1.62,48.64],[-1.93,49.78],[-0.99,49.35],[1.34,50.13],[1.64,50.95],[2.51,51.15],[2.66,50.8],[3.12,50.78],[4.29,49.91],[4.8,49.99]]],[[[8.54,42.26],[9.39,43.01],[9.56,42.15],[9.23,41.38],[8.78,41.58],[8.54,42.26]]]]],
["ECU","Ecuador",[[[[-75.37,-0.15],[-75.23,-0.91],[-75.54,-1.56],[-76.64,-2.61],[-77.84,-3.0],[-78.64,-4.55],[-79.21,-4.96],[-79.62,-4.45],[-80.44,-4.43],[-80.3,-3.4],[-79.77,-2.66],[-79.99,-2.22],[-80.37,-2.69],[-80.97,-2.25],[-80.76,-1.97],[-80.93,-1.06],[-80.58,-0.91],[-80.02,0.36],[-80.09,0.77],[-78.86,1.38],[-77.67,0.83],[-77.42,0.4],[-76.29,0.42],[-75.37,-0.15]]]]],
["PRI","Puerto Rico",[[[[-67.1,18.52],[-65.59,18.23],[-65.85,17.98],[-67.18,17.95],[-67.1,18.52]]]]],
["JAM","Jamaica",[[[[-78.34,18.23],[-76.9,18.4],[-76.2,17.89],[-77.21,17.7],[-78.34,18.23]]]]],
["CUB","Cuba",[[[[-82.27,23.19],[-80.62,23.11],[-79.28,22.4],[-78.35,22.51],[-76.52,21.21],[-75.6,21.02],[-75.67,20.74],[-74.18,20.28],[-74.96,19.92],[-77.76,19.86],[-77.09,20.41],[-78.14,20.74],[-78.72,21.6],[-82.17,22.39],[-81.8,22.64],[-82.78,22.69],[-84.05,21.91],[-84.97,21.9],[-83.78,22.79],[-82.27,23.19]]]]],
["ZWE","Zimbabwe",[[[[31.19,-22.25],[29.43,-22.09],[28.02,-21.49],[27.72,-20.5],[26.16,-19.29],[25.26,-17.74],[27.04,-17.94],[28.95,-16.04],[30.27,-15.51],[30.34,-15.88],[31.17,-15.86],[32.85,-16.71],[32.66,-20.3],[31.19,-22.25]]]]],
["BWA","Botswana",[[[[29.43,-22.09],[27.12,-23.57],[26.49,-24.62],[25.94,-24.7],[25.66,-25.49],[24.21,-25.67],[23.31,-25.27],[21.61,-26.73],[20.89,-26.83],[20.76,-25.87],[19.9,-24.77],[19.9,-21.85],[20.88,-21.81],[20.91,-18.25],[23.2,-17.87],[23.58,-18.28],[25.26,-17.74],[26.16,-19.29],[27.72,-20.5],[28.02,-21.49],[29.43,-22.09]]]]],
["NAM","Namibia",[[[[19.9,-21.85],[19.89,-28.46],[18.46,-29.05],[17.39,-28.78],[16.82,-28.08],[16.34,-28.58],[15.21,-27.09],[14.26,-22.11],[13.35,-20.87],[12.61,-19.05],[11.79,-18.07],[11.73,-17.3],[13.46,-16.97],[14.06,-17.42],[18.26,-17.31],[18.96,-17.79],[21.38,-17.93],[24.03,-17.3],[25.08,-17.58],[23.58,-18.28],[23.2,-17.87],[20.91,-18.25],[20.88,-21.81],[19.9,-21.85]]]]],
["SEN","Senegal",[[[[-16.71,13.59],[-17.63,14.73],[-17.19,14.92],[-16.12,16.46],[-14.58,16.6],[-13.44,16.04],[-12.17,14.62],[-11.51,12.44],[-15.55,12.63],[-16.68,12.38],[-16.84,13.15],[-13.84,13.51],[-14.05,13.79],[-14.69,13.63],[-15.08,13.88],[-16.71,13.59]]]]],
["MLI","Mali",[[[[-11.46,12.08],[-12.17,14.62],[-11.83,14.8],[-11.67,15.39],[-10.65,15.13],[-9.55,15.49],[-5.54,15.5],[-5.32,16.2],[-6.45,24.96],[-4.92,24.97],[1.82,20.61],[2.06,20.14],[3.15,19.69],[3.16,19.06],[4.27,19.16],[4.27,16.85],[3.72,16.18],[3.64,15.57],[1.39,15.32],[1.02,14.97],[-1.07,14.97],[-2.0,14.56],[-3.1,13.54],[-4.01,13.47],[-4.43,12.54],[-5.22,11.71],[-5.4,10.37],[-6.05,10.1],[-6.21,10.52],[-6.85,10.14],[-8.03,10.21],[-8.28,10.79],[-8.62,10.81],[-8.38,11.39],[-9.13,12.31],[-10.17,11.84],[-11.04,12.21],[-11.46,12.08]]]]],
["MRT","Mauri\x74an\x69a",[[[[-17.06,21.0],[-16.85,21.33],[-12.93,21.33],[-13.12,22.77],[-12.87,23.28],[-11.94,23.37],[-11.97,25.93],[-8.69,25.88],[-8.68,27.4],[-4.92,24.97],[-6.45,24.96],[-5.32,16.2],[-5.54,15.5],[-9.55,15.49],[-10.65,15.13],[-11.67,15.39],[-11.83,14.8],[-12.17,14.62],[-13.44,16.04],[-14.58,16.6],[-16.12,16.46],[-16.46,16.14],[-16.15,18.11],[-16.28,20.09],[-17.06,21.0]]]]],
["BEN","Benin",[[[[2.69,6.26],[1.87,6.14],[1.62,6.83],[1.66,9.13],[1.43,9.83],[0.77,10.47],[1.45,11.55],[2.85,12.24],[3.61,11.66],[3.8,10.73],[3.71,10.06],[2.72,8.51],[2.69,6.26]]]]],
["NER","Niger",[[[[14.85,22.86],[15.1,21.31],[15.9,20.39],[15.25,16.63],[13.97,15.68],[13.54,14.37],[13.96,14.0],[13.95,13.35],[14.6,13.33],[14.18,12.48],[13.08,13.6],[12.3,13.04],[10.99,13.39],[9.01,12.83],[7.8,13.34],[6.82,13.12],[5.44,13.87],[4.11,13.53],[3.61,11.66],[2.85,12.24],[2.15,11.94],[2.18,12.63],[1.02,12.85],[0.99,13.34],[0.43,13.99],[0.37,14.93],[1.02,14.97],[1.39,15.32],[3.64,15.57],[3.72,16.18],[4.27,16.85],[4.27,19.16],[5.68,19.6],[12.0,23.47],[13.58,23.04],[14.14,22.49],[14.85,22.86]]]]],
["NGA","Nigeria",[[[[2.69,6.26],[2.72,8.51],[3.71,10.06],[3.68,12.55],[4.37,13.75],[5.44,13.87],[6.82,13.12],[7.8,13.34],[9.01,12.83],[10.99,13.39],[12.3,13.04],[13.08,13.6],[14.58,12.09],[14.42,11.57],[13.57,10.8],[11.75,6.98],[11.06,6.64],[10.12,7.04],[9.23,6.44],[8.5,4.77],[5.9,4.26],[4.33,6.27],[2.69,6.26]]]]],
["CMR","Cameroon",[[[[14.5,12.86],[14.89,12.22],[14.92,10.89],[15.47,9.98],[14.17,10.02],[13.95,9.55],[14.98,8.8],[15.44,7.69],[14.54,6.23],[14.48,4.73],[15.86,3.01],[15.94,1.73],[14.34,2.23],[9.65,2.28],[9.8,3.07],[8.49,4.5],[8.76,5.48],[9.23,6.44],[10.12,7.04],[11.06,6.64],[11.75,6.98],[13.57,10.8],[14.42,11.57],[14.58,12.09],[14.18,12.48],[14.5,12.86]]]]],
["TGO","Togo",[[[[0.9,11.0],[0.77,10.47],[1.43,9.83],[1.66,9.13],[1.62,6.83],[1.87,6.14],[1.06,5.93],[0.57,6.91],[0.71,8.31],[0.46,8.68],[0.37,10.19],[-0.05,10.71],[0.02,11.02],[0.9,11.0]]]]],
["GHA","Ghana",[[[[0.02,11.02],[0.71,8.31],[0.57,6.91],[1.06,5.93],[-1.96,4.71],[-2.86,4.99],[-3.24,6.25],[-2.56,8.22],[-2.94,10.96],[0.02,11.02]]]]],
["CIV","Côte d'Ivoire",[[[[-8.03,10.21],[-6.85,10.14],[-6.21,10.52],[-6.05,10.1],[-5.4,10.37],[-4.33,9.61],[-3.51,9.9],[-2.83,9.64],[-2.56,8.22],[-3.24,6.25],[-2.86,4.99],[-4.65,5.17],[-7.71,4.36],[-7.57,5.71],[-8.6,6.47],[-8.3,8.32],[-7.83,8.58],[-8.31,9.79],[-8.03,10.21]]]]],
["GIN","Guinea",[[[[-13.7,12.59],[-11.51,12.44],[-11.46,12.08],[-11.04,12.21],[-10.17,11.84],[-9.13,12.31],[-8.38,11.39],[-8.62,10.81],[-8.28,10.79],[-8.03,10.21],[-8.31,9.79],[-7.83,8.58],[-8.3,8.32],[-8.28,7.69],[-8.72,7.71],[-8.93,7.31],[-9.21,7.31],[-9.76,8.54],[-10.51,8.35],[-10.62,9.27],[-11.12,10.05],[-12.43,9.84],[-13.25,8.9],[-15.13,11.04],[-14.69,11.53],[-13.74,11.81],[-13.7,12.59]]]]],
["GNB","Guin\x65a-Bi\x73s\x61u",[[[[-16.68,12.38],[-13.7,12.59],[-13.74,11.81],[-14.69,11.53],[-15.13,11.04],[-16.09,11.52],[-16.68,12.38]]]]],
["LBR","Liberia",[[[[-8.44,7.69],[-8.6,6.47],[-7.57,5.71],[-7.71,4.36],[-9.0,4.83],[-11.44,6.79],[-10.23,8.41],[-9.76,8.54],[-9.21,7.31],[-8.44,7.69]]]]],
["SLE","Sierra Leone",[[[[-13.25,8.9],[-12.43,9.84],[-11.12,10.05],[-10.62,9.27],[-10.51,8.35],[-10.23,8.41],[-11.44,6.79],[-12.95,7.8],[-13.25,8.9]]]]],
["BFA","Burkina Faso",[[[[-5.4,10.37],[-5.22,11.71],[-4.43,12.54],[-4.28,13.23],[-3.1,13.54],[-2.0,14.56],[-1.07,14.97],[0.37,14.93],[0.43,13.99],[0.99,13.34],[1.02,12.85],[2.18,12.63],[1.94,11.64],[0.9,11.0],[-2.94,10.96],[-2.83,9.64],[-3.51,9.9],[-4.33,9.61],[-5.4,10.37]]]]],
["CAF","Central African Rep.",[[[[27.37,5.23],[25.65,5.26],[24.81,4.9],[24.41,5.11],[23.3,4.61],[22.84,4.71],[22.41,4.03],[20.93,4.32],[19.47,5.03],[18.54,4.2],[18.45,3.5],[17.13,3.73],[16.01,2.27],[15.86,3.01],[14.48,4.73],[14.46,5.45],[14.54,6.23],[15.28,7.42],[17.96,7.89],[18.91,8.63],[18.81,8.98],[20.06,9.01],[21.0,9.48],[21.72,10.57],[22.86,11.14],[23.55,10.09],[23.46,8.95],[25.11,7.83],[25.12,7.5],[26.21,6.55],[26.47,5.95],[27.37,5.23]]]]],
["COG","Congo",[[[[18.45,3.5],[17.9,1.74],[17.64,-0.42],[16.41,-1.74],[15.97,-2.71],[16.01,-3.54],[14.58,-4.97],[14.14,-4.51],[13.6,-4.5],[13.26,-4.88],[12.62,-4.44],[11.91,-5.04],[11.09,-3.98],[11.86,-3.43],[11.48,-2.77],[12.5,-2.39],[12.58,-1.95],[13.11,-2.43],[13.99,-2.47],[14.43,-1.33],[14.32,-0.55],[13.84,0.04],[14.28,1.2],[13.28,1.31],[13.08,2.27],[14.34,2.23],[15.94,1.73],[16.54,3.2],[17.13,3.73],[18.45,3.5]]]]],
["GAB","Gabon",[[[[11.28,2.26],[12.95,2.32],[13.28,1.31],[14.28,1.2],[13.84,0.04],[14.32,-0.55],[14.43,-1.33],[13.99,-2.47],[13.11,-2.43],[12.58,-1.95],[12.5,-2.39],[11.48,-2.77],[11.86,-3.43],[11.09,-3.98],[8.8,-1.11],[9.49,1.01],[11.29,1.06],[11.28,2.26]]]]],
["GNQ","Eq. Guinea",[[[[9.65,2.28],[11.28,2.26],[11.29,1.06],[9.49,1.01],[9.31,1.16],[9.65,2.28]]]]],
["ZMB","Zambia",[[[[30.74,-8.34],[33.23,-9.68],[33.49,-10.53],[33.11,-11.61],[33.31,-12.44],[32.69,-13.71],[33.21,-13.97],[30.18,-14.8],[30.27,-15.51],[28.95,-16.04],[27.04,-17.94],[25.26,-17.74],[24.68,-17.35],[23.22,-17.52],[21.89,-16.08],[21.93,-12.9],[24.02,-12.91],[23.91,-10.93],[24.26,-10.95],[24.31,-11.26],[25.42,-11.33],[25.75,-11.78],[26.55,-11.92],[27.16,-11.61],[27.39,-12.13],[28.16,-12.27],[28.93,-13.25],[29.7,-13.26],[29.62,-12.18],[29.34,-12.36],[28.37,-11.79],[28.67,-9.61],[28.45,-9.16],[29.0,-8.41],[30.74,-8.34]]]]],
["MWI","Malawi",[[[[32.76,-9.23],[33.74,-9.42],[34.28,-10.16],[34.56,-13.58],[35.27,-13.89],[35.69,-14.61],[35.77,-15.9],[35.34,-16.11],[35.03,-16.8],[34.38,-16.18],[34.46,-14.61],[32.69,-13.71],[33.31,-12.44],[33.11,-11.61],[33.49,-10.53],[33.23,-9.68],[32.76,-9.23]]]]],
["MOZ","M\x6fza\x6d\x62ique",[[[[34.56,-11.52],[37.47,-11.57],[39.52,-10.9],[40.32,-10.32],[40.78,-14.69],[40.09,-16.1],[39.45,-16.72],[37.41,-17.59],[34.79,-19.78],[34.7,-20.5],[35.56,-22.09],[35.46,-24.12],[33.01,-25.36],[32.57,-25.73],[32.92,-26.22],[32.83,-26.74],[32.07,-26.73],[31.75,-25.48],[31.93,-24.37],[31.19,-22.25],[32.66,-20.3],[32.85,-16.71],[31.17,-15.86],[30.34,-15.88],[30.18,-14.8],[33.21,-13.97],[34.46,-14.61],[34.38,-16.18],[35.03,-16.8],[35.34,-16.11],[35.77,-15.9],[35.69,-14.61],[35.27,-13.89],[34.56,-13.58],[34.28,-12.28],[34.56,-11.52]]]]],
["SWZ","eSwatini",[[[[32.07,-26.73],[31.87,-27.18],[31.28,-27.29],[30.69,-26.74],[31.04,-25.73],[31.84,-25.84],[32.07,-26.73]]]]],
["AGO","Angola",[[[[13.0,-4.78],[12.63,-4.99],[12.18,-5.79],[11.91,-5.04],[12.62,-4.44],[13.0,-4.78]]],[[[12.32,-6.1],[16.33,-5.88],[17.47,-8.07],[19.02,-7.99],[19.42,-7.16],[20.09,-6.94],[20.6,-6.94],[20.51,-7.3],[21.73,-7.29],[21.88,-9.52],[22.21,-9.89],[22.16,-11.08],[23.46,-10.87],[23.91,-10.93],[24.02,-11.24],[24.02,-12.91],[21.93,-12.9],[21.89,-16.08],[23.22,-17.52],[21.38,-17.93],[18.96,-17.79],[18.26,-17.31],[14.06,-17.42],[13.46,-16.97],[11.73,-17.3],[11.64,-16.67],[12.18,-14.45],[12.74,-13.14],[13.63,-12.04],[13.74,-11.3],[12.88,-9.17],[13.24,-8.56],[12.32,-6.1]]]]],
["BDI","Burundi",[[[[30.47,-2.41],[30.75,-3.36],[29.75,-4.45],[29.34,-4.5],[29.02,-2.84],[29.63,-2.92],[29.94,-2.35],[30.47,-2.41]]]]],
["ISR","Israel",[[[[35.82,33.28],[35.55,32.39],[35.18,32.53],[34.97,31.87],[35.23,31.75],[34.93,31.35],[35.4,31.49],[35.42,31.1],[34.92,29.5],[34.27,31.22],[35.1,33.08],[35.82,33.28]]]]],
["LBN","Lebanon",[[[[35.82,33.28],[35.13,33.09],[36.0,34.64],[36.45,34.59],[36.61,34.2],[35.82,33.28]]]]],
["MDG","\x4d\x61dagas\x63ar",[[[[49.19,-12.04],[50.06,-13.56],[50.38,-15.71],[50.2,-16.0],[49.86,-15.41],[49.67,-15.71],[49.77,-16.88],[49.5,-17.11],[49.44,-17.95],[47.1,-24.94],[45.41,-25.6],[44.04,-24.99],[43.35,-22.78],[43.43,-21.34],[43.89,-21.16],[44.46,-19.44],[43.96,-17.41],[44.45,-16.22],[46.31,-15.78],[47.71,-14.59],[48.01,-14.09],[47.87,-13.66],[48.29,-13.78],[49.19,-12.04]]]]],
["PSE","\x50a\x6cestin\x65",[[[[35.4,31.49],[34.93,31.35],[35.23,31.75],[34.97,31.87],[35.18,32.53],[35.55,32.39],[35.4,31.49]]]]],
["GMB","Gambia",[[[[-16.71,13.59],[-15.08,13.88],[-14.69,13.63],[-14.05,13.79],[-13.84,13.51],[-16.84,13.15],[-16.71,13.59]]]]],
["TUN","Tunisia",[[[[9.48,30.31],[9.06,32.1],[7.61,33.34],[7.52,34.1],[8.14,34.66],[8.42,36.95],[9.51,37.35],[10.21,37.23],[10.18,36.72],[11.03,37.09],[10.6,36.41],[10.59,35.95],[10.94,35.7],[10.81,34.83],[10.15,34.33],[10.34,33.79],[10.86,33.77],[11.49,33.14],[11.43,32.37],[9.95,31.38],[9.97,30.54],[9.48,30.31]]]]],
["DZA","Algeria",[[[[-8.68,27.4],[-8.67,28.84],[-7.06,29.58],[-5.24,30.0],[-4.86,30.5],[-3.69,30.9],[-3.65,31.64],[-1.31,32.26],[-1.12,32.65],[-2.17,35.17],[-1.21,35.71],[1.47,36.61],[5.32,36.72],[6.26,37.11],[8.42,36.95],[8.14,34.66],[7.52,34.1],[7.61,33.34],[9.06,32.1],[9.81,29.42],[9.72,26.51],[9.32,26.09],[10.3,24.38],[10.77,24.56],[12.0,23.47],[5.68,19.6],[3.16,19.06],[3.15,19.69],[2.06,20.14],[1.82,20.61],[-8.68,27.4]]]]],
["JOR","Jordan",[[[[34.92,29.5],[35.72,32.71],[36.83,32.31],[38.79,33.38],[39.2,32.16],[37.0,31.51],[38.0,30.51],[36.07,29.2],[34.92,29.5]]]]],
["ARE","United Arab Emirates",[[[[51.58,24.25],[51.79,24.02],[54.01,24.12],[56.07,26.06],[56.26,25.71],[56.4,24.92],[55.89,24.92],[55.98,24.13],[55.53,23.93],[55.01,22.5],[52.0,23.0],[51.58,24.25]]]]],
["QAT","Qatar",[[[[50.81,24.75],[50.74,25.48],[51.29,26.11],[51.61,25.22],[51.39,24.63],[50.81,24.75]]]]],
["KWT","Kuwait",[[[[47.97,29.98],[48.42,28.55],[47.71,28.53],[47.46,29.0],[46.57,29.1],[47.3,30.06],[47.97,29.98]]]]],
["IRQ","Iraq",[[[[39.2,32.16],[38.79,33.38],[41.01,34.42],[41.38,35.63],[41.29,36.36],[42.78,37.39],[44.29,37.0],[44.77,37.17],[45.42,35.98],[46.08,35.68],[46.15,35.09],[45.65,34.75],[45.42,33.97],[46.11,33.02],[47.33,32.47],[47.85,31.71],[47.69,30.98],[48.0,30.99],[48.01,30.45],[48.57,29.93],[47.3,30.06],[46.57,29.1],[44.71,29.18],[41.89,31.19],[39.2,32.16]]]]],
["OMN","Oman",[[[[55.21,22.71],[55.53,23.93],[55.98,24.13],[55.89,24.92],[56.4,24.92],[57.4,23.88],[58.73,23.57],[59.81,22.31],[58.49,20.43],[57.83,20.24],[57.69,18.94],[56.61,18.57],[56.28,17.88],[55.66,17.88],[54.79,16.95],[54.24,17.04],[53.11,16.65],[52.0,19.0],[55.0,20.0],[55.67,22.0],[55.21,22.71]]],[[[56.26,25.71],[56.07,26.06],[56.36,26.4],[56.49,26.31],[56.26,25.71]]]]],
["VUT","Vanuatu",[[[[167.22,-15.89],[167.84,-16.47],[167.52,-16.6],[167.22,-15.89]]],[[[167.27,-15.74],[166.65,-15.39],[166.63,-14.63],[167.11,-14.93],[167.27,-15.74]]]]],
["KHM","Cambodia",[[[[102.58,12.19],[102.35,13.39],[102.99,14.23],[104.28,14.42],[106.04,13.88],[106.5,14.57],[107.38,14.2],[107.61,13.54],[107.49,12.34],[105.81,11.57],[106.25,10.96],[105.2,10.89],[104.33,10.49],[103.5,10.63],[102.58,12.19]]]]],
["THA","Thailand",[[[[105.22,14.27],[102.99,14.23],[102.35,13.39],[102.58,12.19],[101.69,12.65],[100.83,12.63],[100.98,13.41],[100.1,13.41],[100.02,12.31],[99.15,9.96],[99.22,9.24],[99.87,9.21],[100.46,7.43],[102.14,6.22],[101.81,5.81],[101.15,5.69],[101.08,6.2],[100.26,6.64],[100.09,6.46],[98.5,8.38],[98.34,7.79],[98.15,8.35],[98.55,9.93],[99.59,11.89],[99.1,13.83],[98.19,15.12],[98.54,15.31],[98.9,16.18],[97.38,18.45],[97.8,18.63],[98.25,19.71],[98.96,19.75],[100.12,20.42],[100.55,20.11],[100.61,19.51],[101.28,19.46],[101.06,17.51],[102.11,18.11],[103.0,17.96],[103.2,18.31],[103.96,18.24],[104.72,17.43],[104.78,16.44],[105.59,15.57],[105.54,14.72],[105.22,14.27]]]]],
["LAO","Laos",[[[[107.38,14.2],[106.5,14.57],[106.04,13.88],[105.22,14.27],[105.54,14.72],[105.59,15.57],[104.78,16.44],[104.72,17.43],[103.96,18.24],[103.2,18.31],[103.0,17.96],[102.11,18.11],[101.06,17.51],[101.28,19.46],[100.61,19.51],[100.55,20.11],[100.12,20.42],[101.18,21.44],[101.27,21.2],[101.8,21.17],[101.65,22.32],[102.17,22.46],[103.2,20.77],[104.44,20.76],[104.82,19.89],[103.9,19.27],[105.09,18.67],[107.31,15.91],[107.56,15.2],[107.38,14.2]]]]],
["MMR","Myanmar",[[[[101.18,21.44],[98.96,19.75],[98.25,19.71],[97.8,18.63],[97.38,18.45],[98.9,16.18],[98.54,15.31],[98.19,15.12],[99.1,13.83],[99.59,11.89],[98.55,9.93],[98.46,10.68],[98.76,11.44],[98.43,12.03],[98.51,13.12],[98.1,13.64],[97.6,16.1],[97.16,16.93],[95.37,15.71],[94.19,16.04],[94.53,17.28],[94.32,18.21],[93.54,19.37],[93.66,19.73],[93.08,19.86],[92.37,20.67],[92.3,21.48],[92.65,21.32],[92.67,22.04],[93.17,22.28],[93.33,24.08],[94.11,23.85],[95.16,26.0],[95.12,26.57],[96.42,27.26],[97.13,27.08],[97.05,27.7],[97.4,27.88],[97.33,28.26],[97.91,28.34],[98.68,27.51],[98.67,25.92],[97.72,25.08],[97.6,23.9],[98.66,24.06],[98.9,23.14],[99.53,22.95],[99.24,22.12],[100.42,21.56],[101.15,21.85],[101.18,21.44]]]]],
["VNM","Vietnam",[[[[104.33,10.49],[105.2,10.89],[106.25,10.96],[105.81,11.57],[107.49,12.34],[107.56,15.2],[107.31,15.91],[105.09,18.67],[103.9,19.27],[104.82,19.89],[104.44,20.76],[103.2,20.77],[102.17,22.46],[104.48,22.82],[105.33,23.35],[106.73,22.79],[106.57,22.22],[107.04,21.81],[108.05,21.55],[106.72,20.7],[105.88,19.75],[105.66,19.06],[107.36,16.7],[108.88,15.28],[109.34,13.43],[109.2,11.67],[105.16,8.6],[104.8,9.24],[105.08,9.92],[104.33,10.49]]]]],
["PRK","North Korea",[[[[130.78,42.22],[130.78,42.22],[130.78,42.22],[130.78,42.22]]],[[[129.99,42.99],[130.78,42.22],[130.4,42.28],[129.67,41.6],[129.71,40.88],[127.53,39.76],[127.39,39.21],[128.35,38.61],[128.21,38.37],[127.07,38.26],[126.68,37.8],[125.69,37.94],[125.28,37.67],[124.71,38.11],[125.22,38.67],[125.39,39.39],[124.27,39.93],[125.08,40.57],[126.18,41.11],[126.87,41.82],[127.34,41.5],[128.21,41.47],[128.05,41.99],[129.6,42.42],[129.99,42.99]]]]],
["KOR","South Korea",[[[[126.17,37.75],[128.35,38.61],[129.46,36.78],[129.47,35.63],[129.09,35.08],[126.49,34.39],[126.56,35.68],[126.12,36.73],[126.86,36.89],[126.17,37.75]]]]],
["MNG","Mongolia",[[[[87.75,49.3],[92.23,50.8],[94.15,50.48],[94.82,50.01],[97.26,49.73],[98.23,50.42],[97.83,51.01],[98.86,52.05],[102.07,51.26],[102.26,50.51],[103.68,50.09],[105.89,50.41],[106.89,50.27],[108.48,49.28],[110.66,49.13],[112.9,49.54],[114.36,50.25],[115.49,49.81],[116.68,49.89],[115.49,48.14],[115.74,47.73],[117.3,47.7],[118.06,48.07],[119.77,47.05],[119.66,46.69],[117.42,46.67],[115.99,45.73],[113.46,44.81],[111.87,45.1],[111.35,44.46],[111.83,43.74],[110.41,42.87],[106.13,42.13],[104.96,41.6],[104.52,41.91],[103.31,41.91],[100.85,42.66],[96.35,42.73],[95.31,44.24],[93.48,44.98],[90.95,45.29],[90.59,45.72],[90.97,46.89],[90.28,47.69],[88.85,48.07],[88.01,48.6],[87.75,49.3]]]]],
["IND","India",[[[[97.33,28.26],[97.4,27.88],[97.05,27.7],[97.13,27.08],[96.42,27.26],[95.12,26.57],[95.16,26.0],[94.11,23.85],[93.33,24.08],[93.17,22.28],[92.67,22.04],[92.15,23.63],[91.87,23.62],[91.71,22.99],[91.16,23.5],[91.47,24.07],[91.92,24.13],[92.38,24.98],[89.92,25.27],[89.83,25.97],[88.56,26.45],[88.21,25.77],[88.93,25.24],[88.08,24.5],[88.7,24.23],[88.53,23.63],[89.03,22.06],[88.89,21.69],[86.98,21.5],[87.03,20.74],[86.5,20.15],[85.06,19.48],[82.19,17.02],[82.19,16.56],[80.32,15.9],[80.03,15.14],[80.29,13.01],[79.86,12.06],[79.86,10.36],[79.34,10.31],[78.89,9.55],[79.19,9.22],[78.28,8.93],[77.54,7.97],[76.59,8.9],[75.75,11.31],[74.86,12.74],[74.44,14.62],[73.53,15.99],[72.63,21.36],[71.18,20.76],[70.47,20.88],[69.16,22.09],[69.64,22.45],[69.35,22.84],[68.18,23.69],[68.84,24.36],[71.04,24.36],[70.84,25.22],[70.28,25.72],[70.17,26.49],[69.51,26.94],[70.62,27.99],[71.78,27.91],[74.42,30.98],[74.41,31.69],[75.26,32.27],[74.45,32.76],[73.75,34.32],[74.24,34.75],[75.76,34.5],[76.87,34.65],[77.84,35.49],[78.91,34.32],[78.81,33.51],[79.21,32.99],[79.18,32.48],[78.46,32.62],[78.74,31.52],[81.11,30.18],[80.48,29.73],[80.09,28.79],[83.3,27.36],[84.68,27.23],[85.25,26.73],[88.06,26.41],[88.12,27.88],[88.73,28.09],[88.84,27.1],[89.74,26.72],[92.03,26.84],[92.1,27.45],[91.7,27.77],[92.5,27.9],[94.57,29.28],[95.4,29.03],[96.12,29.45],[96.59,28.83],[96.25,28.41],[97.33,28.26]]]]],
["BGD","Ba\x6eg\x6ca\x64esh",[[[[92.15,23.63],[92.65,21.32],[92.3,21.48],[92.37,20.67],[91.42,22.77],[90.5,22.81],[90.59,22.39],[90.27,21.84],[89.03,22.06],[88.53,23.63],[88.7,24.23],[88.08,24.5],[88.93,25.24],[88.21,25.77],[88.56,26.45],[89.83,25.97],[89.92,25.27],[92.38,24.98],[91.92,24.13],[91.47,24.07],[91.16,23.5],[91.71,22.99],[91.87,23.62],[92.15,23.63]]]]],
["BTN","Bhutan",[[[[90.02,28.3],[92.1,27.45],[92.03,26.84],[89.74,26.72],[88.84,27.1],[89.48,28.04],[90.02,28.3]]]]],
["NPL","Nepal",[[[[88.12,27.88],[88.06,26.41],[87.23,26.4],[85.25,26.73],[84.68,27.23],[83.3,27.36],[80.09,28.79],[80.48,29.73],[81.53,30.42],[85.82,28.2],[88.12,27.88]]]]],
["PAK","Pakistan",[[[[77.84,35.49],[76.87,34.65],[75.76,34.5],[74.24,34.75],[73.75,34.32],[74.45,32.76],[75.26,32.27],[74.41,31.69],[74.42,30.98],[71.78,27.91],[70.62,27.99],[69.51,26.94],[70.17,26.49],[70.28,25.72],[70.84,25.22],[71.04,24.36],[68.84,24.36],[68.18,23.69],[67.44,23.94],[66.37,25.43],[61.5,25.08],[61.87,26.24],[63.32,26.76],[63.23,27.22],[62.76,27.38],[62.73,28.26],[61.77,28.7],[60.87,29.83],[62.55,29.32],[65.05,29.47],[66.35,29.89],[66.38,30.74],[66.94,31.3],[67.68,31.3],[67.79,31.58],[68.93,31.62],[69.32,31.9],[69.26,32.5],[69.69,33.11],[70.32,33.36],[69.93,34.02],[70.88,33.99],[71.12,34.73],[71.61,35.15],[71.26,36.07],[71.85,36.51],[75.16,37.13],[75.9,36.67],[76.19,35.9],[77.84,35.49]]]]],
["AFG","Afgha\x6eis\x74a\x6e",[[[[65.75,37.66],[68.14,37.02],[68.86,37.34],[69.2,37.15],[69.52,37.61],[70.12,37.59],[70.81,38.49],[71.35,38.26],[71.45,37.07],[71.84,36.74],[73.26,37.5],[74.98,37.42],[75.16,37.13],[71.85,36.51],[71.26,36.07],[71.61,35.15],[71.12,34.73],[70.88,33.99],[69.93,34.02],[70.32,33.36],[69.69,33.11],[69.26,32.5],[69.32,31.9],[68.93,31.62],[67.79,31.58],[67.68,31.3],[66.94,31.3],[66.38,30.74],[66.35,29.89],[65.05,29.47],[62.55,29.32],[60.87,29.83],[61.78,30.74],[61.7,31.38],[60.94,31.55],[60.54,32.98],[60.96,33.53],[60.53,33.68],[61.21,35.65],[62.23,35.27],[62.98,35.4],[63.19,35.86],[64.55,36.31],[64.75,37.11],[65.59,37.31],[65.75,37.66]]]]],
["TJK","\x54ajik\x69st\x61n",[[[[67.83,37.14],[68.39,38.16],[68.18,38.9],[67.44,39.14],[67.7,39.58],[68.54,39.53],[69.33,40.73],[70.67,40.96],[70.46,40.5],[70.6,40.22],[71.01,40.24],[70.65,39.94],[69.56,40.1],[69.46,39.53],[70.55,39.6],[71.78,39.28],[73.68,39.43],[73.93,38.51],[74.86,38.38],[74.98,37.42],[73.26,37.5],[71.84,36.74],[71.45,37.07],[71.35,38.26],[70.81,38.49],[70.12,37.59],[69.52,37.61],[69.2,37.15],[68.86,37.34],[67.83,37.14]]]]],
["KGZ","Kyrgy\x7as\x74a\x6e",[[[[70.96,42.27],[71.19,42.7],[71.84,42.85],[73.49,42.5],[73.65,43.09],[74.21,43.3],[75.64,42.88],[79.14,42.86],[80.26,42.35],[78.19,41.19],[76.9,41.07],[76.53,40.43],[74.78,40.37],[73.82,39.89],[73.96,39.66],[73.68,39.43],[71.78,39.28],[70.55,39.6],[69.46,39.53],[69.56,40.1],[70.65,39.94],[71.01,40.24],[71.77,40.15],[73.06,40.87],[71.87,41.39],[71.16,41.14],[70.42,41.52],[71.26,42.17],[70.96,42.27]]]]],
["TKM","Turkm\x65nis\x74a\x6e",[[[[52.5,41.78],[54.08,42.32],[54.76,42.04],[55.46,41.26],[57.1,41.32],[56.93,41.83],[58.63,42.75],[59.98,42.22],[60.08,41.43],[60.47,41.22],[61.88,41.08],[62.37,40.05],[64.17,38.89],[66.55,37.97],[66.52,37.36],[65.75,37.66],[65.59,37.31],[64.75,37.11],[64.55,36.31],[63.19,35.86],[62.98,35.4],[62.23,35.27],[61.21,35.65],[61.12,36.49],[60.38,36.53],[59.23,37.41],[57.33,38.03],[55.51,37.96],[54.8,37.39],[53.92,37.2],[53.88,38.95],[53.1,39.29],[53.36,39.98],[52.69,40.03],[52.92,40.88],[53.86,40.63],[54.74,40.95],[53.72,42.12],[52.92,41.87],[52.81,41.14],[52.5,41.78]]]]],
["IRN","Iran",[[[[48.57,29.93],[48.01,30.45],[48.0,30.99],[47.69,30.98],[47.85,31.71],[47.33,32.47],[46.11,33.02],[45.42,33.97],[45.65,34.75],[46.15,35.09],[46.08,35.68],[45.42,35.98],[44.23,37.97],[44.42,38.28],[44.11,39.43],[44.79,39.71],[45.46,38.87],[46.14,38.74],[48.06,39.58],[48.36,39.29],[48.01,38.79],[48.88,38.32],[49.2,37.58],[50.15,37.37],[50.84,36.87],[52.26,36.7],[53.83,36.97],[55.51,37.96],[56.62,38.12],[59.23,37.41],[60.38,36.53],[61.12,36.49],[61.21,35.65],[60.53,33.68],[60.96,33.53],[60.54,32.98],[60.94,31.55],[61.7,31.38],[61.78,30.74],[60.87,29.83],[61.77,28.7],[62.73,28.26],[62.76,27.38],[63.23,27.22],[63.32,26.76],[61.87,26.24],[61.5,25.08],[57.4,25.74],[56.97,26.97],[56.49,27.14],[54.72,26.48],[53.49,26.81],[52.48,27.58],[51.52,27.87],[50.12,30.15],[49.58,29.99],[48.94,30.32],[48.57,29.93]]]]],
["SYR","Syria",[[[[35.72,32.71],[36.07,33.82],[36.61,34.2],[36.45,34.59],[36.0,34.64],[35.91,35.41],[36.69,36.26],[36.74,36.82],[37.07,36.62],[38.17,36.9],[39.52,36.72],[42.35,37.23],[41.29,36.36],[41.38,35.63],[41.01,34.42],[36.83,32.31],[35.72,32.71]]]]],
["ARM","Armenia",[[[[46.51,38.77],[46.14,38.74],[45.74,39.47],[43.66,40.25],[43.58,41.09],[44.97,41.25],[45.56,40.81],[45.36,40.56],[45.89,40.22],[45.61,39.9],[46.48,39.46],[46.51,38.77]]]]],
["SWE","Sweden",[[[[11.03,58.86],[12.3,60.12],[12.63,61.29],[11.99,61.8],[11.93,63.13],[12.58,64.07],[13.57,64.05],[13.92,64.45],[13.56,64.79],[16.77,68.01],[17.73,68.01],[17.99,68.57],[19.88,68.41],[20.03,69.07],[20.65,69.11],[23.54,67.94],[23.57,66.4],[23.9,66.01],[22.18,65.72],[21.21,65.03],[21.37,64.41],[17.85,62.75],[17.12,61.34],[18.79,60.08],[17.87,58.95],[16.83,58.72],[16.45,57.04],[15.88,56.1],[14.67,56.2],[14.1,55.41],[12.94,55.36],[11.03,58.86]]]]],
["BLR","Belarus",[[[[28.18,56.17],[29.37,55.67],[30.87,55.55],[30.76,54.81],[31.73,53.79],[32.69,53.35],[31.31,53.07],[31.79,52.1],[30.93,52.04],[30.56,51.32],[25.33,51.91],[23.53,51.58],[23.2,52.49],[23.8,52.69],[23.48,53.91],[25.54,54.28],[25.77,54.85],[26.59,55.17],[26.49,55.62],[28.18,56.17]]]]],
["UKR","Ukraine",[[[[30.93,52.04],[33.75,52.34],[34.39,51.77],[34.22,51.26],[35.02,51.21],[35.36,50.58],[36.63,50.23],[37.39,50.38],[38.01,49.92],[40.07,49.6],[39.67,48.78],[39.9,48.23],[39.74,47.9],[38.77,47.83],[38.26,47.55],[38.22,47.1],[34.96,46.27],[35.01,45.74],[33.7,46.22],[33.44,45.97],[31.74,46.33],[31.68,46.71],[30.75,46.58],[29.6,45.29],[28.68,45.3],[28.23,45.49],[28.86,46.44],[30.02,46.42],[29.05,47.51],[29.12,47.85],[28.67,48.12],[27.52,48.47],[24.87,47.74],[23.14,48.1],[22.71,47.88],[22.09,48.42],[22.56,49.09],[22.78,49.03],[22.52,49.48],[23.43,50.31],[23.92,50.42],[24.03,50.71],[23.53,51.58],[25.33,51.91],[30.56,51.32],[30.93,52.04]]]]],
["POL","Poland",[[[[23.48,53.91],[23.8,52.69],[23.2,52.49],[24.03,50.71],[22.52,49.48],[22.78,49.03],[21.61,49.47],[19.83,49.22],[19.32,49.57],[18.91,49.44],[18.39,49.99],[17.65,50.05],[17.55,50.36],[16.87,50.47],[16.72,50.22],[16.18,50.42],[16.24,50.7],[15.02,51.11],[14.07,52.98],[14.35,53.25],[14.12,53.76],[17.62,54.85],[18.62,54.68],[18.7,54.44],[22.73,54.33],[23.48,53.91]]]]],
["AUT","Austria",[[[[16.96,48.6],[16.9,47.71],[16.34,47.71],[16.53,47.5],[16.01,46.68],[14.63,46.43],[12.38,46.77],[12.15,47.12],[11.05,46.75],[9.48,47.1],[9.59,47.53],[9.9,47.58],[10.4,47.3],[10.54,47.57],[12.14,47.7],[12.93,47.47],[12.88,48.29],[13.6,48.88],[14.34,48.56],[15.25,49.04],[16.5,48.79],[16.96,48.6]]]]],
["HUN","Hungary",[[[[22.09,48.42],[22.71,47.88],[22.1,47.67],[21.02,46.32],[18.46,45.76],[17.63,45.95],[16.2,46.85],[16.53,47.5],[16.34,47.71],[16.9,47.71],[16.98,48.12],[17.86,47.76],[20.8,48.62],[22.09,48.42]]]]],
["MDA","Moldova",[[[[26.62,48.22],[27.52,48.47],[28.67,48.12],[29.12,47.85],[29.05,47.51],[30.02,46.42],[28.86,46.44],[28.23,45.49],[28.13,46.81],[26.62,48.22]]]]],
["ROU","Romania",[[[[28.23,45.49],[29.6,45.29],[29.63,45.04],[28.84,44.91],[28.56,43.71],[27.24,44.18],[25.57,43.69],[22.94,43.82],[22.47,44.41],[22.71,44.58],[22.15,44.48],[21.56,44.77],[21.48,45.18],[20.22,46.13],[21.02,46.32],[22.1,47.67],[23.14,48.1],[24.87,47.74],[26.62,48.22],[28.13,46.81],[28.23,45.49]]]]],
["LTU","L\x69t\x68\x75ania",[[[[26.49,55.62],[26.59,55.17],[25.77,54.85],[25.54,54.28],[23.48,53.91],[22.73,54.33],[22.76,54.86],[21.27,55.19],[21.06,56.03],[22.2,56.34],[24.86,56.37],[26.49,55.62]]]]],
["LVA","Latvia",[[[[26.46,57.48],[27.77,57.24],[28.18,56.17],[26.49,55.62],[24.86,56.37],[22.2,56.34],[21.06,56.03],[21.09,56.78],[21.58,57.41],[22.52,57.75],[23.32,57.01],[24.12,57.03],[24.31,57.79],[25.16,57.97],[26.46,57.48]]]]],
["EST","Estonia",[[[[25.86,59.61],[28.13,59.3],[27.42,58.72],[27.72,57.79],[27.29,57.47],[26.46,57.48],[25.16,57.97],[24.31,57.79],[24.43,58.38],[24.06,58.26],[23.43,58.61],[23.34,59.19],[25.86,59.61]]]]],
["DEU","Germany",[[[[14.12,53.76],[14.35,53.25],[14.07,52.98],[15.02,51.11],[14.31,51.12],[12.24,50.27],[12.52,49.55],[13.6,48.88],[12.88,48.29],[12.93,47.47],[12.14,47.7],[10.54,47.57],[10.4,47.3],[8.52,47.83],[7.47,47.62],[8.1,49.02],[6.66,49.2],[6.19,49.46],[6.04,50.13],[5.99,51.85],[6.59,51.85],[6.84,52.23],[7.1,53.69],[7.94,53.75],[8.12,53.53],[8.8,54.02],[8.53,54.96],[9.92,54.98],[9.94,54.6],[10.95,54.36],[10.94,54.01],[12.52,54.47],[14.12,53.76]]]]],
["BGR","Bulgaria",[[[[22.66,44.23],[22.94,43.82],[25.57,43.69],[27.24,44.18],[28.56,43.71],[27.67,42.58],[28.0,42.01],[27.14,42.14],[26.12,41.83],[26.11,41.33],[25.2,41.23],[24.49,41.58],[22.95,41.34],[22.88,42.0],[22.38,42.32],[22.99,43.21],[22.5,43.64],[22.41,44.01],[22.66,44.23]]]]],
["GRC","Greece",[[[[26.29,35.3],[26.16,35.0],[24.72,34.92],[23.51,35.28],[23.7,35.71],[24.25,35.37],[26.29,35.3]]],[[[21.02,40.84],[24.49,41.58],[25.2,41.23],[26.11,41.33],[26.12,41.83],[26.6,41.56],[26.06,40.82],[24.93,40.95],[23.71,40.69],[24.41,40.12],[23.34,39.96],[22.81,40.48],[22.63,40.26],[23.35,39.19],[22.97,38.97],[24.03,38.22],[24.04,37.66],[23.12,37.92],[23.41,37.41],[22.77,37.31],[23.15,36.42],[22.49,36.41],[21.67,36.84],[21.12,38.31],[20.15,39.62],[21.02,40.84]]]]],
["TUR","Turkey",[[[[44.77,37.17],[44.29,37.0],[42.78,37.39],[39.52,36.72],[38.17,36.9],[37.07,36.62],[36.74,36.82],[36.69,36.26],[36.15,35.82],[35.78,36.27],[36.16,36.65],[34.71,36.8],[34.03,36.22],[32.51,36.11],[31.7,36.64],[30.62,36.68],[30.39,36.26],[29.7,36.14],[28.73,36.68],[27.64,36.66],[27.05,37.65],[26.32,38.21],[26.8,38.99],[26.17,39.46],[27.28,40.42],[28.82,40.46],[29.24,41.22],[31.15,41.09],[33.51,42.02],[35.17,42.04],[38.35,40.95],[40.37,41.01],[41.55,41.54],[42.62,41.58],[43.58,41.09],[43.66,40.25],[44.79,39.71],[44.11,39.43],[44.42,38.28],[44.23,37.97],[44.77,37.17]]],[[[26.12,41.83],[27.14,42.14],[28.0,42.01],[28.12,41.62],[28.99,41.3],[28.81,41.05],[27.62,41.0],[26.36,40.15],[26.06,40.82],[26.6,41.56],[26.12,41.83]]]]],
["ALB","Albania",[[[[21.02,40.84],[20.15,39.62],[19.41,40.25],[19.54,41.72],[19.3,42.2],[19.74,42.69],[20.52,42.22],[20.61,41.09],[21.02,40.84]]]]],
["HRV","Croatia",[[[[16.56,46.5],[17.63,45.95],[18.83,45.91],[19.39,45.24],[19.01,44.86],[17.0,45.23],[16.32,45.0],[15.96,45.23],[15.75,44.82],[17.67,43.03],[18.56,42.65],[18.45,42.48],[16.02,43.51],[15.17,44.24],[15.38,44.32],[14.9,45.08],[14.26,45.23],[13.95,44.8],[13.66,45.14],[13.72,45.5],[15.33,45.45],[15.77,46.24],[16.56,46.5]]]]],
["CHE","Switzer\x6ca\x6ed",[[[[9.59,47.53],[9.48,47.1],[10.44,46.89],[10.36,46.48],[9.18,46.44],[8.97,46.04],[8.32,46.16],[7.27,45.78],[6.5,46.43],[6.02,46.27],[6.04,46.73],[6.77,47.29],[6.74,47.54],[8.32,47.61],[8.52,47.83],[9.59,47.53]]]]],
["LUX","Lu\x78e\x6d\x62ourg",[[[[6.04,50.13],[6.19,49.46],[5.67,49.53],[5.78,50.09],[6.04,50.13]]]]],
["BEL","Belgium",[[[[6.16,50.8],[5.67,49.53],[4.8,49.99],[4.29,49.91],[3.12,50.78],[2.66,50.8],[2.51,51.15],[4.97,51.48],[6.16,50.8]]]]],
["NLD","Netherla\x6e\x64\x73",[[[[6.91,53.48],[7.09,53.14],[6.84,52.23],[6.59,51.85],[5.99,51.85],[6.16,50.8],[4.97,51.48],[3.31,51.35],[3.83,51.62],[4.71,53.09],[6.91,53.48]]]]],
["PRT","Portugal",[[[[-9.03,41.88],[-8.26,42.28],[-8.01,41.79],[-6.67,41.88],[-6.39,41.38],[-6.85,41.11],[-7.07,39.71],[-7.5,39.63],[-7.1,39.03],[-7.37,38.37],[-7.03,38.08],[-7.54,37.43],[-7.45,37.1],[-7.86,36.84],[-8.9,36.87],[-8.84,38.27],[-9.53,38.74],[-8.77,40.76],[-9.03,41.88]]]]],
["ESP","Spain",[[[[-7.45,37.1],[-7.54,37.43],[-7.03,38.08],[-7.37,38.37],[-7.1,39.03],[-7.5,39.63],[-7.07,39.71],[-6.85,41.11],[-6.39,41.38],[-6.67,41.88],[-8.01,41.79],[-8.26,42.28],[-9.03,41.88],[-8.98,42.59],[-9.39,43.03],[-7.98,43.75],[-1.9,43.42],[-1.5,43.03],[0.34,42.58],[0.7,42.8],[1.83,42.34],[2.99,42.47],[3.04,41.89],[2.09,41.23],[0.81,41.01],[-0.28,39.31],[0.11,38.74],[-0.47,38.29],[-0.68,37.64],[-1.44,37.44],[-2.15,36.67],[-4.37,36.68],[-5.38,35.95],[-5.87,36.03],[-6.52,36.94],[-7.45,37.1]]]]],
["IRL","Ireland",[[[[-6.2,53.87],[-6.03,53.15],[-6.79,52.26],[-8.56,51.67],[-9.98,51.82],[-9.17,52.86],[-9.69,53.88],[-7.57,55.13],[-7.37,54.6],[-7.57,54.06],[-6.2,53.87]]]]],
["NCL","New Caledonia",[[[[164.46,-20.12],[167.12,-22.16],[166.74,-22.4],[165.47,-21.68],[164.03,-20.11],[164.46,-20.12]]]]],
["SLB","Solomon Is.",[[[[161.32,-10.2],[162.4,-10.83],[161.7,-10.82],[161.32,-10.2]]],[[[161.68,-9.6],[161.53,-9.78],[160.58,-8.32],[160.92,-8.32],[161.68,-9.6]]],[[[160.85,-9.87],[159.85,-9.79],[159.7,-9.24],[160.36,-9.4],[160.85,-9.87]]],[[[159.64,-8.02],[159.92,-8.54],[158.21,-7.42],[158.36,-7.32],[159.64,-8.02]]],[[[156.54,-6.6],[157.54,-7.35],[156.9,-7.18],[156.54,-6.6]]]]],
["NZL","New Zealand",[[[[177.21,-39.15],[176.01,-41.29],[175.24,-41.69],[174.65,-41.28],[175.23,-40.46],[174.9,-39.91],[173.82,-39.51],[173.85,-39.15],[174.57,-38.8],[174.7,-37.38],[174.32,-36.53],[172.64,-34.53],[173.01,-34.45],[173.55,-35.01],[174.33,-35.27],[175.34,-37.21],[175.36,-36.53],[175.81,-36.8],[175.96,-37.56],[177.44,-37.96],[178.01,-37.58],[178.52,-37.7],[177.97,-39.17],[177.21,-39.15]]],[[[169.67,-43.56],[171.13,-42.51],[172.1,-40.96],[172.8,-40.49],[173.25,-41.33],[173.96,-40.93],[174.25,-41.35],[174.25,-41.77],[172.71,-43.37],[173.08,-43.85],[171.45,-44.24],[170.62,-45.91],[169.33,-46.64],[166.68,-46.22],[166.51,-45.85],[167.05,-45.11],[168.3,-44.12],[169.67,-43.56]]]]],
["AUS","A\x75\x73trali\x61",[[[[146.36,-41.14],[148.29,-40.88],[148.36,-42.06],[148.02,-42.41],[147.91,-43.21],[147.56,-42.94],[146.87,-43.63],[146.05,-43.55],[144.72,-41.16],[144.74,-40.7],[146.36,-41.14]]],[[[126.15,-32.22],[124.22,-32.96],[123.66,-33.89],[119.89,-33.98],[118.02,-35.06],[116.63,-35.03],[115.03,-34.2],[115.05,-33.62],[115.71,-33.26],[115.8,-32.21],[115.0,-30.03],[115.04,-29.46],[113.34,-26.12],[113.78,-26.55],[113.44,-25.62],[114.23,-26.3],[114.22,-25.79],[113.39,-24.38],[113.84,-23.06],[113.74,-22.48],[114.15,-21.76],[114.23,-22.52],[114.65,-21.83],[116.71,-20.7],[117.44,-20.75],[119.25,-19.95],[120.86,-19.68],[122.24,-18.2],[122.31,-17.25],[123.01,-16.41],[123.43,-17.27],[123.86,-17.07],[123.5,-16.6],[123.82,-16.11],[124.26,-16.33],[124.38,-15.57],[125.17,-14.68],[125.67,-14.51],[125.69,-14.23],[126.13,-14.35],[126.14,-14.1],[127.07,-13.82],[128.36,-14.87],[129.62,-14.97],[129.41,-14.42],[130.34,-13.36],[130.18,-13.11],[130.62,-12.54],[131.22,-12.18],[132.58,-12.11],[132.56,-11.6],[131.82,-11.27],[132.36,-11.13],[133.55,-11.79],[135.3,-12.25],[136.49,-11.86],[136.95,-12.35],[136.31,-13.29],[135.96,-13.32],[136.08,-13.72],[135.43,-14.72],[135.5,-15.0],[139.11,-17.06],[139.26,-17.37],[140.22,-17.71],[140.88,-17.37],[141.27,-16.39],[141.7,-15.04],[141.69,-12.41],[142.52,-10.67],[143.52,-12.83],[143.92,-14.55],[144.56,-14.17],[145.37,-14.98],[145.49,-16.29],[145.89,-16.91],[146.39,-18.96],[148.85,-20.39],[148.72,-20.63],[149.29,-21.26],[149.68,-22.34],[150.08,-22.12],[150.48,-22.56],[150.73,-22.4],[150.9,-23.46],[152.86,-25.27],[153.14,-26.07],[153.09,-27.26],[153.57,-28.11],[152.89,-31.64],[152.45,-32.55],[151.71,-33.04],[150.33,-35.67],[150.0,-37.43],[149.42,-37.77],[148.3,-37.81],[146.32,-39.04],[144.88,-38.42],[145.03,-37.9],[143.61,-38.81],[140.64,-38.02],[139.99,-37.4],[139.57,-36.14],[139.08,-35.73],[138.12,-35.61],[138.45,-35.13],[138.21,-34.38],[137.72,-35.08],[136.83,-35.26],[137.89,-33.64],[137.81,-32.9],[136.37,-34.09],[135.99,-34.89],[135.21,-34.48],[135.24,-33.95],[134.09,-32.85],[134.27,-32.62],[131.33,-31.5],[129.54,-31.59],[127.1,-32.28],[126.15,-32.22]]]]],
["LKA","Sri Lanka",[[[[81.79,7.52],[81.64,6.48],[80.35,5.97],[79.87,6.76],[79.7,8.2],[80.15,9.82],[80.84,9.27],[81.79,7.52]]]]],
["CHN","China",[[[[109.48,18.2],[108.66,18.51],[108.63,19.37],[109.12,19.82],[110.79,20.08],[111.01,19.7],[110.34,18.68],[109.48,18.2]]],[[[80.26,42.35],[80.18,42.92],[80.87,43.18],[79.97,44.92],[82.46,45.54],[83.18,47.33],[85.16,47.0],[85.72,47.45],[85.77,48.46],[86.6,48.55],[87.75,49.3],[88.01,48.6],[88.85,48.07],[90.28,47.69],[90.97,46.89],[90.59,45.72],[90.95,45.29],[93.48,44.98],[95.31,44.24],[96.35,42.73],[100.85,42.66],[103.31,41.91],[104.52,41.91],[104.96,41.6],[106.13,42.13],[109.24,42.52],[110.41,42.87],[111.83,43.74],[111.35,44.46],[111.87,45.1],[113.46,44.81],[115.99,45.73],[117.42,46.67],[119.66,46.69],[119.77,47.05],[118.06,48.07],[117.3,47.7],[115.74,47.73],[115.49,48.14],[116.68,49.89],[117.88,49.51],[119.29,50.14],[119.28,50.58],[120.74,51.96],[120.73,52.52],[120.18,52.75],[121.0,53.25],[122.25,53.43],[123.57,53.46],[125.95,52.79],[127.66,49.76],[129.4,49.44],[130.58,48.73],[130.99,47.79],[132.51,47.79],[135.03,48.48],[133.1,45.14],[131.88,45.32],[131.03,44.97],[131.29,44.11],[131.14,42.93],[130.63,42.9],[130.64,42.4],[129.99,42.99],[129.6,42.42],[128.05,41.99],[128.21,41.47],[127.34,41.5],[126.87,41.82],[124.27,39.93],[121.05,38.9],[121.59,39.36],[121.38,39.75],[122.17,40.42],[121.64,40.95],[119.64,39.9],[119.02,39.25],[118.04,39.2],[117.53,38.74],[118.06,38.06],[118.88,37.9],[118.91,37.45],[119.7,37.16],[120.82,37.87],[122.36,37.45],[122.52,36.93],[121.1,36.65],[119.66,35.61],[119.15,34.91],[120.23,34.36],[120.62,33.38],[121.91,31.69],[121.89,30.95],[121.26,30.68],[121.5,30.14],[122.09,29.83],[121.68,28.23],[121.13,28.14],[118.66,24.55],[115.89,22.78],[114.76,22.67],[114.15,22.22],[113.81,22.55],[113.24,22.05],[110.79,21.4],[110.44,20.34],[109.89,20.28],[109.63,21.01],[109.86,21.4],[107.04,21.81],[106.57,22.22],[106.73,22.79],[105.33,23.35],[104.48,22.82],[102.71,22.71],[101.65,22.32],[101.8,21.17],[101.27,21.2],[101.15,21.85],[100.42,21.56],[99.24,22.12],[99.53,22.95],[98.9,23.14],[98.66,24.06],[97.6,23.9],[97.72,25.08],[98.67,25.92],[98.68,27.51],[97.91,28.34],[96.25,28.41],[96.59,28.83],[96.12,29.45],[95.4,29.03],[94.57,29.28],[92.5,27.9],[91.7,27.77],[90.02,28.3],[88.81,27.3],[88.73,28.09],[88.12,27.88],[85.82,28.2],[84.23,28.84],[83.9,29.32],[82.33,30.12],[81.53,30.42],[81.11,30.18],[78.74,31.52],[78.46,32.62],[79.18,32.48],[79.21,32.99],[78.81,33.51],[78.91,34.32],[77.84,35.49],[76.19,35.9],[75.9,36.67],[74.98,37.42],[74.86,38.38],[73.93,38.51],[73.68,39.43],[73.96,39.66],[73.82,39.89],[74.78,40.37],[76.53,40.43],[76.9,41.07],[78.19,41.19],[80.26,42.35]]]]],
["TWN","Taiwan",[[[[121.95,25.0],[121.18,22.79],[120.75,21.97],[120.11,23.56],[121.5,25.3],[121.95,25.0]]]]],
["ITA","Italy",[[[[10.44,46.89],[11.05,46.75],[12.15,47.12],[12.38,46.77],[13.81,46.51],[13.94,45.59],[13.14,45.74],[12.33,45.38],[12.26,44.6],[12.59,44.09],[13.53,43.59],[14.03,42.76],[15.14,41.96],[15.93,41.96],[16.17,41.74],[15.89,41.54],[18.38,40.36],[18.29,39.81],[17.74,40.28],[16.87,40.44],[16.45,39.8],[17.17,39.42],[17.05,38.9],[16.64,38.84],[16.1,37.99],[15.68,37.91],[16.11,38.96],[15.41,40.05],[11.19,42.36],[10.51,42.93],[10.2,43.92],[8.89,44.37],[7.44,43.69],[7.55,44.13],[7.01,44.25],[6.75,45.03],[7.1,45.33],[6.84,45.99],[7.27,45.78],[8.32,46.16],[8.97,46.04],[9.18,46.44],[10.36,46.48],[10.44,46.89]]],[[[12.57,38.13],[15.52,38.23],[15.1,36.62],[12.43,37.61],[12.57,38.13]]],[[[8.71,40.9],[9.21,41.21],[9.81,40.5],[9.67,39.18],[9.21,39.24],[8.81,38.91],[8.43,39.17],[8.16,40.95],[8.71,40.9]]]]],
["DNK","Denmark",[[[[9.92,54.98],[8.53,54.96],[8.12,55.52],[8.09,56.54],[8.54,57.11],[9.42,57.17],[10.58,57.73],[10.25,56.89],[10.91,56.46],[9.65,55.47],[9.92,54.98]]],[[[12.37,56.11],[12.69,55.61],[12.09,54.8],[11.04,55.36],[10.9,55.78],[12.37,56.11]]]]],
["GBR","United Kingdom",[[[[-6.2,53.87],[-7.57,54.06],[-7.37,54.6],[-7.57,55.13],[-6.73,55.17],[-5.66,54.55],[-6.2,53.87]]],[[[-3.09,53.4],[-2.95,53.98],[-3.63,54.62],[-4.84,54.79],[-5.08,55.06],[-4.72,55.51],[-5.05,55.78],[-5.59,55.31],[-5.64,56.28],[-6.15,56.79],[-5.79,57.82],[-5.01,58.63],[-3.01,58.64],[-4.07,57.55],[-1.96,57.68],[-2.22,56.87],[-3.12,55.97],[-2.09,55.91],[-1.11,54.62],[-0.43,54.46],[0.47,52.93],[1.68,52.74],[1.56,52.1],[1.05,51.81],[1.45,51.29],[0.55,50.77],[-2.49,50.5],[-2.96,50.7],[-3.62,50.23],[-4.54,50.34],[-5.25,49.96],[-5.78,50.16],[-4.31,51.21],[-3.41,51.43],[-4.98,51.59],[-5.27,51.99],[-4.22,52.3],[-4.77,52.84],[-4.58,53.5],[-3.09,53.4]]]]],
["ISL","Iceland",[[[[-14.51,66.46],[-14.74,65.81],[-13.61,65.13],[-14.91,64.36],[-18.66,63.5],[-22.76,63.96],[-21.78,64.4],[-23.96,64.89],[-22.18,65.08],[-22.23,65.38],[-24.33,65.61],[-23.65,66.26],[-22.13,66.41],[-20.58,65.73],[-19.06,66.28],[-17.8,65.99],[-16.17,66.53],[-14.51,66.46]]]]],
["AZE","\x41\x7aerb\x61ijan",[[[[46.4,41.86],[47.82,41.15],[48.58,41.81],[49.62,40.57],[50.39,40.26],[49.57,40.18],[49.22,39.05],[48.86,38.82],[48.88,38.32],[48.01,38.79],[48.36,39.29],[48.06,39.58],[46.51,38.77],[46.48,39.46],[45.61,39.9],[45.89,40.22],[44.97,41.25],[45.22,41.41],[46.5,41.06],[46.15,41.72],[46.4,41.86]]],[[[46.14,38.74],[45.46,38.87],[44.79,39.71],[45.74,39.47],[46.14,38.74]]]]],
["GEO","Georgia",[[[[39.96,43.43],[42.39,43.22],[43.93,42.55],[45.47,42.5],[46.4,41.86],[46.15,41.72],[46.64,41.18],[45.22,41.41],[43.58,41.09],[42.62,41.58],[41.55,41.54],[41.7,41.96],[41.45,42.65],[39.96,43.43]]]]],
["PHL","Ph\x69lip\x70ines",[[[[121.26,12.21],[120.32,13.47],[121.18,13.43],[121.53,13.07],[121.26,12.21]]],[[[122.38,9.71],[122.95,10.88],[123.5,10.94],[123.34,10.27],[124.08,11.23],[123.98,10.28],[123.0,9.02],[122.38,9.71]]],[[[126.22,9.29],[126.54,7.19],[126.2,6.27],[125.83,7.29],[125.36,6.79],[125.68,6.05],[125.4,5.58],[124.22,6.16],[123.94,6.89],[124.24,7.36],[123.61,7.83],[123.3,7.42],[122.83,7.46],[122.09,6.9],[121.92,7.19],[122.31,8.03],[123.49,8.69],[123.84,8.24],[124.6,8.51],[124.76,8.96],[125.47,8.99],[125.41,9.76],[126.22,9.29]]],[[[119.69,10.55],[117.17,8.37],[118.99,10.38],[119.51,11.37],[119.69,10.55]]],[[[122.25,18.48],[122.17,17.81],[122.52,17.09],[122.25,16.26],[121.66,15.93],[121.51,15.12],[121.73,14.33],[122.7,14.34],[123.95,13.78],[124.08,12.54],[122.93,13.55],[122.67,13.19],[122.03,13.78],[121.13,13.64],[120.63,13.86],[120.99,14.53],[120.69,14.76],[120.56,14.4],[119.92,15.41],[119.88,16.36],[120.29,16.03],[120.72,18.51],[121.94,18.22],[122.25,18.48]]],[[[122.0,10.44],[121.88,11.89],[123.12,11.58],[123.1,11.17],[122.0,10.44]]],[[[125.23,12.54],[125.78,11.05],[125.01,11.31],[125.28,10.36],[124.8,10.13],[124.76,10.84],[124.46,10.89],[124.3,11.5],[124.89,11.42],[124.88,11.79],[124.27,12.56],[125.23,12.54]]]]],
["MYS","Malaysia",[[[[100.2,5.31],[100.26,6.64],[101.08,6.2],[101.15,5.69],[101.81,5.81],[102.14,6.22],[102.96,5.52],[103.38,4.86],[103.5,2.79],[103.85,2.52],[104.23,1.29],[103.52,1.23],[101.39,2.76],[100.2,5.31]]],[[[117.88,4.14],[115.87,4.31],[114.62,1.43],[113.81,1.22],[112.86,1.5],[111.8,0.9],[110.51,0.77],[109.83,1.34],[109.66,2.01],[110.4,1.66],[111.17,1.85],[111.37,2.7],[113.0,3.1],[114.2,4.53],[114.66,4.01],[114.87,4.35],[115.35,4.32],[115.45,5.45],[116.73,6.92],[117.13,6.93],[117.64,6.42],[117.69,5.99],[119.18,5.41],[119.11,5.02],[118.44,4.97],[118.62,4.48],[117.88,4.14]]]]],
["BRN","Brunei",[[[[115.45,5.45],[115.35,4.32],[114.87,4.35],[114.66,4.01],[114.2,4.53],[115.45,5.45]]]]],
["SVN","Slovenia",[[[[13.81,46.51],[14.63,46.43],[16.2,46.85],[16.56,46.5],[15.77,46.24],[15.33,45.45],[13.72,45.5],[13.94,45.59],[13.81,46.51]]]]],
["FIN","Finland",[[[[29.02,69.77],[28.45,68.36],[29.98,67.7],[29.05,66.94],[30.22,65.81],[29.54,64.95],[30.44,64.2],[30.04,63.55],[31.52,62.87],[31.14,62.36],[28.07,60.5],[22.87,59.85],[22.29,60.39],[21.32,60.72],[21.54,61.71],[21.06,62.61],[21.54,63.19],[25.4,65.11],[25.29,65.53],[23.9,66.01],[23.57,66.4],[23.54,67.94],[20.65,69.11],[21.24,69.37],[22.36,68.84],[24.74,68.65],[25.69,69.09],[26.18,69.83],[27.73,70.16],[29.02,69.77]]]]],
["SVK","Slovakia",[[[[22.56,49.09],[21.87,48.32],[20.8,48.62],[17.86,47.76],[16.98,48.12],[16.88,48.47],[17.1,48.82],[17.89,48.9],[18.55,49.5],[19.32,49.57],[19.83,49.22],[21.61,49.47],[22.56,49.09]]]]],
["CZE","Czechia",[[[[14.31,51.12],[16.24,50.7],[16.18,50.42],[16.72,50.22],[16.87,50.47],[17.55,50.36],[17.65,50.05],[18.39,49.99],[18.85,49.5],[16.96,48.6],[15.25,49.04],[14.34,48.56],[12.52,49.55],[12.24,50.27],[14.31,51.12]]]]],
["ERI","Eritrea",[[[[36.43,14.42],[36.85,16.96],[37.9,17.43],[38.41,18.0],[39.27,15.92],[43.08,12.7],[42.35,12.54],[40.9,14.12],[40.03,14.52],[39.1,14.74],[38.51,14.51],[37.91,14.96],[37.59,14.21],[36.43,14.42]]]]],
["JPN","Japan",[[[[141.88,39.18],[140.96,38.17],[140.98,37.14],[140.6,36.34],[140.77,35.84],[140.25,35.14],[138.98,34.67],[137.22,34.61],[135.79,33.46],[135.12,33.85],[135.08,34.6],[133.34,34.38],[132.16,33.9],[130.99,33.89],[132.0,33.15],[131.33,31.45],[130.69,31.03],[130.2,31.42],[130.45,32.32],[129.81,32.61],[129.41,33.3],[130.35,33.6],[132.62,35.43],[134.61,35.73],[135.68,35.53],[136.72,37.3],[137.39,36.83],[139.43,38.22],[140.05,39.44],[139.88,40.56],[140.31,41.2],[141.37,41.38],[141.91,39.99],[141.88,39.18]]],[[[144.61,43.96],[145.32,44.38],[145.54,43.26],[144.06,42.99],[143.18,42.0],[141.61,42.68],[141.07,41.58],[139.96,41.57],[139.82,42.56],[140.31,43.33],[141.38,43.39],[141.97,45.55],[143.14,44.51],[144.61,43.96]]],[[[132.37,33.46],[132.92,34.06],[133.49,33.94],[133.9,34.36],[134.64,34.15],[134.77,33.81],[134.2,33.2],[133.79,33.52],[133.28,33.29],[133.01,32.7],[132.36,32.99],[132.37,33.46]]]]],
["PRY","Paraguay",[[[[-58.18,-19.87],[-57.87,-20.73],[-57.94,-22.09],[-56.88,-22.28],[-56.47,-22.09],[-55.8,-22.36],[-55.4,-23.96],[-54.29,-24.02],[-54.79,-26.62],[-55.7,-27.39],[-56.49,-27.55],[-58.62,-27.12],[-57.63,-25.6],[-57.78,-25.16],[-60.85,-23.88],[-62.69,-22.25],[-61.79,-19.63],[-59.12,-19.36],[-58.18,-19.87]]]]],
["YEM","Yemen",[[[[52.0,19.0],[53.11,16.65],[52.39,16.38],[52.17,15.6],[49.57,14.71],[48.68,14.0],[45.63,13.29],[44.99,12.7],[43.48,12.64],[42.6,15.21],[42.81,15.26],[42.78,16.35],[43.22,16.67],[43.38,17.58],[43.79,17.32],[46.75,17.28],[47.0,16.95],[47.47,17.12],[48.18,18.17],[49.12,18.62],[52.0,19.0]]]]],
["SAU","Saudi Arabia",[[[[34.96,29.36],[36.07,29.2],[36.74,29.87],[37.5,30.0],[38.0,30.51],[37.0,31.51],[39.2,32.16],[41.89,31.19],[44.71,29.18],[47.46,29.0],[47.71,28.53],[48.42,28.55],[48.81,27.69],[50.15,26.69],[50.24,25.61],[50.81,24.75],[51.39,24.63],[52.0,23.0],[55.01,22.5],[55.21,22.71],[55.67,22.0],[55.0,20.0],[52.0,19.0],[49.12,18.62],[48.18,18.17],[47.47,17.12],[47.0,16.95],[46.75,17.28],[43.79,17.32],[43.38,17.58],[43.22,16.67],[42.78,16.35],[40.94,19.49],[39.8,20.34],[39.14,21.29],[39.07,22.58],[38.49,23.69],[37.48,24.29],[36.93,25.6],[35.13,28.06],[34.63,28.06],[34.96,29.36]]]]],
["N. CYPRUS","N. Cyprus",[[[[32.73,35.14],[32.95,35.39],[34.58,35.67],[33.9,35.25],[33.97,35.06],[32.73,35.14]]]]],
["CYP","Cyprus",[[[[32.26,35.1],[33.38,35.16],[34.0,34.98],[32.98,34.57],[32.49,34.7],[32.26,35.1]]]]],
["MAR","Morocco",[[[[-2.17,35.17],[-1.12,32.65],[-1.31,32.26],[-3.65,31.64],[-3.69,30.9],[-4.86,30.5],[-5.24,30.0],[-7.06,29.58],[-8.67,28.84],[-8.79,27.12],[-11.39,26.88],[-12.5,24.77],[-13.89,23.69],[-14.22,22.31],[-14.75,21.5],[-17.02,21.42],[-15.98,23.72],[-15.09,24.52],[-14.44,26.25],[-13.77,26.62],[-12.62,28.04],[-11.69,28.15],[-9.56,29.93],[-9.81,31.18],[-9.3,32.56],[-8.66,33.24],[-6.91,34.11],[-5.93,35.76],[-5.19,35.76],[-4.59,35.33],[-2.17,35.17]]]]],
["EGY","Egypt",[[[[36.87,22.0],[25.0,22.0],[25.0,29.24],[24.7,30.04],[24.96,30.66],[24.8,31.09],[25.16,31.57],[26.5,31.59],[28.91,30.87],[30.1,31.47],[30.98,31.56],[31.69,31.43],[31.96,30.93],[32.19,31.26],[33.77,30.97],[34.27,31.22],[34.92,29.5],[34.15,27.82],[33.92,27.65],[33.14,28.42],[32.32,29.76],[34.1,26.14],[35.69,23.93],[35.53,23.1],[36.87,22.0]]]]],
["LBY","Libya",[[[[25.0,29.24],[25.0,20.0],[23.85,20.0],[23.84,19.58],[15.86,23.41],[14.14,22.49],[13.58,23.04],[12.0,23.47],[10.77,24.56],[10.3,24.38],[9.32,26.09],[9.72,26.51],[9.86,28.96],[9.48,30.31],[9.97,30.54],[9.95,31.38],[11.43,32.37],[11.49,33.14],[15.25,32.27],[15.71,31.38],[19.09,30.27],[20.05,30.99],[19.82,31.75],[20.85,32.71],[22.9,32.64],[23.24,32.19],[24.92,31.9],[25.16,31.57],[24.8,31.09],[24.96,30.66],[24.7,30.04],[25.0,29.24]]]]],
["ETH","Ethiopia",[[[[47.79,8.0],[44.96,5.0],[43.66,4.96],[41.86,3.92],[41.17,3.92],[40.77,4.26],[39.56,3.42],[38.12,3.6],[36.86,4.45],[36.16,4.45],[35.82,4.78],[35.82,5.34],[35.3,5.51],[34.71,6.59],[33.57,7.71],[32.95,7.78],[33.29,8.35],[33.83,8.38],[34.26,10.63],[34.73,10.91],[35.26,12.08],[35.86,12.58],[36.43,14.42],[37.59,14.21],[37.91,14.96],[38.51,14.51],[39.1,14.74],[40.03,14.52],[41.6,13.45],[42.35,12.54],[41.66,11.63],[41.76,11.05],[42.78,10.93],[42.56,10.57],[43.68,9.18],[46.95,8.0],[47.79,8.0]]]]],
["DJI","Djibouti",[[[[42.35,12.54],[43.08,12.7],[43.32,12.39],[43.29,11.97],[42.72,11.74],[43.15,11.46],[42.78,10.93],[41.76,11.05],[41.66,11.63],[42.35,12.54]]]]],
["SOM\x41LILAN\x44","S\x6f\x6dali\x6cand",[[[[48.95,11.41],[48.94,9.45],[47.79,8.0],[46.95,8.0],[43.68,9.18],[42.56,10.57],[43.15,11.46],[44.12,10.45],[48.95,11.41]]]]],
["UGA","Uganda",[[[[33.9,-0.95],[30.77,-1.01],[29.58,-1.34],[29.88,0.6],[31.17,2.2],[30.77,2.34],[30.83,3.51],[31.25,3.78],[31.88,3.56],[33.39,3.79],[34.01,4.25],[34.48,3.56],[35.04,1.91],[33.89,0.11],[33.9,-0.95]]]]],
["RWA","Rwanda",[[[[30.42,-1.13],[30.82,-1.7],[30.76,-2.29],[29.94,-2.35],[29.63,-2.92],[29.02,-2.84],[29.29,-1.62],[30.42,-1.13]]]]],
["BIH","Bosnia and Herz.",[[[[18.56,42.65],[16.46,44.04],[15.75,44.82],[15.96,45.23],[16.32,45.0],[17.0,45.23],[19.37,44.86],[19.12,44.42],[19.6,44.04],[19.45,43.57],[18.71,43.2],[18.56,42.65]]]]],
["MKD","Mace\x64\x6fn\x69a",[[[[22.38,42.32],[22.88,42.0],[22.95,41.34],[21.02,40.84],[20.61,41.09],[20.46,41.52],[20.76,42.05],[22.38,42.32]]]]],
["SRB","Serbia",[[[[18.83,45.91],[20.22,46.13],[21.48,45.18],[21.56,44.77],[22.15,44.48],[22.71,44.58],[22.41,44.01],[22.99,43.21],[22.55,42.46],[21.58,42.25],[21.78,42.68],[20.81,43.27],[20.26,42.81],[19.22,43.52],[19.6,44.04],[19.12,44.42],[19.37,44.86],[19.01,44.86],[19.39,45.24],[18.83,45.91]]]]],
["MNE","\x4do\x6etenegr\x6f",[[[[20.07,42.59],[19.74,42.69],[19.3,42.2],[19.37,41.88],[18.45,42.48],[18.71,43.2],[19.22,43.52],[20.34,42.9],[20.07,42.59]]]]],
["KOSOVO","Kosovo",[[[[20.59,41.86],[20.07,42.59],[20.64,43.22],[21.78,42.68],[21.58,42.25],[20.59,41.86]]]]],
["TTO","Trinidad and Tobago",[[[[-61.68,10.76],[-60.9,10.86],[-60.94,10.11],[-61.95,10.09],[-61.68,10.76]]]]],
["SSD","S. Sudan",[[[[30.83,3.51],[29.72,4.6],[27.98,4.41],[27.21,5.55],[26.47,5.95],[26.21,6.55],[25.12,7.5],[25.11,7.83],[23.89,8.62],[24.54,8.92],[25.07,10.27],[25.79,10.41],[26.75,9.47],[27.11,9.64],[28.97,9.4],[30.0,10.29],[30.84,9.71],[31.35,9.81],[32.4,11.08],[32.07,11.97],[33.21,12.18],[33.21,10.72],[33.72,10.33],[33.97,8.68],[33.83,8.38],[33.29,8.35],[32.95,7.78],[33.57,7.71],[34.08,7.23],[35.3,5.51],[33.39,3.79],[31.88,3.56],[31.25,3.78],[30.83,3.51]]]]]
];
const _f9fc = new Set(["esc\x61la-o\x62jeto\x73","esca\x6ca-\x61cumulat\x69va"]);
const _da89 = new Set(["dist\x61nc\x69\x61s",'altitude',"pr\x6ffun\x64\x69dade"]);
function _123b(m){
const eixo=_da89.has(m.s.layout);
return m.data.filter(r=>r.values[0]!=null&&(eixo?r.values[0]>=0:r.values[0]>0))
.sort((a,b)=>a.values[0]-b.values[0]||a.index-b.index);
}
function estadoCameraAcumulada(m,_bef0){
const itens=_123b(m),n=itens.length;
const pos=clamp(_bef0,0,1)*Math.max(0,n-1),i=Math.min(Math.max(0,n-1),Math.floor(pos+1e-9)),j=Math.min(n-1,i+1);
const q=j>i?clamp(pos-i,0,1):0;
const _9758=_9b6f(m.s),_2723=clamp(.72*_9758.revelacao,.40,.86);
const zoom=_9758.janela===0?0:_84ab(clamp(q/_2723,0,1));
const entrada=_9758.janela===0?0:_84ab(clamp((q-_2723)/(1-_2723),0,1));
return{itens,n,i,j,q,zoom,entrada};
}
function _5f81(n,cols,x,y,w,h){
cols=Math.max(1,Math.min(n,cols));const _2dc1=Math.max(1,Math.ceil(n/cols));
return Array.from({length:n},(_,i)=>{const linha=Math.floor(i/cols),_db1b=Math.min(cols,n-linha*cols),cw=w/_db1b,ch=h/_2dc1;
return{x:x+(i%cols+.5)*cw,y:y+linha*ch,w:cw,h:ch};});
}
function _b12d(_c764,n,cols,x,y,w,h){
cols=Math.max(1,Math.min(n,cols));
const _b260=[];
for(let i=0;i<n;i+=cols)_b260.push(_c764.slice(i,Math.min(n,i+cols)));
const pesos=_b260.map(l=>Math.sqrt(Math.max(...l.map(o=>o.ratio*Math.max(1,o.a)),Number.MIN_VALUE)));
const soma=pesos.reduce((a,b)=>a+b,0)||1;
let yy=y;const _be4e=[];
_b260.forEach((l,i)=>{
const ch=h*(.42/_b260.length+.58*pesos[i]/soma);
const ps=l.map(o=>Math.sqrt(Math.max(o.ratio*o.a,Number.MIN_VALUE))),total=ps.reduce((a,b)=>a+b,0)||1;
let xx=x;
l.forEach((o,j)=>{const cw=w*(.42/l.length+.58*ps[j]/total);_be4e.push({x:xx+cw/2,y:yy,w:cw,h:ch});xx+=cw;});
yy+=ch;
});
return _be4e;
}
function _187a(ctx,s,f,m,g){
const{B,pad,iw,y,chartH:H}=g,e=estadoCameraAcumulada(m,f.progress),{itens,n,i,j,zoom,entrada}=e;
const _abef=s.idiomaNumeros,tr=(pt,en,es)=>frase(pt,en,es,_abef);
const texto=(v,x,yy,w,tam,cor=s.fg)=>{if(w<2||tam<2)return;font(ctx,tam,s,500);ctx.fillStyle=cor;desenharTexto(ctx,v,x,yy,w,'center',"\x72\x65ticencia\x73",75);};
const fs=Math.max(1,Math.min(B*s.labelSize/100,H*.055,iw*.045));
if(!n){texto(_31b7('Sem dados',_abef),pad+iw/2,y+H/2,iw,fs);return;}
const eixo=_da89.has(s.layout),modo=s.organizacaoComparacao;
const _ae88=itens[n-1].values[0],_a181=_ae88||1;
const _d4f0=itens.map(r=>{const im=s.showLogos?obterImagem(r.image):null;return{r,im,ratio:r.values[0]/_a181,a:im&&im.naturalHeight>0?im.naturalWidth/im.naturalHeight:1};});
const _53e0=itens[0].values[0]===0?itens.some(r=>r.values[0]>0&&r.values[0]/_a181<1/20):itens[0].values[0]/_a181<1/20;
const _75e6=s.ampliarPequenos&&(eixo||modo!=="\x73obrep\x6fs\x69cao")&&(_53e0||(!eixo&&modo==='grupos'));
const _a25d=!eixo&&modo==="so\x62re\x70osicao";
const cab=H*.10,rod=H*.08,_ef84=(_75e6||_a25d||eixo)?H*.28:0;
const area={x:pad,y:y+cab,w:iw,h:H-cab-rod-_ef84};
const py=area.y+area.h+H*.025,ph=Math.max(0,_ef84-H*.035);
const _dacb=i+1+(entrada>0&&j>i?1:0),_7c94=entrada>.5?j:i;
const _aa59=n===1?_735e(s,{...f,apresentacao:true},0,1):1;
texto(`${_dacb} / ${n} · ${tr('Escala linear comum','Common linear scale','Escala lineal común')}`,pad+iw/2,y+cab*.42,iw,Math.min(fs*.85,cab*.45),s.muted);
const _aabd=tr('Visão geral','Overview','Vista general');
const cols=modo==="h\x6frizon\x74\x61l"?n:modo==='grade'||modo==='grupos'||modo==="a\x75to\x6datic\x6f"?Math.max(1,Math.min(n,Math.ceil(Math.sqrt(n*area.w/Math.max(1,area.h))))):n;
const grade=n=>!eixo&&(modo==="\x61u\x74om\x61tico"||modo==='grupos')?_b12d(_d4f0,n,cols,area.x,area.y,area.w,area.h):_5f81(n,cols,area.x,area.y,area.w,area.h);
const celA=grade(i+1),celB=grade(j+1);
const _af20=c=>c.h*.72,_43d2=c=>c.w*.88;
const _1ed7=(cells,k)=>{let px=Infinity;for(let z=0;z<=k;z++){const o=_d4f0[z],c=cells[z];if(o.ratio>0)px=Math.min(px,_af20(c)/o.ratio,_43d2(c)/(o.ratio*o.a));}return Number.isFinite(px)?px:0;};
const sa=_1ed7(celA,i),sb=_1ed7(celB,j),fator=mix(sa,sb,zoom);
const _7ced=_a25d?mix(_1ed7(Array(i+1).fill(area),i),_1ed7(Array(j+1).fill(area),j),zoom):fator;
let _3949=false;
const forma=(o,cx,base,h,alpha,_0cc3=false)=>{
if(alpha<=0||!Number.isFinite(h))return;const w=h*o.a;
ctx.save();ctx.globalAlpha=alpha;
if(h<1||w<1){_3949=true;ctx.strokeStyle=o.r.color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx-2,base-3);ctx.lineTo(cx+2,base-3);ctx.stroke();}
else if(o.im){if(_0cc3)ctx.globalAlpha*=.32;ctx.drawImage(o.im,cx-w/2,base-h,w,h);}
else{ctx.fillStyle=o.r.color;ctx.strokeStyle=o.r.color;ctx.beginPath();ctx.arc(cx,base-h/2,h/2,0,Math.PI*2);if(_0cc3){ctx.lineWidth=Math.min(2,Math.max(.5,h*.05));ctx.stroke();}else ctx.fill();}
ctx.restore();
};
const _1d9f=(o,c,alpha)=>{if(c.w<32||c.h<24||alpha<=0)return;ctx.save();ctx.globalAlpha=alpha;const tam=Math.min(fs,c.w*.11,c.h*.11),base=c.y+c.h*.75;
if(s.mostrarNomes)texto(o.r.name,c.x,base+c.h*.09,c.w*.92,tam);
if(s.showValues)texto(formatarValor(o.r.values[0],s),c.x,base+c.h*(s.mostrarNomes?.20:.12),c.w*.92,Math.min(B*s.valueSize/100,c.w*.12,c.h*.12),o.r.color);
ctx.restore();};
if(eixo){
const _6a1e=s.layout==="dist\x61n\x63ia\x73",_4f28=s.layout==="p\x72o\x66undid\x61de";
const teto=mix(_d4f0[i].ratio,_d4f0[j].ratio,zoom)||1;
const ax=area.x+area.w*.14,ay=area.y+area.h*.12,aw=area.w*.72,ah=area.h*.74;
const coord=r=>clamp(r/teto,0,1);
const ponto=r=>_6a1e?[ax+aw*coord(r),ay+ah*.50]:[ax+aw*.5,ay+ah*(_4f28?coord(r):1-coord(r))];
const a=ponto(0),b=ponto(teto);ctx.strokeStyle=s.gridColor;ctx.lineWidth=Math.max(1,B*.002);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
for(let k=0;k<=4;k++){const[x,yy]=ponto(teto*k/4);texto(formatarValor(_a181*teto*k/4,s),_6a1e?x:x-aw*.25,_6a1e?yy+ah*.30:yy,_6a1e?aw*.23:aw*.42,Math.min(fs*.75,ah*.10),s.muted);}
const raio=Math.max(1,Math.min(B*.009,aw*.012,ah*.035));
const _ca14=[],_1a0b=[];
for(let k=0;k<=j;k++){const alpha=(k<=i?1:entrada)*_aa59;if(alpha<=0)continue;const o=_d4f0[k],[x,yy]=ponto(o.ratio);let lane=0;const p=_6a1e?x:yy;while(lane<5&&_ca14.some(z=>z.lane===lane&&Math.abs(p-z.p)<raio*2.2))lane++;_ca14.push({p,lane});const delta=lane*raio*2.3;_1a0b.push({o,x,yy,alpha,delta});
ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=o.r.color;ctx.strokeStyle=o.r.color;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+(_6a1e?0:delta),yy-(_6a1e?delta:0));ctx.stroke();ctx.beginPath();ctx.arc(x+(_6a1e?0:delta),yy-(_6a1e?delta:0),raio,0,Math.PI*2);ctx.fill();ctx.restore();}
const _3add=[];
for(const marca of _1a0b.reverse()){
const{o,x,yy,alpha,delta}=marca;
const tam=Math.min(fs*.80,_6a1e?ah*.10:aw*.045),_a9dc=_6a1e?Math.min(aw*.28,area.w*.24):aw*.29;
if(tam<4||_a9dc<12||!s.mostrarNomes&&!s.showValues)continue;
const cx=_6a1e?clamp(x,area.x+_a9dc/2,area.x+area.w-_a9dc/2):x+aw*.32;
const cy=_6a1e?yy-ah*.31:yy;
const ch=tam*(s.mostrarNomes&&s.showValues?2.7:1.45);
const box={l:cx-_a9dc/2,r:cx+_a9dc/2,t:cy-ch/2,b:cy+ch/2};
if(box.t<area.y||box.b>area.y+area.h||_3add.some(b=>box.l<b.r&&box.r>b.l&&box.t<b.b&&box.b>b.t))continue;
_3add.push(box);ctx.save();ctx.globalAlpha=alpha;
if(s.mostrarNomes)texto(o.r.name,cx,cy-(s.showValues?tam*.6:0),_a9dc,tam);
if(s.showValues)texto(formatarValor(o.r.values[0],s),cx,cy+(s.mostrarNomes?tam*.65:0),_a9dc,tam*.88,o.r.color);
ctx.restore();
}
if(s.showLogos){const sz=Math.min(area.h*.19,area.w*.12);desenharLogo(ctx,_d4f0[_7c94].r,area.x+area.w-sz,area.y,sz,{...s,logoShape:'original'});}
}else if(_a25d){
const base=area.y+area.h*.85,cx=area.x+area.w/2;
if(s.linhaBaseComparacao){ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(area.x,base);ctx.lineTo(area.x+area.w,base);ctx.stroke();}
for(let k=j;k>=0;k--)forma(_d4f0[k],cx,base,_7ced*_d4f0[k].ratio,(k<=i?1:entrada)*_aa59,true);
}else{
for(let k=0;k<=j;k++){const a=celA[k]||celB[k],b=celB[k],c={x:mix(a.x,b.x,zoom),y:mix(a.y,b.y,zoom),w:mix(a.w,b.w,zoom),h:mix(a.h,b.h,zoom)},alpha=(k<=i?1:entrada)*_aa59,base=c.y+c.h*.74;
if(alpha<=0)continue;
if(s.linhaBaseComparacao){ctx.save();ctx.globalAlpha=.32*alpha;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(c.x-c.w*.48,base);ctx.lineTo(c.x+c.w*.48,base);ctx.stroke();ctx.restore();}
forma(_d4f0[k],c.x,base,_7ced*_d4f0[k].ratio,alpha);
_1d9f(_d4f0[k],c,alpha);
}
}
if(_ef84>0){
ctx.save();ctx.globalAlpha=.16;ctx.fillStyle=s.gridColor;rr(ctx,pad,py,iw,ph,B*.006);ctx.restore();
const _cb7a=_d4f0.slice(0,_dacb).filter(o=>_75e6&&o.ratio>0&&(modo==='grupos'||o.ratio<1/12)&&(!eixo||o.ratio<1/12));
const _df5e=[];
for(const o of _cb7a){const _7901=_df5e[_df5e.length-1];if(!_7901||o.ratio/_7901[0].ratio>10)_df5e.push([o]);else _7901.push(o);}
const _f76c=_df5e.length>0&&!_a25d;
if(_f76c){
const vis=_df5e.slice(0,Math.max(1,Math.min(4,Math.floor(iw/90))));
const gw=iw/vis.length;
vis.forEach((grupo,z)=>{const gx=pad+z*gw,cells=_5f81(grupo.length,Math.max(1,Math.ceil(Math.sqrt(grupo.length*gw/Math.max(1,ph*.65)))),gx,py+ph*.28,gw,ph*.68),max=grupo[grupo.length-1].ratio;
let _c8d9=Infinity;for(let k=0;k<grupo.length;k++){const o=grupo[k],c=cells[k],r=o.ratio/max;_c8d9=Math.min(_c8d9,c.h*.60/r,c.w*.8/(r*o.a));}
const amp=eixo?(1/max)*(mix(_d4f0[i].ratio,_d4f0[j].ratio,zoom)||1):_7ced>0&&max>0?_c8d9/max/_7ced:0;
const _1b33=Number.isFinite(amp)&&amp>0?' ×'+new Intl.NumberFormat(_abef,{maximumSignificantDigits:3,notation:amp>1e6?"sc\x69enti\x66ic":'standard'}).format(amp):'';
if(eixo){
texto(tr('Eixo de detalhe até ','Detail axis up to ','Eje de detalle hasta ')+formatarValor(_a181*max,s),gx+gw/2,py+ph*.13,gw*.94,Math.min(fs*.65,ph*.14),s.muted);
const x0=gx+gw*.08,w=gw*.84,yy=py+ph*.54;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(x0,yy);ctx.lineTo(x0+w,yy);ctx.stroke();
grupo.forEach((o,k)=>{const x=x0+w*(o.ratio/max),r=Math.max(1,Math.min(B*.004,ph*.055));ctx.fillStyle=o.r.color;ctx.beginPath();ctx.arc(x,yy-(k%3)*r*2.3,r,0,Math.PI*2);ctx.fill();});
if(s.mostrarNomes)texto(grupo.map(o=>o.r.name).join(' · '),gx+gw/2,py+ph*.84,gw*.94,Math.min(fs*.55,ph*.12));
return;
}
texto(tr('Detalhe','Detail','Detalle')+_1b33,gx+gw/2,py+ph*.13,gw*.94,Math.min(fs*.65,ph*.14),s.muted);
grupo.forEach((o,k)=>{const c=cells[k];const alpha=o===_d4f0[j]&&j>i?entrada:1;forma(o,c.x,c.y+c.h*.65,_c8d9*(o.ratio/max),alpha);if(c.w>=28&&c.h>=22&&s.mostrarNomes){ctx.save();ctx.globalAlpha=alpha;texto(o.r.name,c.x,c.y+c.h*.86,c.w*.92,Math.min(fs*.6,c.h*.18,c.w*.11));ctx.restore();}});
});
}else{
const lista=_d4f0.slice(0,_dacb),cells=_5f81(lista.length,Math.max(1,Math.ceil(Math.sqrt(lista.length*iw/Math.max(1,ph*.74)))),pad,py+ph*.21,iw,ph*.76);
texto(tr('Participantes apresentados','Revealed participants','Participantes presentados'),pad+iw/2,py+ph*.10,iw,Math.min(fs*.65,ph*.14),s.muted);
lista.forEach((o,k)=>{const c=cells[k],tam=Math.min(c.h*.26,c.w*.085,fs*.75);ctx.fillStyle=o.r.color;ctx.fillRect(c.x-c.w*.42,c.y+c.h*.34,Math.max(1,Math.min(c.w*.08,5)),Math.max(1,c.h*.30));if(c.w>=34&&c.h>=15){if(s.mostrarNomes)texto(o.r.name,c.x,c.y+c.h*.28,c.w*.78,tam);if(s.showValues)texto(formatarValor(o.r.values[0],s),c.x,c.y+c.h*.73,c.w*.78,tam,o.r.color);}});
}
}
const atual=_d4f0[_7c94];
const _1b9b=[f.progress>=1?_aabd:'',s.destacarNovo&&s.mostrarNomes?atual.r.name:'',s.showValues&&s.destacarNovo?formatarValor(atual.r.values[0],s):''].filter(Boolean);
texto(_1b9b.join(' · '),pad+iw/2,y+H-rod*(_3949?.72:.45),iw,Math.min(fs*.8,rod*.40),s.muted);
if(_3949)texto(tr('Traços: objetos menores que 1 px','Ticks: objects below 1 px','Trazos: objetos menores de 1 px'),pad+iw/2,y+H-rod*.20,iw,Math.min(fs*.62,rod*.32),s.muted);
}
function _a255(ctx,s,f,m,g){
const{B,pad,iw,y,chartH}=g,_4abb=f.progress,_07d9=chartH;
const texto=(v,x,yy,w,fs,cor=s.fg,align='center',_a0a0=false)=>{
font(ctx,Math.max(1,fs),s,600,_a0a0?'valor':'geral',_a0a0?{largura:w,maximo:m.max}:null);
ctx.fillStyle=cor;desenharTexto(ctx,v,x,yy,Math.max(1,w),align,'reduzir',s.fonteMinima,fs*2,_a0a0?Math.min(w,larguraValores(ctx,s,m.max)):0);
};
const fs=Math.min(B*s.labelSize/100,_07d9*.065,iw*.07),vs=Math.min(B*s.valueSize/100*1.5,_07d9*.11,iw*.10);
const val=v=>v==null?_31b7('Sem dados',s.idiomaNumeros):formatarValor(v,s,true,true);
const _c3e3=(r,x,yy,w,v=r.values[0])=>{
const _de54=Math.min(fs,_07d9*.065),_b0b8=Math.min(vs,_07d9*.085);
if(s.mostrarNomes)texto(r.name,x,yy,w,_de54);
if(s.showValues)texto(val(v),x,Math.min(y+_07d9-_b0b8*.65,yy+Math.max(_de54,_b0b8)*1.35),w,_b0b8,r.color,'center',true);
};
const _5e75=(r,x,yy,sz,_b3a9=false)=>{
if(!s.showLogos)return;
desenharLogo(ctx,r,x-sz/2,yy,sz,_b3a9?{...s,logoShape:'original'}:s);
};
const dados=m.data.filter(r=>r.values[0]!=null),teto=Math.max(Number.MIN_VALUE,...dados.map(r=>r.values[0]));
const lista=[...dados].sort((a,b)=>(s.sort==='asc'?b.values[0]-a.values[0]:a.values[0]-b.values[0])||a.index-b.index);
const n=lista.length;
const pos=clamp(_4abb,0,1)*Math.max(0,n-1),_3bb5=Math.min(n-1,Math.floor(pos+1e-8));
const q=pos-Math.floor(pos);
const _2d6a=Math.min(n-1,Math.floor(_4abb*n));
const _1637=Math.max(1,Math.min(12,s.top));
const barra=(x,yy,w,h,r,v,max=teto)=>{ctx.save();const alpha=ctx.globalAlpha;ctx.fillStyle=s.gridColor;ctx.globalAlpha=alpha*.2;rr(ctx,x,yy,w,h,h*.35);ctx.globalAlpha=alpha;_e45a(ctx,r,s,x,yy,w*clamp(v/max,0,1),h,h*.35);ctx.restore();};
if(_2224.has(s.layout)&&!n){texto(_31b7('Sem dados',s.idiomaNumeros),pad+iw/2,y+_07d9/2,iw,fs);return;}
switch(s.layout){
case "rankin\x67-came\x72a":{
const vis=Math.min(n,Math.max(1,Math.min(_1637,iw<_07d9?3:5))),cw=iw/vis;
const _a4f0=_9b6f(s);
const _afc5=Math.floor(pos)+(_a4f0.janela===0?0:_3a6a(s,q,0,.8));
const _5c5f=clamp(_afc5-(vis-1)/2,0,Math.max(0,n-vis));
for(let i=Math.max(0,Math.floor(_5c5f));i<Math.min(n,Math.ceil(_5c5f+vis));i++){
const r=lista[i],cx=pad+(i-_5c5f+.5)*cw,v=r.values[0],base=y+_07d9*.73,h=_07d9*(s.showLogos?.40:.51)*(v/teto);
const _2bd3=n<=vis?_735e(s,f,i,n):1;
if(_2bd3<=0)continue;
ctx.save();ctx.globalAlpha=_2bd3;
_e45a(ctx,r,s,cx-cw*.36,base-h,cw*.72,Math.max(0,h),B*.006,true);
const _bbee=Math.min(cw*.55,_07d9*.14,Math.max(0,base-h-y-_07d9*.13-fs*.3));
if(_bbee>1)_5e75(r,cx,base-h-_bbee-fs*.3,_bbee);
const _1cac=Math.min(cx-pad,pad+iw-cx)/cw;
ctx.save();ctx.globalAlpha=_2bd3*_84ab(clamp((_1cac-.46)/.04,0,1));
if(s.showRank)texto('#'+(n-i),cx,y+_07d9*.06,cw*.9,Math.min(fs,_07d9*.075),s.accent);
_c3e3(r,cx,y+_07d9*.80,cw*.92);ctx.restore();ctx.restore();
}break;
}
case "re\x76elacao":{
const r=lista[_2d6a],cx=pad+iw/2;
ctx.save();ctx.globalAlpha=.55+.45*_3a6a(s,_40e3(_4abb,n),0,.26);
if(s.showRank)texto('#'+(n-_2d6a),cx,y+_07d9*.13,iw,Math.min(_07d9*.15,iw*.16),s.accent);
_5e75(r,cx,y+_07d9*.24,Math.min(iw*.52,_07d9*.36));
if(!s.showLogos){ctx.fillStyle=r.color;rr(ctx,cx-iw*.20,y+_07d9*.35,iw*.40,_07d9*.08,B*.01);}
_c3e3(r,cx,y+_07d9*.72,iw*.94);
barra(pad+iw*.15,y+_07d9*.92,iw*.7,_07d9*.035,r,r.values[0]);ctx.restore();break;
}
case 'corrida':{
const _a4c4=[...dados].sort((a,b)=>b.values[0]-a.values[0]||a.index-b.index).slice(0,_1637),ch=_07d9/_a4c4.length;
const _e2cf=iw*.28,pista=iw*.66,_0d74=pad+_e2cf,sz=Math.min(ch*.45,iw*.11);
for(let i=0;i<_a4c4.length;i++){
const r=_a4c4[i],v=r.values[0],yy=y+i*ch,x=_0d74+sz/2+(pista-sz)*_4abb*(v/teto);
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.15;rr(ctx,_0d74,yy+ch*.10,pista,ch*.78,B*.004);ctx.globalAlpha=1;
ctx.save();ctx.strokeStyle=s.gridColor;ctx.setLineDash([B*.012,B*.012]);
ctx.lineDashOffset=_9b6f(s).efeitos?-(pista-sz)*_4abb*(v/teto):0;ctx.beginPath();ctx.moveTo(_0d74,yy+ch*.5);ctx.lineTo(_0d74+pista,yy+ch*.5);ctx.stroke();ctx.restore();
if(s.showLogos)_5e75(r,x,yy+ch*.5-sz/2,sz,true);else{ctx.fillStyle=r.color;rr(ctx,x-sz/2,yy+ch*.38,sz,ch*.24,ch*.08);}
if(s.mostrarNomes)texto(r.name,pad,yy+ch*.32,_e2cf*.94,Math.min(fs,ch*.23),s.fg,'left');
if(s.showValues)texto(val(v),pad,yy+ch*.67,_e2cf*.94,Math.min(vs,ch*.25),r.color,'left',true);
}
break;
}
case "e\x73cala-\x61cumula\x74iva":
_187a(ctx,s,f,m,g);break;
case "\x72aridade\x73":{
const r=lista[_2d6a],v=r.values[0];
if(v>100){texto(frase('Use percentuais de 0 a 100','Use percentages from 0 to 100','Usa porcentajes de 0 a 100',s.idiomaNumeros),pad+iw/2,y+_07d9*.5,iw,fs);break;}
const cx=pad+iw/2,_d0ad=s.showLogos&&s.modoImagemComparacao==='destaque'&&!!obterImagem(r.image);
const cel=Math.min(iw*(_d0ad?.66:.84)/10,_07d9*.59/10);
const gap=iw*.025,imgW=_d0ad?Math.min(iw*.26,_07d9*.39)*Math.min(1.4,s.tamanhoImagemComparacao/100):0;
const gx=_d0ad?pad+(iw-(cel*10+gap+imgW))*.5:cx-cel*5,gy=y+_07d9*.05;
if(_d0ad)_4e78(ctx,r,s,gx+cel*10+gap,y+_07d9*.18,imgW,_07d9*.39);
for(let i=0;i<100;i++){const xx=gx+i%10*cel,yy=gy+Math.floor(i/10)*cel,parte=clamp(v-i,0,1);ctx.fillStyle=s.gridColor;ctx.globalAlpha=.25;rr(ctx,xx,yy,cel*.85,cel*.85,cel*.12);ctx.globalAlpha=1;if(parte){ctx.save();ctx.globalAlpha=.25+.75*_3a6a(s,_40e3(_4abb,n),i/100*.55,.32);ctx.fillStyle=r.color;ctx.fillRect(xx,yy,cel*.85*parte,cel*.85);ctx.restore();}}
_c3e3(r,cx,y+_07d9*.76,iw*.96);break;
}
case "evoluc\x61o\x2dvi\x73ual":{
const j=Math.min(m.n-1,Math.floor(_4abb*m.n));
const r=m.data.find(a=>a.values[j]!=null&&a.values[j]>0),cx=pad+iw/2;
texto(m.p.periods[j],cx,y+_07d9*.09,iw,Math.min(_07d9*.12,iw*.13),s.accent);
if(!r){texto(_31b7('Sem dados',s.idiomaNumeros),cx,y+_07d9*.5,iw,fs);break;}
ctx.save();ctx.globalAlpha=.35+.65*_3a6a(s,_40e3(_4abb,m.n),0,.3);
_5e75(r,cx,y+_07d9*.20,Math.min(iw*.75,_07d9*.60),true);ctx.restore();
if(s.mostrarNomes)texto(r.name,cx,y+_07d9*.89,iw*.94,fs*1.3);break;
}
case "duel\x6f-a\x74rib\x75tos": case 'radar':{
const pares=m.data.slice(0,2),j=Math.min(m.n-1,Math.floor(_4abb*m.n)),max=Math.max(Number.MIN_VALUE,...pares.flatMap(r=>r.values.filter(v=>v!=null)));
if(pares.length<2){texto(frase('Adicione dois participantes','Add two participants','Añade dos participantes',s.idiomaNumeros),pad+iw/2,y+_07d9*.5,iw,fs);break;}
for(let i=0;i<2;i++){const r=pares[i],cx=pad+iw*(.25+i*.5);_5e75(r,cx,y+_07d9*.01,Math.min(_07d9*.18,iw*.22));if(s.mostrarNomes)texto(r.name,cx,y+_07d9*.24,iw*.47,fs,r.color);}
if(s.layout==="du\x65lo-atr\x69buto\x73"){
texto(m.p.periods[j],pad+iw/2,y+_07d9*.39,iw,fs*1.2,s.accent);
for(let i=0;i<2;i++){const r=pares[i],v=r.values[j],x=pad+iw*(.04+i*.50);if(s.showValues)texto(val(v),x+iw*.21,y+_07d9*.55,iw*.42,vs,r.color,'center',true);if(v!=null){ctx.save();ctx.globalAlpha=.3+.7*_3a6a(s,_40e3(_4abb,m.n),0,.35);barra(x,y+_07d9*.67,iw*.42,_07d9*.06,r,v,max);ctx.restore();}}
}else{
const k=Math.min(12,m.n),cx=pad+iw/2,cy=y+_07d9*.65,rad=Math.min(iw*.28,_07d9*.24);
if(k<3){texto(frase('Use ao menos três atributos','Use at least three attributes','Usa al menos tres atributos',s.idiomaNumeros),cx,cy,iw,fs);break;}
const ponto=(i,v)=>[cx+Math.sin(i*2*Math.PI/k)*rad*v,cy-Math.cos(i*2*Math.PI/k)*rad*v];
for(const z of[.25,.5,.75,1]){ctx.strokeStyle=s.gridColor;ctx.beginPath();for(let i=0;i<k;i++){const[x,y2]=ponto(i,z);i?ctx.lineTo(x,y2):ctx.moveTo(x,y2);}ctx.closePath();ctx.stroke();}
const lados=[[],[]];for(let i=0;i<k;i++){const[x,yy]=ponto(i,1);lados[x<cx?0:1].push({i,yy,x});}
for(let lado=0;lado<2;lado++){const grupo=lados[lado].sort((a,b)=>a.yy-b.yy||a.i-b.i),passo=_07d9*.57/Math.max(1,grupo.length);for(let j2=0;j2<grupo.length;j2++){const{i}=grupo[j2],_dad7=y+_07d9*.37+(j2+.5)*passo,[px,py]=ponto(i,1.04);
ctx.save();ctx.strokeStyle=i===j?s.accent:s.gridColor;ctx.globalAlpha=.55;ctx.lineWidth=Math.max(1,B*.001);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(pad+iw*(lado?.77:.23),_dad7);ctx.stroke();ctx.restore();
texto(m.p.periods[i],pad+iw*(lado?.99:.01),_dad7,iw*.20,Math.min(fs*.68,passo*.52),i===j?s.accent:s.muted,lado?'right':'left');}}
for(const r of pares){ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(1,B*.003);for(let i=0;i<k;i++){const a=r.values[i],b=r.values[(i+1)%k];if(a==null||b==null)continue;const q=_3a6a(s,_4abb,i/k,1/k),p1=ponto(i,a/max),p2=ponto(i+1,b/max);if(q<=0)continue;ctx.beginPath();ctx.moveTo(...p1);ctx.lineTo(mix(p1[0],p2[0],q),mix(p1[1],p2[1],q));ctx.stroke();}}
}break;
}
case "dista\x6eci\x61s": case 'altitude': case "pro\x66\x75ndidad\x65":
_187a(ctx,s,f,m,g);break;
case 'mosaico':{
const total=dados.reduce((a,r)=>a+r.values[0],0);let xx=pad;
if(!total){texto(frase('Total igual a zero','Total equals zero','Total igual a cero',s.idiomaNumeros),pad+iw/2,y+_07d9/2,iw,fs);break;}
for(const[i,r]of[...dados].sort((a,b)=>b.values[0]-a.values[0]).entries()){
const w=iw*(r.values[0]/total),_9931=_735e(s,{...f,apresentacao:true},i,dados.length);
const _4003=s.showLogos&&s.modoImagemComparacao==='destaque'&&!!obterImagem(r.image)&&w>iw*.12;
ctx.save();ctx.globalAlpha=_9931;ctx.fillStyle=r.color;ctx.fillRect(xx,y+_07d9*.09,w,_07d9*.58);
if(_4003&&_9931>.6){const sz=Math.min(_07d9*.20,w*.40)*Math.min(1.4,s.tamanhoImagemComparacao/100);_4e78(ctx,r,s,xx+(w-sz)/2,y+_07d9*.115,sz,sz);}
if(_9931>.6&&w>iw*.09&&s.mostrarNomes)texto(r.name,xx+w/2,y+_07d9*(_4003?.46:.32),w*.90,Math.min(fs,w*.12),corContraste(r.color));
if(_9931>.6&&w>iw*.09&&s.showValues)texto(val(r.values[0]),xx+w/2,y+_07d9*(_4003?.59:.44),w*.90,Math.min(vs,w*.13),corContraste(r.color),'center',true);
ctx.restore();xx+=w;
}
_c3e3(lista[_2d6a],pad+iw/2,y+_07d9*.79,iw*.96);break;
}
case 'piramide':{
const itens=[...dados].sort((a,b)=>a.values[0]-b.values[0]).slice(-_1637),ch=_07d9/itens.length;
for(const[i,r]of itens.entries()){const alpha=_3a6a(s,_4abb,i/itens.length,1/itens.length);if(!alpha)continue;ctx.save();ctx.globalAlpha=alpha;
const _842d=s.showLogos&&s.modoImagemComparacao==='destaque'&&!!obterImagem(r.image),_d8f0=_842d?iw*.13:0;
const w=(iw*.85-_d8f0)*(r.values[0]/teto),cx=pad+iw/2+_d8f0*.45,yy=y+i*ch;
_e45a(ctx,r,s,cx-w/2,yy+ch*.10,w,ch*.38,B*.003);
if(_842d){const sz=Math.min(ch*.58,iw*.12)*Math.min(1.4,s.tamanhoImagemComparacao/100);_4e78(ctx,r,s,pad+iw*.012,yy+ch*.04,sz,sz);}
if(s.mostrarNomes)texto(r.name,cx,yy+ch*.67,iw*.87,Math.min(fs,ch*.20));if(s.showValues)texto(val(r.values[0]),cx,yy+ch*.88,iw*.87,Math.min(vs,ch*.18),r.color,'center',true);ctx.restore();}break;
}
case "pil\x68a-obje\x74os":{
const r=lista[_2d6a],v=r.values[0],_af6e=Math.max(0,...dados.map(d=>d.values[0])),cx=pad+iw/2,cel=Math.min(iw*.8/10,_07d9*.58/10),gx=cx-cel*5,gy=y+_07d9*.05;
const _3433=_af6e>0?clamp(v/_af6e,0,1)*100:0,passo=_af6e/100;
for(let i=0;i<100;i++){const fr=clamp(_3433-i,0,1);if(!fr)continue;const parte=_40e3(_4abb,n);const alpha=_3a6a(s,parte,i/Math.max(1,Math.ceil(_3433))*.65,.22);if(!alpha)continue;ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=r.color;ctx.fillRect(gx+i%10*cel,gy+(9-Math.floor(i/10))*cel,cel*.82*fr,cel*.82);ctx.restore();}
let _579e;
if(_af6e===0)_579e=frase('Escala: ','Scale: ','Escala: ',s.idiomaNumeros)+_8cab(val(0));
else if(passo<.5*10**(-s.decimals)){
const _d6dd=new Intl.NumberFormat(s.idiomaNumeros,{notation:"\x73ci\x65ntific",maximumSignificantDigits:6}).format(_af6e);
const _f7ba=s.numberFormat==='puro'?_d6dd:s.prefix+_d6dd+s.suffix;
_579e=frase('100 blocos = ','100 blocks = ','100 bloques = ',s.idiomaNumeros)+_f7ba;
}else _579e=frase('Cada bloco cheio = ','Each full block = ','Cada bloque lleno = ',s.idiomaNumeros)+_8cab(val(passo));
texto(_579e,cx,y+_07d9*.68,iw,fs*.8,s.muted);_c3e3(r,cx,y+_07d9*.79,iw*.95);break;
}
case "an\x74\x65\x73-depois":{
const r=m.data[0];if(!r||m.n<2){texto(_31b7('Sem dados',s.idiomaNumeros),pad+iw/2,y+_07d9/2,iw,fs);break;}
const a=r.values[0],b=r.values[m.n-1],max=Math.max(Number.MIN_VALUE,a||0,b||0);
if(s.mostrarNomes)texto(r.name,pad+iw/2,y+_07d9*.08,iw,fs*1.2);
for(const[i,v]of[a,b].entries()){ctx.save();ctx.globalAlpha=i?_3a6a(s,_4abb,0,.5):1;const cx=pad+iw*(.25+.5*i);texto(m.p.periods[i?m.n-1:0],cx,y+_07d9*.22,iw*.46,fs,s.muted);if(s.showValues)texto(val(v),cx,y+_07d9*.39,iw*.46,vs,r.color,'center',true);if(v!=null)barra(cx-iw*.21,y+_07d9*.55,iw*.42,_07d9*.06,r,v,max);ctx.restore();}
const _4bc9=a!=null&&b!=null&&a>0?(b/a-1)*100:null;
if(_4abb>=.5&&s.showValues&&Number.isFinite(_4bc9))texto(_4bc9.toLocaleString(s.idiomaNumeros,{maximumFractionDigits:1})+'%',pad+iw/2,y+_07d9*.79,iw,vs,s.accent);break;
}
case "disper\x73\x61\x6f":{
const pts=m.data.filter(r=>r.values[0]!=null&&r.values[1]!=null),mx=Math.max(Number.MIN_VALUE,...pts.map(r=>r.values[0])),my=Math.max(Number.MIN_VALUE,...pts.map(r=>r.values[1]));
const x=pad+iw*.13,w=iw*.76,yy=y+_07d9*.12,h=_07d9*.70;
ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy+h);ctx.lineTo(x+w,yy+h);ctx.stroke();
texto(m.p.periods[0]||'X',x+w/2,yy+h+fs,iw*.65,fs,s.muted);texto(m.p.periods[1]||'Y',x,yy-fs*.5,iw*.25,fs,s.muted);
const _4c70=pts.slice(0,Math.max(1,Math.ceil(pts.length*_4abb))).map(r=>({r,x:x+w*(r.values[0]/mx),y:yy+h*(1-r.values[1]/my)}));
const raio=Math.max(2,B*.008),_8d6e=_4c70.map(p=>({l:p.x-raio,r:p.x+raio,t:p.y-raio,b:p.y+raio}));
for(const[i,p]of _4c70.entries()){ctx.save();ctx.globalAlpha=.35+.65*_3a6a(s,_4abb,i/Math.max(1,pts.length),.45/Math.max(1,pts.length));ctx.fillStyle=p.r.color;ctx.beginPath();ctx.arc(p.x,p.y,raio,0,2*Math.PI);ctx.fill();
if(_9b6f(s).efeitos&&i===_4c70.length-1&&_4abb<.94){const q=_40e3(_4abb,Math.max(1,pts.length));ctx.strokeStyle=p.r.color;ctx.globalAlpha=.65*(1-q);ctx.lineWidth=Math.max(1,B*.0025);ctx.beginPath();ctx.arc(p.x,p.y,raio*(1.3+.5*q),0,2*Math.PI);ctx.stroke();}
ctx.restore();}
if(s.mostrarNomes)for(const p of _4c70){const sz=fs*.72,larg=Math.min(iw*.22,Math.max(sz*2,p.r.name.length*sz*.58)),cx=clamp(p.x,pad+larg/2,pad+iw-larg/2);for(const cy of[p.y-raio-sz,p.y+raio+sz]){const r={l:cx-larg/2,r:cx+larg/2,t:cy-sz*.7,b:cy+sz*.7};if(r.t<yy||r.b>yy+h||_8d6e.some(o=>r.l<o.r&&r.r>o.l&&r.t<o.b&&r.b>o.t))continue;texto(p.r.name,cx,cy,larg,sz);_8d6e.push(r);break;}}
break;
}
case 'mapa':{
const mapaW=Math.min(iw,_07d9*.66*2),mapaH=mapaW/2,x=pad+(iw-mapaW)/2,yy=y+_07d9*.04;
const ler=(r)=>{
const a=r.values[f.j],b=r.values[Math.min(m.n-1,f.j+1)];
if(m.n===1||f.q===0)return a;if(f.q>=1)return b;
if(s.interpolation==='step')return a;
return a!=null&&b!=null?mix(a,b,f.f):null;
};
const porId=new Map();for(const r of m.data){porId.set(r.id.toUpperCase(),r);porId.set(r.name.toUpperCase().split(/\s*[:|·]\s*/)[0],r);}
const _539c=[];
const _c4c9=_24cb.map(([iso,nome])=>porId.get(iso)||porId.get(nome.toUpperCase())).filter(r=>r&&ler(r)!=null);
const _e5d8=[...new Map(_c4c9.map(r=>[r.index,r])).values()].sort((a,b)=>a.index-b.index);
const _ca43=new Map(_e5d8.map((r,i)=>[r.index,i]));
const foco=_9b6f(s).efeitos&&!f.apresentacao&&_4abb<.92?_e5d8[Math.min(_e5d8.length-1,Math.floor(_4abb/.92*_e5d8.length))]:null;
const _1b95=Math.max(-1,..._24cb.map(([iso,nome])=>{const r=porId.get(iso)||porId.get(nome.toUpperCase());return r?(ler(r)??-1):-1;}));
ctx.save();ctx.translate(x,yy);ctx.scale(mapaW/360,mapaH/180);
for(const[iso,nome,poligonos]of _24cb){
const r=porId.get(iso)||porId.get(nome.toUpperCase()),v=r?ler(r):null;
if(r)_539c.push({r,v});
ctx.beginPath();for(const pol of poligonos)for(const anel of pol){for(let i=0;i<anel.length;i++){const[lon,lat]=anel[i];i?ctx.lineTo(lon+180,90-lat):ctx.moveTo(lon+180,90-lat);}ctx.closePath();}
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.24;ctx.fill('evenodd');
const _f97d=r&&v!=null?_735e(s,f,_ca43.get(r.index)??0,_e5d8.length):1;
if(v!=null){ctx.fillStyle=s.accent;ctx.globalAlpha=(.18+.82*clamp(v/m.max,0,1))*_f97d;ctx.fill('evenodd');}
ctx.globalAlpha=.65;ctx.strokeStyle=s.bg;ctx.lineWidth=.22;ctx.stroke();
if(v!=null&&_9b6f(s).efeitos&&(r===foco||!foco&&v===_1b95)){ctx.globalAlpha=.90*_f97d;ctx.strokeStyle=s.fg;ctx.lineWidth=r===foco?1.15:.55;ctx.stroke();}ctx.globalAlpha=1;
}ctx.restore();
const faixa=y+_07d9*.77;texto(f.label+' · '+(f.apresentacao&&_9b6f(s).revelacao!==0&&f.progress<.86?frase('Revelando regiões','Revealing regions','Mostrando regiones',s.idiomaNumeros):frase('cinza: sem dados','gray: no data','gris: sin datos',s.idiomaNumeros)),pad+iw/2,y+_07d9*.72,iw,fs,s.muted);
if(s.showValues){const grad=ctx.createLinearGradient(pad+iw*.16,faixa,pad+iw*.84,faixa);grad.addColorStop(0,s.gridColor);grad.addColorStop(1,s.accent);ctx.fillStyle=grad;ctx.fillRect(pad+iw*.16,faixa,iw*.68,_07d9*.025);texto(val(0),pad+iw*.16,faixa+_07d9*.07,iw*.30,fs*.83,s.muted);texto(val(m.max),pad+iw*.84,faixa+_07d9*.07,iw*.30,fs*.83,s.muted);}
const _7542=_539c.filter(o=>o.v!=null);if(!_7542.length)texto(frase('Sem valores geográficos reconhecidos','No recognized geographic values','Sin valores geográficos reconocidos',s.idiomaNumeros),pad+iw/2,y+_07d9*.94,iw,fs*.8,s.muted);
else if(s.mostrarNomes){const maior=foco?_7542.find(o=>o.r===foco):_7542.sort((a,b)=>b.v-a.v)[0];if(maior)texto((foco?frase('Em destaque: ','Focus: ','En destaque: ',s.idiomaNumeros):'')+maior.r.name+(s.showValues?' · '+_8cab(val(maior.v)):''),pad+iw/2,y+_07d9*.94,iw,fs*.83);}
break;
}
case "\x63\x61le\x6edario":{
const r=m.data[0];if(!r)break;
const dias=m.p.periods.map((p,j)=>{const t=/^\d{4}-\d{2}-\d{2}$/.test(p)?Date.parse(p+'T00:00:00Z'):NaN;return{t,j,p};}).filter(e=>Number.isFinite(e.t)&&new Date(e.t).toISOString().slice(0,10)===e.p).sort((a,b)=>a.t-b.t);
if(!dias.length){texto(frase('Use datas AAAA-MM-DD','Use YYYY-MM-DD dates','Usa fechas AAAA-MM-DD',s.idiomaNumeros),pad+iw/2,y+_07d9/2,iw,fs);break;}
const _a69d=Math.min(dias.length-1,Math.floor(_4abb*dias.length)),atual=dias[_a69d],_feed=86400000*7,base=atual.t-((new Date(atual.t).getUTCDay()+6)%7)*86400000;
const _5fb4=Math.min(16,Math.max(4,Math.floor(iw/Math.max(1,_07d9*.075)))),ini=base-(_5fb4-1)*_feed,cel=Math.min(iw*.92/_5fb4,_07d9*.64/7),gx=pad+(iw-cel*_5fb4)/2,gy=y+_07d9*.12;
const _9436=new Map(dias.filter((d,j)=>j<=_a69d).map(d=>[d.t,r.values[d.j]]));
for(let c=0;c<_5fb4;c++)for(let k=0;k<7;k++){const t=ini+c*_feed+k*86400000,v=_9436.get(t),xx=gx+c*cel,y2=gy+k*cel;ctx.fillStyle=v==null?s.gridColor:s.accent;ctx.globalAlpha=v==null?.14:.23+.77*clamp(v/m.max,0,1);rr(ctx,xx,y2,cel*.87,cel*.87,cel*.13);ctx.globalAlpha=1;if(t===atual.t){ctx.strokeStyle=s.fg;ctx.lineWidth=Math.max(1,B*(.002+.002*_87c0(s,_4abb,dias.length)));ctx.strokeRect(xx,y2,cel*.87,cel*.87);}}
texto(new Date(atual.t).toLocaleDateString(s.idiomaNumeros,{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"UTC"}),pad+iw/2,y+_07d9*.83,iw,fs,s.muted);if(s.showValues)texto(val(r.values[atual.j]),pad+iw/2,y+_07d9*.94,iw,vs,s.accent,'center',true);break;
}
case 'quiz':{
const j=Math.min(m.n-1,Math.floor(_4abb*m.n)),frac=_4abb===1?1:_4abb*m.n-j,_ff48=frac>=.65,_5975=m.data.filter(r=>r.values[j]===0||r.values[j]===1),_99c7=_5975.filter(r=>r.values[j]===1);
texto(m.p.periods[j],pad+iw/2,y+_07d9*.10,iw*.96,Math.min(fs*1.7,_07d9*.11,iw*.09),s.fg);
if(_99c7.length!==1||_5975.length<2||_5975.length>8){texto(frase('Use 1 resposta correta e ao menos 1 alternativa','Use 1 correct answer and at least 1 alternative','Usa 1 respuesta correcta y al menos 1 alternativa',s.idiomaNumeros),pad+iw/2,y+_07d9*.5,iw,fs);break;}
const ch=_07d9*.62/_5975.length;for(const[i,r]of _5975.entries()){const y2=y+_07d9*.21+i*ch,cor=_ff48&&r.values[j]===1?s.accent:s.gridColor;ctx.fillStyle=cor;ctx.globalAlpha=_ff48&&r.values[j]===1?.8:.22;rr(ctx,pad+iw*.04,y2,iw*.92,ch*.82,B*.01);ctx.globalAlpha=1;texto(r.name,pad+iw/2,y2+ch*.41,iw*.85,Math.min(fs*1.05,ch*.34),_ff48&&r.values[j]===1?corContraste(s.accent):s.fg);}
if(!_ff48&&_9b6f(s).efeitos){ctx.fillStyle=s.gridColor;ctx.globalAlpha=.3;rr(ctx,pad+iw*.12,y+_07d9*.85,iw*.76,_07d9*.012,B*.003);ctx.globalAlpha=1;ctx.fillStyle=s.accent;rr(ctx,pad+iw*.12,y+_07d9*.85,iw*.76*clamp(1-frac/.65,0,1),_07d9*.012,B*.003);}
texto(_ff48?frase('Resposta correta','Correct answer','Respuesta correcta',s.idiomaNumeros):frase('Qual é a resposta?','What is the answer?','¿Cuál es la respuesta?',s.idiomaNumeros),pad+iw/2,y+_07d9*.93,iw,fs,s.accent);break;
}
case "camp\x65\x6fnato":{
const qtd=m.data.length,_341a=Math.log2(qtd);if(![2,4,8,16].includes(qtd)||m.n<_341a){texto(frase('Use 2, 4, 8 ou 16 equipes e uma coluna por rodada','Use 2, 4, 8 or 16 teams and one column per round','Usa 2, 4, 8 o 16 equipos y una columna por ronda',s.idiomaNumeros),pad+iw/2,y+_07d9*.5,iw,fs);break;}
const fase=Math.min(_341a-1,Math.floor(_4abb*_341a));let vivos=m.data.slice(),_b7ca=[];
for(let j=0;j<=fase;j++){_b7ca=[];const _5aa2=[];for(let i=0;i<vivos.length;i+=2){const a=vivos[i],b=vivos[i+1],va=a?.values[j],vb=b?.values[j];const vencedor=a&&b&&va!=null&&vb!=null&&va!==vb?(va>vb?a:b):null;_b7ca.push({a,b,va,vb,vencedor});_5aa2.push(vencedor);}vivos=_5aa2;}
texto(m.p.periods[fase],pad+iw/2,y+_07d9*.06,iw,fs*1.25,s.accent);const ch=_07d9*.78/_b7ca.length;
for(const[i,p]of _b7ca.entries()){const yy=y+_07d9*.12+i*ch;for(const[k,r]of[p.a,p.b].entries()){const x=pad+iw*(.04+k*.52),v=k?p.vb:p.va,cor=r===p.vencedor&&r?s.accent:s.gridColor;ctx.fillStyle=cor;ctx.globalAlpha=r&&r===p.vencedor&&_9b6f(s).efeitos?.22+.24*_3a6a(s,_40e3(_4abb,_341a),0,.55):.22;rr(ctx,x,yy,iw*.44,ch*.82,B*.008);ctx.globalAlpha=1;if(r&&s.mostrarNomes)texto(r.name,x+iw*.22,yy+ch*.26,iw*.40,Math.min(fs,ch*.22),s.fg);if(s.showValues)texto(val(v),x+iw*.22,yy+ch*.56,iw*.40,Math.min(vs,ch*.26),r?.color||s.muted,'center',true);}texto('×',pad+iw/2,yy+ch*.42,iw*.07,Math.min(fs,ch*.3),s.muted);}
if(fase===_341a-1&&_b7ca[0].vencedor&&s.mostrarNomes)texto(frase('Campeão: ','Winner: ','Campeón: ',s.idiomaNumeros)+_b7ca[0].vencedor.name,pad+iw/2,y+_07d9*.96,iw,fs,s.accent);break;
}
case 'sankey':{
if(m.data.length>12||m.n>12){texto(frase('Limite: 12 origens e 12 destinos','Limit: 12 origins and 12 destinations','Límite: 12 orígenes y 12 destinos',s.idiomaNumeros),pad+iw/2,y+_07d9*.5,iw,fs);break;}
const _2313=m.data,_a939=m.p.periods,_4e39=_2313.map(r=>_a939.map((_,j)=>r.values[j]??0)),totO=_4e39.map(a=>a.reduce((x,y)=>x+y,0)),totD=_a939.map((_,j)=>_4e39.reduce((a,r)=>a+r[j],0)),total=totO.reduce((a,b)=>a+b,0);
if(!total){const _47bd=_2313.some(r=>r.values.some(v=>v!=null));texto(_47bd?frase('Total igual a zero','Total equals zero','Total igual a cero',s.idiomaNumeros):_31b7('Sem dados',s.idiomaNumeros),pad+iw/2,y+_07d9*.5,iw,fs);break;}
const x1=pad+iw*.25,x2=pad+iw*.75,gap=Math.min(_07d9*.025,_07d9*.25/Math.max(_2313.length,_a939.length)),h=_07d9*.76-Math.max(_2313.length-1,_a939.length-1)*gap;
const _4ad0=v=>h*(v/total);
let yy=y+_07d9*.08;const o=totO.map(v=>{const z=yy;yy+=_4ad0(v)+gap;return z;});yy=y+_07d9*.08;const d=totD.map(v=>{const z=yy;yy+=_4ad0(v)+gap;return z;});const op=[...o],dp=[...d];
ctx.save();ctx.beginPath();ctx.rect(x1,y,Math.max(0,(x2-x1)*(_9b6f(s).revelacao===0?1:_3a6a(s,_4abb,0,.9))),_07d9);ctx.clip();for(const[i,r]of _2313.entries())for(let j=0;j<_a939.length;j++){const z=_4ad0(_4e39[i][j]);if(!z)continue;const a=op[i],b=dp[j];ctx.fillStyle=r.color;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(x1,a);ctx.bezierCurveTo((x1+x2)/2,a,(x1+x2)/2,b,x2,b);ctx.lineTo(x2,b+z);ctx.bezierCurveTo((x1+x2)/2,b+z,(x1+x2)/2,a+z,x1,a+z);ctx.closePath();ctx.fill();op[i]+=z;dp[j]+=z;}ctx.restore();
const fn=(nome,v,x,yy,cor,dir)=>{ctx.fillStyle=cor;ctx.fillRect(x-(dir===1?0:iw*.014),yy,iw*.014,_4ad0(v));const px=x+dir*iw*.027,cy=yy+_4ad0(v)/2;if(s.mostrarNomes)texto(nome,px,cy,iw*.21,Math.min(fs*.74,Math.max(1,_4ad0(v)*.5)),s.fg,dir===1?'left':'right');};
_2313.forEach((r,i)=>fn(r.name,totO[i],x1,o[i],r.color,-1));_a939.forEach((nome,i)=>fn(nome,totD[i],x2,d[i],s.accent,1));
if(s.showValues)texto(frase('Fluxo informado: ','Reported flow: ','Flujo informado: ',s.idiomaNumeros)+_8cab(val(total)),pad+iw/2,y+_07d9*.94,iw,fs,s.muted);break;
}
case "co\x6etadores-s\x69mult\x61neos":{
texto(f.label,pad+iw/2,y+_07d9*.04,iw,fs,s.muted);const itens=m.data.slice(0,Math.min(12,s.top)),cols=iw<_07d9?Math.min(2,itens.length):Math.min(3,itens.length),_2116=Math.ceil(itens.length/Math.max(1,cols)),cw=iw/Math.max(1,cols),ch=_07d9*.90/Math.max(1,_2116);
for(const[i,r]of itens.entries()){const _e1da=_735e(s,f,i,itens.length);if(_e1da<=0)continue;const x=pad+i%cols*cw,yy=y+_07d9*.10+Math.floor(i/cols)*ch,a=r.values[f.j],b=r.values[Math.min(m.n-1,f.j+1)],v=m.n===1||f.q===0?a:f.q>=1?b:s.interpolation==='step'?a:a!=null&&b!=null?mix(a,b,f.f):null;ctx.save();if(_e1da<1){ctx.beginPath();ctx.rect(x,yy,cw,ch);ctx.clip();ctx.translate(0,ch*.04*(1-_e1da));}ctx.fillStyle=r.color;ctx.globalAlpha=.14*_e1da;rr(ctx,x+cw*.035,yy+ch*.05,cw*.93,ch*.90,B*.012);ctx.globalAlpha=_e1da;ctx.fillStyle=r.color;const mudou=a!=null&&b!=null&&a!==b;
ctx.save();ctx.globalAlpha=_e1da*(.65+.35*(mudou?_87c0(s,_4abb,Math.max(1,m.n-1)):0));rr(ctx,x+cw*.035,yy+ch*.05,cw*.93,ch*.025,B*.004);ctx.restore();const _88c4=s.showLogos&&s.modoImagemComparacao==='destaque'&&!!obterImagem(r.image);
if(_88c4){const _c01c=Math.min(ch*.28,cw*.23)*Math.min(1.4,s.tamanhoImagemComparacao/100);_4e78(ctx,r,s,x+cw*.08,yy+ch*.20,_c01c,_c01c);}
if(s.mostrarNomes)texto(r.name,x+cw*(_88c4?.60:.5),yy+ch*.32,cw*(_88c4?.57:.84),Math.min(fs,ch*.20));
if(s.showValues)texto(val(v),x+cw*.5,yy+ch*(_88c4?.62:.60),cw*.85,Math.min(vs*1.5,ch*.29),r.color,'center',true);ctx.restore();}
break;
}
case "\x63rescime\x6et\x6f":{
const r=m.data[0];if(!r)break;const x=pad+iw*.08,yy=y+_07d9*.12,w=iw*.84,h=_07d9*.60,max=Math.max(Number.MIN_VALUE,...r.values.filter(v=>v!=null));
ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy+h);ctx.lineTo(x+w,yy+h);ctx.stroke();ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(2,B*.004);
const _fcda=_9b6f(s).camera?Math.min(1,5/Math.max(1,m.n-1)):1,_4ea8=clamp(_4abb-_fcda*.85,0,1-_fcda);
const px=j=>x+((m.n===1?.5:j/(m.n-1))-_4ea8)/_fcda*w,py=v=>yy+h*(1-v/max);
ctx.save();ctx.beginPath();ctx.rect(x,yy-B*.015,w,h+B*.03);ctx.clip();
for(let j=0;j<m.n-1;j++){const a=r.values[j],b=r.values[j+1],z=m.n===1?0:clamp(_4abb*(m.n-1)-j,0,1);if(a==null||b==null||!z)continue;ctx.beginPath();ctx.moveTo(px(j),py(a));if(s.interpolation==='step'){ctx.lineTo(mix(px(j),px(j+1),z),py(a));if(z===1)ctx.lineTo(px(j+1),py(b));}else ctx.lineTo(mix(px(j),px(j+1),z),py(mix(a,b,s.interpolation==='smooth'?_84ab(z):z)));ctx.stroke();}
const t=clamp(_4abb,0,1)*Math.max(0,m.n-1),j=Math.min(m.n-1,Math.floor(t)),a=r.values[j],b=r.values[Math.min(m.n-1,j+1)],q=t-j,v=q===0?a:s.interpolation==='step'?a:a!=null&&b!=null?mix(a,b,s.interpolation==='smooth'?_84ab(q):q):null;
if(v!=null){
const xx=mix(px(j),px(Math.min(j+1,m.n-1)),q),_f584=py(v),_9be9=m.n===1?_735e(s,f,0,1):1;
if(m.n===1){ctx.save();ctx.globalAlpha=_9be9;ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(2,B*.003);ctx.setLineDash([B*.01,B*.008]);ctx.beginPath();ctx.moveTo(xx,yy+h);ctx.lineTo(xx,mix(yy+h,_f584,_9be9));ctx.stroke();ctx.restore();}
ctx.globalAlpha=_9be9;ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(xx,_f584,Math.min(B*.014,_07d9*.03),0,Math.PI*2);ctx.fill();
}ctx.restore();ctx.save();ctx.globalAlpha=m.n===1?_735e(s,f,0,1):1;texto(m.p.periods[j],pad+iw/2,y+_07d9*.79,iw,fs,s.muted);if(s.showValues)texto(val(v),pad+iw/2,y+_07d9*.93,iw,vs,s.accent,'center',true);ctx.restore();break;
}
}
}
function _57f8(s,g,_f4c1){
const _3f0b = _3cfb(s);
const _4e08 = Number(s.mostrarNomes)+ Number(s.showValues)+ Number(_3f0b);
const medir = colunas =>{
const largura = g.iw / colunas;
const altura = g.chartH / Math.ceil(_f4c1 / colunas);
const fonte = g.B * Math.max(s.mostrarNomes ? s.labelSize : 0,s.showValues ? s.valueSize : 0,_3f0b ? s.tamanhoContextoComparacao : 0)/100;
const linha = Math.min(altura * .19,largura * .15,s.gradeComparacao === "a\x64apt\x61tiva" ? fonte*1.25 : Infinity);
const areaImagem = altura - linha * _4e08;
const lado = Math.min(largura * .86,areaImagem * .9);
return{colunas,largura,altura,linha,areaImagem,lado};
};
const _d0b4 = clamp(Math.round(Math.sqrt(_f4c1 * g.iw / g.chartH)),1,_f4c1);
let _606b = medir(_d0b4);
if(s.gradeComparacao === "a\x64\x61pt\x61tiva"){
for(let _5ec1 = 1;_5ec1 <= _f4c1;_5ec1++){
const _f517 = medir(_5ec1);
if(_f517.lado > _606b.lado)_606b = _f517;
}
}
return _606b;
}
function _cffb(s,item,_3e69,_db51){
const tipo = s.contextoComparacao,atual = item.values[_3e69],periodo = _db51[_3e69];
if(tipo === 'nenhum' || atual == null)return null;
const _1879 = s.idiomaNumeros;
if(tipo === 'periodo')return{texto:periodo,sentido:0};
if(tipo === "p\x65rsonaliz\x61d\x6f"){
const _36af ={nome:item.name,periodo,valor:formatarValor(atual,s)};
const texto = s.textoContextoComparacao.replace(/\{(nome|periodo|valor)\}/g,(_,k)=>_36af[k]).trim();
return texto ?{texto,sentido:0}: null;
}
if(tipo === 'recorde'){
const _88ee = item.values.slice(0,_3e69).filter(v=>v!=null);
return _88ee.length && atual > Math.max(..._88ee)
?{texto:frase('Novo máximo observado','New observed high','Nuevo máximo observado',_1879)+' · '+periodo,sentido:1}: null;
}
const _0830 = item.values[_3e69-1];
if(_0830 == null ||(tipo === "pe\x72c\x65n\x74ual" && _0830 === 0))return null;
const delta = tipo === "per\x63ent\x75al" ?((atual-_0830)/_0830)*100 : atual-_0830;
if(!Number.isFinite(delta))return null;
const sinal = delta > 0 ? '+' : delta < 0 ? '−' : '';
const valor = Math.abs(delta);
const _ba7a = tipo === "difere\x6e\x63\x61" ? s.decimals : 2;
const _23d6 = 10**(-_ba7a);
const _c79c ={...s,decimals:_ba7a,decimaisFixos:false};
const _bc8e =(valor !== 0 && valor < _23d6 ? '<'+formatarValor(_23d6,_c79c,tipo==="dif\x65re\x6ec\x61"): formatarValor(valor,_c79c,tipo==="di\x66er\x65nca"));
const _afa5 = tipo === "per\x63e\x6etua\x6c" ? '%' : tipo === 'pontos' ? ' p.p.' : '';
return{texto:sinal+_bc8e+_afa5+' · '+periodo+' vs '+_db51[_3e69-1],sentido:Math.sign(delta)};
}
function _9ce7(ctx,s,item,info,x,y,_24ae,linha,B){
if(!info || linha <= 0 || _24ae <= 0)return;
const cor = s.corContextoComparacao === "part\x69c\x69p\x61nte" ? item.color :
s.corContextoComparacao === 'destaque' ? s.accent :
info.sentido > 0 ? '#166534' : info.sentido < 0 ? '#991b1b' : s.bg;
const fs = Math.min(linha*.72,B*s.tamanhoContextoComparacao/100);
ctx.save();
font(ctx,fs,s,600);
const w = Math.min(_24ae*.94,ctx.measureText(info.texto).width+fs*1.2);
const h = Math.min(linha*.92,fs*1.4);
ctx.fillStyle=cor;
rr(ctx,x-w/2,y-h/2,w,h,h*.25);
ctx.fillStyle=_d339('#ffffff',cor)>=_d339('#000000',cor)?'#ffffff':'#000000';
desenharTexto(ctx,info.texto,x,y,Math.max(0,w-fs*.7),'center','reduzir',s.fonteMinima);
ctx.restore();
}
function _510d(ctx,s,f,m,g){
const total = m.data.length;
const _c44e = Math.min(s.duration,s.duracaoEntradaParticipantes);
const _fe84 = f.j +(f.q >= 1 ? 1 : 0);
const _290e = m.p.periods[_fe84];
const _faa9 = _b2ed(s,g);
if(_faa9){
const _ac07 = m.anotacoesComparacao.get(JSON.stringify(['',_290e]));
if(_ac07)_9ce7(ctx,
{...s,corContextoComparacao:'destaque'},{color:s.accent},
{texto:_290e+' · '+_ac07,sentido:0},g.pad+g.iw/2,g.y+_faa9/2,g.iw,_faa9,g.B);
g ={...g,y:g.y+_faa9,chartH:g.chartH-_faa9};
}
const _77af = _c44e > 0 ? 1 + Math.floor(clamp(f.tempoVideo / _c44e,0,1)*(total - 1)): total;
const _c8b5 = m.participantesEntrada.slice(0,_77af).map(item =>{
const valor = item.values[_fe84];
const _b2be = item.values[_fe84 + 1];
const tamanho = valor != null && _b2be != null && f.q < 1 ? mix(valor,_b2be,f.f): valor;
return{item,valor,tamanho,numero: s.animarValorComparacao ? tamanho : valor};
});
const _3e16 = s.participantesComparacao === 'lideres';
const _784e = _3e16 ? f.n : total;
const _92ea = _3e16 ? _c8b5.filter(r => r.numero != null)
.sort((a,b)=> s.sort === 'asc' ? a.numero-b.numero : b.numero-a.numero).slice(0,_784e): _c8b5;
if(!_92ea.length){
font(ctx,g.B*s.labelSize/100,s,600);
ctx.fillStyle=s.fg;
desenharTexto(ctx,_31b7('Sem dados',s.idiomaNumeros),g.pad+g.iw/2,g.y+g.chartH/2,g.iw,'center');
return;
}
const _84a7 = s.gradeComparacao === "\x61dap\x74ativa" ? _92ea.length : _784e;
const{colunas,largura,altura,linha,areaImagem,lado}= _57f8(s,g,_84a7);
const _0c3f = _3cfb(s);
const _47e8 = _0c3f && s.posicaoContextoComparacao === 'superior';
const _9a7a = !_0c3f || s.escopoContextoComparacao !== 'lider' ? null :
_92ea.reduce((a,r)=>{
if(r.numero == null)return a;
return !a ||(_3e16 && s.sort==='asc' ? r.numero<a.numero : r.numero>a.numero)? r : a;
},null);
const teto = s.scale === 'dynamic' ? Math.max(0,..._92ea.map(r=>r.tamanho ?? 0))|| 1 : s.scale === 'fixed' ? Math.max(1,s.scaleMax): m.max;
for(let i = 0;i < _92ea.length;i++){
const{item,numero,tamanho:medida}= _92ea[i];
const vagas = Math.min(colunas,_84a7-Math.floor(i/colunas)*colunas);
const sobra = s.gradeComparacao === "\x61\x64apta\x74iva" ?(colunas-vagas)*largura/2 : 0;
const x = g.pad + sobra +(i % colunas + .5)* largura;
const topo = g.y + Math.floor(i / colunas)* altura;
const y = topo +(_47e8 ? linha : 0)+ areaImagem / 2;
const _f01e = lado * clamp((medida ?? 0)/ teto,0,1);
const _8a14 = s.showLogos && _f01e > 0 ? obterImagem(item.image): null;
if(_8a14 && _8a14.naturalWidth && _8a14.naturalHeight){
const _3e13 = _f01e / Math.max(_8a14.naturalWidth,_8a14.naturalHeight);
const w = _8a14.naturalWidth * _3e13,h = _8a14.naturalHeight * _3e13;
ctx.drawImage(_8a14,x-w/2,y-h/2,w,h);
}else if(_f01e > 0){
ctx.fillStyle = item.color;
ctx.beginPath();
ctx.arc(x,y,_f01e/2,0,Math.PI*2);
ctx.fill();
}
let _277e = topo +(_47e8 ? linha : 0)+ areaImagem + linha / 2;
if(_0c3f &&(s.escopoContextoComparacao === 'todos' || _92ea[i]=== _9a7a ||
(s.escopoContextoComparacao === "se\x6cecio\x6eado\x73" && m.idsContextoComparacao.has(item.id)))){
const _7834 = s.mostrarAnotacoesComparacao && m.anotacoesComparacao.get(JSON.stringify([item.id,_290e]));
const info = _7834 ?{texto:_7834,sentido:0}: _cffb(s,item,_fe84,m.p.periods);
_9ce7(ctx,s,item,info,x,_47e8 ? topo+linha/2 : _277e+linha*(Number(s.mostrarNomes)+Number(s.showValues)),largura,linha,g.B);
}
if(s.mostrarNomes){
font(ctx,Math.min(linha*.86,g.B*s.labelSize/100),s,600);
ctx.fillStyle = s.fg;
desenharTexto(ctx,item.name,x,_277e,largura*.94,'center',s.ajustarRotulos,s.fonteMinima);
_277e += linha;
}
if(s.showValues){
font(ctx,Math.min(linha*.9,g.B*s.valueSize/100),s,650,'valor');
ctx.fillStyle = s.fg;
const texto = numero == null ? _31b7('Sem dados',s.idiomaNumeros): formatarValor(numero,s,true,true);
desenharTexto(ctx,texto,x,_277e,largura*.94,'center','reduzir',s.fonteMinima);
}
}
}
const estilosVisualizacoesNovas = new Set([
"corrida-\x6cinhas","bolha\x73-\x6d\x6fveis","espiral-\x74em\x70o\x72al","mapa-\x66\x6cuxo\x73",'waffle',
"piramide-pop\x75l\x61ciona\x6c","st\x72ea\x6dgraph",'sunburst','chord','rede',"waterf\x61l\x6c",
'beeswarm',"treemap-hi\x65rar\x71ui\x63o","escala\x2dcinema\x74ografic\x61"
]);
const estilosComDadosEstruturados = new Set(["ma\x70\x61-fl\x75xos","piramide-p\x6fpulac\x69o\x6eal",'sunburst','chord','rede',"treema\x70-\x68\x69erarquico"]);
function lerDadosVisuaisExtras(texto,_c7f5){
if(!texto || !texto.trim())return Object.create(null);
if(texto.length>50000)throw Error('Os dados complementares excedem 50.000 caracteres.');
let raw;
try{raw=JSON.parse(texto);}catch{throw Error('Dados visuais complementares: JSON inválido.');}
if(!raw || typeof raw!=='object' || Array.isArray(raw)|| Object.keys(raw).length>500)throw Error('Dados complementares devem ser um objeto de IDs.');
const safe=Object.create(null);
for(const[id,item]of Object.entries(raw)){
if(!/^[a-zA-Z0-9_-]{1,40}$/.test(id)||!item||typeof item!=='object'||Array.isArray(item))throw Error('ID inválido nos dados visuais complementares.');
if(Object.keys(item).some(k=>!['x','tamanho','lat','lon'].includes(k)))throw Error('Dados complementares: use apenas x, tamanho, lat e lon.');
const extra=Object.create(null);
for(const k of['x','tamanho'])if(Object.hasOwn(item,k)){
if(!Array.isArray(item[k])||item[k].length!==_c7f5||item[k].some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>1e18)))throw Error('Eixos complementares devem acompanhar todos os períodos.');
extra[k]=item[k];
}
for(const k of['lat','lon'])if(Object.hasOwn(item,k)){
const n=item[k];if(typeof n!=='number'||!Number.isFinite(n)||n<(k==='lat'?-90:-180)||n>(k==='lat'?90:180))throw Error('Latitude/longitude fora dos limites geográficos.');
extra[k]=n;
}
safe[id]=extra;
}
return safe;
}
function _c9c5(ctx,s,f,m,g){
const{W,B,pad,iw,y,bottom,chartH}=g,x0=pad,w=iw,h=chartH;
const itens=m.data.slice(0,Math.min(300,m.data.length));
const valor=r=>Math.max(0,Number(f.values[r.index])||0);
const _340e=Math.max(1,...itens.map(valor)),total=itens.reduce((a,r)=>a+valor(r),0);
const _0848=Math.max(0,Math.min(1,f.progress)),_5127=_0848;
const fs=Math.max(8,Math.min(B*s.labelSize/100,h*.055,w*.063)),vf=Math.max(8,Math.min(B*s.valueSize/100,h*.09,w*.088));
const text=(txt,x,yy,larg,sz,cor=s.fg,alinh='center',_78ba=false)=>{
if(larg<=0||sz<=0||!Number.isFinite(x+yy))return;
font(ctx,Math.max(5,sz),s,650,_78ba?'valor':'geral',_78ba?{largura:larg,maximo:m.max}:null);
ctx.fillStyle=cor;desenharTexto(ctx,String(txt??''),x,yy,Math.max(1,larg),alinh,'reduzir',s.fonteMinima);
};
const erro=_d8f5=>{text(_d8f5,pad+w/2,y+h*.52,w*.88,Math.min(fs,h*.055),s.muted);};
const linha=(ax,ay,bx,by,cor,larg=2,alpha=1)=>{ctx.save();ctx.globalAlpha*=alpha;ctx.strokeStyle=cor;ctx.lineWidth=larg;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.restore();};
const arred=(x,yy,ww,hh,raio,cor,alpha=1)=>{if(ww<=0||hh<=0)return;ctx.save();ctx.globalAlpha*=alpha;ctx.fillStyle=cor;rr(ctx,x,yy,ww,hh,Math.max(0,raio));ctx.restore();};
const _d973=(x,yy,raio,cor,alpha=1)=>{if(raio<=0)return;ctx.save();ctx.globalAlpha*=alpha;ctx.beginPath();ctx.arc(x,yy,raio,0,Math.PI*2);ctx.fillStyle=cor;ctx.fill();ctx.restore();};
const vtxt=r=>formatarValor(valor(r),s,true);
const _ab43=m.visuaisExtras||Object.create(null);
const _89b2=(r,k)=>_ab43[r.id]?.[k];
const inte=(lista,j,q)=>{if(!Array.isArray(lista))return null;const a=lista[j];if(a===null)return null;const b=lista[Math.min(j+1,lista.length-1)];return b===null?a:mix(a,b,f.f);};
const curva=(ax,ay,cx,cy,bx,by,cor,lw=2,alfa=1)=>{ctx.save();ctx.globalAlpha*=alfa;ctx.strokeStyle=cor;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo(cx,cy,bx,by);ctx.stroke();ctx.restore();};
const _7c3e=i=>_735e(s,f,i,Math.min(16,itens.length));
const _39e0=(j)=>itens.map(r=>r.vals[Math.min(m.n-1,j)]||0);
if(s.layout==="\x63o\x72ri\x64a-linhas"){
if(m.n<2){erro(frase('Use dois ou mais períodos para a corrida de linhas.','Use two or more periods for the line race.','Usa dos períodos o más para la carrera de líneas.',s.idiomaNumeros));return;}
const _3d38=m.seriesHistoricas.slice(0,Math.min(10,itens.length)),n=_3d38.length;
const _38ee=y+h*.11,_30ab=y+h*.85,cw=w*.80,ly=h*.18;
for(let k=0;k<n;k++){
const yy=_38ee+(n===1?0:(k/(n-1)))*(_30ab-_38ee);
linha(x0+w*.075,yy,x0+w*.075+cw,yy,s.gridColor,1,.27);
text('#'+(k+1),x0+w*.045,yy,w*.06,fs*.6,s.muted);
}
const rank=(j,i)=>{const vals=_39e0(j);return 1+_3d38.filter(r=>vals[r.index]>vals[i]||(vals[r.index]===vals[i]&&r.index<i)).length;};
const xAt=q=>x0+w*.075+cw*q;
for(const r of _3d38){
const i=r.index;ctx.save();ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(2,B*.006);ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
for(let j=0;j<m.n;j++){
const q=m.coords[j],yy=_38ee+(rank(j,i)-1)/Math.max(1,n-1)*(_30ab-_38ee);
if(j===0)ctx.moveTo(xAt(q),yy);else if(q<=_0848+1e-8)ctx.lineTo(xAt(q),yy);
else if(m.coords[j-1]<_0848){const fr=(_0848-m.coords[j-1])/(q-m.coords[j-1]);const r0=rank(j-1,i),r1=rank(j,i);ctx.lineTo(xAt(_0848),_38ee+(mix(r0,r1,fr)-1)/Math.max(1,n-1)*(_30ab-_38ee));break;}
}ctx.stroke();ctx.restore();
const yy=_38ee+(rank(f.j,i)-1+(m.n>1?((rank(Math.min(m.n-1,f.j+1),i)-rank(f.j,i))*f.f):0))/Math.max(1,n-1)*(_30ab-_38ee);
_d973(xAt(_0848),yy,B*.006,r.color);text(r.name,x0+w*.12,yy- fs*.62,w*.22,fs*.58,r.color,'left');
}
text(m.p.periods[0],xAt(0),y+h*.94,w*.18,fs*.68,s.muted);
text(f.label,xAt(_0848),y+h*.94,w*.30,fs*.8,s.accent);
return;
}
if(s.layout==="bolha\x73-\x6dove\x69s"){
const esp=w*.075,top=y+h*.1,pw=w-esp*2,ph=h*.76;
const xs=itens.map((r,i)=>inte(_89b2(r,'x'),f.j,f.q)??i+1),maxX=Math.max(1,...xs),minX=Math.min(0,...xs);
const _9944=itens.map((r,i)=>inte(_89b2(r,'tamanho'),f.j,f.q)??valor(r)),maxR=Math.max(1,..._9944);
for(let k=0;k<=4;k++){let yy=top+ph*(1-k/4);linha(x0+esp,yy,x0+esp+pw,yy,s.gridColor,1,.22);}
for(let i=0;i<itens.length&&i<45;i++){
const r=itens[i],x=x0+esp+pw*((xs[i]-minX)/Math.max(1e-9,maxX-minX)),yy=top+ph*(1-valor(r)/_340e);
const rad=Math.max(B*.009,Math.sqrt(Math.max(0,_9944[i])/maxR)*Math.min(w*.055,h*.085));
_d973(x,yy,rad,r.color,.65*_7c3e(i));_d973(x,yy,rad*.62,r.color,.48*_7c3e(i));
if(s.modoImagemComparacao==='destaque' && s.showLogos && rad>=B*.012){
const diam=rad*1.52*Math.min(1.2,s.tamanhoImagemComparacao/100);
ctx.save();ctx.globalAlpha=_7c3e(i);ctx.beginPath();ctx.arc(x,yy,rad*.94,0,Math.PI*2);ctx.clip();
_4e78(ctx,r,s,x-diam/2,yy-diam/2,diam,diam);ctx.restore();
}
if(s.mostrarNomes&&i<12)text(r.name,x,yy-rad-fs*.55,w*.18,fs*.52,s.fg);
}
text(itens.some(r=>_89b2(r,'x'))?frase('Eixo X informado','Provided X axis','Eje X proporcionado',s.idiomaNumeros):frase('Participantes (X)','Participants (X)','Participantes (X)',s.idiomaNumeros),x0+w*.5,y+h*.95,w*.65,fs*.65,s.muted);
return;
}
if(s.layout==="\x65spiral\x2dte\x6dporal"){
const cx=x0+w/2,cy=y+h*.5,rm=Math.min(w*.46,h*.45),_2446=m.seriesHistoricas.slice(0,Math.min(5,itens.length));
const _def1=Math.max(1,Math.min(5,Math.round(m.n/7)||2));
for(let k=1;k<=4;k++){ctx.save();ctx.globalAlpha=.20;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.arc(cx,cy,rm*k/4,0,2*Math.PI);ctx.stroke();ctx.restore();}
for(const r of _2446){const i=r.index;ctx.save();ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(2,B*.005);ctx.lineCap='round';ctx.beginPath();
const _b000=Math.max(2,Math.min(440,Math.ceil(_0848*260)));
for(let k=0;k<=_b000;k++){
const q=_0848*k/_b000,idx=Math.min(m.n-2,Math.max(0,m.coords.findIndex(c=>c>q)-1));
const jj=m.n===1?0:(idx<0?m.n-2:idx),frac=m.n===1?0:clamp((q-m.coords[jj])/Math.max(1e-9,m.coords[jj+1]-m.coords[jj]),0,1);
const vv=m.n===1?r.vals[0]:mix(r.vals[jj],r.vals[jj+1],frac);
const a=-Math.PI/2+2*Math.PI*_def1*q,rad=rm*(.10+.89*vv/_340e);
const xx=cx+Math.cos(a)*rad,yy=cy+Math.sin(a)*rad;
if(k===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);
}ctx.stroke();ctx.restore();}
text(f.label,cx,cy,w*.45,Math.min(vf,h*.1),s.accent);
text(frase('Espiral por período','Period-based spiral','Espiral por período',s.idiomaNumeros),cx,y+h*.94,w*.9,fs*.55,s.muted);
return;
}
if(s.layout==="mapa-f\x6c\x75xos"){
const mw=Math.min(w,h*1.95),mh=mw/2.04,mx=x0+(w-mw)/2,my=y+h*.07;
const proj=(lon,lat)=>[mx+(lon+180)/360*mw,my+(90-lat)/180*mh];
ctx.save();ctx.globalAlpha=.35;ctx.fillStyle=s.gridColor;
for(const[,,polys]of _24cb){ctx.beginPath();for(const pol of polys)for(const ring of pol){ring.forEach(([lon,lat],i)=>{const[px,py]=proj(lon,lat);if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);});ctx.closePath();}ctx.fill();}ctx.restore();
const rotas=itens.map(r=>{const parts=r.name.split(/\s*(?:→|->|>)\s*/);return parts.length===2?{r,a:parts[0],b:parts[1]}:null;}).filter(Boolean);
let _dd3d=0;
for(let i=0;i<rotas.length&&_dd3d<45;i++){
const{r,a,b}=rotas[i];const p1=_d553(a,_89b2(r,'lat'),_89b2(r,'lon')),p2=_d553(b);
if(!p1||!p2||valor(r)<=0)continue;_dd3d++;
const[x1,y1]=proj(p1[0],p1[1]),[x2,y2]=proj(p2[0],p2[1]);
const _5a45=Math.min(h*.15,Math.hypot(x2-x1,y2-y1)*.30),cx=(x1+x2)/2,cy=(y1+y2)/2-_5a45;
curva(x1,y1,cx,cy,x2,y2,r.color,Math.min(B*.014,1+B*.009*Math.sqrt(valor(r)/_340e)),.85);
const q=(_0848*(s.visualVelocidade||1)*1.15+i*.21)%1;
const px=(1-q)*(1-q)*x1+2*(1-q)*q*cx+q*q*x2,py=(1-q)*(1-q)*y1+2*(1-q)*q*cy+q*q*y2;
_d973(px,py,Math.max(2,B*.006),r.color);
}
if(!_dd3d)erro(frase('Informe rotas: Brasil → EUA (nomes de países reconhecidos).','Enter routes: Brazil → USA (recognized country names).','Introduce rutas: Brasil → EE. UU. (nombres de países reconocidos).',s.idiomaNumeros));
text(frase('Fluxos geográficos reais','Geographic flows','Flujos geográficos',s.idiomaNumeros),x0+w*.5,y+h*.91,w*.78,fs*.7,s.muted);
return;
}
if(s.layout==='waffle'){
const _6bda=Math.min(w*.04,h*.07),sz=Math.min((w*.69-_6bda)/10,(h*.76-_6bda)/10),baseX=x0+(w-sz*10)/2,baseY=y+h*.10;
const _261b=itens.filter(r=>valor(r)>0).slice(0,18);const _b711=[],n=100;
let t=0;for(const r of _261b){t+=valor(r)/Math.max(1,total)*n;_b711.push({r,lim:t});}
for(let i=0;i<100;i++){
const r=_b711.find(p=>i+.5<=p.lim)?.r||_261b.at(-1);
arred(baseX+(i%10)*sz+sz*.08,baseY+Math.floor(i/10)*sz+sz*.08,sz*.84,sz*.84,sz*.16,r?.color||s.gridColor,.85*_7c3e(i%Math.max(1,itens.length)));
}
for(let k=0;k<Math.min(5,_261b.length);k++){
const r=_261b[k],xx=x0+w*(.08+(k%3)*.32),yy=y+h*.89+Math.floor(k/3)*fs*.94;
_d973(xx,yy,fs*.33,r.color);text(r.name+': '+(100*valor(r)/Math.max(1,total)).toFixed(1)+'%',xx+fs*.55,yy,w*.28,fs*.54,s.fg,'left');
}
return;
}
if(s.layout==="piramide\x2dp\x6fpulaciona\x6c"){
const _6e67=itens.map(r=>{const q=r.name.match(/^(homens|hombres|men|male|masculino|mulheres|mujeres|women|female|feminino)\s*[:|·-]?\s*(.+)$/i);return q?{r,sex:/^(homens|hombres|men|male|masculino)$/i.test(q[1])?0:1,age:q[2]}:null;}).filter(Boolean);
const _fd5e=[...new Set(_6e67.map(r=>r.age))].slice(0,18);
if(!_fd5e.length){erro(frase('Use nomes como “Homens 0–4” e “Mulheres 0–4”.','Use labels like “Men 0–4” and “Women 0–4”.','Usa nombres como “Hombres 0–4” y “Mujeres 0–4”.',s.idiomaNumeros));return;}
const cy=x0+w/2,max=Math.max(1,..._6e67.map(e=>valor(e.r))),bh=Math.min(h*.11,h*.85/_fd5e.length);
const _185f=s.fg,_59ce=s.accent;
for(let i=0;i<_fd5e.length;i++){
const idade=_fd5e[i],yy=y+h*.08+(i+.5)*h*.81/_fd5e.length;
for(let sexo=0;sexo<2;sexo++){
const r=_6e67.find(e=>e.age===idade&&e.sex===sexo)?.r;if(!r)continue;
const ww=(w*.38)*valor(r)/max;
arred(sexo===0?cy-ww-w*.065:cy+w*.065,yy-bh*.42,ww,bh*.84,bh*.12,r.color,_7c3e(i));
}
text(idade,cy,yy,w*.13,fs*.55,s.fg);
}
text(frase('Homens','Men','Hombres',s.idiomaNumeros),cy-w*.25,y+h*.035,w*.34,fs*.8,_185f);
text(frase('Mulheres','Women','Mujeres',s.idiomaNumeros),cy+w*.25,y+h*.035,w*.34,fs*.8,_59ce);
return;
}
if(s.layout==="\x73treamg\x72aph"){
if(m.n<2){erro(frase('Informe pelo menos dois períodos.','Provide at least two periods.','Indica al menos dos períodos.',s.idiomaNumeros));return;}
const arr=m.seriesHistoricas.slice(0,Math.min(14,itens.length)),n=arr.length;
const _1c15=Math.max(2,Math.round(Math.min(150,Math.max(15,_0848*140)))),padY=h*.1,_663b=h*.80;
const peak=Math.max(1,...m.coords.map((q,j)=>arr.reduce((sum,r)=>sum+(r.vals[j]||0),0)));
for(let i=n-1;i>=0;i--){
const r=arr[i];ctx.beginPath();
for(let k=0;k<=_1c15;k++){
const q=_0848*k/_1c15,ii=m.n===1?0:Math.min(m.n-2,Math.max(0,m.coords.findIndex(p=>p>q)-1)),j=ii<0?m.n-2:ii;
const t=m.n===1?0:clamp((q-m.coords[j])/(m.coords[j+1]-m.coords[j]),0,1);
const _5ce2=arr.map(a=>m.n===1?a.vals[0]:mix(a.vals[j],a.vals[j+1],t));const tot=_5ce2.reduce((a,b)=>a+b,0);
const above=_5ce2.slice(0,i).reduce((a,b)=>a+b,0),upper=h*.52-((above+_5ce2[i])-tot/2)/peak*_663b;
const xx=x0+w*.04+w*.92*q;if(k===0)ctx.moveTo(xx,y+upper);else ctx.lineTo(xx,y+upper);
}
for(let k=_1c15;k>=0;k--){
const q=_0848*k/_1c15,ii=m.n===1?0:Math.min(m.n-2,Math.max(0,m.coords.findIndex(p=>p>q)-1)),j=ii<0?m.n-2:ii;
const t=m.n===1?0:clamp((q-m.coords[j])/(m.coords[j+1]-m.coords[j]),0,1);
const _4d9c=arr.map(a=>m.n===1?a.vals[0]:mix(a.vals[j],a.vals[j+1],t)),tot=_4d9c.reduce((a,b)=>a+b,0);
const below=_4d9c.slice(0,i).reduce((a,b)=>a+b,0),lower=h*.52-(below-tot/2)/peak*_663b;
ctx.lineTo(x0+w*.04+w*.92*q,y+lower);
}ctx.closePath();ctx.globalAlpha=.72;ctx.fillStyle=r.color;ctx.fill();ctx.globalAlpha=1;
}
for(let i=0;i<Math.min(arr.length,6);i++)text(arr[i].name,x0+w*.03+(i%3)*w*.32,y+h*.93+Math.floor(i/3)*fs*.8,w*.27,fs*.55,arr[i].color,'left');
return;
}
if(s.layout==='sunburst' || s.layout==="t\x72eema\x70-hi\x65rarquico"){
const _171f=_a52d(itens,valor);
if(!_171f.children.length){erro(frase('Informe categorias no formato “Grupo / Item”.','Use category names like “Group / Item”.','Usa categorías “Grupo / Elemento”.',s.idiomaNumeros));return;}
if(s.layout==='sunburst'){
const cx=x0+w/2,cy=y+h*.50,R=Math.min(w*.45,h*.44),_4f0e=Math.max(1,Math.min(4,_171f.profundidade));
let count=0;
const _2e5e=(node,a0,a1,depth)=>{
if(depth>_4f0e||count++>500)return;
if(depth>0){const ri=(depth-1)/_4f0e*R+R*.10,ro=depth/_4f0e*R;
ctx.beginPath();ctx.arc(cx,cy,ro,a0,a1);ctx.arc(cx,cy,ri,a1,a0,true);ctx.closePath();ctx.fillStyle=node.cor||s.accent;ctx.globalAlpha=.46+.36*_7c3e(depth-1);ctx.fill();ctx.globalAlpha=1;
if(a1-a0>.28){const a=(a0+a1)/2,rad=(ri+ro)/2;text(node.nome,cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,Math.min(w*.25,(a1-a0)*rad),fs*.48,s.fg);}
}
let t=a0;for(const child of node.children){const aa=t,span=(a1-a0)*child.valor/Math.max(1e-9,node.valor);t+=span;_2e5e(child,aa,t,depth+1);}
};
_2e5e(_171f,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.0001,_0848),0);
text(frase("Hier\x61\x72quia","H\x69er\x61rc\x68y",'Jerarquía',s.idiomaNumeros),cx,cy,w*.34,fs*.9,s.fg);
}else{
let drawn=0;
const draw=(node,xx,yy,ww,hh,depth)=>{
if(depth>5||ww<3||hh<3||drawn++>350)return;
if(!node.children.length){arred(xx+1,yy+1,ww-2,hh-2,Math.min(6,B*.006),node.cor||s.accent,.68*_7c3e(depth-1));if(ww>fs*3&&hh>fs*1.7)text(node.nome,xx+ww/2,yy+hh/2,ww*.87,Math.min(fs*.7,hh*.23),s.fg);return;}
let p=0;const _317b=ww>=hh;
for(const child of node.children){const ratio=child.valor/Math.max(1e-9,node.valor),space=ratio*(_317b?ww:hh);
draw(child,xx+(_317b?p:0),yy+(_317b?0:p),_317b?space:ww,_317b?hh:space,depth+1);p+=space;}
if(depth>0&&ww>fs*4&&hh>fs*2)text(node.nome,xx+ww*.04,yy+fs*.8,ww*.84,fs*.5,s.fg,'left');
};
draw(_171f,x0+w*.025,y+h*.025,w*.95,h*.92,0);
}return;
}
if(s.layout==='chord'||s.layout==='rede'){
const edges=itens.map(r=>{const p=r.name.split(/\s*(?:→|->|>)\s*/);return p.length===2&&p[0]&&p[1]?{a:p[0],b:p[1],r}:null;}).filter(Boolean);
const _8322=[...new Set(edges.flatMap(e=>[e.a,e.b]))].slice(0,22);
if(!_8322.length){erro(frase('Use ligações como “Brasil → Portugal”.','Use links such as “Brazil → Portugal”.','Usa conexiones como “Brasil → Portugal”.',s.idiomaNumeros));return;}
const cx=x0+w/2,cy=y+h*.50,R=Math.min(w*.39,h*.40),n=_8322.length;
const _940c=new Map(_8322.map((v,i)=>{const ang=-Math.PI/2+2*Math.PI*i/n;return[v,{x:cx+Math.cos(ang)*R,y:cy+Math.sin(ang)*R,a:ang}]}));
if(s.layout==='chord'){
ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,2*Math.PI);ctx.strokeStyle=s.gridColor;ctx.lineWidth=Math.max(1,B*.008);ctx.globalAlpha=.35;ctx.stroke();ctx.restore();
for(let i=0;i<Math.min(edges.length,140);i++){const e=edges[i],a=_940c.get(e.a),b=_940c.get(e.b);if(!a||!b)continue;
const _13f0=Math.max(1,B*.003+Math.sqrt(valor(e.r)/_340e)*B*.014);
curva(a.x,a.y,cx,cy,b.x,b.y,e.r.color,_13f0,.52*_7c3e(i%16));}
}else{
for(let i=0;i<Math.min(edges.length,140);i++){const e=edges[i],a=_940c.get(e.a),b=_940c.get(e.b);if(!a||!b)continue;linha(a.x,a.y,b.x,b.y,e.r.color,Math.max(1,B*.001+Math.sqrt(valor(e.r)/_340e)*B*.010),.44*_7c3e(i%16));}
}
for(let i=0;i<_8322.length;i++){const p=_940c.get(_8322[i]),rad=Math.max(4,B*.012);_d973(p.x,p.y,rad,s.accent);
const xx=p.x+Math.cos(p.a)*fs*.9,yy=p.y+Math.sin(p.a)*fs*.8;
if(i<16)text(_8322[i],xx,yy,w*.20,fs*.55,s.fg);
}
return;
}
if(s.layout==="wa\x74\x65rfal\x6c"){
const arr=itens.slice(0,Math.min(14,itens.length)),_4dea=arr.map(r=>/^(?:-|−|↓|menos\s|negative\s|negativo\s)/i.test(r.name)?-valor(r):valor(r));
const acum=[0];for(const dv of _4dea)acum.push(acum.at(-1)+dv);
const mn=Math.min(0,...acum),mx=Math.max(1,...acum),span=mx-mn,top=y+h*.09,bot=y+h*.83;
const py=v=>bot-(v-mn)/span*(bot-top),cw=w*.85/Math.max(1,arr.length),bx=x0+w*.075;
linha(bx,py(0),bx+cw*arr.length,py(0),s.gridColor,1,.5);
arr.forEach((r,i)=>{const a=acum[i],b=acum[i+1],xx=bx+i*cw+cw*.15,yy=py(Math.max(a,b)),hh=Math.max(2,Math.abs(py(a)-py(b)));
arred(xx,yy,cw*.7,hh,B*.003,_4dea[i]<0?s.muted:r.color,_7c3e(i));
if(i<arr.length-1)linha(xx+cw*.7,py(b),xx+cw*.85+cw*.15,py(b),s.gridColor,1,.5);
text(r.name,xx+cw*.35,y+h*.88,cw*.84,fs*.5,s.fg);
});
text(frase('Saldo: ','Balance: ','Saldo: ',s.idiomaNumeros)+formatarValor(acum.at(-1),s,true),x0+w*.5,y+h*.04,w*.6,fs*.85,s.accent);
return;
}
if(s.layout==='beeswarm'){
const _f0a2=[...itens].sort((a,b)=>valor(a)-valor(b)||a.index-b.index).slice(0,180),n=_f0a2.length;
const x1=x0+w*.08,x2=x0+w*.92,mid=y+h*.50,rad=Math.max(3,Math.min(B*.011,w*.021,Math.sqrt(w*h/Math.max(1,n))*0.30));
linha(x1,mid,x2,mid,s.gridColor,2,.32);
const _eb07=[];
_f0a2.forEach((r,i)=>{
const xx=x1+(x2-x1)*valor(r)/_340e;let yy=mid;
for(let k=0;k<Math.min(50,n*2);k++){
const _4859=Math.ceil(k/2)*rad*1.9*(k%2?-1:1),trial=mid+_4859;
if(!_eb07.some(p=>(p.x-xx)**2+(p.y-trial)**2<(rad*2.04)**2)){yy=trial;break;}
}
_eb07.push({x:xx,y:yy});_d973(xx,yy,rad,r.color,.85*_7c3e(i%16));
});
text('0',x1,y+h*.91,w*.10,fs*.6,s.muted);text(formatarValor(_340e,s,true),x2,y+h*.91,w*.28,fs*.6,s.muted);
text(frase('Distribuição individual','Individual distribution','Distribución individual',s.idiomaNumeros),x0+w/2,y+h*.06,w*.7,fs*.76,s.fg);
return;
}
if(s.layout==="esc\x61la-cinem\x61tograf\x69ca"){
const arr=[...itens].filter(r=>valor(r)>0).sort((a,b)=>valor(a)-valor(b)).slice(-Math.min(18,itens.length));
if(!arr.length){erro(_31b7('Sem dados',s.idiomaNumeros));return;}
const n=arr.length,mode=s.showLogos?s.modoImagemComparacao:'padrao';
if(mode==='padrao'){
const slot=w/Math.min(5,n),_7086=_0848*Math.max(0,n-5),_d66c=h*.62,base=y+h*.77;
for(let i=0;i<n;i++){
const r=arr[i],x=x0+(i-_7086+.5)*slot;if(x<x0-slot||x>x0+w+slot)continue;
const hh=Math.max(2,_d66c*valor(r)/_340e),bw=slot*.68;
arred(x-bw/2,base-hh,bw,hh,Math.min(B*.014,bw*.13),r.color,.72*_7c3e(i%16));
text(r.name,x,base+fs*.8,slot*.90,fs*.57,s.fg);
if(s.showValues)text(vtxt(r),x,base-hh-fs*.55,slot*.90,fs*.54,s.accent);
}
}else{
const teto=h*.58,base=y+h*.78,barW=Math.max(3,Math.min(w*.027,B*.023));
const gap=Math.max(B*.010,barW*.36),_a454=Math.min(1.4,Math.max(.35,s.tamanhoImagemComparacao/100));
const dados=arr.map(r=>{
const image=obterImagem(r.image),ratio=image&&image.naturalHeight?Math.min(5,Math.max(.12,image.naturalWidth/image.naturalHeight)):.70;
const medida=Math.max(0,teto*valor(r)/_340e);
const figura=mode==="propo\x72c\x69onal"?medida:teto*.43;
return{r,image,ratio,medida,figura};
});
let fator=_a454;
const maior=Math.max(...dados.map(o=>o.figura*o.ratio*_a454+barW+gap*3),1);
fator*=Math.min(1,(w*.86)/maior);
const _2cc7=dados.map(o=>{
const imagemW=o.figura*o.ratio*fator;
const largura=Math.max(w*.20,barW+gap*3+imagemW,fs*7);
return{...o,largura,imagemW,imagemH:o.figura*fator,barraH:o.medida*fator};
});
const _7a6b=_2cc7.reduce((acc,o)=>acc+o.largura,0),_28f7=_0848*Math.max(0,_7a6b-w);
linha(x0,base,x0+w,base,s.gridColor,Math.max(1,B*.001),.56);
let xx=x0-_28f7;
for(let i=0;i<_2cc7.length;i++){
const o=_2cc7[i],alpha=_7c3e(i%16),cx=xx+o.largura/2;
if(xx+o.largura>=x0&&xx<=x0+w){
const bx=xx+gap,bh=Math.max(0,o.barraH),ih=o.imagemH;
if(bh>0)arred(bx,base-bh,barW,bh,Math.min(B*.006,barW*.25),o.r.color,.68*alpha);
if(o.image&&ih>=1&&o.imagemW>=1){
ctx.save();ctx.globalAlpha=alpha;
ctx.drawImage(o.image,bx+barW+gap,base-ih,o.imagemW,ih);ctx.restore();
}
if(s.mostrarNomes)text(o.r.name,cx,base+fs*.82,o.largura*.91,fs*.56,s.fg);
if(s.showValues)text(vtxt(o.r),cx,Math.max(y+h*.10,base-bh-fs*.56),o.largura*.86,fs*.58,s.accent);
}
xx+=o.largura;
}
}
text(mode==="prop\x6frc\x69o\x6eal"
?frase('Alturas em escala linear comum • silhuetas em proporção','Heights on one linear scale • true-size silhouettes','Alturas en una escala lineal • siluetas proporcionales',s.idiomaNumeros)
:mode==='destaque'
?frase('Imagens de identificação • barras em escala','Identity images • scaled bars','Imágenes identificativas • barras a escala',s.idiomaNumeros)
:frase('Escala proporcional • câmera deslizante','Proportional scale • moving camera','Escala proporcional • cámara móvil',s.idiomaNumeros),x0+w/2,y+h*.045,w*.94,fs*.6,s.muted);
return;
}
}
function _a52d(itens,valor){
const root={nome:'',valor:0,children:[],profundidade:0},index=new Map();
for(const r of itens){const v=valor(r);if(v<=0)continue;let p=root,keys=String(r.name).split(/\s*\/\s*/).filter(Boolean).slice(0,5);
if(!keys.length)continue;
for(const key of keys){let child=p.children.find(c=>c.nome===key);if(!child){child={nome:key,valor:0,children:[],cor:r.color,profundidade:p.profundidade+1};p.children.push(child);}
child.valor+=v;p=child;root.profundidade=Math.max(root.profundidade,child.profundidade);}
root.valor+=v;
}
return root;
}
function _d553(nome,lat,lon){
if(typeof lat==='number'&&typeof lon==='number'&&Math.abs(lat)<=90&&Math.abs(lon)<=180)return[lon,lat];
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const _e0c7={brasil:'BRA',brazil:'BRA',eua:'USA',usa:'USA',estadosunidos:'USA',unitedstates:'USA',unitedstatesofamerica:'USA',mexico:'MEX',canada:'CAN',argentina:'ARG',portugal:'PRT',espanha:'ESP',spain:'ESP',franca:'FRA',france:'FRA',alemanha:'DEU',germany:'DEU',italia:'ITA',italy:'ITA',china:'CHN',japao:'JPN',japan:'JPN',india:'IND',russia:'RUS',uk:'GBR',reinounido:'GBR',unitedkingdom:'GBR',australia:'AUS',nigeria:'NGA',egito:'EGY',egypt:'EGY',africadosul:'ZAF',southafrica:'ZAF',coreiadosul:'KOR',southkorea:'KOR'};
const key=norm(nome),code=_e0c7[key]||String(nome).trim().toUpperCase();
const geo=_24cb.find(item=>item[0]===code||norm(item[1])===key);if(!geo)return null;
const pts=geo[2].flatMap(pol=>pol.flatMap(ring=>ring));
if(!pts.length)return null;
const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);return[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2];
}
function desenharGrafico(ctx,s,f,m,g){
const{W,B,pad,iw,y,bottom,chartH}= g;
const _39b5 = Math.min(B * s.labelSize / 100,chartH * .065);
ctx.save();
ctx.beginPath();ctx.rect(pad,y,iw,chartH);ctx.clip();
if(estilosVisualizacoesNovas.has(s.layout)){
_c9c5(ctx,s,f,m,g);
}else if(_6d3e.has(s.layout)){
_a255(ctx,s,f,m,g);
}else if(s.layout === "esc\x61la-obje\x74\x6fs" && s.evoluirComparacao){
_510d(ctx,s,f,m,g);
}else if(s.layout === "esc\x61la-\x6fbjetos"){
_187a(ctx,s,f,m,g);
}else if(s.layout === "d\x75elo-seq\x75encia\x6c"){
_956e(ctx,s,f,m,g);
}else if(s.layout === 'contador'){
const _d88c = Math.max(1,f.n);
const _35a8 = chartH / _d88c;
f.entries.forEach(r =>{
const _e9e2=_735e(s,f,r.rank,f.n);
if(_e9e2<=0)return;
const _3d4e=y+(r.pos+.5)*_35a8,cy=_3d4e+_35a8*.06*(1-_e9e2);
ctx.save();if(_e9e2<1){ctx.beginPath();ctx.rect(pad,_3d4e-_35a8/2,iw,_35a8);ctx.clip();}
ctx.globalAlpha = r.opacidade * clamp((f.n + .35 - r.pos)/ .6,0,1)* _224c(r,f,.64)*_e9e2;
const i = r.rank;
const _db0c = Math.min(B * s.valueSize / 100 * 1.8,_35a8 * .5);
ctx.fillStyle = r.color;
_e45a(ctx,r,s,pad,cy-_35a8*.32,B*.009,_35a8*.64,B*.003,true);
font(ctx,Math.min(_39b5,_35a8 * .25),s,600);ctx.fillStyle = s.fg;
if(s.mostrarNomes)desenharTexto(ctx,(s.showRank ? s.prefixoPosicao +(i + 1)+ '  ' : '')+ r.name,pad + B * .025,cy,iw * .48,'left',s.ajustarRotulos,s.fonteMinima);
font(ctx,_db0c,s,750,'valor',{largura:iw*.44,maximo:m.max});ctx.fillStyle = _2dca(r.color,s);
if(s.showValues)desenharTexto(ctx,formatarValor(r.v,s,true,true),W - pad,cy,iw * .44,'right',s.ajustarRotulos,s.fonteMinima,0,iw * .44);
ctx.restore();
});
ctx.globalAlpha = 1;
}else if(s.layout === 'rosca'){
const _e169 = new Set(m.seriesHistoricas.slice(0,f.n).map(r => r.index));
const _536b = m.data.filter(r => _e169.has(r.index)).map(r =>({...r,v: f.values[r.index]}));
const _d19c = f.values.reduce((soma,valor,i)=> soma +(_e169.has(i)? 0 : valor),0);
if(_e169.size < m.data.length)_536b.push({name:_31b7('Outros',s.idiomaNumeros),color:s.gridColor,v:_d19c});
const total = _536b.reduce((a,r)=> a + r.v,0);
const _add4 = iw < chartH * 1.15;
const raio = Math.min(_add4 ? iw * .37 : iw * .24,chartH *(_add4 ? .25 : .43));
const cx = _add4 ? W / 2 : pad + iw * .27;
const cy = _add4 ? y + chartH * .28 : y + chartH / 2;
let _397f = -Math.PI / 2;
const _3d13=f.apresentacao?_735e(s,f,0,1):1;
const _c0f1=_397f+2*Math.PI*_3d13;
ctx.save();ctx.globalAlpha=f.apresentacao?1:.30+.70*_3a6a(s,f.progress,0,.15);
if(total > 0)_536b.forEach(r =>{
const fim = _397f + Math.PI * 2 * r.v / total;
if(_c0f1>_397f&&fim>_397f){ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,raio,_397f,Math.min(fim,_c0f1));ctx.closePath();ctx.fillStyle=r.color;ctx.fill();}
_397f=fim;
});
ctx.restore();
if(s.aberturaRosca > 0){
ctx.beginPath();ctx.arc(cx,cy,raio * s.aberturaRosca / 100,0,Math.PI * 2);ctx.fillStyle = s.bg;ctx.fill();
if(s.showValues){
const base = Math.min(_39b5,raio * .23),_ec97 = raio * s.aberturaRosca / 55;
font(ctx,base,s,700,'valor',{largura:_ec97,maximo:m.tetoTotal});
ctx.fillStyle = s.fg;
desenharTexto(ctx,formatarValor(total,s,true,true),cx,cy,_ec97,'center','reduzir',s.fonteMinima,0,larguraValores(ctx,s,m.tetoTotal));
}
}
const lx = _add4 ? pad : pad + iw * .55,lw = W - pad - lx;
const ly = _add4 ? y + chartH * .56 : y;
const passo =(bottom - ly)/ Math.max(1,_536b.length);
const _7eee ={...s,numberFormat: 'full',decimals: 1,prefix: '',suffix: '%'};
let _c49d=0;
_536b.forEach((r,i)=>{
const _310c=total?_c49d/total:0;_c49d+=r.v;
const alpha=f.apresentacao&&_3d13<1?_84ab(clamp((_3d13-_310c)/Math.max(.01,total?r.v/total:1),0,1)):1;
ctx.globalAlpha =(r.index === undefined ?(s.showZero || r.v > 0 ? 1 : 0): f.opacidades[r.index])*alpha;
const yy = ly +(i + .5)* passo,fs = Math.min(_39b5,passo * .55);
ctx.fillStyle = r.color;rr(ctx,lx,yy - fs * .4,fs * .8,fs * .8,fs * .12);
font(ctx,fs,s,600);ctx.fillStyle = s.fg;
if(s.mostrarNomes)desenharTexto(ctx,r.name,lx + fs * 1.2,yy,lw * .55 - fs * 1.2,'left',s.ajustarRotulos,s.fonteMinima);
if(s.showValues){
font(ctx,fs,_7eee,600,'valor',{largura: lw * .42,maximo: 100});
desenharTexto(ctx,formatarValor(total ? r.v / total * 100 : 0,_7eee,true,true),lx + lw,yy,lw * .42,'right','reduzir',s.fonteMinima,0,lw * .42);
}
});
ctx.globalAlpha = 1;
}else if(['podio','bolhas',"\x63om\x70a\x72ativo","indi\x63ado\x72\x65s","crono\x6cog\x69a","empilh\x61d\x61\x73"].includes(s.layout)){
desenharComposicaoEspecial(ctx,s,f,m,g);
}else{
const _5676 = m.seriesHistoricas.slice(0,f.n);
const _1ffe = iw < chartH * 1.2;
const _b691 = _1ffe && _5676.length > 1 ? 2 : 1;
const _1d35 = Math.max(1,Math.ceil(_5676.length / _b691));
const _a285 = _1ffe ? Math.min(chartH * .43,_1d35 * _39b5 * 2.5 + _39b5): chartH;
const _3533 = _1ffe ? iw / _b691 - B * .015 : iw * .32;
const _3526 = s.showGrid && s.mostrarEixo ? iw * .16 : 0;
const _af28 = pad + _3526;
const _1703 = Math.max(1,iw - _3526 -(_1ffe ? B * .008 : _3533 + B * .025));
const _55ab = _1ffe ? bottom - _a285 : bottom;
const topo = y + _39b5,base = Math.max(topo + 1,_55ab - _39b5 * 1.5);
const _1a94 = s.scale === 'fixed' ? s.scaleMax : m.max;
const _cceb=_9b6f(s).camera&&m.n>6;
const _88f3=_cceb?Math.max(.08,...m.coords.slice(5).map((q,i)=>q-m.coords[i])):1,_c0d5=clamp(f.progress-_88f3*.85,0,1-_88f3),_9497=_c0d5+_88f3;
const px = q => _af28 + _1703 *(q-_c0d5)/_88f3,py = v => base -(base - topo)* clamp(v / _1a94,0,1);
if(s.showGrid)for(let i=0;i<=4;i++){
ctx.strokeStyle=s.gridColor;ctx.globalAlpha=.3;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(_af28,py(_1a94*i/4));ctx.lineTo(_af28+_1703,py(_1a94*i/4));ctx.stroke();ctx.globalAlpha=1;
if(s.mostrarEixo){font(ctx,_39b5*.65,s);ctx.fillStyle=s.muted;desenharTexto(ctx,formatarValor(_1a94*i/4,s,false),_af28-B*.008,py(_1a94*i/4),Math.max(1,_3526-B*.012),'right');}
}
_5676.forEach((r,i)=>{
const _b565=m.n===1?_735e(s,f,i,_5676.length):1;
if(_b565<=0)return;
ctx.save();ctx.globalAlpha=_b565;ctx.beginPath();ctx.rect(_af28,topo-_39b5*.35,_1703,base-topo+_39b5*.7);ctx.clip();
ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(1,B*s.espessuraLinha/1000);ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
ctx.moveTo(px(0),py(r.vals[0]));
for(let j=0;j<m.n-1 && m.coords[j]<f.progress;j++){
const _2a9c=Math.min(f.progress,m.coords[j+1]);
const _a6d6=(_2a9c-m.coords[j])/(m.coords[j+1]-m.coords[j]);
if(s.interpolation==='step'){ctx.lineTo(px(_2a9c),py(r.vals[j]));if(_a6d6>=1)ctx.lineTo(px(_2a9c),py(r.vals[j+1]));}
else{const _2479=s.interpolation==='smooth'?8:1;for(let k=1;k<=_2479;k++){const q=_a6d6*k/_2479;ctx.lineTo(px(mix(m.coords[j],m.coords[j+1],q)),py(mix(r.vals[j],r.vals[j+1],s.interpolation==='smooth'?_84ab(q):q)));}}
}
ctx.stroke();
if(s.layout === 'area' && m.n>1){
ctx.lineTo(px(f.progress),base);ctx.lineTo(px(0),base);ctx.closePath();
ctx.globalAlpha = s.opacidadeArea / 100;ctx.fillStyle = r.color;ctx.fill();
ctx.globalAlpha = 1;
}
ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(m.n===1?_af28+_1703/2:px(f.progress),py(f.values[r.index]),Math.max(2,B*.004),0,Math.PI*2);ctx.fill();
ctx.restore();ctx.save();ctx.globalAlpha=_b565;
const passo = _a285 / _1d35;
const yy =(_1ffe ? _55ab : y)+(Math.floor(i / _b691)+ .5)* passo;
const fs = Math.min(_39b5,passo * .29);
const lx = _1ffe ? pad +(i % _b691)* iw / _b691 : _af28 + _1703 + B * .025;
font(ctx,fs,s,650);ctx.fillStyle=r.color;if(s.mostrarNomes)desenharTexto(ctx,r.name,lx,yy-fs*.55,_3533,'left',s.ajustarRotulos);
if(s.showValues){font(ctx,fs,s,650,'valor',{largura:_3533,maximo:m.max});ctx.fillStyle=s.fg;desenharTexto(ctx,formatarValor(f.values[r.index],s,true,true),lx,yy+fs*.65,_3533,'left','reduzir',s.fonteMinima,0,larguraValores(ctx,s,m.max));}
ctx.restore();
});
font(ctx,_39b5*.7,s);ctx.fillStyle=s.muted;const _b8fb=m.coords.findIndex(q=>q>=_c0d5-1e-9),_a306=m.coords.reduce((a,q,i)=>q<=_9497+1e-9?i:a,0);if(_b8fb>=0&&_b8fb<=_a306){const x1=px(m.coords[_b8fb]),x2=px(m.coords[_a306]);const _335a=Math.max(1,Math.min(_1703*.45,(x2-x1)*.48));if(_b8fb===_a306)desenharTexto(ctx,m.p.periods[_b8fb],m.n===1?_af28+_1703/2:clamp(x1,_af28+_1703*.15,_af28+_1703*.85),_55ab-_39b5*.5,_1703*.3,'center');else{desenharTexto(ctx,m.p.periods[_b8fb],x1,_55ab-_39b5*.5,_335a);desenharTexto(ctx,m.p.periods[_a306],x2,_55ab-_39b5*.5,_335a,'right');}}
}
ctx.restore();
}
function desenharComposicaoEspecial(ctx,s,f,m,g){
const{B,pad,iw,y,bottom,chartH}= g;
const _931c = m.seriesHistoricas.slice(0,f.n);
const _45fd = B * .018;
const _4df8 = Math.min(B * s.labelSize / 100,chartH * .1);
const valor = Math.min(B * s.valueSize / 100 * 1.35,chartH * .14);
const _141a = iw < chartH * .95;
const texto =(_f1a3,x,yy,largura,_0761,cor,uso = 'geral',_9f7a = 'center',_fa96 = 0)=>{
if(largura <= 0 || _0761 <= 0)return;
font(ctx,_0761,s,650,uso);ctx.fillStyle = cor;
if(uso === 'valor'){
const maximo = s.layout === "empilh\x61d\x61s" ? Math.max(m.tetoEmpilhado,s.scale === 'fixed' ? s.scaleMax : 0): m.max;
font(ctx,_0761,s,650,uso,{largura,maximo,textoExtra:s.layout==="c\x72\x6fnolo\x67ia"?_31b7('Sem dados',s.idiomaNumeros):''});
const _255a = Math.max(larguraValores(ctx,s,maximo),s.layout === "cron\x6f\x6c\x6fgia" ? ctx.measureText(_31b7('Sem dados',s.idiomaNumeros)).width : 0);
desenharTexto(ctx,_f1a3,x,yy,largura,_9f7a,'reduzir',s.fonteMinima,_fa96,_255a);
}else desenharTexto(ctx,_f1a3,x,yy,largura,_9f7a,s.ajustarRotulos,s.fonteMinima,_fa96);
};
if(s.layout === 'podio'){
const n=f.n,_c5fa=iw/n,base=bottom-chartH*.025;
const ordem=n===3?[1,0,2]:n===2?[0,1]:[0],_024f=[.43,.29,.19];
const _f881=ordem.map(i=>pad+(i+.5)*_c5fa),topos=_024f.slice(0,n).map(a=>base-chartH*a);
const fs=Math.min(_4df8,_c5fa*.12,chartH*.048),vs=Math.min(valor,_c5fa*.14,chartH*.060);
const _5847=_c5fa*.80,_107d=Math.max(chartH*.09,(s.mostrarNomes?fs*1.45:0)+(s.showValues?vs*1.25:0)+chartH*.020);
const logo=s.showLogos?Math.min(_107d*.68,_5847*.23):0;
const _d733=_9b6f(s).efeitos;
for(let i=0;i<n;i++){
const r=m.data[f.order[i]],cx=_f881[i],h=base-topos[i];
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.24;rr(ctx,cx-_c5fa*.43,topos[i],_c5fa*.86,h,B*.008);
if(r){ctx.globalAlpha=.29*_735e(s,f,n-1-i,n);_e45a(ctx,r,s,cx-_c5fa*.43,topos[i],_c5fa*.86,h,B*.008,true);}
ctx.globalAlpha=1;
if(s.showRank)texto(String(i+1),cx,topos[i]+h*.5,_c5fa*.72,Math.min(B*.10,h*.48),s.fg);
}
const _6592=f.entries.filter(r=>r.pos<n-.05).map(r=>{
const pos=clamp(r.pos,0,n-1),i=Math.floor(pos),j=Math.min(n-1,i+1),q=pos-i;
const x=mix(_f881[i],_f881[j],q),topo=mix(topos[i],topos[j],q);
const curva=Math.sin(Math.PI*q);
const _03e7=_735e(s,f,n-1-r.rank,n);
const yy=clamp(topo-_107d*.55-chartH*.018-(_d733?curva*chartH*.055:0)-_107d*.24*(1-_03e7),y+_107d/2,base-_107d/2);
return{r,x,yy,alpha:r.opacidade*clamp((n-.05-r.pos)/.35,0,1)*_03e7};
}).sort((a,b)=>a.r.index-b.r.index);
if(_6592.length>n)_6592.sort((a,b)=>b.alpha-a.alpha||a.r.index-b.r.index);
const _ac76=[];
for(const c of _6592){
if(c.alpha<=0)continue;
const{r,x}=c;
const _3cb7=_5847/2+_c5fa*.43,folga=_c5fa*.12;
let teto=base;
for(let i=0;i<n;i++){
const peso=_84ab(clamp((_3cb7+folga-Math.abs(_f881[i]-x))/folga,0,1));
teto=Math.min(teto,mix(base,topos[i],peso));
}
const _73d4=teto-_107d/2-chartH*.008;
const livre=yy=>yy>=y+_107d/2&&yy<=_73d4&&!_ac76.some(o=>Math.abs(o.x-x)<_5847&&Math.abs(o.yy-yy)<_107d+chartH*.008);
let yy=Math.min(c.yy,_73d4);
const _059c=_107d+chartH*.012,_6367=_c5fa*.12;
for(const o of _ac76){
const peso=_84ab(clamp((_5847+_6367-Math.abs(o.x-x))/_6367,0,1));
if(!peso||Math.abs(o.yy-yy)>=_059c)continue;
const acima=o.yy-_059c,_1277=o.yy+_059c;
const _6772=acima>=y+_107d/2?acima:_1277<=_73d4?_1277:yy;
yy=mix(yy,_6772,peso);
}
if(!livre(yy)){
const _32eb=[y+_107d/2,_73d4,..._ac76.flatMap(o=>[o.yy-_059c,o.yy+_059c])].filter(livre);
_32eb.sort((a,b)=>Math.abs(a-yy)-Math.abs(b-yy));
yy=_32eb[0];
}
if(yy===undefined)continue;
_ac76.push({x,yy});ctx.save();ctx.globalAlpha=c.alpha;
ctx.fillStyle=s.bg;rr(ctx,x-_5847/2,yy-_107d/2,_5847,_107d,B*.008);
ctx.fillStyle=r.color;rr(ctx,x-_5847/2,yy-_107d/2,Math.max(1,B*.004),_107d,B*.002);
if(logo>0)desenharLogo(ctx,r,x-_5847/2+_5847*.035,yy-logo/2,logo,s);
const _8ae4=logo?logo+_5847*.065:0,tx=x+_8ae4/2,tw=Math.max(1,_5847*.91-_8ae4);
if(s.mostrarNomes)texto(r.name,tx,yy-(s.showValues?vs*.67:0),tw,fs,s.fg,'geral','center',fs*1.45);
if(s.showValues)texto(formatarValor(r.v,s,true,true),tx,yy+(s.mostrarNomes?fs*.70:0),tw,vs,_2dca(r.color,s),'valor');
ctx.restore();
}
ctx.globalAlpha=1;
return;
}
if(s.layout === 'bolhas' || s.layout === "ind\x69\x63a\x64ores" || s.layout === "compa\x72a\x74iv\x6f"){
const n = _931c.length;
const _61f2 = s.layout === "com\x70ara\x74iv\x6f" ?(_141a ? 1 : n): Math.max(1,Math.min(n,Math.round(Math.sqrt(n * iw / Math.max(1,chartH)* .72))));
const _1c11 = Math.ceil(n / _61f2),cw = iw / _61f2,ch = chartH / _1c11;
const _0b80 = s.scale === 'fixed' ? s.scaleMax : m.max;
for(const[i,r]of _931c.entries()){
const _db6b=_735e(s,f,i,n);
if(_db6b<=0)continue;
const linha=Math.floor(i/_61f2),_7960=Math.min(_61f2,n-linha*_61f2);
const x=pad+(_61f2-_7960)*cw/2+(i%_61f2)*cw,yy=y+linha*ch,cx=x+cw/2;
const v = f.values[r.index],_71ca=s.layout==="c\x6fmpara\x74iv\x6f"||s.layout==="in\x64\x69cad\x6fres";
const fs=Math.min(_4df8*(_71ca?1.45:1),cw*.12,ch*.15),vs=Math.min(valor*(_71ca?2.5:1),cw*.17,ch*.23);
const _cc68 = Math.max(1,cw-_45fd*2);
ctx.save();if(_db6b<1){ctx.beginPath();ctx.rect(x,yy,cw,ch);ctx.clip();ctx.translate(0,ch*.045*(1-_db6b));}ctx.globalAlpha=_db6b;
if(s.layout === 'bolhas'){
const _5248 = Math.max(0,Math.min(cw*.43,ch*.30)* s.tamanhoBolhas/100);
const raio = _5248 * Math.sqrt(clamp(v / _0b80,0,1));
if(raio > 0){ctx.fillStyle=r.color;ctx.globalAlpha=.88*_db6b;ctx.beginPath();ctx.arc(cx,yy+ch*.34,raio,0,Math.PI*2);ctx.fill();ctx.globalAlpha=_db6b;
if(_9b6f(s).efeitos&&f.order[0]===r.index){ctx.strokeStyle=s.accent;ctx.lineWidth=Math.max(1,B*.002);ctx.stroke();}}
if(s.mostrarNomes)texto(r.name,cx,yy+ch*.75,_cc68,fs,s.fg,'geral','center',fs*2);
if(s.showValues)texto(formatarValor(v,s,true,true),cx,yy+ch*.90,_cc68,vs,r.color,'valor');
}else{
const lider=_9b6f(s).efeitos&&f.order[0]===r.index;
ctx.globalAlpha=(lider?.26:.16)*_db6b;ctx.fillStyle=r.color;rr(ctx,x+_45fd/2,yy+_45fd/2,cw-_45fd,ch-_45fd,Math.min(B*.012,ch*.07));ctx.globalAlpha=_db6b;
if(s.mostrarNomes)texto(r.name,cx,yy+ch*.22,_cc68,fs,s.fg,'geral','center',fs*2);
if(s.showValues)texto(formatarValor(v,s,true,true),cx,yy+ch*.49,_cc68,vs,_2dca(r.color,s),'valor');
if(s.layout === "co\x6dpar\x61ti\x76o"){
const bx=x+cw*.09,bw=cw*.82,bh=Math.min(ch*.07,B*.025);
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.32*_db6b;rr(ctx,bx,yy+ch*.78,bw,bh,bh*.5);ctx.globalAlpha=_db6b;
_e45a(ctx,r,s,bx,yy+ch*.78,bw*clamp(v/_0b80,0,1),bh,bh*.5);
}else if(s.mostrarVariacao && s.showValues && m.n>1){
const _3a2a = r.values.findIndex(a => a != null && a > 0);
const _b13d = f.j +(f.q >= 1 && m.n > 1 ? 1 : 0);
const atual = r.values[_b13d];
const base = _3a2a >= 0 ? r.values[_3a2a]: null;
const _77c3 = _3a2a >= 0 && _b13d > _3a2a && atual != null ?(atual/base-1)*100 : null;
const delta = Number.isFinite(_77c3)? _77c3 : null;
const frase = delta == null ? _31b7('Variação indisponível',s.idiomaNumeros):(delta > 0 ? '+' : '')+ delta.toLocaleString(s.idiomaNumeros,{maximumFractionDigits:1})+ '% · ' + m.p.periods[_b13d]+ ' vs ' + m.p.periods[_3a2a];
if(delta!==null)texto(frase,cx,yy+ch*.79,_cc68,Math.min(fs*.83,ch*.12),s.muted);
}
}
ctx.restore();
}
return;
}
if(s.layout === "c\x72o\x6eologi\x61"){
const r = _931c[0],_24b3 = f.j +(f.q >= 1 && m.n > 1 ? 1 : 0);
const n = Math.min(m.n,Math.round(s.periodosVisiveis));
const _7c55=j=>clamp(j-n+1,0,m.n-n);
const _064d=_9b6f(s),_2fcf=_064d.janela===0||n===1?Number(f.q>=1):_3a6a(s,f.q,clamp(1-.5*_064d.janela,0,.9),.5*_064d.janela);
const _23bb=mix(_7c55(f.j),_7c55(Math.min(m.n-1,f.j+1)),_2fcf);
const _9d50 = _141a ? iw : iw / n,_d2f8 = _141a ? chartH*.82/n : chartH*.68;
if(s.mostrarNomes)texto(r.name,pad+iw/2,y+chartH*.065,iw,_4df8,s.fg);
ctx.save();ctx.beginPath();ctx.rect(pad,y+chartH*.16,iw,chartH*.82);ctx.clip();
for(let j=Math.floor(_23bb);j<Math.min(m.n,Math.ceil(_23bb+n));j++){
const i=j-_23bb,cx=_141a?pad+iw*.5:pad+(i+.5)*_9d50,_3a55=m.n===1?_735e(s,f,0,1):1,cy=(_141a?y+chartH*.16+(i+.5)*_d2f8:y+chartH*.55)+_d2f8*.055*(1-_3a55);
const ativo=j===_24b3,_89fc=j>_24b3,v=r.values[j];
const borda=_84ab(clamp((Math.min(i+.5,n-i-.5)-.35)/.15,0,1));
ctx.globalAlpha=(_89fc?.28:ativo&&_064d.efeitos&&m.n>1?.65+.35*_3a6a(s,f.q,0,.35):1)*borda*_3a55;ctx.fillStyle=ativo?s.accent:s.gridColor;
rr(ctx,cx-_9d50*.43,cy-_d2f8*.32,_9d50*.86,Math.max(1,_d2f8*.64),Math.min(B*.01,_d2f8*.1));
const cor=corContraste(ativo?s.accent:s.gridColor),fs=Math.min(_4df8,_d2f8*.18,_9d50*.12);
texto(m.p.periods[j],cx,cy-fs*.8,_9d50*.77,fs,cor);
if(s.showValues && !_89fc)texto(v==null?_31b7('Sem dados',s.idiomaNumeros):formatarValor(v,s,true,true),cx,cy+fs*.8,_9d50*.77,Math.min(valor,_d2f8*.22,_9d50*.15),cor,'valor');
}
ctx.restore();ctx.globalAlpha=1;
return;
}
const _32a1 = new Set(_931c.map(r=>r.index));
const _b6fd =[..._931c];
if(_32a1.size < m.data.length)_b6fd.push({name:_31b7('Outros',s.idiomaNumeros),color:s.gridColor,index:-1});
const _58df = _141a || iw < chartH * 1.2;
const _9f3e = _58df ? Math.min(2,_b6fd.length): 1;
const _6efb = Math.ceil(_b6fd.length/_9f3e);
const hLeg = _58df ? Math.min(chartH*.43,_6efb*_4df8*1.8+_4df8): chartH;
const wLeg = _58df ? iw/_9f3e : iw*.30;
const _d03d=s.showGrid&&s.mostrarEixo?iw*.15:0;
const gx=pad+_d03d,gw=Math.max(1,iw-_d03d-(_58df?0:wLeg+_45fd));
const fim=_58df?bottom-hLeg:bottom,topo=y+_4df8*.35,base=Math.max(topo+1,fim-_4df8*1.6);
const _2e23=s.scale==='fixed'?s.scaleMax:m.tetoEmpilhado;
if(s.showGrid)for(let k=0;k<=4;k++){
const yy=base-(base-topo)*k/4;ctx.globalAlpha=.3;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(gx,yy);ctx.lineTo(gx+gw,yy);ctx.stroke();ctx.globalAlpha=1;
if(s.mostrarEixo)texto(formatarValor(_2e23*k/4,s,false,true),gx-_45fd*.25,yy,_d03d-_45fd*.4,_4df8*.65,s.muted,'valor','right');
}
const n=Math.min(m.n,Math.round(s.periodosVisiveis)),_02c8=f.j+(f.q>=1&&m.n>1?1:0);
const _ac7a=Math.max(0,Math.min(f.j+f.q-n+2,m.n-n)),slot=gw/n;
ctx.save();ctx.beginPath();ctx.rect(gx,topo,gw,Math.max(1,fim-topo));ctx.clip();
for(let j=Math.floor(_ac7a);j<Math.min(m.n,Math.ceil(_ac7a+n));j++){
const _4140=j<=_02c8?1:j===f.j+1&&_9b6f(s).janela!==0?_3a6a(s,f.q,0,1):0;
if(_4140<=0)continue;
ctx.globalAlpha=_4140;
const _1528=m.data.map(r=>r.vals[j]);
const cx=gx+(j-_ac7a+.5)*slot;let _6df8=0;
for(const[indiceParte,r]of _b6fd.entries()){
ctx.globalAlpha=_4140*(m.n===1?_735e(s,f,indiceParte,_b6fd.length):1);
const v=r.index<0?_1528.reduce((a,b,i)=>a+(_32a1.has(i)?0:b),0):_1528[r.index];
const a=clamp(_6df8/_2e23,0,1),b=clamp((_6df8+v)/_2e23,0,1);_6df8+=v;
ctx.fillStyle=r.color;ctx.fillRect(cx-slot*.36,base-(base-topo)*b,slot*.72,(base-topo)*(b-a));
}
ctx.globalAlpha=_4140;
texto(m.p.periods[j],cx,fim-_4df8*.65,slot*.95,Math.min(_4df8*.75,slot*.18),s.muted);
}
ctx.restore();ctx.globalAlpha=1;
for(const[i,r]of _b6fd.entries()){
const passo=hLeg/Math.max(1,_6efb),lx=_58df?pad+(i%_9f3e)*wLeg:gx+gw+_45fd;
const yy=(_58df?fim:y)+(Math.floor(i/_9f3e)+.5)*passo,fs=Math.min(_4df8,passo*.5);
ctx.fillStyle=r.color;rr(ctx,lx,yy-fs*.32,fs*.64,fs*.64,fs*.1);
if(s.mostrarNomes)texto(r.name,lx+fs,yy,wLeg*(s.showValues?.57:.94)-fs,fs,s.fg,'geral','left');
if(s.showValues){const v=r.index<0?f.values.reduce((a,b,i)=>a+(_32a1.has(i)?0:b),0):f.values[r.index];texto(formatarValor(v,s,true,true),lx+wLeg-_45fd*.25,yy,wLeg*(s.mostrarNomes?.40:.85)-_45fd*.25,fs,r.color,'valor','right');}
}
}
function estadoComparacao(m,_835e){
const itens=m.sequenciaComparacao,n=itens.length;
if(!n)return{itens:[],escala:1,indice:0,total:0};
const medir=r=>{if(!r)return null;const im=m.s.showLogos?obterImagem(r.image):null;return{r,im,v:r.values[0],aspecto:im?im.naturalWidth/im.naturalHeight:1};};
const _785d=m.s.layout==="es\x63ala-\x6fbjetos";
const _d2e7=(a,b)=>Math.max(a.v,b?.v||0,_785d?a.v*a.aspecto:0,_785d&&b?b.v*b.aspecto:0,Number.MIN_VALUE);
if(n===1){const a=medir(itens[0]);return{itens:[{...a,x:.5,alpha:1}],escala:_d2e7(a),indice:0,total:1};}
const _4fc1=n-1,pos=clamp(_835e,0,1)*_4fc1;
const i=Math.min(n-2,Math.floor(pos)),q=pos-i;
const a=medir(itens[i]),b=medir(itens[i+1]),c=medir(itens[i+2]);
const escala=_d2e7(a,b);
const hs=Math.min(m.s.holdStart,m.s.duration*.4),he=Math.min(m.s.holdEnd,m.s.duration*.4);
const _e8c4=Math.max(.01,(m.s.duration-hs-he)/_4fc1);
const _342b=Math.min(.45,m.s.transition*_9b6f(m.s).janela/_e8c4);
const _5bbb=Math.min(.35,_342b);
if(i===0 && _5bbb>0 && q<_5bbb){
const p=q/_5bbb,zoom=_84ab(clamp(p/.72,0,1));
return{itens:[{...a,x:mix(.5,.25,zoom),alpha:1},{...b,x:.75,alpha:_84ab(clamp((p-.72)/.28,0,1))}],escala:mix(_d2e7(a),escala,zoom),indice:i,total:_4fc1};
}
if(!c || _342b<=0 || q<1-_342b)return{itens:[{...a,x:.25,alpha:1},{...b,x:.75,alpha:1}],escala,indice:i,total:_4fc1};
const trans=(q-(1-_342b))/_342b,zoom=_84ab(clamp((trans-.25)/.5,0,1));
const atual=mix(escala,_d2e7(b,c),zoom);
return{itens:[{...a,x:.25,alpha:1-_84ab(clamp(trans/.25,0,1))},{...b,x:mix(.75,.25,zoom),alpha:1},{...c,x:.75,alpha:_84ab(clamp((trans-.75)/.25,0,1))}],escala:atual,indice:i,total:_4fc1};
}
function _956e(ctx,s,f,m,g){
const{B,pad,iw,y,chartH}=g,_35c7=estadoComparacao(m,f.progress);
const _cf56=s.layout==="esca\x6ca-\x6fbjetos",largura=iw*.43;
const base=y+chartH*.68,maxPx=Math.max(1,Math.min(chartH*.59,largura*.92));
const fs=Math.min(B*s.labelSize/100,chartH*.09,largura*.14);
const vs=Math.min(B*s.valueSize/100*1.3,chartH*.085,largura*.15);
if(!_35c7.itens.length){font(ctx,fs,s);ctx.fillStyle=s.muted;desenharTexto(ctx,_31b7('Sem dados',s.idiomaNumeros),pad+iw/2,y+chartH/2,iw,'center');return;}
if(_cf56){ctx.strokeStyle=s.gridColor;ctx.globalAlpha=.45;ctx.beginPath();ctx.moveTo(pad,base);ctx.lineTo(pad+iw,base);ctx.stroke();ctx.globalAlpha=1;}
for(const item of _35c7.itens){
if(item.alpha<=0)continue;
const{r,im,v,aspecto}=item,cx=pad+iw*item.x;
ctx.save();ctx.globalAlpha=item.alpha*(_35c7.total===1&&_35c7.itens.length===1?_735e(s,{...f,apresentacao:true},0,1):1);
if(_cf56){
const _3e8d=maxPx*(v/_35c7.escala),w=_3e8d*aspecto;
if(im && _3e8d>0 && w>0)ctx.drawImage(im,cx-w/2,base-_3e8d,w,_3e8d);
else if(_3e8d>0){ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(cx,base-_3e8d/2,_3e8d/2,0,Math.PI*2);ctx.fill();}
}else{
if(s.showLogos)desenharLogo(ctx,r,cx-maxPx*.22,y+chartH*.05,maxPx*.44,s);
const h=Math.min(chartH*.09,B*.045),yy=y+chartH*.50;
ctx.fillStyle=s.gridColor;ctx.globalAlpha=item.alpha*.20;rr(ctx,cx-largura/2,yy,largura,h,h/2);
ctx.globalAlpha=item.alpha;_e45a(ctx,r,s,cx-largura/2,yy,largura*clamp(v/_35c7.escala,0,1),h,h/2);
}
font(ctx,fs,s,600);ctx.fillStyle=s.fg;
if(s.mostrarNomes)desenharTexto(ctx,r.name,cx,base+chartH*.075,largura,'center',s.ajustarRotulos,s.fonteMinima,fs*2);
if(s.showValues){font(ctx,vs,s,650,'valor',{largura,maximo:m.max});ctx.fillStyle=_2dca(r.color,s);desenharTexto(ctx,formatarValor(v,s,true,true),cx,base+chartH*.20,largura,'center','reduzir',s.fonteMinima,0,larguraValores(ctx,s,m.max));}
ctx.restore();
}
if(m.n>1){font(ctx,Math.min(fs*.65,chartH*.055),s);ctx.fillStyle=s.muted;desenharTexto(ctx,frase('Comparação da primeira coluna','First column comparison','Comparación de la primera columna',s.idiomaNumeros),pad+iw/2,y+chartH*.025,iw,'center');}
}
function medirMovimento(p){
if(!p||p.tipo==="seq\x75enc\x69a"||!p.items?.length)return null;
try{
const _0055=url=>url&&images.get(url)?.complete&&images.get(url)?.naturalWidth?url:'';
const s={...p.settings,background:_0055(p.settings.background)},
_ff58={...p,settings:s,items:p.items.map(r=>({...r,image:_0055(r.image)}))};
const _4aa5=criarModelo(_ff58),c=document.createElement('canvas'),fator=320/Math.max(s.width,s.height);
c.width=Math.max(1,Math.round(s.width*fator));c.height=Math.max(1,Math.round(s.height*fator));
const ctx=c.getContext('2d',{alpha:true,willReadFrequently:true}),amostras=17;
const _bec7=Math.min(s.holdStart,s.duration*.4),fim=s.duration-pausaFinalEfetiva(_4aa5);
let _f35a=null,mudancas=0,_0181=0,_b887=0,maxAlteracao=0;
for(let i=0;i<amostras;i++){
desenharQuadro(c,_4aa5,mix(_bec7,fim,i/(amostras-1)),{transparent:!!s.transparent,somenteGrafico:true,resolucaoReferencia:true});
const _03df=ctx.getImageData(0,0,c.width,c.height).data;
if(_f35a){let _1e24=0;for(let k=0;k<_03df.length;k+=4){
const a=_03df[k+3]/255,b=_f35a[k+3]/255;
if(Math.max(Math.abs(_03df[k]*a-_f35a[k]*b),Math.abs(_03df[k+1]*a-_f35a[k+1]*b),Math.abs(_03df[k+2]*a-_f35a[k+2]*b),Math.abs(_03df[k+3]-_f35a[k+3]))>8)_1e24++;
}
const _661d=_1e24/(_03df.length/4);maxAlteracao=Math.max(maxAlteracao,_661d);
if(_661d>=.0005){mudancas++;_0181=0;_f35a=_03df;}else{_0181++;_b887=Math.max(_b887,_0181);}
}else _f35a=_03df;
}
return{amostras,mudancas,maiorPausa:_b887*(fim-_bec7)/(amostras-1),tempoUtil:fim-_bec7,maxAlteracao};
}catch(e){return null;}
}
function formatarTempo(t){
return `${String(Math.floor(t / 60)).padStart(2,'0')}:${String(Math.floor(t % 60)).padStart(2,'0')}`;
}
function duracaoSuavizacaoAudio(s,_65c5 = s.duration){
return s.fadeAudio ? Math.min(.6,_65c5 / 4): 0;
}
function ganhoAudioNoInstante(s,tempo,_69da = s.duration){
const fade = duracaoSuavizacaoAudio(s,_69da);
return clamp(s.volume / 100 *(fade ? Math.min(1,tempo / fade,(_69da - tempo)/ fade): 1),0,1);
}
function nomeMidia(p){
const _edd9 = String(p.settings.title || 'ChartVid').normalize('NFC').replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g,' ').replace(/\s+/g,' ').trim().slice(0,120).replace(/[. ]+$/g,'');
return 'ChartVid.com - ' +(_edd9 || 'ChartVid');
}
const motor = Object.freeze({inicioCalendario,pausaFinalCalendario,participantesPorEntrada,nomeMidia,duracaoSuavizacaoAudio,ganhoAudioNoInstante,suportaImagemLider,suportaEncerramento,resultadoEncerramento,pausaFinalEfetiva,
estilosGrafico,estilosVisualizacoesNovas,estilosComDadosEstruturados,lerDadosVisuaisExtras,
suportaPerfilAnimacao: _f82a => estilosGrafico.some(e=>e[0]===_f82a),
medirMovimento,
suportaImagemParticipante,suportaImagemComparativa,suportaCorSecundaria,
defaults,
fontesLocais,
fontesGoogle,
opcoesFontes,
nomeFonteGoogle,
familiaFonte,
carregarFonte,
fonteDisponivel: _f942 => fontesLocais.includes(_f942)|| _05fb.has(_f942),
formats,
isColor,
isAudio,
normalizarImagem,
normalizarNumero,
chavesConfiguracao,
valoresConfiguracao,
lerProjetoJSON,
projetoEmPortugues,
capacidadeCriacao,limiteEixoProjeto,cabeTabelaProjeto,conferirCapacidadeTabela,cabeSequencia,conferirCapacidadeCenas,
limitesConfiguracao,
normalizarProjeto,
referenciasContextoComparacao,
validarEstruturaProjetoExterno,
interpretarLegendas,chaveLegenda,validarDublagens,limiteDublagens,dublagensAtivas,temAudioProjeto,dublagemNoInstante,criarReprodutorDublagem,
normalizarSequencia,
sequenciaEmPortugues,
images,
obterImagem,
estadoImagem,prepararImagens,resumoCacheImagens,limparCacheImagens,cancelarEsperaImagem,
criarModelo,
informacaoTemporal,
dadosNoInstante,
calcularQuadro,
rr,
font,
medirTextoNumerico,
larguraValores,
ajustarTexto,
desenharTexto,
formatarValor,
corContraste,
desenharLogo,
desenharFundo,
calcularAreaSegura,
limiteComposicao,
suportaDensidadeInteligente,
quantidadeComposicao,
desenharQuadro,
desenharHorizontal,
desenharVertical,
desenharGrafico,
desenharComposicaoEspecial,
estadoComparacao,
estadoCameraAcumulada,
formatarTempo,
observarMidia,
definirPermissaoFonte(fn){_1825 = fn;}
});
const _8cde = new WeakMap();
const _530c = `
    :host {
        display: block;
        min-width: 0;
        max-width: 100%;
        color-scheme: var(--chartvid-widget-esquema, dark);
        --player-fundo: var(--chartvid-widget-fundo, #111A24);
        --player-painel: var(--chartvid-widget-painel, #1A2532);
        --player-texto: var(--chartvid-widget-texto, #EFF5F8);
        --player-suave: var(--chartvid-widget-suave, #ABBBC6);
        --player-linha: var(--chartvid-widget-linha, #728697);
        --player-destaque: var(--chartvid-widget-destaque, #79D9B7);
        --player-aviso: var(--chartvid-widget-aviso, #F4C775);
    }
    *, *::before, *::after { box-sizing: border-box; }
    .player {
        background: var(--player-fundo);
        color: var(--player-texto);
        border-radius: 10px;
        font: 14px/1.4 system-ui, sans-serif;
        min-width: 0;
    }
    .palco { display: grid; place-items: center; background: var(--player-fundo); border-radius: 10px 10px 0 0; overflow: hidden; }
    canvas { display: block; width: 100%; height: auto; }
    .controles { display: flex; align-items: center; flex-wrap: nowrap; gap: 6px; padding: 6px; min-width: 0; }
    .player-compacto .controles { padding: 4px; gap: 4px; }
    .player-compacto .tempo { display: none; }
    .player-compacto .controles .botao-icone { flex: 0 0 34px; width: 34px; height: 34px; }
    .controles-discretos .tempo, .controles-discretos .controles > .botao-icone:last-child { opacity: 0; pointer-events: none; }
    .controles-discretos:focus-within .tempo, .controles-discretos:focus-within .controles > .botao-icone:last-child { opacity: 1; pointer-events: auto; }
    .controles-discretos .controles > .botao-icone:last-child { transition: opacity 160ms ease; }
    @media(prefers-reduced-motion:reduce){.controles-discretos .controles > .botao-icone:last-child{transition:none;}}
    [hidden] { display: none !important; }
    button, select {
        font: inherit;
        color: inherit;
        background: var(--player-painel);
        border: 1px solid var(--player-linha);
        border-radius: 8px;
        min-height: 36px;
        padding: 7px 10px;
        cursor: pointer;
    }
    button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; }
    button:hover, button[aria-expanded=true] { border-color: var(--player-destaque); }
    button:disabled { opacity: .5; cursor: default; }
    button svg { width: 18px; height: 18px; flex: 0 0 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .botao-icone { width: 36px; height: 36px; flex: 0 0 36px; padding: 8px; }
    .alternar { color: var(--player-destaque); }
    input[type=range] { flex: 1 1 0; width: 0; min-width: 24px; margin: 0; accent-color: var(--player-destaque); min-height: 36px; touch-action: pan-y; }
    .palco:focus-visible { outline: 2px solid var(--player-destaque); outline-offset: -2px; }
    button:focus-visible, select:focus-visible, input:focus-visible { outline: 2px solid var(--player-destaque); outline-offset: 2px; }
    .tempo { flex: 0 0 auto; font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--player-suave); }
    .controles-estreitos .tempo-total { display: none; }
    .controles-minimos .tempo { display: none; }
    .rotulo-oculto { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
    .opcoes {
        position: fixed; inset: auto; margin: 0; z-index: 2147483647;
        width: 260px; min-width: 0; padding: 8px; overflow: auto; overscroll-behavior: contain;
        border: 1px solid var(--player-linha); border-radius: 12px;
        background: var(--player-painel); color: var(--player-texto); font: inherit;
        box-shadow: 0 8px 28px #0004;
    }
    .opcoes-fallback:not([hidden]) { display: block; }
    .opcoes-cabecalho { display: flex; gap: 8px; align-items: center; justify-content: space-between; padding: 0 0 6px 6px; }
    .opcoes-titulo { margin: 0; font-size: 13px; font-weight: 600; overflow-wrap: anywhere; }
    .opcoes > button { justify-content: flex-start; width: 100%; margin-top: 4px; text-align: start; overflow-wrap: anywhere; }
    .velocidade { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 0 2px 10px; }
    .velocidade span { overflow-wrap: anywhere; min-width: 0; }
    .velocidade select { flex: 0 0 auto; max-width: 100%; min-width: 76px; }
    .periodo-navegacao { display: grid; gap: 5px; font-size: 12px; padding: 4px 0; }
    .periodo-navegacao select { width: 100%; min-width: 0; max-width: 100%; }
    .acoes-navegacao { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding-block: 5px; }
    .acoes-navegacao button { min-width: 0; padding-inline: 4px; }
    .acoes-navegacao button:focus-visible { outline: 2px solid var(--player-destaque); }
    .estado { margin: 0; padding: 0 9px; font-size: 12px; color: var(--player-aviso); overflow-wrap: anywhere; }
    .estado:not(:empty) { padding-bottom: 8px; }
    .credito { display: flex; justify-content: flex-end; padding: 5px 10px 8px; font-size: 12px; overflow-wrap: anywhere; }
    .credito a { color: var(--player-suave); text-decoration: underline; text-underline-offset: 2px; max-width: 100%; }
    .credito a:hover { color: var(--player-texto); }
    .credito a:focus-visible { outline: 2px solid var(--player-destaque); outline-offset: 2px; border-radius: 2px; }
    .player:fullscreen { display: flex; flex-direction: column; justify-content: center; }
    .player:fullscreen .palco { flex: 1; min-height: 0; }
    .player:fullscreen canvas { width: 100%; height: 100%; object-fit: contain; }
    @media (prefers-color-scheme: light) {
        :host {
            color-scheme: var(--chartvid-widget-esquema, light);
            --player-fundo: var(--chartvid-widget-fundo, #F3F6F8);
            --player-painel: var(--chartvid-widget-painel, #FFFFFF);
            --player-texto: var(--chartvid-widget-texto, #172B36);
            --player-suave: var(--chartvid-widget-suave, #52636F);
            --player-linha: var(--chartvid-widget-linha, #758893);
            --player-destaque: var(--chartvid-widget-destaque, #17654F);
            --player-aviso: var(--chartvid-widget-aviso, #895500);
        }
    }
    @media (pointer: coarse), (max-width: 960px) {
        button, select, input[type=range] { min-height: 44px; }
        .botao-icone { width: 44px; height: 44px; flex-basis: 44px; }
        .player-compacto .controles .botao-icone { width:44px; height:44px; flex-basis:44px; }
    }
`;
const _70a2 = Object.freeze({
reproduzir:[['path',{d:'m9 5 11 7-11 7z'}]],
pausar:[['path',{d:'M8 5v14M16 5v14'}]],
reiniciar:[['path',{d:'M3 10a9 9 0 1 1 2 8M3 4v6h6'}]],
som:[['path',{d:'m11 5-6 4H2v6h3l6 4zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14'}]],
silenciar:[['path',{d:'m11 5-6 4H2v6h3l6 4zM16 9l6 6m0-6-6 6'}]],
tela:[['path',{d:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5'}]],
imagem:[['rect',{x:3,y:3,width:18,height:18,rx:2}],['circle',{cx:8,cy:8,r:1}],['path',{d:'m3 17 5-5 4 4 3-3 6 6'}]],
mais:[['circle',{cx:5,cy:12,r:1.6,fill:"c\x75rren\x74Color",stroke:'none'}],['circle',{cx:12,cy:12,r:1.6,fill:"cur\x72e\x6e\x74Color",stroke:'none'}],['circle',{cx:19,cy:12,r:1.6,fill:"curr\x65\x6etColor",stroke:'none'}]],
voltar5:[['path',{d:'M11 8 7 12l4 4M7 12h9M17 6a8 8 0 1 1-1 12'}]],
avancar5:[['path',{d:'m13 8 4 4-4 4M17 12H8M7 6a8 8 0 1 0 1 12'}]],
fechar:[['path',{d:'m6 6 12 12M6 18 18 6'}]]
});
function _1dbf(_f67c){
if(typeof _f67c === 'string'){
const no = _f67c.startsWith('#')? document.getElementById(_f67c.slice(1)): null;
_f67c = JSON.parse(no ? no.textContent : _f67c);
}
if(_f67c instanceof Element)_f67c = JSON.parse(_f67c.textContent);
validarEstruturaProjetoExterno(_f67c);
return _f67c?.tipo === "\x73\x65quen\x63ia" ? normalizarSequencia(_f67c): normalizarProjeto(_f67c);
}
function _80c0(_f985){
try{
const url = new URL(_f985);
return['http:','https:'].includes(url.protocol)? url.hostname.toLowerCase().replace(/\.$/,''): '';
}catch{return '';}
}
function _4cf6(_85d2){
return _85d2 === 'chartvid.com' || _85d2.endsWith('.chartvid.com');
}
function _42a6(_08ae = window.location.href,_cab5 = window.parent !== window,_c986 = window.location.ancestorOrigins?.[0]|| document.referrer){
const atual = _80c0(_08ae);
if(_4cf6(atual)&& _cab5){
return _80c0(_c986)|| 'unknown';
}
return atual || 'unknown';
}
function _332a(_934f,_f13e,t){
const _a2ae = _42a6();
if(_4cf6(_a2ae)&& _f13e.creditos !== true)return;
const _3fee = document.createElement('div');
_3fee.className = 'credito';
const link = document.createElement('a');
const url = new URL('https://chartvid.com/');
url.searchParams.set("ut\x6d_med\x69u\x6d",'embed');
url.searchParams.set("\x75tm_\x63ampa\x69gn",'widget');
url.searchParams.set("utm_\x73ou\x72\x63e",_a2ae);
link.href = url.href;
link.target = '_blank';
link.rel = 'noopener noreferrer';
link.textContent = t('Criado com ChartVid','Created with ChartVid','Creado con ChartVid');
_3fee.append(link);
_934f.append(_3fee);
}
function criar(_550b ={}){
const _1427 = typeof _550b.elemento === 'string' ? document.querySelector(_550b.elemento): _550b.elemento;
if(!(_1427 instanceof HTMLElement))throw Error('Elemento do widget não encontrado.');
let _50d6 = _1dbf(_550b.projeto);
_8cde.get(_1427)?.destruir();
const _03e9 =['pt-BR','en-US','es-ES'].includes(_550b.idioma)? _550b.idioma : _50d6.settings.idiomaNumeros;
const t =(pt,en,es)=> frase(pt,en,es,_03e9);
const _a9a9 = document.createElement('div');
const _3523 = _a9a9.attachShadow({mode:'open'});
const css = document.createElement('style');
css.textContent = _530c;
_3523.append(css);
const _d8f9 = document.createElement('div');
_d8f9.className = 'player';
_d8f9.classList.toggle("player-com\x70a\x63t\x6f",_550b.compacto===true);
const palco = document.createElement('div');
palco.className = 'palco';
palco.tabIndex=0;palco.setAttribute('role','group');
palco.setAttribute("aria-\x6c\x61\x62el",t('Área do gráfico: setas recuam ou avançam cinco segundos','Chart area: arrow keys step five seconds','Área del gráfico: las flechas avanzan o retroceden cinco segundos'));
const _b9c7 = document.createElement('canvas');
_b9c7.setAttribute('role','img');
palco.append(_b9c7);
const _300d = document.createElement('div');
_300d.className = "cont\x72ol\x65s";
const barra = document.createElement('input');
barra.type = 'range';barra.min = '0';barra.max = '10000';barra.step = '1';
barra.setAttribute("a\x72\x69a-labe\x6c",t('Linha do tempo','Timeline','Línea de tiempo'));
const _739e =(b,icone,_c3f9)=>{
if(b.getAttribute("ar\x69a\x2dlab\x65l")=== _c3f9)return;
b.setAttribute("\x61ria-\x6cabel",_c3f9);b.title=_c3f9;
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute("a\x72ia-hid\x64e\x6e",'true');svg.setAttribute("\x66\x6fcus\x61ble",'false');
for(const[tipo,atributos]of _70a2[icone]){
const forma=document.createElementNS('http://www.w3.org/2000/svg',tipo);
for(const[nome,valor]of Object.entries(atributos))forma.setAttribute(nome,String(valor));
svg.append(forma);
}
const texto=document.createElement('span');texto.textContent=_c3f9;
if(b.classList.contains("\x62otao-\x69co\x6ee"))texto.className="rot\x75\x6co-ocul\x74o";
b.replaceChildren(svg,texto);
};
const botao =(_88a6,icone,acao,_f086=false)=>{
const b = document.createElement('button');
b.type = 'button';if(_f086)b.className="bo\x74\x61\x6f-icone";
_739e(b,icone,_88a6);b.addEventListener('click',acao);
return b;
};
const _f515 = botao(t("Re\x70rod\x75\x7air",'Play',"Repr\x6fd\x75cir"),"r\x65produ\x7ai\x72",()=> _6397 ? pausar(): reproduzir(),true);
_f515.classList.add('alternar');
const _3fa3 = botao(t("R\x65\x69nici\x61r",'Restart',"Re\x69\x6eic\x69ar"),"rein\x69ci\x61r",()=>{_8c4e(true);irPara(0);});
const _bcd3 = botao(t('Retroceder 5 segundos','Back 5 seconds','Retroceder 5 segundos'),'voltar5',()=>{_8c4e(true);irPara(tempo-5);});
const _e62b = botao(t('Avançar 5 segundos','Forward 5 seconds','Avanzar 5 segundos'),'avancar5',()=>{_8c4e(true);irPara(tempo+5);});
const _bb6f=document.createElement('select');
const _3a5e=document.createElement('label');_3a5e.className="p\x65riodo-\x6eav\x65gacao";
const _71f7=document.createElement('span');_71f7.textContent=t('Ir para período ou cena','Go to period or scene','Ir al período o escena');
_bb6f.setAttribute("aria-la\x62e\x6c",_71f7.textContent);
_3a5e.append(_71f7,_bb6f);
const _c40a=document.createElement('div');_c40a.className="acoes-\x6e\x61vegaca\x6f";_c40a.append(_bcd3,_e62b);
const _eba9 = document.createElement('span');_eba9.className = 'tempo';
_eba9.setAttribute('role','timer');_eba9.setAttribute("ar\x69a-liv\x65",'off');
const _6810=document.createElement('span'),_dae1=document.createElement('span');
_dae1.className="te\x6dpo-to\x74a\x6c";_eba9.append(_6810,_dae1);
const _1586 = document.createElement('select');
_1586.setAttribute("\x61ria-\x6cab\x65l",t("\x56e\x6co\x63idade",'Speed',"Ve\x6coc\x69dad"));
for(const v of[.5,.75,1,1.25,1.5,2]){
const o = document.createElement('option');o.value = String(v);o.textContent = v + '×';_1586.append(o);
}
_1586.value = '1';
const som = botao(t('Ativar som','Enable sound','Activar sonido'),'som',()=>{
_535a = !_535a;_aa53(true);_7482();
});
const tela = botao(t('Tela cheia',"\x46\x75llscre\x65n",'Pantalla completa'),'tela',async()=>{
_8c4e(true);
try{
if(_3523.fullscreenElement || document.fullscreenElement === _a9a9)await document.exitFullscreen();
else await _d8f9.requestFullscreen();
}catch{_b30a.textContent = t('Tela cheia indisponível.','Fullscreen unavailable.','Pantalla completa no disponible.');}
});
tela.hidden = !_d8f9.requestFullscreen;
const _2a7c = botao(t('Baixar quadro PNG da prévia','Download preview PNG','Descargar fotograma PNG'),'imagem',()=>{_8c4e(true);baixarImagem();});
_2a7c.hidden = _550b.baixarImagem !== true;
const mais=botao(t('Mais opções','More options','Más opciones'),'mais',()=>_2786?_8c4e(true):_994f(),true);
mais.setAttribute("ar\x69a-ex\x70a\x6eded",'false');mais.setAttribute("aria\x2dco\x6etr\x6fls","o\x70c\x6fes-pl\x61yer");
const _ec7e=document.createElement('div');
_ec7e.id="opc\x6fes-pl\x61\x79er";_ec7e.className='opcoes';_ec7e.hidden=true;
_ec7e.setAttribute('popover','manual');_ec7e.setAttribute('role','region');
const _33c3=t('Opções do player','Player options','Opciones del reproductor');
_ec7e.setAttribute("a\x72i\x61-lab\x65l",_33c3);
const _f8cf=document.createElement('div');_f8cf.className="opcoe\x73-c\x61becalh\x6f";
const _45a5=document.createElement('p');_45a5.className="opco\x65\x73\x2dtitulo";_45a5.textContent=_33c3;
const _3615=botao(t('Fechar opções','Close options','Cerrar opciones'),'fechar',()=>_8c4e(true),true);
_f8cf.append(_45a5,_3615);
const _a74b=document.createElement('label');_a74b.className="v\x65l\x6fcidade";
const _2a07=document.createElement('span');_2a07.textContent=t("V\x65loc\x69dad\x65",'Speed',"\x56\x65\x6cocidad");
_a74b.append(_2a07,_1586);
_ec7e.append(_f8cf,_3fa3,_c40a,_3a5e,_a74b,som,tela,_2a7c);
_300d.append(_f515,barra,_eba9,mais);
_300d.hidden = _550b.controles === false;
const _b30a = document.createElement('p');_b30a.className = 'estado';_b30a.setAttribute('role','status');
_d8f9.append(palco,_300d,_ec7e,_b30a);
_332a(_d8f9,_550b,t);
_3523.append(_d8f9);_1427.append(_a9a9);
let _e54f = criarModelo(_50d6),tempo = 0,_01c4 = 1,frame = 0,_087b = null;
let _2101=[],_ba9c=0;
function _679f(){
if(_e54f.sequencia){
_2101=_e54f.cenas.map((c,i)=>({tempo:c.inicio,rotulo:t('Cena ','Scene ','Escena ')+(i+1)+' · '+String(c.modelo?.s?.title||'').slice(0,90)}));
}else{
const _85f5=inicioCalendario(_e54f),fim=pausaFinalCalendario(_e54f),_7df1=Math.max(0,_e54f.s.duration-_85f5-fim);
_2101=_e54f.p.periods.map((_c7c9,i)=>({tempo:clamp(_85f5+_7df1*(_e54f.coords[i]||0),0,_e54f.s.duration),rotulo:String(_c7c9).slice(0,100)}));
}
_bb6f.replaceChildren();
_2101.forEach((m,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=m.rotulo;_bb6f.append(opt);});
_3a5e.hidden=_2101.length<2;
}
function _5fa6(){
if(_ba9c)clearTimeout(_ba9c);
_ba9c=0;_d8f9.classList.remove("control\x65\x73-discretos");
if(!_6397||_550b.controles===false||_550b.controlesInteligentes===false||!matchMedia('(pointer:coarse)').matches)return;
_ba9c=setTimeout(()=>{
_ba9c=0;
if(!_ca87&&_6397&&!_2786&&!_d8f9.matches(':focus-within'))_d8f9.classList.add("contro\x6ces-\x64isc\x72etos");
},3500);
}
_679f();
let _6397 = _550b.reproduzirAutomaticamente === true && !matchMedia('(prefers-reduced-motion: reduce)').matches;
let _4240 = true,_ca87 = false,audio = null,_535a = false;
let _2786=false,_c30b=false,_9f78=0;
const _7407 = _550b.repetir === true;
const _b6e4=no=>no?.parentElement||no?.getRootNode?.().host||null;
function _842c(){
const v=window.visualViewport,_da0b=8;
let esquerda=(v?.offsetLeft||0)+_da0b,topo=(v?.offsetTop||0)+_da0b;
let direita=(v?.offsetLeft||0)+(v?.width||innerWidth)-_da0b;
let base=(v?.offsetTop||0)+(v?.height||innerHeight)-_da0b;
let _5f62=esquerda,_e2cc=topo,_1508=direita,_4d8f=base;
for(let no=_b6e4(mais);no;no=_b6e4(no)){
const css=getComputedStyle(no),r=no.getBoundingClientRect();
if(/auto|scroll|hidden|clip/.test(css.overflowX)){_5f62=Math.max(_5f62,r.left);_1508=Math.min(_1508,r.right);}
if(/auto|scroll|hidden|clip/.test(css.overflowY)){_e2cc=Math.max(_e2cc,r.top);_4d8f=Math.min(_4d8f,r.bottom);}
if(no===_3523.fullscreenElement||no===document.fullscreenElement)break;
}
if(!_c30b){esquerda=_5f62;topo=_e2cc;direita=_1508;base=_4d8f;}
const ancora=mais.getBoundingClientRect();
return{esquerda,topo,direita,base,ancora,visivel:ancora.width>0&&ancora.height>0&&ancora.right>_5f62&&ancora.left<_1508&&ancora.bottom>_e2cc&&ancora.top<_4d8f};
}
function _5b6e(){
if(!_2786)return;
const l=_842c();
if(!mais.isConnected||!l.visivel||l.direita<=l.esquerda||l.base<=l.topo){_8c4e();return;}
_ec7e.style.left='0px';_ec7e.style.top='0px';
const _e4d4=_ec7e.getBoundingClientRect().width/_ec7e.offsetWidth;
const _52cd=Number.isFinite(_e4d4)&&_e4d4>0?_e4d4:1;
_ec7e.style.maxWidth=(l.direita-l.esquerda)/_52cd+'px';
const _f08f=Math.max(0,l.base-l.ancora.bottom-6),acima=Math.max(0,l.ancora.top-l.topo-6);
const _2fd7=Math.min((_ec7e.scrollHeight+2)*_52cd,360*_52cd);
const _d198=_f08f<_2fd7&&acima>_f08f;
const _296d=_d198?acima:_f08f;
const css=getComputedStyle(_ec7e);
const _7751=Math.max(80,_3fa3.offsetTop+_3fa3.offsetHeight+(parseFloat(css.paddingBottom)||0)+_ec7e.clientTop)*_52cd;
_ec7e.style.maxHeight=Math.max(1,Math.min(360*_52cd,_296d>=_7751?_296d:l.base-l.topo))/_52cd+'px';
const _9dd2=_ec7e.getBoundingClientRect();
const _ef15=Math.max(l.esquerda,Math.min(l.ancora.right-_9dd2.width,l.direita-_9dd2.width));
const topo=Math.max(l.topo,Math.min(_d198?l.ancora.top-6-_9dd2.height:l.ancora.bottom+6,l.base-_9dd2.height));
_ec7e.style.left=(_ef15-_9dd2.left)/_52cd+'px';
_ec7e.style.top=(topo-_9dd2.top)/_52cd+'px';
_ec7e.style.removeProperty("visi\x62ili\x74\x79");
_641b(_3523.activeElement);
}
function _9212(){
if(!_2786||_9f78)return;
_9f78=requestAnimationFrame(()=>{_9f78=0;_5b6e();});
}
function _4f80(){return[..._ec7e.querySelectorAll('button,select')].filter(no=>!no.disabled&&!no.hidden&&no.getClientRects().length);}
function _641b(campo){
if(!_2786||!_ec7e.contains(campo))return;
const p=_ec7e.getBoundingClientRect(),r=campo.getBoundingClientRect();
const _ba30=p.height/_ec7e.offsetHeight||1;
const topo=p.top+4,base=p.bottom-4;
const delta=r.height>base-topo?(r.top+r.bottom-topo-base)/2:r.top<topo?r.top-topo:r.bottom>base?r.bottom-base:0;
if(Math.abs(delta)>1)_ec7e.scrollTop+=delta/_ba30;
}
function _20b3(campo){campo?.focus({preventScroll:true});if(campo)_641b(campo);}
function _8c4e(_9a1a=false){
if(!_2786)return;
_2786=false;cancelAnimationFrame(_9f78);_9f78=0;
if(_c30b){try{_ec7e.hidePopover();}catch{}}
_c30b=false;_ec7e.hidden=true;mais.setAttribute("aria\x2dexpa\x6eded",'false');
for(const prop of['left','top',"max\x2dh\x65igh\x74","ma\x78\x2dwi\x64th","vi\x73ib\x69lit\x79"])_ec7e.style.removeProperty(prop);
if(_9a1a&&mais.isConnected&&mais.getClientRects().length)mais.focus({preventScroll:true});
}
function _994f(_1a88=false){
if(_ca87||_300d.hidden)return;
_5fa6();
_2786=true;_ec7e.hidden=false;_ec7e.style.visibility='hidden';_ec7e.scrollTop=0;
mais.setAttribute("a\x72\x69a\x2dexpanded",'true');
if(typeof _ec7e.showPopover==='function'){
try{_ec7e.showPopover();_c30b=true;}catch{_c30b=false;}
}
_ec7e.classList.toggle("opc\x6fes-fall\x62\x61ck",!_c30b);
_5b6e();
if(_2786)_20b3(_1a88?_4f80().at(-1):_3fa3);
}
function _8b85(e){const _33fe=e.composedPath();return !_33fe.includes(_ec7e)&&!_33fe.includes(mais);}
function _4739(e){if(_2786&&_8b85(e))_8c4e();}
function _f951(e){if(_2786){if(_8b85(e))_8c4e();else _641b(e.composedPath()[0]);}}
function _2674(e){
if(_2786&&e.key==='Escape'){
e.preventDefault();e.stopImmediatePropagation();_8c4e(true);return;
}
if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
const alvo=e.composedPath()[0];
if(alvo===mais&&["\x41rrow\x44o\x77n",'ArrowUp'].includes(e.key)){
e.preventDefault();_994f(e.key==='ArrowUp');
}else if(_2786&&alvo.tagName==='BUTTON'&&_ec7e.contains(alvo)&&["Ar\x72ow\x44\x6fwn",'ArrowUp','Home','End'].includes(e.key)){
const _ea54=_4f80(),atual=_ea54.indexOf(alvo);
const _6156=e.key==='Home'?0:e.key==='End'?_ea54.length-1:(atual+(e.key==="Arr\x6f\x77Do\x77n"?1:-1)+_ea54.length)%_ea54.length;
e.preventDefault();_20b3(_ea54[_6156]);
}
}
function _e85e(e){if(_2786&&!e.composedPath().includes(_ec7e))_9212();}
function _36b5(e){if(e.target.tagName==='DIALOG'&&e.target.contains(_a9a9))_8c4e();}
document.addEventListener("pointerd\x6f\x77n",_4739,true);
document.addEventListener('focusin',_f951);
_3523.addEventListener('focusin',_f951);
document.addEventListener('keydown',_2674,true);
document.addEventListener('scroll',_e85e,true);
document.addEventListener('close',_36b5,true);
window.addEventListener('resize',_9212);
window.visualViewport?.addEventListener('resize',_9212);
window.visualViewport?.addEventListener('scroll',_9212);
const voz=criarReprodutorDublagem(()=>{_b30a.textContent=t('Dublagem indisponível.','Voice clip unavailable.','Doblaje no disponible.');});
let _219e=[];
function _b727(){
voz.limpar();_219e=_550b.audio===true?dublagensAtivas(_50d6):[];
if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio = null;}
_535a = false;
if(_550b.audio === true && _50d6.settings.audio){
audio = new Audio(_50d6.settings.audio);audio.preload = 'metadata';
const faixa = audio;
audio.addEventListener("lo\x61dedme\x74a\x64ata",()=>{if(!_ca87 && audio === faixa)_aa53(true);});
audio.addEventListener('error',()=>{if(!_ca87 && audio === faixa){_b30a.dataset.erroAudio='true';_b30a.textContent = t('Áudio indisponível.','Audio unavailable.','Audio no disponible.');}});
}
som.hidden = !audio&&!_219e.length;
}
function _aa53(_1970 = false){
const _01ac=voz.sincronizar(_219e,tempo,_535a&&_6397&&_4240&&!document.hidden,_1970,_01c4);
if(!audio)return;
const s = _50d6.settings;
const _8954 = audio.duration;
const alvo = s.audioLoop && Number.isFinite(_8954)&& _8954 > 0 ? tempo % _8954 : tempo;
if(Number.isFinite(_8954)&&(_1970 || Math.abs(audio.currentTime - alvo)> .3))audio.currentTime = Math.min(alvo,_8954);
audio.volume = ganhoAudioNoInstante(s,tempo)*(_01ac ? .2 : 1);
audio.playbackRate = _01c4;
audio.loop = s.audioLoop;
if(_535a && _6397 && _4240 && !document.hidden &&(s.audioLoop || !Number.isFinite(_8954)|| tempo < _8954)){
if(audio.paused){const faixa=audio;audio.play().then(()=>{
if(!_ca87&&audio===faixa&&_b30a.dataset.erroAudio==='true'){
_b30a.textContent='';delete _b30a.dataset.erroAudio;
}
}).catch(()=>{if(!_ca87 && audio === faixa && _6397 && _4240 && !document.hidden){
_535a = false;_b30a.dataset.erroAudio='true';
_b30a.textContent=t('O som não pôde iniciar. Toque em Ativar som para tentar novamente.','Sound could not start. Tap Enable sound to try again.','No se pudo iniciar el sonido. Toca Activar sonido para reintentar.');
_7482();
}});}
}else audio.pause();
}
function _7482(){
if(_2101.length&&_3523.activeElement!==_bb6f){
let i=0;for(let j=1;j<_2101.length;j++){if(tempo+0.0001>=_2101[j].tempo)i=j;else break;}
_bb6f.value=String(i);
}
barra.value = String(Math.round(tempo/_50d6.settings.duration*10000));
const atual=formatarTempo(tempo),total=formatarTempo(_50d6.settings.duration);
_6810.textContent=atual;_dae1.textContent=' / '+total;
const _6bdc=t(atual+' de '+total,atual+' of '+total,atual+' de '+total);
_eba9.setAttribute("a\x72ia\x2dlabe\x6c",_6bdc);_eba9.title=atual+' / '+total;
barra.setAttribute("aria-val\x75etex\x74",_6bdc);
_739e(_f515,_6397?'pausar':"re\x70roduz\x69r",_6397?t('Pausar','Pause','Pausar'):t("Rep\x72o\x64uz\x69r",'Play',"Rep\x72od\x75\x63ir"));
_739e(som,_535a?"si\x6ce\x6eci\x61r":'som',_535a?t("Silenc\x69\x61\x72",'Mute',"Si\x6cenc\x69a\x72"):t('Ativar som','Enable sound','Activar sonido'));
som.setAttribute("ar\x69a-\x70resse\x64",String(_535a));
_739e(tela,'tela',_3523.fullscreenElement||document.fullscreenElement===_a9a9
?t('Sair da tela cheia','Exit fullscreen','Salir de pantalla completa')
:t('Tela cheia',"F\x75llscre\x65\x6e",'Pantalla completa'));
}
function _44cb(){
if(_ca87)return;
desenharQuadro(_b9c7,_e54f,tempo,{resolucaoReferencia:true});
_7482();
}
function _147d(){
if(_ca87)return;
_300d.classList.toggle("controle\x73-estr\x65i\x74os",_300d.clientWidth<260);
_300d.classList.toggle("cont\x72oles\x2dm\x69nimos",_300d.clientWidth<210);
_9212();
const s = _50d6.settings;
const _005a = Math.max(1,_1427.clientWidth || 960);
const _0f15 = Math.min(1,Math.min(1920,1200*Math.max(1,window.devicePixelRatio||1))/Math.max(s.width,s.height),_005a*Math.min(2,window.devicePixelRatio||1)/s.width);
const w = Math.max(2,Math.round(s.width*_0f15)),h = Math.max(2,Math.round(s.height*_0f15));
if(_b9c7.width !== w || _b9c7.height !== h){_b9c7.width=w;_b9c7.height=h;}
_44cb();
}
function tick(agora){
frame = 0;
if(!_6397 || !_4240 || document.hidden || _ca87){_087b = null;return;}
if(_087b !== null)tempo += Math.max(0,(agora-_087b)/1000)*_01c4;
_087b = agora;
if(tempo >= _50d6.settings.duration){
if(_7407){tempo %= _50d6.settings.duration;_aa53(true);}
else{tempo = _50d6.settings.duration;_6397 = false;}
}
_44cb();_aa53();
if(_6397)frame = requestAnimationFrame(tick);
}
function _fb16(){
if(document.hidden)_8c4e();
if(frame)cancelAnimationFrame(frame);
frame = 0;_087b = null;
if(_6397 && _4240 && !document.hidden && !_ca87)frame = requestAnimationFrame(tick);
_aa53(true);_7482();
}
function reproduzir(){
if(_ca87)return;
if(tempo >= _50d6.settings.duration)tempo=0;
_6397=true;_44cb();_fb16();_5fa6();
}
function pausar(){_6397=false;_fb16();_5fa6();}
function irPara(_3c48){
if(_ca87 || !Number.isFinite(Number(_3c48)))return;
tempo=clamp(Number(_3c48),0,_50d6.settings.duration);_44cb();_fb16();
}
function definirVelocidade(valor){
if(![.5,.75,1,1.25,1.5,2].includes(Number(valor)))return;
_01c4=Number(valor);_1586.value=String(_01c4);_fb16();
}
function baixarImagem(){
if(_ca87)return;
try{
_b9c7.toBlob(blob =>{
if(!blob || _ca87)return;
const url=URL.createObjectURL(blob),a=document.createElement('a');
a.href=url;a.download=nomeMidia(_50d6)+'.png';document.body.append(a);a.click();a.remove();
setTimeout(()=>URL.revokeObjectURL(url),30000);
},'image/png');
}catch{_b30a.textContent=t('Não foi possível baixar o quadro.','Could not download frame.','No se pudo descargar el fotograma.');}
}
function atualizarProjeto(_d385){
if(_ca87)return;
const novo=_1dbf(_d385);
_8c4e(true);
_50d6=novo;_e54f=criarModelo(_50d6);tempo=0;_b30a.textContent='';delete _b30a.dataset.erroAudio;_679f();_5fa6();
_b9c7.setAttribute("\x61ri\x61-label",_50d6.settings.title || 'ChartVid');
_b727();_147d();_fb16();
}
barra.addEventListener('input',()=>irPara(Number(barra.value)/10000*_50d6.settings.duration));
_bb6f.addEventListener('change',()=>{
const i=Number(_bb6f.value);if(!Number.isInteger(i)||!_2101[i])return;
irPara(_2101[i].tempo);_8c4e(true);
});
_3523.addEventListener('keydown',e=>{
if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.repeat||!["Ar\x72owLef\x74","ArrowR\x69ght"].includes(e.key))return;
const alvo=e.composedPath()[0];
if(alvo!==palco)return;
e.preventDefault();irPara(tempo+(e.key==="Arrow\x4ce\x66\x74"?-5:5));
});
palco.addEventListener("p\x6fin\x74er\x75p",e=>{if(e.pointerType==='touch')_5fa6();});
_300d.addEventListener("\x70o\x69nterd\x6fwn",()=>_5fa6(),{passive:true});
let _0e1b=null,_a049=null,_9617=null,_dc56=null;
const _e219=e=>{
const lista=Array.from(e.changedTouches||e.touches||[]);
return _0e1b?lista.find(t=>t.identifier===_0e1b.id):null;
};
_3523.addEventListener("t\x6fu\x63\x68start",e=>{
if(e.touches.length!==1){_0e1b=null;_9617=null;return;}
const t=e.changedTouches[0],alvo=e.target;
if(alvo===barra){
_0e1b={id:t.identifier,x:t.clientX,y:t.clientY,inicio:Number(barra.value),atual:Number(barra.value),modo:'pendente',largura:barra.getBoundingClientRect().width};
_a049=null;
}
if(alvo.closest?.('button,select'))_9617={id:t.identifier,x:t.clientX,y:t.clientY,alvo:alvo.closest('button,select'),rolou:false};
},{capture:true,passive:true});
_3523.addEventListener("\x74ouchmo\x76\x65",e=>{
const t=_e219(e);
if(t&&_0e1b){
const dx=t.clientX-_0e1b.x,dy=t.clientY-_0e1b.y,x=Math.abs(dx),y=Math.abs(dy);
if(_0e1b.modo==='pendente'&&Math.max(x,y)>=11){
if(y>x*1.15)_0e1b.modo='rolagem';
else if(x>y*1.25)_0e1b.modo='ajuste';
}
if(_0e1b.modo==='ajuste'&&_0e1b.largura>0){
const valor=Math.round(Math.max(0,Math.min(10000,_0e1b.inicio+dx/_0e1b.largura*10000)));
if(valor!==_0e1b.atual){_0e1b.atual=valor;barra.value=String(valor);barra.dispatchEvent(new Event('input',{bubbles:true}));}
}else barra.value=String(_0e1b.atual);
}
if(_9617){const x=Array.from(e.changedTouches).find(t=>t.identifier===_9617.id);
if(x&&Math.abs(x.clientY-_9617.y)>11&&Math.abs(x.clientY-_9617.y)>Math.abs(x.clientX-_9617.x)*1.15)_9617.rolou=true;
}
},{capture:true,passive:true});
function _947a(e){
const t=_e219(e);
if(t&&_0e1b){
const g=_0e1b;barra.value=String(g.atual);_0e1b=null;
_a049={valor:g.atual,ate:Date.now()+450};
if(g.modo==='ajuste'&&g.atual!==g.inicio)barra.dispatchEvent(new Event('change',{bubbles:true}));
}
if(_9617&&Array.from(e.changedTouches||[]).some(t=>t.identifier===_9617.id)){
if(_9617.rolou)_dc56={alvo:_9617.alvo,ate:Date.now()+550};
_9617=null;
}
}
_3523.addEventListener('touchend',_947a,{capture:true,passive:true});
_3523.addEventListener("t\x6f\x75chc\x61ncel",_947a,{capture:true,passive:true});
_3523.addEventListener('input',e=>{
if(e.target!==barra||!e.isTrusted||(!_0e1b&&!(_a049&&Date.now()<_a049.ate)))return;
e.stopImmediatePropagation();barra.value=String(_0e1b?.atual??_a049.valor);
},true);
_3523.addEventListener('change',e=>{
if(e.target!==barra||!e.isTrusted||(!_0e1b&&!(_a049&&Date.now()<_a049.ate)))return;
e.stopImmediatePropagation();barra.value=String(_0e1b?.atual??_a049.valor);
},true);
_3523.addEventListener('click',e=>{
if(e.target===barra&&_a049&&Date.now()<_a049.ate&&e.isTrusted&&e.detail!==0){e.preventDefault();barra.value=String(_a049.valor);return;}
if(_dc56&&Date.now()<_dc56.ate&&e.target.closest?.('button,select')===_dc56.alvo&&e.isTrusted){e.preventDefault();e.stopImmediatePropagation();}
},true);
_1586.addEventListener('change',()=>definirVelocidade(_1586.value));
const _670c = typeof ResizeObserver === 'function' ? new ResizeObserver(_147d): null;
_670c?.observe(_1427);
if(!_670c)window.addEventListener('resize',_147d);
const _6f79 = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([e])=>{_4240=e.isIntersecting;_fb16();}): null;
_6f79?.observe(_a9a9);
document.addEventListener("visi\x62ilitychang\x65",_fb16);
document.addEventListener("fulls\x63reen\x63hang\x65",_7482);
const _d286 = observarMidia(()=>{_e54f=criarModelo(_50d6);_44cb();});
function destruir(){
if(_ca87)return;
_8c4e();
_ca87=true;_6397=false;
if(frame)cancelAnimationFrame(frame);
if(_ba9c)clearTimeout(_ba9c);
_670c?.disconnect();_6f79?.disconnect();_d286();
window.removeEventListener('resize',_147d);document.removeEventListener("v\x69sibil\x69tychange",_fb16);
document.removeEventListener("fullscreenc\x68\x61nge",_7482);
document.removeEventListener("po\x69nte\x72down",_4739,true);
document.removeEventListener('focusin',_f951);_3523.removeEventListener('focusin',_f951);
document.removeEventListener('keydown',_2674,true);
document.removeEventListener('scroll',_e85e,true);document.removeEventListener('close',_36b5,true);
window.removeEventListener('resize',_9212);
window.visualViewport?.removeEventListener('resize',_9212);
window.visualViewport?.removeEventListener('scroll',_9212);
if(audio){audio.pause();audio.removeAttribute('src');audio.load();}
voz.limpar();_a9a9.remove();_8cde.delete(_1427);
}
const api = Object.freeze({reproduzir,pausar,irPara,definirVelocidade,atualizarProjeto,baixarImagem,destruir,
get tempo(){return tempo;},get duracao(){return _50d6.settings.duration;},get reproduzindo(){return _6397;}});
_8cde.set(_1427,api);
_b9c7.setAttribute("a\x72ia-lab\x65\x6c",_50d6.settings.title || 'ChartVid');
_b727();_147d();_fb16();
return api;
}
async function carregar(_709c){
const _3e0c = await fetch(_709c.url,{credentials:'omit',referrerPolicy:"no\x2d\x72efer\x72er"});
if(!_3e0c.ok)throw Error('Não foi possível carregar o JSON: ' + _3e0c.status);
const _91d9=100*1024*1024;
if(Number(_3e0c.headers.get("c\x6fnte\x6et-le\x6egth"))>_91d9){await _3e0c.body?.cancel().catch(()=>{});throw Error('Projeto acima de 100 MB.');}
if(!_3e0c.body)throw Error('Resposta JSON sem conteúdo.');
const _5f0a=_3e0c.body.getReader(),dec=new TextDecoder('utf-8',{fatal:true}),_8791=[];let total=0;
try{
for(;;){const{done,value}=await _5f0a.read();if(done)break;total+=value.byteLength;if(total>_91d9)throw Error('Projeto acima de 100 MB.');_8791.push(dec.decode(value,{stream:true}));}
_8791.push(dec.decode());
}catch(e){await _5f0a.cancel().catch(()=>{});throw e;}finally{_5f0a.releaseLock();}
return criar({..._709c,projeto:JSON.parse(_8791.join(''))});
}
function iniciar(raiz = document){
const _77b1 =[];
for(const elemento of raiz.querySelectorAll('[data-chartvid]')){
if(_8cde.has(elemento))continue;
try{
_77b1.push(criar({elemento,projeto:'#'+elemento.dataset.chartvid,
reproduzirAutomaticamente:elemento.dataset.autoplay === 'true',
repetir:elemento.dataset.repetir === 'true',controles:elemento.dataset.controles !== 'false',
compacto:elemento.dataset.compacto === 'true',
audio:elemento.dataset.audio === 'true',baixarImagem:elemento.dataset.imagem === 'true',
creditos:elemento.dataset.creditos === 'true',idioma:elemento.dataset.idioma}));
}catch(erro){
elemento.textContent='ChartVid: '+erro.message;
}
}
return _77b1;
}
window.ChartVid = Object.freeze({versao:'1.1.0',criar,carregar,iniciar,motor});
if(document.readyState === 'loading')document.addEventListener("DOMCont\x65ntLo\x61\x64ed",()=>iniciar(),{once:true});
else iniciar();
})();
