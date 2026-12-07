(function(){
'use strict';
if(window.ChartVid){
if(document.readyState !== 'loading')window.ChartVid.iniciar?.();
return;
}
const images = new Map();
let _9635 =()=> true;
const _b050 = new Set();
function _1609(){
for(const _214d of _b050)_214d();
}
function observarMidia(_0b30){
_b050.add(_0b30);
return()=> _b050.delete(_0b30);
}
const _f45f ={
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
function _364a(texto,_ba5f = 'pt-BR'){
return _ba5f === 'pt-BR' ? texto : _f45f[texto]?.[_ba5f === 'es-ES' ? 1 : 0]?? texto;
}
function frase(pt,en,es,_a69c = 'pt-BR'){
return _a69c === 'en-US' ? en : _a69c === 'es-ES' ? es : pt;
}
const clamp =(v,a,b)=> Math.min(b,Math.max(a,v)),mix =(a,b,t)=> t === 0 ? a : t === 1 ? b : t < .5 ? a +(b - a)* t : b +(a - b)*(1 - t),_f6f2 = t => t * t *(3 - 2 * t),uid =()=> Math.random().toString(36).slice(2,11),clone = x => JSON.parse(JSON.stringify(x)),esc = x => String(x ?? '').replace(/[&<>"']/g,c =>({
'&': '&amp;',
'<': '&lt;',
'>': '&gt;',
'"': '&quot;',
"'": '&#39;'
}[c])),_3b05 =[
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
["\x68ori\x7ao\x6etal","ho\x72izo\x6e\x74al",'Barras horizontais'],
['vertical','vertical','Colunas verticais'],
['list','lista','Lista de posições / numérica'],
['linhas','linhas','Linhas históricas'],
['rosca','rosca','Pizza / rosca'],
['contador','contador','Contador de indicadores'],
['area','area','Áreas históricas'],
["\x65mp\x69lhad\x61s","emp\x69\x6chad\x61s",'Colunas empilhadas'],
['podio','podio','Pódio animado'],
['bolhas','bolhas','Bolhas proporcionais'],
["compa\x72\x61\x74ivo","c\x6fmpa\x72\x61tivo",'Comparativo lado a lado'],
["in\x64\x69c\x61dores","i\x6edicador\x65s",'Painel de indicadores'],
["\x63rono\x6cogia","cro\x6eol\x6f\x67ia",'Linha do tempo de valores'],
["escal\x61-obje\x74os","esca\x6ca-o\x62\x6aetos",'Comparação de tamanhos'],
["duelo\x2dsequenc\x69a\x6c","duelo-s\x65quenc\x69\x61l",'Duelo de valores'],
["ra\x6ek\x69ng-c\x61mera","ranki\x6e\x67-camera","Ranking com câmera deslizante"],
["r\x65v\x65\x6cacao","re\x76\x65\x6cacao","Contagem regressiva"],
["corrida","corrida","Corrida de velocidade"],
["escala-acum\x75l\x61tiv\x61","escala-a\x63umulati\x76\x61","Comparação de tamanho acumulativa"],
["rarid\x61de\x73","\x72a\x72i\x64ades","Probabilidades e raridades"],
["evo\x6cucao-\x76isu\x61l","e\x76olu\x63ao-v\x69sual","Evolução visual"],
["duelo-\x61tri\x62ut\x6fs","du\x65\x6co-a\x74ributos","Duelo de atributos"],
["radar","radar","Radar de atributos"],
["\x64\x69\x73tancias","dista\x6ec\x69\x61s","Comparação de distâncias"],
["altitude","altitude","Escala de altitude"],
["\x70\x72ofundi\x64ade","p\x72ofun\x64idade","Escala de profundidade"],
["mosaico","mosaico","Mosaico proporcional"],
["piramide","piramide","Pirâmide de níveis"],
["pil\x68a-obje\x74\x6fs","p\x69l\x68a-ob\x6aetos","Pilha de objetos"],
["ante\x73-d\x65pois","an\x74\x65s-\x64epois","Antes e depois"],
["\x64is\x70ers\x61o","\x64isp\x65rsa\x6f","Dispersão"],
["mapa","mapa","Mapa-múndi animado"],
["\x63alen\x64ari\x6f","ca\x6cen\x64\x61rio","Calendário de intensidade"],
["quiz","quiz","Quiz com revelação"],
["c\x61\x6dpeon\x61to","ca\x6dpeona\x74\x6f","Campeonato eliminatório"],
["sankey","sankey","Fluxo de dados (Sankey)"],
["co\x6etadores-sim\x75lta\x6eeos","co\x6et\x61d\x6fres-simultaneos","Contadores simultâneos"],
["c\x72e\x73cim\x65nto","cre\x73c\x69mento","Evolução e crescimento"]
];
const suportaImagemParticipante = _bc9e =>["hori\x7aonta\x6c","vertical","list","podio","e\x73cala-\x6fbjetos","\x64uelo\x2d\x73equencial","ranki\x6eg\x2dcamera","\x72\x65\x76elacao","corrida","es\x63ala-acumul\x61ti\x76a","evoluc\x61o\x2dvi\x73ual","duel\x6f\x2datribut\x6fs","radar","\x64istan\x63i\x61s","altitude","prof\x75\x6edidad\x65"].includes(_bc9e);
const defaults ={
format: '16:9',
width: 1920,
height: 1080,
layout: "h\x6fr\x69zonta\x6c",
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
posicaoImagemLider: "autom\x61t\x69c\x6f",
imagemLiderFinal: false,
transicaoImagemLider: "a\x75tomatic\x6f",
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
modoDensidade: "autom\x61\x74ic\x6f",
tituloDuasLinhas: true,
barHeight: 73,
roundness: 35,
barOpacity: 100,
logoSize: 85,
logoShape: 'circle',
posicaoImagemColuna: 'padrao',
alinhamentoImagemColuna: 'base',
tamanhoImagemColuna: 60,
larguraImagemColuna: 50,
opacidadeImagemColuna: 100,
larguraMinimaColuna: 0,
cameraColunas: "de\x73liga\x64\x61",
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
valuePosition: "aut\x6fm\x61\x74ico",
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
corContextoComparacao: "\x61utoma\x74ica",
tamanhoContextoComparacao: 2.2,
textoContextoComparacao: '{periodo}',
mostrarAnotacoesComparacao: false,
anotacoesComparacao:[],
idsContextoComparacao:[],
evoluirComparacao: false,
animarValorComparacao: false,
duracaoEntradaParticipantes: 30,
periodoComparacao: '',
perfilAnimacao: "a\x75t\x6f\x6datico",
interpolation: 'linear',
missing: "\x69nterpolat\x65",
periodMode: 'equal',
yearMode: "conti\x6e\x75\x6fus",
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
organizacaoComparacao: "autom\x61\x74\x69co",
ampliarPequenos: true,
linhaBaseComparacao: true,
destacarNovo: true,
legendasSRT: '',
dublagensLegendas:[]
};
const fontesLocais =['Arial','Verdana','Georgia','Trebuchet MS','Impact','Courier New',"syst\x65m\x2dui",'Tahoma','Times New Roman',"\x6d\x6fnos\x70ace"];
const fontesGoogle =['Inter','Roboto','Roboto Condensed','Roboto Slab',"\x4do\x6e\x74serrat",'Poppins','Open Sans','Lato','Nunito','Nunito Sans','Oswald','Raleway','Ubuntu','Work Sans','DM Sans','Manrope','Outfit','Sora','Space Grotesk','Plus Jakarta Sans','Source Sans 3','IBM Plex Sans','IBM Plex Mono','JetBrains Mono','Barlow','Barlow Condensed','Archivo','Archivo Narrow','Fira Sans','Fira Code','Rubik','Noto Sans',"Merri\x77\x65\x61ther",'Playfair Display','Bebas Neue','Anton','League Spartan','Mulish',"Quicksa\x6e\x64",'Exo 2','Rajdhani','Urbanist'];
const opcoesFontes =[...fontesLocais.map(n =>[n,n + ' · local']),...fontesGoogle.map(n =>[n,n + ' · Google Fonts']),["goo\x67le-per\x73onali\x7aada",'Outra família do Google Fonts']];
const _3b4e = new Map();
const _2e3a = new Set();
function nomeFonteGoogle(valor){
return typeof valor === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9 -]{0,79}$/.test(valor.trim())? valor.trim(): '';
}
function familiaFonte(s,uso = 'geral'){
const _0fb7 = uso === 'valor' && s.fonteValores !== 'herdar' ? s.fonteValores : s.font;
if(_0fb7 === "goog\x6ce-per\x73onaliza\x64a")return nomeFonteGoogle(s.fonteGooglePersonalizada)|| 'Arial';
return fontesLocais.includes(_0fb7)|| fontesGoogle.includes(_0fb7)? _0fb7 : 'Arial';
}
function carregarFonte(_90d2){
if(fontesLocais.includes(_90d2))return Promise.resolve(true);
if(_3b4e.has(_90d2))return _3b4e.get(_90d2);
const _7366 = new Promise(_fb2c =>{
const link = document.createElement('link');
link.rel = "\x73\x74ylesh\x65et";
link.referrerPolicy = "\x6e\x6f\x2dreferrer";
link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(_90d2).replace(/%20/g,'+')+ '&display=swap';
let _d1c5 = false;
const _a603 = _dbe5 =>{
if(_d1c5)return;
_d1c5 = true;
clearTimeout(_5301);
if(_dbe5)_2e3a.add(_90d2);
else link.remove();
_1609();
_fb2c(_dbe5);
};
const _5301 = setTimeout(()=> _a603(false),10000);
link.onload = async()=>{
try{
const faces = await document.fonts.load('400 20px "' + _90d2 + '"','0123456789 ÁÉÇã');
_a603(faces.length > 0);
}catch{_a603(false);}
};
link.onerror =()=> _a603(false);
document.head.append(link);
});
_3b4e.set(_90d2,_7366);
return _7366;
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
const _66e7 = new Set('svg g defs symbol use path rect circle ellipse line polyline polygon text tspan title desc clipPath mask pattern linearGradient radialGradient stop marker'.split(' '));
const _7c60 = new Set('xmlns xmlns:xlink id version viewBox width height x y x1 x2 y1 y2 cx cy r rx ry fx fy fr d points dx dy rotate textLength lengthAdjust transform transform-origin preserveAspectRatio fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity color display visibility clip-path clip-rule clipPathUnits mask maskUnits maskContentUnits patternUnits patternContentUnits patternTransform gradientUnits gradientTransform spreadMethod offset stop-color stop-opacity marker-start marker-mid marker-end markerWidth markerHeight markerUnits refX refY orient font-family font-size font-weight font-style text-anchor dominant-baseline alignment-baseline letter-spacing word-spacing vector-effect shape-rendering text-rendering href xlink:href'.split(' '));
function _1d8d(texto){
if(texto.length > 500000 || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(texto))return false;
const pilha =[],tag = /<\/?([A-Za-z][A-Za-z0-9-]*)(?=\s|\/?>)/y;
const _d4fe = /\s*(\/?)>/y;
const attr = /\s+([A-Za-z][A-Za-z0-9:_-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/y;
let pos = 0,raiz = false;
while(pos < texto.length){
const _04b6 = texto.indexOf('<',pos),fim = _04b6 < 0 ? texto.length : _04b6;
const _4361 = texto.slice(pos,fim);
if((!pilha.length && _4361.trim())|| /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(_4361))return false;
if(_04b6 < 0){pos = fim;break;}
tag.lastIndex = _04b6;
const m = tag.exec(texto);
if(!m || !_66e7.has(m[1]))return false;
pos = tag.lastIndex;
if(texto[_04b6+1]=== '/'){
_d4fe.lastIndex = pos;
const f = _d4fe.exec(texto);
if(!f || f[1]|| pilha.pop()!== m[1])return false;
pos = _d4fe.lastIndex;
continue;
}
if(!pilha.length){
if(raiz || m[1]!== 'svg')return false;
raiz = true;
}
const _3f5f = new Set();
for(;;){
attr.lastIndex = pos;
const a = attr.exec(texto);
if(!a)break;
pos = attr.lastIndex;
const nome = a[1],v =(a[2]?? a[3]).trim();
if(!_7c60.has(nome)|| _3f5f.has(nome))return false;
_3f5f.add(nome);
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
_d4fe.lastIndex = pos;
const f = _d4fe.exec(texto);
if(!f)return false;
pos = _d4fe.lastIndex;
if(!f[1])pilha.push(m[1]);
if(pilha.length > 100)return false;
}
return raiz && !pilha.length;
}
function normalizarImagem(valor){
if(typeof valor !== 'string' || valor.length > 25 * 1024 * 1024)return '';
const texto = valor.trim();
if(/^<svg(?:\s|>)/i.test(texto)){
if(!_1d8d(texto))return '';
try{return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(texto);}catch{return '';}
}
const svg = texto.match(/^data:image\/svg\+xml(?:;charset=utf-8)?(;base64)?,([\s\S]*)$/i);
if(svg){
if(svg[2].length>6000000)return '';
try{
const xml=svg[1]?new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(svg[2]),c=>c.charCodeAt(0))):decodeURIComponent(svg[2]);
return _1d8d(xml)?texto:'';
}catch{return '';}
}
if(/^data:image\/(?:png|jpeg|webp|gif|bmp|avif);base64,[a-z0-9+/=\s]+$/i.test(texto))return texto;
try{
const url = new URL(texto);
if(url.protocol === 'https:' && !url.username && !url.password)return url.href;
}catch{}
return '';
}
function _fef9(valor){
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
ordemEntrada: "or\x64emEntrad\x61",
idsEntrada: "ids\x45n\x74r\x61da",
calendarioAposEntrada: "ca\x6cendarioAposEntr\x61da",
participantesComparacao: "participa\x6ete\x73C\x6fmparacao",
limiteLideresComparacao: "limiteLide\x72esComparac\x61\x6f",
gradeComparacao: "gradeComp\x61r\x61cao",
contextoComparacao: "con\x74exto\x43omparaca\x6f",
escopoContextoComparacao: "escopoC\x6fntextoCom\x70\x61racao",
posicaoContextoComparacao: "posi\x63aoCo\x6etex\x74oComparacao",
corContextoComparacao: "\x63orContex\x74o\x43omparacao",
tamanhoContextoComparacao: "ta\x6danhoCon\x74extoComparacao",
textoContextoComparacao: "textoCon\x74extoCom\x70araca\x6f",
mostrarAnotacoesComparacao: "mostrarAnotacoesCompar\x61\x63ao",
anotacoesComparacao: "ano\x74acoes\x43omparaca\x6f",
idsContextoComparacao: "ids\x43ont\x65xtoCom\x70aracao",
evoluirComparacao: "e\x76oluirCom\x70aracao",
animarValorComparacao: "animarVal\x6frCompar\x61\x63ao",
duracaoEntradaParticipantes: "duracaoEn\x74radaParticip\x61n\x74es",
periodoComparacao: "pe\x72io\x64oComp\x61racao",
perfilAnimacao: "perf\x69\x6cA\x6eimacao",
"organizacaoComparacao": "organiz\x61ca\x6fComp\x61racao",
"ampliarPequenos": "a\x6d\x70liarPequen\x6fs",
"linhaBaseComparacao": "li\x6e\x68aBaseCompa\x72acao",
"destacarNovo": "des\x74\x61c\x61rNovo",
"legendasSRT": "\x6ce\x67endasSRT",
"dublagensLegendas": "dublagen\x73Le\x67en\x64as",
"format": "pr\x6fpor\x63\x61o",
"width": "largura",
"height": "altura",
"layout": "estilo",
"mostrarNomes": "m\x6fs\x74rarNom\x65s",
"ajustarRotulos": "\x61jus\x74arRot\x75los",
"fonteMinima": "font\x65M\x69nima",
"mostrarTotal": "\x6d\x6fstrarTot\x61l",
"rotuloTotal": "ro\x74uloTot\x61l",
"escopoTotal": "es\x63op\x6f\x54otal",
"gancho": "gancho",
"duracaoGancho": "du\x72acaoG\x61n\x63ho",
"larguraNomes": "la\x72gu\x72aNom\x65s",
"tamanhoPosicao": "\x74amanho\x50o\x73icao",
"prefixoPosicao": "pr\x65fix\x6fPosi\x63ao",
"zerosPosicao": "zeros\x50os\x69ca\x6f",
"mostrarMedidor": "mo\x73trar\x4ded\x69dor",
"mostrarEixo": "mo\x73trar\x45i\x78o",
"decimaisFixos": "d\x65cim\x61isFix\x6fs",
"idiomaNumeros": "idi\x6fmaNumero\x73",
"espessuraLinha": "es\x70\x65ssuraLinha",
"aberturaRosca": "\x61\x62erturaRosca",
"opacidadeArea": "\x6f\x70acidad\x65Area",
"periodosVisiveis": "p\x65rio\x64osVisiveis",
"tamanhoBolhas": "ta\x6dan\x68o\x42olhas",
"mostrarVariacao": "mo\x73trarVariacao",
"top": "posicoes",
"theme": "tema",
"bg": "fundo",
"bg2": "\x66undoS\x65\x63undario",
"fg": "corTexto",
"muted": "\x63\x6frTextoSecun\x64ario",
"gridColor": "corGrade",
"accent": "co\x72Desta\x71ue",
"background": "im\x61ge\x6dFundo",
"bgName": "nom\x65Ima\x67emFun\x64o",
"bgOpacity": "op\x61cida\x64eFun\x64o",
"bgFit": "enca\x69xe\x46u\x6edo",
imagemLider: "ima\x67em\x4c\x69der",
opacidadeImagemLider: "opac\x69dadeIm\x61gemL\x69der",
tamanhoImagemLider: "ta\x6danho\x49magemLi\x64er",
posicaoImagemLider: "\x70osicaoIma\x67em\x4cider",
imagemLiderFinal: "image\x6d\x4ci\x64erFinal",
transicaoImagemLider: "transicao\x49m\x61gem\x4cider",
duracaoTransicaoImagemLider: "d\x75racao\x54ransicaoI\x6dagemLider",
encaixeImagemLider: "\x65nca\x69xeImagemLid\x65r",
alinhamentoVerticalImagemLider: "alin\x68amentoVerticalImage\x6dLi\x64er",
zoomImagemLider: "zo\x6fmImagemLide\x72",
deslocamentoImagemLider: "deslocame\x6eto\x49mage\x6dLider",
desfoqueImagemLider: "de\x73fo\x71ueIm\x61gemLider",
protecaoImagemLider: "p\x72o\x74ecao\x49magemLider",
encerramentoVencedor: "enc\x65rramentoVen\x63ed\x6fr",
duracaoEncerramento: "dura\x63ao\x45ncer\x72amento",
escurecerEncerramento: "escurecerEnce\x72r\x61me\x6eto",
imagemEncerramento: "i\x6da\x67emEncer\x72amento",
"font": "fonte",
"fonteGooglePersonalizada": "f\x6fnteGoo\x67l\x65Personalizada",
"fonteValores": "fonteVal\x6f\x72es",
"transicaoZeros": "\x74ransicaoZero\x73",
"titleSize": "tam\x61nho\x54itu\x6co",
"labelSize": "tama\x6ehoN\x6f\x6de",
"valueSize": "tam\x61n\x68oVa\x6cor",
"yearSize": "tamanh\x6fPeri\x6fdo",
"padding": "margem",
"zonaSegura": "zo\x6e\x61Se\x67ura",
"margemSeguraEsquerda": "ma\x72gemSeg\x75ra\x45squerda",
"margemSeguraDireita": "marg\x65mS\x65guraDi\x72eita",
"margemSeguraSuperior": "\x6dar\x67emSeg\x75raSuperior",
"margemSeguraInferior": "m\x61\x72\x67emSeguraInferior",
"exibirGuiasSeguranca": "\x65xibir\x47\x75iasSeguranca",
"adaptarDensidade": "adaptarD\x65\x6esid\x61de",
"modoDensidade": "mod\x6f\x44ensid\x61de",
"tituloDuasLinhas": "t\x69tu\x6coDuasLi\x6ehas",
"barHeight": "alt\x75raBa\x72\x72a",
"roundness": "\x61rredo\x6edament\x6f",
"barOpacity": "opacida\x64\x65Ba\x72ra",
"logoSize": "\x74a\x6danhoLogo",
"logoShape": "\x66o\x72m\x61Logo",
posicaoImagemColuna: "posic\x61oIm\x61gemCol\x75na",
alinhamentoImagemColuna: "al\x69nhamentoIma\x67emColuna",
tamanhoImagemColuna: "tamanhoImage\x6dColu\x6e\x61",
larguraImagemColuna: "largura\x49mage\x6dColu\x6ea",
opacidadeImagemColuna: "o\x70acida\x64eIma\x67emColuna",
larguraMinimaColuna: "la\x72gura\x4dinimaColun\x61",
cameraColunas: "\x63am\x65raColunas",
ordemCameraColunas: "ordem\x43ame\x72aCol\x75nas",
colunasCamera: "col\x75nasC\x61m\x65ra",
pausaCameraColunas: "\x70au\x73aC\x61meraColunas",
transicaoCameraColunas: "transicaoC\x61meraColun\x61\x73",
"namePosition": "po\x73ica\x6fNom\x65",
"valuePosition": "\x70osicao\x56\x61lor",
"titleAlign": "a\x6ci\x6ehamento\x54itulo",
"showRank": "mos\x74rarPosi\x63\x61o",
"showLogos": "\x6dost\x72ar\x4cogos",
"showValues": "\x6dostr\x61rVa\x6cores",
"showYear": "mostra\x72\x50erio\x64o",
"showGrid": "m\x6fs\x74\x72arGrade",
"showSource": "\x6do\x73trarFo\x6ete",
"showProgress": "mos\x74r\x61rProg\x72esso",
"showLeader": "mos\x74rar\x4cid\x65r",
"showZero": "mostra\x72\x5aer\x6fs",
"scale": "escala",
"scaleMax": "m\x61xim\x6f\x45scala",
"sort": "\x6fr\x64enaca\x6f",
"title": "titulo",
"subtitle": "subti\x74\x75lo",
"source": "\x66on\x74\x65Dados",
"watermark": "m\x61rca\x44\x61gua",
"prefix": "prefixo",
"suffix": "sufixo",
"numberFormat": "form\x61t\x6fNum\x65ro",
"decimals": "decimais",
"duration": "duracao",
"holdStart": "pausa\x49ni\x63ial",
"holdEnd": "pausa\x46ina\x6c",
"transition": "tr\x61\x6esica\x6f",
"interpolation": "inte\x72po\x6cac\x61o",
"missing": "da\x64osA\x75sentes",
"periodMode": "\x6d\x6fdoPer\x69odo",
"yearMode": "modoAno",
"fps": "fps",
"videoFormat": "forma\x74\x6fVid\x65o",
"quality": "taxaBits",
"imageFormat": "form\x61to\x49ma\x67em",
"imageQuality": "qualid\x61\x64\x65Imagem",
"transparent": "t\x72\x61nsparente",
"audio": "audio",
"audioName": "nomeA\x75d\x69o",
"volume": "volume",
"audioLoop": "\x72epe\x74\x69rAudio",
"fadeAudio": "\x73ua\x76\x69zarAudio"
};
const valoresConfiguracao ={
participantesComparacao:{todos:"todos",lideres:"lideres"},
gradeComparacao:{fixa:"fixa",adaptativa:"a\x64aptati\x76a"},
contextoComparacao:{nenhum:"nenhum",periodo:"periodo",diferenca:"\x64\x69\x66erenca",percentual:"p\x65rcentu\x61\x6c",pontos:"pontos",recorde:"recorde",personalizado:"p\x65rson\x61\x6cizado"},
escopoContextoComparacao:{todos:"todos",lider:"lider",selecionados:"s\x65lecio\x6eado\x73"},
posicaoContextoComparacao:{superior:"superior",inferior:"inferior"},
corContextoComparacao:{automatica:"auto\x6d\x61tica",participante:"par\x74ici\x70an\x74e",destaque:"destaque"},
ordemEntrada:{tabela:"tabela",crescente:"cres\x63\x65\x6ete",decrescente:"\x64ec\x72esc\x65nte",personalizada:"pers\x6fn\x61lizad\x61"},
transicaoImagemLider:{automatico:"a\x75tomati\x63\x6f",corte:"corte",personalizada:"perso\x6ea\x6ci\x7aada"},
encaixeImagemLider:{conter:"conter",preencher:"\x70reench\x65\x72"},
alinhamentoVerticalImagemLider:{superior:"superior",centro:"centro",inferior:"inferior"},
posicaoImagemLider:{automatico:"a\x75toma\x74\x69co",esquerda:"esquerda",centro:"centro",direita:"direita"},
modoDensidade:{automatico:"au\x74o\x6dat\x69co",flexivel:"flexivel",fixo:"fixo",legado:"legado"},
perfilAnimacao:{automatico:"au\x74om\x61tico",suave:"suave",dinamico:"dinamico",cinematografico:"cinematogr\x61fic\x6f",minimalista:"mi\x6ei\x6dalist\x61",instantaneo:"in\x73ta\x6etan\x65o"},
organizacaoComparacao:{automatico:"auto\x6d\x61ti\x63o",horizontal:"hori\x7a\x6fnt\x61l",grade:"grade",sobreposicao:"s\x6fbreposica\x6f",grupos:"grupos"},
"zonaSegura":{"nenhuma": "nenhuma","automatica": "\x61utom\x61tica","vertical": "vertical","horizontal": "horiz\x6fn\x74a\x6c","manual": "manual"},
"layout": Object.fromEntries(estilosGrafico.map(([interno,publico])=>[interno,publico])),
"theme":{
"gradient": "grad\x69en\x74e",
"solid": "solido"
},
"bgFit":{
"cover": "p\x72e\x65\x6echer",
"contain": "conter",
"stretch": "esticar"
},
cameraColunas:{desligada:"\x64\x65sliga\x64a",continua:"continua",paginas:"paginas"},
ordemCameraColunas:{tabela:"tabela",inicial:"inicial",final:"final"},
posicaoImagemColuna:{padrao:"padrao",esquerda:"esquerda",direita:"direita",acima:"acima",abaixo:"abaixo"},
alinhamentoImagemColuna:{base:"base",centro:"centro",topo:"topo"},
"logoShape":{
"circle": "circulo",
"rounded": "arr\x65d\x6f\x6edado",
"square": "quadrado",
"original": "original"
},
"namePosition":{
"outside": "fora",
"inside": "dentro","automatico": "au\x74om\x61tic\x6f"
},
"valuePosition":{
"outside": "fora",
"inside": "dentro",
"fixed": "fixo",
"automatico": "a\x75\x74om\x61tico"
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
"asc": "cr\x65scent\x65",
"desc": "d\x65cr\x65scen\x74e"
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
"interpolate": "in\x74\x65rpo\x6car",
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
"auto": "aut\x6fm\x61tic\x6f"
},
"format":{
"custom": "per\x73onaliza\x64o",
"4k-vertical": "4k-vertical",
"8k-vertical": "8k-vertical"
}
};
function lerProjetoJSON(raw){
if(!raw || !Array.isArray(raw.periodos))
return raw;
const _a4be = raw.configuracoes ||{};
const settings = Object.fromEntries(Object.entries(chavesConfiguracao).filter(([,pt])=> Object.hasOwn(_a4be,pt)).map(([en,pt])=>[en,Object.entries(valoresConfiguracao[en]||{}).find(([,valor])=> valor === _a4be[pt])?.[0]?? _a4be[pt]]));
if(typeof raw.titulo === 'string' && raw.titulo.trim()){
settings.title = raw.titulo.slice(0,200);
settings.missing = 'zero';
settings.showZero = false;
}
if(typeof raw.unidade === 'string' && raw.unidade.trim())settings.suffix = ' ' + raw.unidade.slice(0,40);
if(typeof raw.fonte === 'string' && raw.fonte.trim())settings.source = raw.fonte.slice(0,500);
if(raw.ordenacao === "c\x72esc\x65\x6ete")settings.sort = 'asc';
if(raw.ordenacao === "dec\x72\x65s\x63ente")settings.sort = 'desc';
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
function _e899(_dfbf,_07e9){
return _dfbf*_07e9+capacidadeCriacao.custoEixo*(_dfbf+_07e9);
}
function cabeTabelaProjeto(_41a4,_01eb){
return Number.isSafeInteger(_41a4)&&Number.isSafeInteger(_01eb)&&_41a4>0&&_01eb>0&&_e899(_41a4,_01eb)<=capacidadeCriacao.unidades;
}
function conferirCapacidadeTabela(_afbb,_71d2){
if(!cabeTabelaProjeto(_afbb,_71d2))throw Error(frase('A tabela excede a capacidade de processamento. Reduza os dados ou divida em projetos.','The table exceeds the processing budget. Reduce the data or split into projects.','La tabla supera la capacidad de procesamiento. Reduce los datos o divide en proyectos.'));
}
function _efa7(cenas){
return cenas.reduce((n,c)=>{
const q=c?.projeto,a=q?.participantes||q?.items,b=q?.periodos||q?.periods;
return n+capacidadeCriacao.custoCena+_e899(a?.length||0,b?.length||0);
},0);
}
function cabeSequencia(cenas){
return _efa7(cenas)<=capacidadeCriacao.unidades;
}
function conferirCapacidadeCenas(cenas){
if(!cabeSequencia(cenas))throw Error(frase('A sequência excede a capacidade de processamento. Divida em projetos menores.','The sequence exceeds the processing budget. Split it into smaller projects.','La secuencia supera la capacidad de procesamiento. Divídela en proyectos menores.'));
}
const limitesConfiguracao =[
["limiteLid\x65resCompar\x61ca\x6f",0,limiteEixoProjeto],
["tamanhoConte\x78t\x6fComparaca\x6f",1,5],
["duracao\x45\x6etradaParticipante\x73",0,capacidadeCriacao.duracao],
['width',240,7680],
['height',240,7680],
['duration',2,capacidadeCriacao.duracao],
['top',1,limiteEixoProjeto],
['fps',15,240],
['quality',1,200],
["h\x6fldS\x74\x61rt",0,capacidadeCriacao.duracao],
['holdEnd',0,capacidadeCriacao.duracao],
["\x64u\x72acaoE\x6ecerramento",.5,capacidadeCriacao.duracao],
["tra\x6esit\x69on",0,4],
['padding',2,14],
["margemSeg\x75raEs\x71u\x65rda",0,25],["marge\x6dS\x65g\x75raDireita",0,25],
["marge\x6dSeguraSuperio\x72",0,25],["mar\x67emS\x65guraI\x6eferior",0,25],
["ti\x74le\x53i\x7ae",2,12],
["l\x61belSiz\x65",1,7],
["v\x61lueS\x69\x7ae",1,7],
['yearSize',4,25],
["barH\x65i\x67h\x74",25,100],
["ro\x75\x6edne\x73s",0,100],
["\x62a\x72Op\x61city",10,100],
["bgOpaci\x74\x79",0,100],
["opac\x69d\x61deImagem\x4cider",0,100],
["\x74amanhoImag\x65\x6dLider",20,120],
["duracao\x54ransicaoIma\x67emLider",.1,2],
["z\x6fomI\x6da\x67emLider",0,30],
["de\x73locamentoIm\x61gemLid\x65r",0,15],
["d\x65sfoqueIma\x67\x65mLider",0,30],
["\x70rotecaoImagemL\x69\x64er",0,100],
['logoSize',30,150],
["tam\x61\x6ehoImag\x65mColuna",10,100],
["\x6cargu\x72aImagemCol\x75na",20,75],
["opaci\x64adeIma\x67emC\x6fluna",10,100],
["\x6ca\x72guraMinimaC\x6fluna",0,40],
["co\x6cunas\x43\x61mera",0,30],
["pausaCa\x6d\x65raColunas",0,40],
["tr\x61nsicaoCa\x6deraColunas",0,100],
['decimals',0,3],
['scaleMax',1,1e18],
["imag\x65Q\x75a\x6city",10,100],
['volume',0,100],
["fonte\x4dini\x6da",60,100],["d\x75racaoGa\x6echo",0.5,capacidadeCriacao.duracao],["lar\x67uraNom\x65s",12,70],["tama\x6eh\x6f\x50osicao",40,140],
["esp\x65ssu\x72aL\x69nha",1,15],["a\x62ertu\x72aRo\x73ca",0,85],["\x6fpa\x63idadeA\x72ea",0,85],["periodosVis\x69\x76\x65is",2,12],["taman\x68o\x42olh\x61s",30,100]
];
function interpretarLegendas(texto){
if(typeof texto !== 'string' || texto.length > 120000)throw Error('Legendas SRT: máximo de 120.000 caracteres.');
const limpo=texto.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();
if(!limpo)return[];
const _39f0=limpo.split(/\n[ \t]*\n+/);
const tempo=v=>{const a=/^(\d{2}):([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(v);if(!a)throw Error('Tempo SRT inválido.');return +a[1]*3600 + +a[2]*60 + +a[3]+ +a[4]/1000;};
let _0a02=0;
return _39f0.map((b,i)=>{
const _4153=b.split('\n');if(/^\d+$/.test(_4153[0].trim()))_4153.shift();
const m=/^(\S+)\s+-->\s+(\S+)$/.exec((_4153.shift()||'').trim());
if(!m)throw Error('Intervalo SRT inválido: '+(i+1));
const inicio=tempo(m[1]),fim=tempo(m[2]),frase=_4153.join(' ').replace(/\s+/g,' ').trim();
if(inicio<_0a02||fim<=inicio||!frase||frase.length>240)throw Error('Legenda inválida ou sobreposta: '+(i+1));
_0a02=fim;return{inicio,fim,texto:frase};
});
}
const limiteDublagens = 64 * 1024 * 1024;
const chaveLegenda = l => JSON.stringify([l.inicio,l.fim,l.texto]);
function validarDublagens(s){
const lista=Object.hasOwn(s,"\x64ublagen\x73Legen\x64as")?s.dublagensLegendas:[],erro=()=>Error(frase('Dublagens inválidas ou acima do limite de mídia.','Invalid captions voice clips or media limit exceeded.','Doblajes no válidos o por encima del límite de medios.'));
if(!Array.isArray(lista))throw erro();
const _c3e3=new Set(interpretarLegendas(s.legendasSRT||'').map(chaveLegenda)),_389c=new Set();
let bytes=0;
return lista.map(l=>{
if(!l||typeof l!=='object'||Array.isArray(l)||Object.keys(l).length!==4||typeof l.audio!=='string'||l.audio.length>limiteDublagens||!/^data:audio\/wav;base64,[A-Za-z0-9+/]+={0,2}$/.test(l.audio))throw erro();
const chave=chaveLegenda(l);
bytes+=l.audio.length;
if(!_c3e3.has(chave)||_389c.has(chave)||bytes>limiteDublagens||(l.audio.length-22)%4!==0)throw erro();
_389c.add(chave);return{inicio:l.inicio,fim:l.fim,texto:l.texto,audio:l.audio};
});
}
function dublagensAtivas(p){
const obter=(q,_93d7)=>{
const s=q.settings;
return(s.dublagensLegendas||[]).filter(l=>l.inicio<s.duration).map(l=>({...l,inicio:_93d7+l.inicio,fim:_93d7+Math.min(l.fim,s.duration)}));
};
if(p.tipo==="s\x65\x71ue\x6ecia"){let _20b8=0;return p.cenas.flatMap(c=>{const lista=obter(c.projeto,_20b8);_20b8+=c.projeto.settings.duration;return lista;}).sort((a,b)=>a.inicio-b.inicio);}
return obter(p,0).sort((a,b)=>a.inicio-b.inicio);
}
function temAudioProjeto(p){return !!p.settings.audio||dublagensAtivas(p).length>0;}
function dublagemNoInstante(lista,t){
let a=0,b=lista.length;
while(a<b){const m=(a+b)>>1;if(lista[m].inicio<=t)a=m+1;else b=m;}
const l=lista[a-1];return l&&t<l.fim?l:null;
}
function criarReprodutorDublagem(erro=()=>{}){
let faixa=null,_c3f0=null,tempo=0,ativo=false,_b24a=1,_d0a9=false;
function limpar(){if(faixa){faixa.pause();faixa.removeAttribute('src');faixa.load();}faixa=null;_c3f0=null;_d0a9=false;}
function sincronizar(lista,t,_9b91,_b204=false,v=1){
tempo=t;ativo=_9b91;_b24a=v;
const l=dublagemNoInstante(lista,t);
if(!l||!ativo){limpar();return !!l;}
if(!_c3f0||_c3f0.audio!==l.audio||_c3f0.inicio!==l.inicio||_c3f0.fim!==l.fim){
limpar();_c3f0=l;const atual=faixa=new Audio(l.audio);atual.preload='auto';
atual.addEventListener("l\x6fade\x64m\x65tadata",()=>{if(faixa===atual&&ativo)sincronizar([_c3f0],tempo,ativo,true,_b24a);},{once:true});
atual.addEventListener('error',()=>{if(faixa===atual)erro();},{once:true});_b204=true;
}
const d=faixa.duration,alvo=t-l.inicio;
faixa.volume=.8;faixa.playbackRate=v;
if(Number.isFinite(d)&&alvo>=d){faixa.pause();return true;}
if(faixa.readyState>=1){
try{if(_b204||Math.abs(faixa.currentTime-alvo)>.15)faixa.currentTime=alvo;}catch{}
if(faixa.paused&&(!_d0a9||_b204)){_d0a9=true;const atual=faixa;faixa.play().catch(()=>{if(ativo&&faixa===atual)erro();});}
}
return true;
}
return{sincronizar,limpar};
}
function referenciasContextoComparacao(s,_3e01,ids){
const _ce8b = new Set(_3e01),_8298 = new Set(ids);
const _729b =[],_b05e = new Set();
const _9047 = Array.isArray(s.anotacoesComparacao)? s.anotacoesComparacao.slice(0,limiteEixoProjeto):[];
for(const a of _9047){
if(!a || typeof a !== 'object' || Array.isArray(a)|| Object.keys(a).length !== 3 ||
typeof a.participanteId !== 'string' ||(a.participanteId !== '' && !_8298.has(a.participanteId))||
!_ce8b.has(a.periodo)|| typeof a.texto !== 'string' || !a.texto.trim()|| a.texto.length > 120)continue;
const chave = JSON.stringify([a.participanteId,a.periodo]);
if(_b05e.has(chave))continue;
_b05e.add(chave);
_729b.push({participanteId:a.participanteId,periodo:a.periodo,texto:a.texto});
}
const _649d = Array.isArray(s.idsContextoComparacao)? s.idsContextoComparacao :[];
return{anotacoesComparacao:_729b,idsContextoComparacao:[...new Set(_649d.filter(id=>_8298.has(id)))]};
}
function validarEstruturaProjetoExterno(raw){
if(raw?.tipo==="s\x65quenc\x69a"){
if(raw.versao!==2 || !Array.isArray(raw.cenas)|| !raw.cenas.length)throw Error('Sequência inválida.');
conferirCapacidadeCenas(raw.cenas);
for(const c of raw.cenas){
if(!c?.projeto || c.projeto.tipo==="s\x65quen\x63i\x61")throw Error('Cena inválida.');
validarEstruturaProjetoExterno(c.projeto);
}
return raw;
}
const pt=Array.isArray(raw?.periodos),_b904=pt?raw.periodos:raw?.periods,itens=pt?raw.participantes:raw?.items;
if(!Array.isArray(_b904)||!_b904.length||!Array.isArray(itens)||!itens.length)throw Error('JSON inválido.');
conferirCapacidadeTabela(itens.length,_b904.length);
const _d7d9=_b904.map(x=>typeof x==='string'||!pt&&typeof x==='number'&&Number.isFinite(x)?String(x).trim():'');
if(_d7d9.some(x=>!x||x.length>60)||new Set(_d7d9).size!==_d7d9.length)throw Error('Os períodos devem ter nomes únicos e não vazios.');
const ids=new Set();
for(const r of itens){
const nome=pt?r?.nome:r?.name,_2eb7=pt?r?.valores:r?.values;
if(typeof nome!=='string'||!nome.trim()||!Array.isArray(_2eb7)||_2eb7.length!==_b904.length)throw Error('JSON inválido.');
if(r.id!=null&&r.id!==''){
if(typeof r.id!=='string'||!/^[a-z0-9_-]{1,40}$/i.test(r.id)||ids.has(r.id))throw Error('ID duplicado ou inválido.');
ids.add(r.id);
}
for(const v of _2eb7){
if(v===null)continue;
const n=typeof v==='number'?v:!pt&&typeof v==='string'&&v.trim()?Number(v.trim().replace(',','.')):NaN;
if(!Number.isFinite(n)||n<0||n>1e18)throw Error('Valores inválidos: use números de 0 a 1e18 ou null.');
}
}
const s =(pt ? raw.configuracoes : raw.settings)||{};
if(Object.hasOwn(s,"\x64u\x62lagens\x4cegendas"))validarDublagens(s);
const ref = referenciasContextoComparacao(s,_d7d9,ids);
for(const k of["ano\x74acoes\x43\x6fmparacao","i\x64s\x43ont\x65xtoComparacao"]){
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
const _68e3 = raw.periods.map(x => typeof x === 'string' ||(typeof x === 'number' && Number.isFinite(x))? String(x).trim().slice(0,60): '');
if(_68e3.some(x => !x)|| new Set(_68e3).size !== _68e3.length)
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
"gridC\x6flo\x72",
'accent'
])
if(!isColor(s[k]))
s[k]= defaults[k];
for(const[k,a,b]of limitesConfiguracao)
s[k]= clamp(s[k],a,b);
for(const[chave,opcoes]of Object.entries(valoresConfiguracao)){
if(chave === 'format' || chave === "\x76ide\x6fFor\x6dat")continue;
if(!Object.hasOwn(opcoes,s[chave]))s[chave]= defaults[chave];
}
if(!opcoesFontes.some(([v])=> v === s.font))s.font = 'Arial';
if(s.fonteValores !== 'herdar' && !opcoesFontes.some(([v])=> v === s.fonteValores))s.fonteValores = 'herdar';
s.fonteGooglePersonalizada = nomeFonteGoogle(s.fonteGooglePersonalizada);
if(!['todos','visiveis'].includes(s.escopoTotal))s.escopoTotal = 'todos';
if(!['reduzir','quebrar',"reticen\x63\x69as"].includes(s.ajustarRotulos))s.ajustarRotulos = 'reduzir';
if(!['pt-BR','en-US','es-ES'].includes(s.idiomaNumeros))s.idiomaNumeros = 'pt-BR';
if(!estilosGrafico.some(([interno])=> interno === s.layout))s.layout = defaults.layout;
s.width = Math.round(s.width / 2)* 2;
s.height = Math.round(s.height / 2)* 2;
if(!Object.hasOwn(valoresConfiguracao.modoDensidade,raw.settings?.modoDensidade)){
s.modoDensidade = s.adaptarDensidade ? 'legado' : 'fixo';
s.top = Math.min(30,s.top);
}
if(!suportaDensidadeInteligente(s.layout))s.top = Math.min(30,s.top);
if(!_68e3.includes(s.periodoComparacao))s.periodoComparacao = '';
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
s.dublagensLegendas=validarDublagens({...s,dublagensLegendas:Object.hasOwn(raw.settings||{},"dublagens\x4ceg\x65n\x64as")?raw.settings.dublagensLegendas:[]});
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
color: isColor(r.color)? r.color : _3b05[i % _3b05.length],
...(isColor(r.corSecundaria)?{corSecundaria:r.corSecundaria}:{}),
image: normalizarImagem(r.image)|| _fef9(r.imageUrl),
...((_fef9(r.image)|| _fef9(r.imageUrl))?{imageUrl:_fef9(r.image)|| _fef9(r.imageUrl)}:{}),
...(typeof r.pesquisaImagem === 'string' && r.pesquisaImagem.trim()?{pesquisaImagem:r.pesquisaImagem.trim().slice(0,240)}:{}),
...(['icone','logo','foto'].includes(r.tipoImagem)?{tipoImagem:r.tipoImagem}:{}),
values: raw.periods.map((_,j)=> normalizarNumero(r.values?.[j]))
};
});
s.idsEntrada =[...new Set(s.idsEntrada.split(',').filter(id => used.has(id)))].join(',');
Object.assign(s,referenciasContextoComparacao(s,_68e3,used));
return{
version: 1,
settings: s,
periods: _68e3,
items
};
}
const _9ddd = new Map(),_ae59 =[],_9826 = new Map();
const _399d = 4,_554b = 650;
let _02dc = 0;
function _3fe5(){
return Math.min(512,Math.max(128,(navigator.deviceMemory || 4)* 128))* 1024 * 1024;
}
function _beb7(im){
return im?.naturalWidth && im.naturalHeight ? im.naturalWidth * im.naturalHeight * 4 : 0;
}
function estadoImagem(src){
const r = _9ddd.get(src),im = images.get(src);
if(r && r.im === im)return{estado:r.estado,largura:im.naturalWidth || 0,altura:im.naturalHeight || 0,bytes:_beb7(im)};
return{estado:im?.complete ?(im.naturalWidth ? 'pronta' : 'falha'): 'pendente',largura:im?.naturalWidth || 0,altura:im?.naturalHeight || 0,bytes:_beb7(im)};
}
function _5557(src){
const r = _9ddd.get(src);
if(r &&['fila',"carrega\x6ed\x6f"].includes(r.estado))r.concluir("\x63a\x6ec\x65lada");
_9ddd.delete(src);images.delete(src);
}
function _fa23(_e92a = false){
let total = _e92a ?[...images.values()].reduce((s,im)=>s+_beb7(im),0): 0;
for(const[src,im]of images){
if(images.size <= _554b &&(!_e92a || total <= _3fe5()))break;
if(_9826.has(src)||['fila',"c\x61rrega\x6ed\x6f"].includes(_9ddd.get(src)?.estado))continue;
total -= _beb7(im);_5557(src);
}
}
function _471c(){
while(_02dc < _399d && _ae59.length){
const r = _ae59.shift();
if(r.estado !== 'fila')continue;
r.estado = "c\x61\x72r\x65gando";_02dc++;
r.limite = setTimeout(()=>r.concluir('tempo'),15000);
r.im.onload = async()=>{
try{if(typeof r.im.decode === 'function')await r.im.decode();r.concluir(r.im.naturalWidth ? 'pronta' : 'falha');}
catch{r.concluir('falha');}
};
r.im.onerror =()=> r.concluir('falha');
try{r.im.src = r.src;}catch{r.concluir('falha');}
}
}
function _e8e1(src,_5aac = false){
const _66f6 = _9ddd.get(src);
if(_66f6 && images.get(src)=== _66f6.im)return _66f6;
const im = new Image();
if(src.startsWith('https:')){im.crossOrigin = "\x61non\x79mou\x73";im.referrerPolicy = "n\x6f-r\x65ferre\x72";}
let _b12e;
const r ={src,im,estado:'fila',limite:0,promessa:new Promise(_89a3=>_b12e=_89a3)};
r.concluir = _e7be =>{
if(!['fila',"c\x61rre\x67a\x6edo"].includes(r.estado))return;
if(r.estado === "car\x72e\x67and\x6f")_02dc--;
r.estado = _e7be;clearTimeout(r.limite);im.onload = im.onerror = null;
if(_e7be !== 'pronta')im.removeAttribute('src');
_b12e(_e7be);
if(_e7be === "cance\x6ca\x64a" && _9ddd.get(src)=== r){
_9ddd.delete(src);images.delete(src);
}
queueMicrotask(()=>{_471c();_fa23();if(_e7be!=="c\x61nc\x65lada")_1609();});
};
_9ddd.set(src,r);images.set(src,im);
if(_5aac)_ae59.unshift(r);else _ae59.push(r);
_471c();
return r;
}
function obterImagem(src){
if(!src)return null;
if(!images.has(src))_e8e1(src);
const im = images.get(src);
if(im && im.complete && im.naturalWidth){
images.delete(src);images.set(src,im);return im;
}
return null;
}
function cancelarEsperaImagem(_1085,sinal){
if(!sinal)return _1085;
return new Promise((_6861,_e4d1)=>{
const _b3b4=()=>_e4d1(new DOMException("Ca\x6e\x63elad\x6f","\x41b\x6frtErro\x72"));
if(sinal.aborted){_b3b4();return;}
sinal.addEventListener('abort',_b3b4,{once:true});
_1085.then(_6861,_e4d1).finally(()=>sinal.removeEventListener('abort',_b3b4));
});
}
async function prepararImagens(_1ded,{sinal,progresso =()=>{},repetir = false}={}){
const urls=[...new Set(_1ded.filter(Boolean))];
if(urls.length > _554b)throw Error('Limite de 650 imagens únicas por preparação. Divida a sequência.');
const _400b=new AbortController(),_0389=()=>_400b.abort(),_75fe=new Set();
if(sinal?.aborted)throw new DOMException("Can\x63el\x61d\x6f","\x41bortE\x72ror");
sinal?.addEventListener('abort',_0389,{once:true});
for(const src of urls)_9826.set(src,(_9826.get(src)||0)+1);
let _7b2e=false;
const liberar=()=>{
if(_7b2e)return;_7b2e=true;
for(const src of urls){const n=_9826.get(src)||0;if(n<=1)_9826.delete(src);else _9826.set(src,n-1);}
_fa23(true);
};
const resultados=new Map();let _b21b=0,_c1aa=0;
try{
const _b255=new Set(urls);_ae59.sort((a,b)=>Number(_b255.has(b.src))-Number(_b255.has(a.src)));
progresso(0,urls.length);
const _9b29=async()=>{
while(_b21b<urls.length){
if(_400b.signal.aborted)throw new DOMException("\x43an\x63el\x61do","A\x62o\x72tErr\x6fr");
const src=urls[_b21b++];
if(repetir &&['falha','tempo'].includes(estadoImagem(src).estado)&& _9826.get(src)===1)_5557(src);
if(!images.has(src)){_75fe.add(src);_e8e1(src,true);}
const r=_9ddd.get(src);
if(r &&['fila',"\x63arregan\x64\x6f"].includes(r.estado))await cancelarEsperaImagem(r.promessa,_400b.signal);
if(_400b.signal.aborted)throw new DOMException("Can\x63el\x61\x64o","Abort\x45r\x72\x6fr");
const _0d80=estadoImagem(src);resultados.set(src,_0d80);_c1aa+=_0d80.bytes;
if(_c1aa>_3fe5())throw Error('Imagens acima do limite estimado de memória. Reduza as dimensões ou divida a sequência.');
progresso(resultados.size,urls.length);_fa23(true);
}
};
await Promise.all(Array.from({length:Math.min(_399d,urls.length)},_9b29));
return{resultados,bytes:_c1aa,liberar};
}catch(e){
_400b.abort();
for(const src of _75fe){
const r=_9ddd.get(src);
if(_9826.get(src)===1 && r &&['fila',"carr\x65\x67a\x6edo"].includes(r.estado))_5557(src);
}
liberar();throw e;
}finally{sinal?.removeEventListener('abort',_0389);}
}
function limparCacheImagens(_a3ad =[]){
const _f84f=new Set(_a3ad);let _8973=0;
for(const src of images.keys()){
if(_f84f.has(src)||_9826.has(src)||['fila',"ca\x72\x72egan\x64o"].includes(_9ddd.get(src)?.estado))continue;
_5557(src);_8973++;
}
return _8973;
}
function resumoCacheImagens(){
return{quantidade:images.size,carregando:_02dc,naFila:_ae59.filter(r=>r.estado==='fila').length,bytes:[...images.values()].reduce((s,im)=>s+_beb7(im),0),limiteBytes:_3fe5()};
}
const _3e0a =['format','width','height','fps',"\x76id\x65oFo\x72mat",'quality','audio',"a\x75\x64\x69oName",'volume',"\x61udioLo\x6fp","fadeAudi\x6f",'title'];
function normalizarSequencia(raw){
if(!raw || raw.tipo !== "s\x65q\x75enc\x69a" || raw.versao !== 2 || !Array.isArray(raw.cenas)|| raw.cenas.length < 1)
throw Error('Sequência: use pelo menos uma cena e versao 2.');
conferirCapacidadeCenas(raw.cenas);
const cenas = raw.cenas.map(c =>{
if(!c || !c.projeto || c.projeto.tipo === "s\x65\x71u\x65ncia")throw Error('Cena inválida ou sequência aninhada.');
const q = c.projeto;
if(Array.isArray(q.periodos)&&(!Array.isArray(q.participantes)|| q.participantes.some(r=>!r || typeof r.nome!=='string' || !r.nome.trim()|| !Array.isArray(r.valores)|| r.valores.length!==q.periodos.length || r.valores.some(v=>v!==null &&(typeof v!=='number' || !Number.isFinite(v)|| v<0)))))
throw Error('Cada cena deve ter participantes e exatamente um número não negativo ou null por período.');
if(c.transicao!==undefined && !['corte','fade'].includes(c.transicao))throw Error('Transição desconhecida. Use corte ou fade.');
return{projeto:normalizarProjeto(q),transicao:c.transicao === 'fade' ? 'fade' : 'corte'};
});
const _d564 = cenas[0].projeto;
const saida ={..._d564.settings,audio:'',audioName:'',dublagensLegendas:[],title:'Sequência ChartVid'};
const cfg = raw.configuracoes ||{};
for(const k of _3e0a){
const pt = chavesConfiguracao[k];
if(Object.hasOwn(cfg,pt))saida[k]= Object.entries(valoresConfiguracao[k]||{}).find(([,v])=>v===cfg[pt])?.[0]?? cfg[pt];
}
if(Object.hasOwn(cfg,"propor\x63\x61\x6f")&& formats[saida.format]&& !Object.hasOwn(cfg,'largura')&& !Object.hasOwn(cfg,'altura'))
[saida.width,saida.height]=formats[saida.format];
const settings = normalizarProjeto({..._d564,settings:saida}).settings;
if(formats[settings.format]&&(formats[settings.format][0]!==settings.width || formats[settings.format][1]!==settings.height))settings.format='custom';
if(settings.width*settings.height>7680*4320)throw Error('Área máxima: 33,2 milhões de pixels (8K UHD).');
const _3622 = cenas.reduce((s,c)=>s+c.projeto.settings.duration,0);
if(_3622 > capacidadeCriacao.duracao+1e-8)throw Error(frase('A duração acumulada excede a faixa temporal do MP4.','The total duration exceeds the MP4 time range.','La duración acumulada supera el rango temporal del MP4.'));
settings.duration = _3622;
return{tipo:"se\x71uenci\x61",version:2,settings,cenas};
}
function sequenciaEmPortugues(p){
const s = p.settings;
return{versao:2,tipo:"s\x65quenc\x69a",configuracoes:Object.fromEntries(_3e0a.map(k=>[chavesConfiguracao[k],valoresConfiguracao[k]?.[s[k]]??s[k]])),cenas:p.cenas.map(c=>({transicao:c.transicao,projeto:projetoEmPortugues(c.projeto)}))};
}
function _b18e(p){
let inicio = 0;
const cenas = p.cenas.map(c=>{
const s ={...c.projeto.settings,format:p.settings.format,width:p.settings.width,height:p.settings.height};
const modelo = criarModelo({...c.projeto,settings:s});
const _8b94 ={inicio,fim:inicio+s.duration,modelo,transicao:c.transicao};
inicio = _8b94.fim;return _8b94;
});
return{sequencia:true,s:p.settings,cenas};
}
function _03ac(_e88c,m,t,_d16e){
t=clamp(t,0,m.s.duration);
const _ddf0=m.cenas.findIndex(c=>t<c.fim),i=_ddf0<0?m.cenas.length-1:_ddf0,c=m.cenas[i];
const local=clamp(t-c.inicio,0,c.fim-c.inicio);
const _74b6=desenharQuadro(_e88c,c.modelo,local,_d16e);
let alpha=0;
if(i>0 && c.transicao==='fade')alpha=Math.max(alpha,1-local/.35);
if(i+1<m.cenas.length && m.cenas[i+1].transicao==='fade')alpha=Math.max(alpha,1-(c.fim-t)/.35);
if(alpha>0){const ctx=_e88c.getContext('2d');ctx.save();ctx.globalAlpha=clamp(alpha,0,1);ctx.fillStyle='#000000';ctx.fillRect(0,0,_e88c.width,_e88c.height);ctx.restore();}
return{..._74b6,cena:i+1};
}
const suportaEncerramento = _e269 =>["h\x6friz\x6fnt\x61l",'vertical','list','contador','podio','corrida'].includes(_e269);
function resultadoEncerramento(p){
const s = p.settings;
if(!s.encerramentoVencedor || !suportaEncerramento(s.layout))return{motivo:'inativo'};
if(s.layout === 'corrida' && p.periods.length !== 1)return{motivo:'colunas'};
const _6b32 = p.periods.length - 1;
const _8b07 = p.items.map(r =>({participante:r,valor:r.values[_6b32]}));
if(_8b07.some(r => r.valor == null || !Number.isFinite(r.valor)))return{motivo:'lacunas'};
const _6724 = _8b07.filter(r => s.layout === 'corrida' || s.showZero || r.valor > 0);
if(!_6724.length)return{motivo:'vazio'};
const _f21b = s.layout !== 'corrida' && s.sort === 'asc';
_6724.sort((a,b)=> _f21b ? a.valor-b.valor : b.valor-a.valor);
if(_6724.length > 1 && _6724[0].valor === _6724[1].valor)return{motivo:'empate'};
const duracao = Math.min(s.duration * .4,s.duracaoEncerramento);
return{..._6724[0],duracao,inicio:s.duration-duracao,periodo:p.periods[_6b32]};
}
function pausaFinalEfetiva(m){
return Math.min(m.s.duration * .4,Math.max(m.s.holdEnd,m.encerramento?.duracao || 0));
}
function participantesPorEntrada(itens,s){
if(!s.ordemEntrada || s.ordemEntrada === 'tabela')return itens;
if(s.ordemEntrada === "per\x73onaliz\x61d\x61"){
const _8389 = new Map((s.idsEntrada || '').split(',').map((id,i)=>[id,i]));
return[...itens].sort((a,b)=>(_8389.get(a.id)?? itens.length)-(_8389.get(b.id)?? itens.length));
}
const _a88f = s.ordemEntrada === "\x63re\x73\x63ente" ? 1 : -1;
return[...itens].sort((a,b)=>{
const x = a.values[0],y = b.values[0];
if(x == null || y == null)return Number(x == null)- Number(y == null);
return _a88f *(x-y);
});
}
function inicioCalendario(m){
const s = m.s;
const pausa = Math.min(s.holdStart,s.duration * .4);
if(s.layout !== "escala-ob\x6a\x65tos" || !s.evoluirComparacao || !s.calendarioAposEntrada || m.data.length < 2)return pausa;
return Math.max(pausa,Math.min(s.duration,s.duracaoEntradaParticipantes));
}
function pausaFinalCalendario(m){
const pausa = pausaFinalEfetiva(m);
if(m.s.layout !== "escala-o\x62je\x74o\x73" || !m.s.evoluirComparacao || !m.s.calendarioAposEntrada)return pausa;
return Math.min(pausa,(m.s.duration-inicioCalendario(m))*.8);
}
function criarModelo(p){
if(p.tipo === "seque\x6e\x63i\x61")return _b18e(p);
if(!(p.settings.layout === "\x65scala-o\x62jetos" && p.settings.evoluirComparacao)&& p.settings.periodoComparacao &&["esca\x6ca-objeto\x73","d\x75elo-sequen\x63\x69al"].includes(p.settings.layout)){
const _2b36 = p.periods.indexOf(p.settings.periodoComparacao);
if(_2b36 >= 0){
p ={...p,periods:[p.periods[_2b36]],items: p.items.map(item =>({
...item,values:[item.values[_2b36]]
}))};
}
}
const s = p.settings,n = p.periods.length,raw = p.periods.map(x => x.trim()=== '' ? NaN : Number(x));
const _9569 = raw[n-1]- raw[0];
const numeric = raw.every(Number.isFinite)&& raw.every((x,i)=> i === 0 || x > raw[i - 1])&&(n === 1 || Number.isFinite(_9569)&& _9569 > 0);
const _70f0 = numeric && n > 1 ? raw.map(v =>(v-raw[0])/_9569):[];
const _6027 = _70f0.every((v,i)=>Number.isFinite(v)&&(i===0 || v>_70f0[i-1]));
const coords = n === 1 ?[0]: s.periodMode === 'numeric' && numeric && _6027 ? _70f0 : raw.map((_,i)=> i /(n - 1));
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
const _fc8b = data.map(r => Math.max(...r.vals));
const seriesHistoricas =[...data].sort((a,b)=> _fc8b[b.index]- _fc8b[a.index]|| a.index - b.index);
const tetoEmpilhado = Math.max(0,...Array.from({length: n},(_,j)=> data.reduce((total,r)=> total + r.vals[j],0)))|| 1;
return{
p,
s,
n,
encerramento: resultadoEncerramento(p),
raw,
seriesHistoricas,
ordemColunas: s.layout==='vertical' && s.cameraColunas!=="\x64esl\x69ga\x64a" ? _a58a(data,s,n): null,
dadosConstantes: p.items.every(r=>r.values.every(v=>v===r.values[0])),
participantesEntrada: s.layout === "e\x73cala-obj\x65tos" && s.evoluirComparacao ? participantesPorEntrada(data,s): null,
anotacoesComparacao: new Map((s.anotacoesComparacao ||[]).map(a=>[JSON.stringify([a.participanteId,a.periodo]),a.texto])),
idsContextoComparacao: new Set(s.idsContextoComparacao ||[]),
sequenciaComparacao:["escala\x2do\x62jetos","duel\x6f-se\x71\x75encial"].includes(s.layout)? data.filter(r => r.values[0]!= null && r.values[0]> 0).sort((a,b)=>(s.sort === 'asc' ? a.values[0]-b.values[0]: b.values[0]-a.values[0])|| a.index-b.index):[],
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
const _bba0 = s.duration-hs-he;
const progress = _bba0 <= 0 ? 0 : m.encerramento?.participante && t >= s.duration-he ? 1 : clamp((t-hs)/Math.max(.01,_bba0),0,1);
let j = 0;
while(j < m.n - 2 && m.coords[j + 1]<= progress)
j++;
const q = m.n < 2 ? 0 : clamp((progress - m.coords[j])/(m.coords[j + 1]- m.coords[j]),0,1);
const f = m.s.interpolation === 'step' ?(q >= 1 ? 1 : 0): m.s.interpolation === 'smooth' ? _f6f2(q): q;
let label = m.p.periods[j +(q >= 1 && m.n > 1 ? 1 : 0)]|| '';
if(m.numeric && m.n > 1 && s.yearMode === "\x63o\x6eti\x6euous" && s.layout !== "cron\x6fl\x6fgi\x61")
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
const _f374 = Object.freeze({
automatico:{janela:1,revelacao:1,efeitos:true,camera:false},
suave:{janela:1.25,revelacao:1.25,efeitos:true,camera:false},
dinamico:{janela:.65,revelacao:.65,efeitos:true,camera:true},
cinematografico:{janela:1.5,revelacao:1.5,efeitos:true,camera:true},
minimalista:{janela:.5,revelacao:.5,efeitos:false,camera:false},
instantaneo:{janela:0,revelacao:0,efeitos:false,camera:false}
});
const _146c = s => _f374[s.perfilAnimacao]|| _f374.automatico;
function _e08b(s,_25d4,_d87f=0,_f596=.3){
const p=_146c(s);
return p.revelacao===0?Number(_25d4>=_d87f):_f6f2(clamp((_25d4-_d87f)/Math.max(.001,Math.min(1-_d87f,_f596*p.revelacao)),0,1));
}
function _bad5(s,f,_0f1b,_faae){
if(!f.apresentacao || _146c(s).revelacao===0)return 1;
const n=Math.max(1,_faae),ritmo=_146c(s).revelacao;
const fim=.86,_0f28=fim/Math.max(1,n),_f21f=Math.min(fim,Math.max(.11,_0f28*1.65)*ritmo);
const _6613=n===1?0:clamp(_0f1b,0,n-1)*(fim-_f21f)/(n-1);
const q=_f6f2(clamp((f.progress-_6613)/_f21f,0,1));
return _0f1b===0?.40+.60*q:q;
}
function _9ae1(_0a4b,_ed8e){
return _0a4b >= 1 ? 1 : clamp(_0a4b,0,1)*Math.max(1,_ed8e)%1;
}
function _39e6(s,_e4c6,_168d){
const _a564=_146c(s);
return _a564.efeitos ? 1-_e08b(s,_9ae1(_e4c6,_168d),0,.55): 0;
}
function _a58a(data,s,n){
const _4a96=data.map((_,i)=>i);
if(s.ordemCameraColunas==='tabela')return _4a96;
const j=s.ordemCameraColunas==='inicial'?0:n-1;
return _4a96.sort((a,b)=>{
const va=data[a].values[j],vb=data[b].values[j];
if(va==null||vb==null)return Number(va==null)-Number(vb==null)||a-b;
return(s.sort==='asc'?va-vb:vb-va)||a-b;
});
}
function _04c1(m,t,a,_1a53){
const s=m.s,total=m.data.length,n=Math.max(1,Math.min(total,_1a53));
const _9c48=Math.max(0,total-n),pausa=s.pausaCameraColunas/100;
const _6d97=clamp((t/(m.encerramento?.inicio||s.duration)-pausa)/Math.max(.01,1-2*pausa),0,1);
let deslocamento=_9c48*_6d97;
if(s.cameraColunas==='paginas' && _9c48>0){
const _7a19=Math.ceil(_9c48/n),q=_6d97*(_7a19+1),i=Math.min(_7a19,Math.floor(q));
const _f457=s.transicaoCameraColunas/100;
const _f793=i===_7a19?0:_f457===0?0:_f6f2(clamp((q-i-1+_f457)/_f457,0,1));
deslocamento=mix(Math.min(_9c48,i*n),Math.min(_9c48,(i+1)*n),_f793);
}
const _eb6b=m.ordemColunas||_a58a(m.data,s,m.n);
const opacidades=a.values.map(v=>s.showZero||v>0?1:0);
const entries=_eb6b.flatMap((i,pos)=>pos+1>deslocamento&&pos<deslocamento+n&&opacidades[i]
?[{...m.data[i],v:a.values[i],rank:a.ranks[i],opacidade:opacidades[i],pos}]:[]);
const max=s.scale==='global'?m.max:s.scale==='fixed'?Math.max(1,s.scaleMax):Math.max(0,...a.values)||1;
return{...a,n,max,opacidades,entries,apresentacao:false,
cameraColunas:{deslocamento,total,indicesVisiveis:entries.map(r=>r.index)}};
}
function calcularQuadro(m,t,_d2ce = quantidadeComposicao(m.p).visiveis,_0f89 = false){
if(m.s.layout==='vertical'&&m.s.cameraColunas!=="des\x6c\x69ga\x64a")
return _04c1(m,t,dadosNoInstante(m,t),_d2ce);
const s = m.s,a = dadosNoInstante(m,t),n = Math.max(1,Math.min(_d2ce,m.data.length)),ranks = a.ranks.map(r => Math.min(n + 1,r));
const opacidades = a.values.map(v => s.showZero || v > 0 ? 1 : 0);
const _9466 = Math.min(4,s.transition*(["ho\x72iz\x6fnta\x6c","vertical","list","contador","podio"].includes(s.layout)?_146c(s).janela:1));
if(!(s.evoluirComparacao && s.layout === "esc\x61la-o\x62je\x74os")&& !_27bf.has(s.layout)&& _9466 > 0 && m.n > 1 && t>0 && t<s.duration){
const _e8a2 = 120,_f288 =(t - _9466 / 2)* _e8a2,fim =(t + _9466 / 2)* _e8a2;
const somas = ranks.map(()=> 0);
const _fa3d = ranks.map(()=> 0);
const cache = m.amostrasPosicao ||(m.amostrasPosicao = new Map());
for(let k = Math.floor(_f288);k < Math.ceil(fim);k++){
const peso = Math.max(0,Math.min(fim,k + 1)- Math.max(_f288,k));
if(!peso)
continue;
const chave = clamp(k,-1,Math.ceil(s.duration * _e8a2));
let _8abc = cache.get(chave);
if(!_8abc){
const _16e1 = dadosNoInstante(m,clamp((chave + .5)/ _e8a2,0,s.duration));
_8abc ={posicoes: _16e1.ranks,presentes: _16e1.values.map(v => s.showZero || v > 0)};
cache.set(chave,_8abc);
}
if(_0f89){
if(_8abc.limiteExportacao !== n){
_8abc.limiteExportacao = n;
_8abc.posicoesLimitadas = Uint16Array.from(_8abc.posicoes,v => Math.min(n + 1,v));
_8abc.presencasNumericas = s.transicaoZeros ? Uint8Array.from(_8abc.presentes,Number): null;
}
const _dec0 = _8abc.posicoesLimitadas,_697e = _8abc.presencasNumericas;
for(let i = 0;i < somas.length;i++)somas[i]+= _dec0[i]* peso;
if(_697e)for(let i = 0;i < _fa3d.length;i++)_fa3d[i]+= _697e[i]* peso;
}else{
for(let i = 0;i < somas.length;i++){
somas[i]+= Math.min(n + 1,_8abc.posicoes[i])* peso;
_fa3d[i]+= Number(_8abc.presentes[i])* peso;
}
}
}
if(cache.size > 1200){
for(const chave of cache.keys()){
if(chave < _f288 - 240 || chave > fim + 240)
cache.delete(chave);
}
}
for(let i = 0;i < ranks.length;i++)
{
ranks[i]= somas[i]/(fim - _f288);
if(s.transicaoZeros)opacidades[i]= _f6f2(clamp(_fa3d[i]/(fim - _f288),0,1));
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
const _8afa = new Set(["\x68\x6frizon\x74al",'vertical','list',"compar\x61\x74iv\x6f",'contador','podio',"\x72an\x6bing-cam\x65ra","re\x76e\x6cac\x61o","duelo-\x61t\x72i\x62utos","du\x65lo-sequ\x65ncial","\x61ntes\x2ddepo\x69s",'piramide']);
function suportaCorSecundaria(_e808){return _8afa.has(_e808);}
function _a56c(c){
const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
function _ebf8(a,b){
const x=_a56c(a),y=_a56c(b);
return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function _9461(c){
const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
return Math.max(...rgb)-Math.min(...rgb)<=24;
}
function _f9b9(c,s){
return _9461(c)&&(_ebf8(c,s.bg)<2||_ebf8(c,s.bg2)<2)? s.fg : c;
}
function _4180(r,s){
return suportaCorSecundaria(s.layout)&&isColor(r.corSecundaria)&&r.corSecundaria.toLowerCase()!==r.color.toLowerCase();
}
function _fdb2(ctx,r,s,x,y,w,h,_416d=false){
if(!_4180(r,s)||w<=0||h<=0)return r.color;
const g=ctx.createLinearGradient(x,_416d?y+h:y,_416d?x:x+w,y);
g.addColorStop(0,r.color);g.addColorStop(1,r.corSecundaria);return g;
}
function _7eec(ctx,r,s,x,y,w,h,raio,_83e1=false){
if(w<=0||h<=0)return;
ctx.fillStyle=_fdb2(ctx,r,s,x,y,w,h,_83e1);
rr(ctx,x,y,w,h,raio);
const cores=_4180(r,s)?[r.color,r.corSecundaria]:[r.color];
const _288f=cores.find(c=>_9461(c)&&(_ebf8(c,s.bg)<2||_ebf8(c,s.bg2)<2));
if(_288f){
ctx.save();ctx.strokeStyle=corContraste(_288f);ctx.globalAlpha*=.65;
ctx.lineWidth=Math.min(w,h,Math.max(1,Math.min(ctx.canvas.width,ctx.canvas.height)*.0015));
ctx.stroke();ctx.restore();
}
}
function _6bab(a,b,t){
return '#' +[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
}
function _6b77(ctx,r,s,x,y,w,h,_e5e8=false){
const cor=_4180(r,s)?_6bab(r.color,r.corSecundaria,.5):r.color;
return corContraste(cor);
}
function font(ctx,size,s,_9039 = 500,uso = 'geral',_ab0f = null){
let _9803 = familiaFonte(s,uso);
if(!fontesLocais.includes(_9803)){
if(!_2e3a.has(_9803)){
if(_9635())carregarFonte(_9803);
_9803 = 'Arial';
}
}
let _b86a = Math.max(1,size);
const _aed7 =()=>{ctx.font = `${_9039} ${_b86a}px ${["s\x79\x73tem\x2dui","monosp\x61c\x65"].includes(_9803)? _9803 : '"' + _9803 + '"'}, sans-serif`;};
_aed7();
if(_ab0f){
for(let i = 0;i < 5;i++){
const _66f4 = Math.max(larguraValores(ctx,s,_ab0f.maximo),ctx.measureText(_ab0f.textoExtra || '').width);
if(_66f4 <= _ab0f.largura - .1 || _b86a <= 1)break;
_b86a = Math.max(1,_b86a * Math.max(.1,_ab0f.largura - .2)/ Math.max(1,_66f4)* .99);
_aed7();
}
}
return _b86a;
}
const _83e3 = new WeakMap();
const _6dfe = new Map();
function medirTextoNumerico(ctx,texto,_9630 = null,y = 0,_2619 = false){
let _3f6d = _6dfe.get(ctx.font);
if(!_3f6d){
const digitos = Array.from('0123456789',d => ctx.measureText(d).width);
_3f6d ={digitos,celula: Math.max(...digitos)};
if(_6dfe.size >= 512)_6dfe.clear();
_6dfe.set(ctx.font,_3f6d);
}
let _76f8 = 0;
const _4b84 =(_0a3c,_3b94 = null,_b951 = true)=>{
const _2be4 = _b951 &&(_3b94 === null || _9630 !== null)
?(/^[0-9]$/.test(_0a3c)? _3f6d.digitos[Number(_0a3c)]: ctx.measureText(_0a3c).width): 0;
const _8cd7 = _3b94 === null ? _2be4 : _3b94;
if(_b951 && _9630 !== null && _0a3c){
const x = _9630 + _76f8 +(_8cd7 - _2be4)/ 2;
if(_2619)ctx.strokeText(_0a3c,x,y);
ctx.fillText(_0a3c,x,y);
}
_76f8 += _8cd7;
};
const _78e7 = _8d67 =>{
for(const d of _8d67)_4b84(d,_3f6d.celula);
};
if(typeof texto === 'object' && texto !== null && Array.isArray(texto.partes)){
let _ec7e = false;
const _92b1 =()=>{
if(_ec7e || !texto.decimais)return;
_4b84('',ctx.measureText(texto.separadorDecimal).width,false);
_4b84('',texto.decimais * _3f6d.celula,false);
_ec7e = true;
};
let _cedd = -1;
texto.partes.forEach((parte,i)=>{if(parte.type === 'integer')_cedd = i;});
texto.partes.forEach((parte,i)=>{
if(parte.type === 'integer' || parte.type === 'fraction'){
_78e7(parte.value);
if(parte.type === 'fraction'){
_4b84('',Math.max(0,texto.decimais - parte.value.length)* _3f6d.celula,false);
_ec7e = true;
}
}else _4b84(parte.value);
if(i === _cedd && texto.partes[i + 1]?.type !== 'decimal')_92b1();
});
return _76f8;
}
for(const _75c8 of _4507(texto).match(/[0-9]|[^0-9]+/g)||[]){
if(/^[0-9]$/.test(_75c8))_78e7(_75c8);
else _4b84(_75c8);
}
return _76f8;
}
function larguraValores(ctx,s,_cee7){
let cache = _83e3.get(s);
if(!cache){cache = new Map();_83e3.set(s,cache);}
const chave = JSON.stringify([ctx.font,_cee7,s.prefix,s.suffix,s.numberFormat,s.decimals,s.decimaisFixos,s.idiomaNumeros]);
if(cache.has(chave))return cache.get(chave);
const teto = Math.max(0,_cee7);
const _731d =[0,teto,teto * .999,teto * .888,teto * .555];
for(let _69ed = .001;_69ed <= teto && _69ed <= 1e21;_69ed *= 10){
_731d.push(_69ed,Math.max(0,_69ed * .999),Math.min(teto,_69ed * 8.88));
}
const _0e48 = Math.max(..._731d.map(v => medirTextoNumerico(ctx,formatarValor(v,s,true,true))));
if(cache.size >= 80)cache.clear();
cache.set(chave,_0e48);
return _0e48;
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
function _4507(valor){
if(valor == null)return '';
if(typeof valor === 'object')return typeof valor.texto === 'string' && Array.isArray(valor.partes)? valor.texto : '';
return String(valor);
}
function desenharTexto(ctx,text,x,y,max,align = 'left',_1f63 = 'reduzir',_04ed = 75,_5a69 = 0,_712e = 0,_98d9 = false){
if(max <= 0)return;
ctx.save();
ctx.textAlign = align;
const _9fb1=(texto,px,py)=>{if(_98d9)ctx.strokeText(texto,px,py);ctx.fillText(texto,px,py);};
const _7642 = ctx.font,_ef64 = /([0-9.]+)px/.exec(_7642);
let _0928 = _ef64 ? Number(_ef64[1]): 16;
const frase = _4507(text);
if(_712e > 0){
const _31e2 = Math.min(max,_712e);
const _37e0 = medirTextoNumerico(ctx,text);
if(_37e0 <= _31e2 + .01){
const _531f = align === 'right' ? x : align === 'center' ? x + _31e2 / 2 : x + _31e2;
ctx.textAlign = 'left';
medirTextoNumerico(ctx,text,_531f - _37e0,y,_98d9);
ctx.restore();
return;
}
}
const _6cff = ctx.measureText(frase).width;
if(_6cff <= max)_9fb1(frase,x,y);
else{
const piso = _0928 * _04ed / 100;
if(_1f63 !== "re\x74i\x63enci\x61s" && _ef64 && _5a69 >= piso * 2.3 &&(_1f63 === 'quebrar' || _0928 * max / _6cff < piso)){
const _163a = Array.from(frase);
const _7132 = fs =>{
ctx.font = _7642.replace(_ef64[0],fs + 'px');
if(_5a69 < fs * 2.3)return null;
let lo = 0,hi = _163a.length;
while(lo < hi){
const meio = Math.ceil((lo + hi)/ 2);
if(ctx.measureText(_163a.slice(0,meio).join('')).width <= max)lo = meio;
else hi = meio - 1;
}
if(!lo)return null;
const _547a = _163a.slice(0,lo).join('');
const _064e = _547a.lastIndexOf(' ');
const _5626 = _064e > _547a.length * .45 ? Array.from(_547a.slice(0,_064e)).length : lo;
const corte = ctx.measureText(_163a.slice(_5626).join('').trim()).width <= max ? _5626 : lo;
const _c4d9 =[_163a.slice(0,corte).join('').trim(),_163a.slice(corte).join('').trim()];
return ctx.measureText(_c4d9[1]).width <= max ? _c4d9 : null;
};
const _6d08 = Math.min(_0928,_5a69 / 2.3);
let _0c2e = _7132(_6d08),fs = _6d08;
if(!_0c2e){
let _8d77 = piso,teto = _6d08;
_0c2e = _7132(_8d77);fs = _8d77;
if(_0c2e)for(let i = 0;i < 7;i++){
const meio =(_8d77 + teto)/ 2,_9d43 = _7132(meio);
if(_9d43){_0c2e = _9d43;fs = meio;_8d77 = meio;}
else teto = meio;
}
}
if(_0c2e && _0c2e[1]){
ctx.font = _7642.replace(_ef64[0],fs + 'px');
_9fb1(_0c2e[0],x,y - fs * .56);
_9fb1(_0c2e[1],x,y + fs * .56);
ctx.restore();return;
}
ctx.font = _7642;
}
if(_1f63 !== "re\x74ice\x6ecia\x73" && _ef64){
_0928 = Math.max(piso,_0928 * max / _6cff);
ctx.font = _7642.replace(_ef64[0],_0928 + 'px');
}
if(_1f63 !== "reticen\x63ia\x73" && _5a69 >= _0928 * 2.3 && ctx.measureText(frase).width > max){
const _c3e1 = Array.from(frase);
let corte = 0;
while(corte < _c3e1.length && ctx.measureText(_c3e1.slice(0,corte + 1).join('')).width <= max)corte++;
const _0402 = _c3e1.slice(0,corte).join('');
const _68a4 = _0402.lastIndexOf(' ');
if(_68a4 > _0402.length * .45)corte = Array.from(_0402.slice(0,_68a4)).length;
if(corte === 0)_9fb1(ajustarTexto(ctx,frase,max),x,y);
else{
_9fb1(_c3e1.slice(0,corte).join('').trim(),x,y - _0928 * .56);
_9fb1(ajustarTexto(ctx,_c3e1.slice(corte).join('').trim(),max),x,y + _0928 * .56);
}
}else _9fb1(ajustarTexto(ctx,frase,max),x,y);
}
ctx.restore();
}
const _5c44 = new Map();
function formatarValor(v,s,units = true,_1f52 = false){
const decimais = Math.round(clamp(Number(s.decimals)|| 0,0,3));
const key =[s.numberFormat,decimais,s.idiomaNumeros,s.decimaisFixos].join('-');
let fmt = _5c44.get(key);
if(!fmt){
fmt = new Intl.NumberFormat(s.idiomaNumeros || 'pt-BR',{
maximumFractionDigits: decimais,
minimumFractionDigits: s.decimaisFixos ? decimais : 0,
notation: s.numberFormat === 'compact' ? 'compact' : 'standard',
useGrouping: !['raw','puro'].includes(s.numberFormat)
});
_5c44.set(key,fmt);
}
const partes = _1f52 ? fmt.formatToParts(v): null;
const n = partes ? partes.map(parte => parte.value).join(''): fmt.format(v);
const _119b = units && s.numberFormat !== 'puro';
const texto = _119b ? s.prefix + n + s.suffix : n;
if(!_1f52)return texto;
if(_119b && s.prefix)partes.unshift({type: 'prefixo',value: s.prefix});
if(_119b && s.suffix)partes.push({type: 'sufixo',value: s.suffix});
const _5652 = s.idiomaNumeros || 'pt-BR';
return{texto,partes,decimais,separadorDecimal: _5652 === 'en-US' ? '.' : ','};
}
function corContraste(c){
const[r,g,b]=[1,3,5].map(i => parseInt(c.slice(i,i + 2),16));
return .299 * r + .587 * g + .114 * b > 155 ? '#111827' : '#ffffff';
}
function desenharLogo(ctx,r,x,y,sz,s,_0fe8 = sz,_457d = 'centro'){
if(sz <= 1 || _0fe8 <= 1)
return;
const _e060 = _457d === 'base' ? 1 : _457d === 'topo' ? 0 : .5;
const im = obterImagem(r.image);
if(s.logoShape === 'original'){
ctx.save();
if(im){
const fator = Math.min(sz / im.naturalWidth,_0fe8 / im.naturalHeight);
const _418d = im.naturalWidth * fator,h = im.naturalHeight * fator;
ctx.drawImage(im,x +(sz - _418d)/ 2,y +(_0fe8 - h)* _e060,_418d,h);
}else{
ctx.fillStyle = s.fg;
const lado = Math.min(sz,_0fe8);
font(ctx,lado * .43,s,600);
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText((r.name.trim().split(/\s+/).slice(0,2).map(t => Array.from(t)[0]|| '').join('')|| '?').toUpperCase(),x + sz / 2,y +(_0fe8 - lado)*_e060 + lado/2);
}
ctx.restore();
return;
}
const lado = Math.min(sz,_0fe8);
x +=(sz-lado)/2;y +=(_0fe8-lado)*_e060;sz=lado;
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
const _872a = Math.min(sz / im.naturalWidth,sz / im.naturalHeight),w = im.naturalWidth * _872a,h = im.naturalHeight * _872a;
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
function desenharFundo(ctx,s,W,H,_04a9){
if(!_04a9){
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
const _04e6 = new Set(["horizo\x6eta\x6c",'vertical','list','contador','podio','corrida']);
const suportaImagemLider=_51aa=>_04e6.has(_51aa);
const _ef7b = new WeakMap();
function _d2ad(im,_1a66,pos,_2f7c){
if(!_2f7c&&_1a66==='conter')return im;
const chave=`${_1a66}|${pos}|${_2f7c}`;
const salvo=_ef7b.get(im);
if(salvo?.chave===chave)return salvo.canvas;
const _9057=_1a66==="pr\x65en\x63h\x65r",_3dc1=im.naturalWidth,_9620=im.naturalHeight;
const _1973=Math.min(_3dc1,_9620),sw=_9057?_1973:_3dc1,sh=_9057?_1973:_9620;
const _bcf8=Math.min(1,1024/Math.max(sw,sh));
const c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*_bcf8));c.height=Math.max(1,Math.round(sh*_bcf8));
const g=c.getContext('2d');g.imageSmoothingQuality='high';
g.drawImage(im,(_3dc1-sw)/2,(_9620-sh)/2,sw,sh,0,0,c.width,c.height);
if(_2f7c){
const _527f=1-_2f7c/100;
const grad=g.createLinearGradient(0,0,c.width,0);
const cor=a=>`rgba(0,0,0,${a})`;
if(pos==='direita'){grad.addColorStop(0,cor(_527f));grad.addColorStop(.65,cor(1));grad.addColorStop(1,cor(1));}
else if(pos==='esquerda'){grad.addColorStop(0,cor(1));grad.addColorStop(.35,cor(1));grad.addColorStop(1,cor(_527f));}
else{grad.addColorStop(0,cor(_527f));grad.addColorStop(.5,cor(1));grad.addColorStop(1,cor(_527f));}
g.globalCompositeOperation="d\x65stina\x74ion-\x69n";g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);
}
if(!_ee76.includes(im))_ee76.push(im);
if(_ee76.length>8)_ef7b.delete(_ee76.shift());
_ef7b.set(im,{chave,canvas:c});return c;
}
const _ee76=[];
function _478a(ctx,m,t,f,W,H,pad){
const s=m.s;
if(!s.imagemLider || !suportaImagemLider(s.layout)|| !s.opacidadeImagemLider)return;
const _50f7=s.perfilAnimacao==="insta\x6et\x61\x6eeo"||s.transicaoImagemLider==='corte'?0:
s.transicaoImagemLider==="\x70ers\x6fnaliz\x61da"?s.duracaoTransicaoImagemLider:Math.min(.65,Math.max(.12,s.transition||.4));
const _a498=s.duration-Math.max(.8,pausaFinalEfetiva(m)||Math.min(s.duration*.4,1));
const _3f3a=s.imagemLiderFinal?_f6f2(clamp((t-_a498)/Math.min(.5,Math.max(.1,s.duration-_a498)),0,1)):1;
if(!_3f3a)return;
const pesos=new Map();
const lider=_4fbd=>dadosNoInstante(m,Math.max(0,_4fbd)).order[0];
const somar=(idx,peso)=>{if(idx!==undefined&&peso>0)pesos.set(idx,(pesos.get(idx)||0)+peso);};
if(s.layout==='corrida'){
const _4d02=m.data.filter(r=>r.values[0]!=null).sort((a,b)=>b.values[0]-a.values[0]||a.index-b.index)[0];
somar(_4d02?.index,1);
}else if(!_50f7){somar(f.order[0],1);}
else{
const n=s.transicaoImagemLider==="p\x65rsona\x6c\x69zada"?Math.max(8,Math.ceil(_50f7*16)):8;
const peso=(a,b)=>_f6f2(b)-_f6f2(a);let _19c5=f.order[0];
for(let i=0;i<n;i++){
const a=i/n,b=(i+1)/n,_1dc2=lider(t-_50f7*b);
if(_19c5===_1dc2)somar(_19c5,peso(a,b));
else{
let l=a,r=b;for(let k=0;k<10;k++){const meio=(l+r)/2;if(lider(t-_50f7*meio)===_19c5)l=meio;else r=meio;}
const corte=(l+r)/2;somar(_19c5,peso(a,corte));somar(_1dc2,peso(corte,b));
}
_19c5=_1dc2;
}
}
const pos=s.posicaoImagemLider==="\x61\x75tomat\x69co"?'direita':s.posicaoImagemLider;
const lado=Math.min(W,H)*s.tamanhoImagemLider/100;
for(const[idx,peso]of pesos){
const im=obterImagem(m.data[idx]?.image);if(!im)continue;
const foto=_d2ad(im,s.encaixeImagemLider,pos,s.protecaoImagemLider);
const fw=s.encaixeImagemLider==="p\x72\x65encher"?1:im.naturalWidth,fh=s.encaixeImagemLider==="\x70re\x65nc\x68er"?1:im.naturalHeight;
const _dfaa=lado/Math.max(fw,fh),w=fw*_dfaa,h=fh*_dfaa;
const x=pos==='esquerda'?pad:pos==='centro'?(W-w)/2:W-pad-w;
const y=s.alinhamentoVerticalImagemLider==='superior'?pad:s.alinhamentoVerticalImagemLider==='inferior'?H-pad-h:(H-h)*.5;
const _4db3=s.perfilAnimacao==="inst\x61nta\x6ee\x6f"?0:_f6f2(clamp(t/s.duration,0,1));
const zoom=1+s.zoomImagemLider/100*_4db3;
const _0a32=lado*s.deslocamentoImagemLider/100*_4db3;
const _f417=(s.encaixeImagemLider==="pr\x65\x65\x6echer"?Math.min(_0a32,w*(zoom-1)/2):_0a32)*(pos==='esquerda'?1:-1);
ctx.save();ctx.globalAlpha=s.opacidadeImagemLider/100*peso*_3f3a;
if(s.encaixeImagemLider==="pr\x65ench\x65r"){ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();}
if(s.desfoqueImagemLider&&typeof ctx.filter==='string'){
const tr=ctx.getTransform(),_ab3d=Math.min(Math.hypot(tr.a,tr.b),Math.hypot(tr.c,tr.d));
ctx.filter=`blur(${s.desfoqueImagemLider*Math.min(W,H)*_ab3d/1080}px)`;
}
ctx.drawImage(foto,x+(w-w*zoom)/2+_f417,y+(h-h*zoom)/2,w*zoom,h*zoom);ctx.restore();
}
}
function _5239(ctx,m,t,g){
const r = m.encerramento,s = m.s;
if(!r?.participante || t < r.inicio)return;
const{pad,iw,y,chartH,B}= g;
if(chartH < B*.055 || iw < B*.055)return;
const _641f = clamp((t-r.inicio)/r.duracao,0,1);
const _e0c5 = s.perfilAnimacao === "\x69ns\x74\x61ntaneo" ? 1 : _f6f2(clamp(_641f/.32,0,1));
if(!_e0c5)return;
ctx.save();
ctx.beginPath();ctx.rect(pad,y,iw,chartH);ctx.clip();
if(s.escurecerEncerramento){
ctx.globalAlpha = .70*_e0c5;ctx.fillStyle='#000000';ctx.fillRect(pad,y,iw,chartH);
}
const largo = iw > chartH*1.25;
const w = iw*(largo?.76:.94),h = chartH*(largo?.77:.86);
const x = pad+(iw-w)/2,cy = y+(chartH-h)/2+(1-_e0c5)*chartH*.05;
const _21cc = Math.min(w,h)*.065;
ctx.globalAlpha = _e0c5;
ctx.fillStyle='#101827';rr(ctx,x,cy,w,h,Math.min(w,h)*.055);
ctx.fillStyle=r.participante.color;rr(ctx,x+_21cc,cy+_21cc,w-2*_21cc,Math.min(h*.012,w*.025),h*.006);
const im = s.imagemEncerramento ? obterImagem(r.participante.image): null;
const lado = im ? Math.min(largo?w*.36:w*.78,largo?h*.65:h*.40): 0;
const _eb35 = largo ? x+_21cc+lado/2 : x+w/2;
const _5b7e = largo ? cy+h*.51 : cy+h*.30;
if(im){
const _a4ea = lado/Math.max(im.naturalWidth,im.naturalHeight)*mix(.84,1,s.perfilAnimacao==="\x69\x6estan\x74aneo"?1:_f6f2(_641f));
const _ea6d=im.naturalWidth*_a4ea,_f58c=im.naturalHeight*_a4ea;
ctx.drawImage(im,_eb35-_ea6d/2,_5b7e-_f58c/2,_ea6d,_f58c);
}
const _9112 = im&&largo ? x+_21cc+lado+_21cc : x+_21cc;
const _6717 = x+w-_21cc-_9112,_8974 = _9112+_6717/2;
const topo = im&&!largo ? cy+h*.53 : cy+h*.16;
const _c950 = cy+h*.94-topo;
const base = Math.min(_6717,_c950);
const _f2ae=frase('1º lugar','1st place','1.er lugar',s.idiomaNumeros);
font(ctx,Math.min(base*.14,B*.055),s,750);ctx.fillStyle='#d2dbe9';
desenharTexto(ctx,_f2ae,_8974,topo+_c950*.12,_6717,'center','reduzir',55);
font(ctx,Math.min(base*.23,B*.095),s,800);ctx.fillStyle='#ffffff';
desenharTexto(ctx,r.participante.name,_8974,topo+_c950*.43,_6717,'center','quebrar',45,_c950*.44);
font(ctx,Math.min(base*.20,B*.082),s,750,'valor');ctx.fillStyle='#ffffff';
desenharTexto(ctx,formatarValor(r.valor,s,true,true),_8974,topo+_c950*.76,_6717,'center','reduzir',35);
font(ctx,Math.min(base*.095,B*.038),s,500);ctx.fillStyle='#d2dbe9';
desenharTexto(ctx,r.periodo,_8974,topo+_c950*.94,_6717,'center','reduzir',50);
ctx.restore();
}
function calcularAreaSegura(s,_60bf,_6d12){
let _f12d =[0,0,0,0];
let modo = s.zonaSegura;
if(modo === "a\x75t\x6fmati\x63a")modo = _6d12 / _60bf >= 1.5 ? 'vertical' : "h\x6fr\x69zon\x74al";
if(modo === 'vertical')_f12d =[5,16,9,19];
if(modo === "hor\x69zon\x74\x61l")_f12d =[4,4,5,7];
if(modo === 'manual')_f12d =[s.margemSeguraEsquerda,s.margemSeguraDireita,s.margemSeguraSuperior,s.margemSeguraInferior];
const[esq,dir,sup,inf]= _f12d.map(v => clamp(Number(v)|| 0,0,25)/ 100);
return{x: _60bf * esq,y: _6d12 * sup,largura: _60bf *(1 - esq - dir),altura: _6d12 *(1 - sup - inf)};
}
function suportaDensidadeInteligente(_b1c9){
return["h\x6frizo\x6e\x74al",'vertical','list','contador'].includes(_b1c9);
}
function _1253(s,B,_48b3,_7327){
const nome = s.mostrarNomes ? B * s.labelSize / 100 : 0;
const valor = s.showValues ? B * s.valueSize / 100 : 0;
const _5900 = s.showRank ? B * s.labelSize / 100 * s.tamanhoPosicao / 100 : 0;
if(s.layout === 'vertical'){
let _334b = Math.max(B * .115,nome * .65 / .19,valor * .65 / .20,
_5900 * .65 / .19,s.showLogos ? B * .10 * Math.max(.7,s.logoSize/100): 0);
if(s.showLogos && s.posicaoImagemColuna !== 'padrao'){
const _a9f8 =['esquerda','direita'].includes(s.posicaoImagemColuna);
const _1dde = s.larguraImagemColuna/100;
const _5158 = Math.max(.1,.91*(1-_1dde)-.035);
_334b = Math.max(B*.115,nome*.65/.19,_5900*.65/.19,B*s.larguraMinimaColuna/100,
_a9f8 ? Math.max(B*.075/(.91*_1dde),B*.045/_5158,
s.valuePosition==='fixed'?valor*.65/.20:valor*.65/(.20*_5158)): Math.max(B*.12,valor*.65/.20));
}
if(s.cameraColunas!=="de\x73l\x69g\x61da")_334b=Math.max(_334b,B*s.larguraMinimaColuna/100);
return Math.max(1,Math.floor(_48b3 / _334b));
}
const _0dc3 = s.layout === 'contador';
const _ca5f = Math.max(B *(_0dc3 ? .075 : .065),
nome * .65 /(_0dc3 ? .25 : .52),valor * .65 *(_0dc3 ? 1.8 : 1)/(_0dc3 ? .5 : .53),
_5900 * .65 /(_0dc3 ? .25 : .52),
!_0dc3 && s.showLogos ? B * .055 * Math.max(.7,s.logoSize/100): 0);
return Math.max(1,Math.floor(_7327 / _ca5f));
}
function limiteComposicao(s,B,_a333,_664d){
const teto = s.layout === 'podio' ? 3 : s.layout === "co\x6d\x70arati\x76o" ? 2 : s.layout === "\x63ron\x6fl\x6fgia" ? 1 : s.top;
if(!s.adaptarDensidade)return Math.min(s.top,teto);
if(['podio',"co\x6dp\x61rativo","cron\x6flog\x69\x61"].includes(s.layout))return Math.min(s.top,teto);
const _89ac = Math.max(B * .065,B * Math.max(s.labelSize,s.valueSize)/ 100 * 2.25);
if(s.layout === 'vertical')return Math.max(1,Math.floor(_a333 / Math.max(B * .17,_89ac * 2)));
if(s.layout === 'rosca')return Math.max(1,Math.floor(_664d *(_a333 < _664d * 1.15 ? .42 : 1)/ _89ac)- 1);
if(['linhas','area',"empilha\x64\x61s"].includes(s.layout))return Math.max(1,Math.floor(_664d *(_a333 < _664d * 1.2 ? .45 : 1)/(_89ac * 1.3)));
if(['bolhas',"i\x6edicad\x6f\x72es"].includes(s.layout))return Math.max(1,Math.floor(_a333 /(_89ac * 2.8))* Math.max(1,Math.floor(_664d /(_89ac * 2.2))));
return Math.max(1,Math.floor(_664d / _89ac));
}
function _197e(s,_3fc0,_0d61,_8fb1){
const area = calcularAreaSegura(s,_3fc0,_0d61);
const faixa = _8fb1 ? Math.min(area.altura*.16,Math.min(area.largura,area.altura)*.14): 0;
const W=area.largura,H=area.altura-faixa,B=Math.min(W,H),pad=B*s.padding/100,iw=W-2*pad;
const titleSz=Math.min(B*s.titleSize/100,H*.075),subSz=Math.min(B*.025,H*.035);
const _c6d8=Number(!!s.watermark)+Number(!!(s.showSource&&s.source))+Number(!!(s.showLeader&&["ho\x72izo\x6etal",'vertical','list','linhas','rosca'].includes(s.layout)));
const footerH=Math.min(H*.26,Math.max(B*(_c6d8?.024+_c6d8*.031:.035),s.showYear?B*s.yearSize/100*1.12:0));
const util=Math.max(B*.05,H-2*pad-footerH-(s.title?titleSz*2.45:0)-(s.subtitle?subSz*1.5:0)-(s.gancho?B*.046:0)-(s.mostrarTotal?B*.052:0)-B*.04);
return{area,faixa,W,H,B,pad,iw,titleSz,subSz,footerH,util};
}
function _6d14(s){
return s.contextoComparacao !== 'nenhum' ||(s.mostrarAnotacoesComparacao && s.anotacoesComparacao.some(a=>a.participanteId !== ''));
}
function _53bb(s,g){
return s.mostrarAnotacoesComparacao && s.anotacoesComparacao.some(a=>a.participanteId === '')
? Math.min(g.B*.09,(g.chartH ?? g.util)*.19): 0;
}
function _8bee(s,g){
const _5e45 = _6d14(s);
const fonte = Math.max(s.mostrarNomes ? s.labelSize : 0,s.showValues ? s.valueSize : 0,_5e45 ? s.tamanhoContextoComparacao : 0)/ 100;
const _d96a = g.B * Math.max(.17,fonte * 4,_5e45 ? .23 : 0);
const _7d69 = g.B * Math.max(.19,fonte *(2 + Number(s.mostrarNomes)+ Number(s.showValues)+ Number(_5e45)));
return Math.max(1,Math.floor(g.iw/_d96a)*Math.floor((g.util-_53bb(s,g))/_7d69));
}
function quantidadeComposicao(p,_d409 = null){
const s=_27bf.has(p.settings.layout)?{...p.settings,mostrarTotal:false,showYear:false,showLeader:false}:p.settings;
const g=_d409 || _197e(s,s.width,s.height,interpretarLegendas(s.legendasSRT||'').length>0);
const total=p.items.length,suportado=suportaDensidadeInteligente(s.layout);
if(s.layout === "escala-ob\x6a\x65to\x73" && s.evoluirComparacao){
const recomendado = Math.min(total,_8bee(s,g));
const referencia = Math.min(total,s.limiteLideresComparacao || recomendado);
const visiveis = s.participantesComparacao === 'lideres' ? referencia : total;
return{total,referencia,recomendado,visiveis,suportado:false};
}
if(s.layout==='vertical' && s.cameraColunas!=="d\x65s\x6ciga\x64a"){
const recomendado=Math.max(1,Math.min(total,_1253(s,g.B,g.iw,g.util)));
const referencia=Math.max(1,Math.min(total,s.colunasCamera||recomendado));
return{total,referencia,recomendado,visiveis:referencia,suportado:true,camera:true};
}
const referencia=Math.min(total,s.top,suportado?limiteEixoProjeto:30);
const recomendado=Math.min(total,_1253(s,g.B,g.iw,g.util));
let _3a82;
if(suportado && s.modoDensidade==="autom\x61t\x69c\x6f")_3a82=recomendado;
else if(suportado && s.modoDensidade==='flexivel')_3a82=Math.max(referencia,recomendado);
else if(suportado && s.modoDensidade==='fixo')_3a82=referencia;
else _3a82=Math.min(referencia,limiteComposicao(s,g.B,g.iw,g.util));
return{total,referencia,recomendado,visiveis:Math.max(1,_3a82),suportado};
}
function desenharQuadro(_674e,m,t,{transparent = false,guias = false,resolucaoReferencia = false,somenteGrafico = false,otimizarExportacao = false}={}){
if(m.sequencia)return _03ac(_674e,m,t,{transparent,guias,resolucaoReferencia,otimizarExportacao});
const s = _27bf.has(m.s.layout)?{...m.s,mostrarTotal:false,showYear:false,showLeader:false}: m.s,ctx = _674e.getContext('2d',{alpha: true});
const _4c97 = resolucaoReferencia ? s.width : _674e.width;
const _c282 = resolucaoReferencia ? s.height : _674e.height;
const _0a65=m.legendasSRT ||(m.legendasSRT=interpretarLegendas(s.legendasSRT || ''));
let fixa = otimizarExportacao ? m.composicaoExportacao : null;
if(otimizarExportacao &&(!fixa || fixa.largura !== _4c97 || fixa.altura !== _c282)){
const geometria = _197e(s,_4c97,_c282,_0a65.length > 0);
fixa = m.composicaoExportacao ={largura:_4c97,altura:_c282,geometria,composicao:quantidadeComposicao(m.p,geometria)};
}
const _61f6=fixa ? fixa.geometria : _197e(s,_4c97,_c282,_0a65.length>0);
const{area,faixa,W,H,B,pad,iw,titleSz,subSz,footerH}=_61f6;
ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = 'high';
ctx.clearRect(0,0,_674e.width,_674e.height);
desenharFundo(ctx,s,_674e.width,_674e.height,transparent);
ctx.save();
ctx.scale(_674e.width / _4c97,_674e.height / _c282);
ctx.translate(area.x,area.y);
ctx.beginPath();ctx.rect(0,0,W,H+faixa);ctx.clip();
ctx.textBaseline = 'middle';
const align=s.titleAlign,_fc30=align==='center'?W/2:align==='right'?W-pad:pad;
const _1649=fixa ? fixa.composicao : quantidadeComposicao(m.p,_61f6);
const f=calcularQuadro(m,t,_1649.visiveis,otimizarExportacao);
f.composicao=_1649;
f.tempoVideo=t;
if(!somenteGrafico)_478a(ctx,m,t,f,W,H,pad);
let y = pad;
if(s.title){
font(ctx,titleSz,s,750);
ctx.fillStyle = s.fg;
const _b9bc = s.tituloDuasLinhas && ctx.measureText(s.title).width > iw;
const _41c9 = titleSz *(_b9bc ? 2.4 : 1.25);
desenharTexto(ctx,s.title,_fc30,y + _41c9 / 2,iw,align,_b9bc ? 'quebrar' : 'reduzir',s.fonteMinima,_41c9);
y += _41c9;
}
if(s.subtitle){
font(ctx,subSz,s,500);
ctx.fillStyle = s.muted;
desenharTexto(ctx,s.subtitle,_fc30,y + subSz * .55,iw,align);
y += subSz * 1.45;
}
if(s.gancho && t < s.duracaoGancho){
font(ctx,B * .031,s,750);
ctx.fillStyle = s.accent;
desenharTexto(ctx,s.gancho,_fc30,y + B * .019,iw,align);
}
if(s.gancho)y += B * .046;
if(s.mostrarTotal && !["escala\x2d\x6fbjeto\x73","\x64uelo-\x73equencial"].includes(s.layout)){
const _b4ae =['linhas','area','rosca',"\x65\x6d\x70ilhadas",'bolhas',"co\x6dpara\x74i\x76o","\x69ndica\x64o\x72es","cron\x6flo\x67\x69a"].includes(s.layout);
const _4f72 = s.escopoTotal === 'visiveis' ?(f.cameraColunas ? f.cameraColunas.indicesVisiveis : _b4ae ? m.seriesHistoricas.slice(0,f.n).map(r=>r.index): f.order.slice(0,f.n)): m.data.map((_,i)=> i);
const _3dee = _4f72.map(i =>{
const dados = m.data[i].values;
const a = dados[f.j],b = dados[f.j + 1];
if(s.layout === "c\x72onolog\x69\x61")return dados[f.j +(f.q >= 1 && m.n > 1 ? 1 : 0)];
if(m.n === 1 || f.f === 0)return a;
if(f.f === 1)return b;
return a == null || b == null ? null : mix(a,b,f.f);
});
const _bf3a = _3dee.filter(v => v != null);
const _df4e = _bf3a.length !== _3dee.length;
const total = _bf3a.length ? formatarValor(_bf3a.reduce((a,b)=> a+b,0),s,true,true): _364a('Sem dados',s.idiomaNumeros);
font(ctx,B * .033,s,700,'valor');ctx.fillStyle = s.accent;
const _5082 = m.tetoTotal;
const _6fea =(s.rotuloTotal || _364a('Total',s.idiomaNumeros))+ ': ';
const _3ed9 =(s.escopoTotal === 'visiveis' ? _364a(' (seleção)',s.idiomaNumeros): '')+(_df4e ? _364a(' · parcial',s.idiomaNumeros): '')+(s.layout !== "cr\x6fn\x6flo\x67ia" && f.f > 0 && f.f < 1 ? _364a(' · transição',s.idiomaNumeros): '');
const _4633 =(s.escopoTotal === 'visiveis' ? _364a(' (seleção)',s.idiomaNumeros): '')+ _364a(' · parcial',s.idiomaNumeros)+(s.layout !== "cron\x6fl\x6fgi\x61" ? _364a(' · transição',s.idiomaNumeros): '');
const _934f =()=>[ctx.measureText(_6fea).width,Math.max(larguraValores(ctx,s,_5082),ctx.measureText(_364a('Sem dados',s.idiomaNumeros)).width),ctx.measureText(_4633).width];
const _db24 = _934f().reduce((a,b)=>a+b,0);
font(ctx,Math.min(B * .033,B * .033 * iw / Math.max(1,_db24)),s,700,'valor');
const[larguraRotulo,larguraTotal,larguraLegenda]= _934f();
const _aaa4 = align === 'center' ? W / 2 -(larguraRotulo+larguraTotal+larguraLegenda)/2 : align === 'right' ? W-pad-larguraRotulo-larguraTotal-larguraLegenda : pad;
desenharTexto(ctx,_6fea,_aaa4,y+B*.022,larguraRotulo+.01);
desenharTexto(ctx,total,_aaa4+larguraRotulo+larguraTotal,y+B*.022,larguraTotal+.01,'right','reduzir',s.fonteMinima,0,larguraTotal+.01);
desenharTexto(ctx,_3ed9,_aaa4+larguraRotulo+larguraTotal,y+B*.022,larguraLegenda+.01);
y += B * .052;
}
y += B * .025;
if(s.mostrarEixo && s.showGrid && s.layout === "\x68\x6frizonta\x6c")y += B * .023;
const bottom = Math.max(y + 1,H - pad - footerH),chartH = bottom - y,slot = chartH / Math.max(1,f.n),lh = Math.min(B * s.labelSize / 100,slot * .52),vh = Math.min(B * s.valueSize / 100,slot * .53);
if(!["hor\x69\x7aon\x74al",'vertical','list'].includes(s.layout))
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
_5239(ctx,m,t,{pad,iw,y,chartH,B});
const _d862 = H - pad -(s.showProgress ? B * .018 : 0),_e85b = Math.min(B * s.yearSize / 100,Math.max(1,footerH - B * .022)* .87);
if(s.showYear){
font(ctx,_e85b,s,800,'valor');
const chave = ctx.font;
if(!m.largurasPeriodo)m.largurasPeriodo = new Map();
if(!m.largurasPeriodo.has(chave))m.largurasPeriodo.set(chave,Math.max(1,...m.p.periods.map(p=>medirTextoNumerico(ctx,p))));
const _0b66 = Math.min(_e85b,Math.max(_e85b*s.fonteMinima/100,_e85b*iw*.52/m.largurasPeriodo.get(chave)*.99));
font(ctx,_0b66,s,800,'valor');
ctx.fillStyle = s.accent;
desenharTexto(ctx,s.layout === "es\x63ala\x2do\x62jetos" && s.evoluirComparacao ? m.p.periods[f.j +(f.q >= 1 ? 1 : 0)]:["e\x73cal\x61\x2dobjetos","due\x6co-s\x65quenc\x69al"].includes(s.layout)? m.p.periods[0]: f.label,W - pad,_d862 - _e85b * .48,iw * .52,'right',"\x72etic\x65nc\x69as",s.fonteMinima);
}
const _7dd9 = s.showYear ? iw * .46 : iw;
let lines =[];
const _39ef = s.showLeader &&["h\x6fr\x69zo\x6etal",'vertical','list','linhas','rosca'].includes(s.layout);
if(_39ef){
lines.push(f.order.length ? frase('Líder: ','Leader: ','Líder: ',s.idiomaNumeros)+ m.data[f.order[0]].name : '');
}
if(s.showSource && s.source)
lines.push(s.source);
if(s.watermark)
lines.push(s.watermark);
const _7b6c = Math.min(B * .022,Math.max(1,footerH - B * .024)/(Math.max(1,lines.length)* 1.4));
for(let i = 0;i < lines.length;i++){
font(ctx,_7b6c,s,i === 0 && _39ef ? 650 : 400);
ctx.fillStyle = i === 0 && _39ef ? s.fg : s.muted;
desenharTexto(ctx,lines[i],pad,_d862 -(lines.length - i - .5)* _7b6c * 1.25,_7dd9);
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
const ativa=_0a65.find(l=>t>=l.inicio&&t<l.fim);
if(ativa){
const _1053=Math.min(faixa*.29,B*.037),_c719=faixa*.83;
ctx.fillStyle='#101018';ctx.globalAlpha=.92;rr(ctx,pad,H+faixa*.07,iw,_c719,faixa*.08);ctx.globalAlpha=1;
font(ctx,_1053,s,600);ctx.fillStyle='#ffffff';
desenharTexto(ctx,ativa.texto,W/2,H+faixa*.485,iw*.94,'center','quebrar',65,_c719*.93);
}
}
ctx.restore();
if(guias && s.exibirGuiasSeguranca && s.zonaSegura !== 'nenhuma'){
ctx.save();
ctx.strokeStyle = '#ffffff';ctx.lineWidth = Math.max(1,Math.min(_674e.width,_674e.height)* .002);
ctx.setLineDash([ctx.lineWidth * 4,ctx.lineWidth * 3]);
const _4d22 = calcularAreaSegura(s,_674e.width,_674e.height);
ctx.strokeRect(_4d22.x + ctx.lineWidth,_4d22.y + ctx.lineWidth,_4d22.largura - 2 * ctx.lineWidth,_4d22.altura - 2 * ctx.lineWidth);
ctx.restore();
}
ctx.textAlign = 'left';
return f;
}
function _080f(ctx,s,texto,x,y,_6de7,_c4c7,_aa2c,barra){
const{esquerda,topo,largura: larguraBarra,altura,cor}= barra;
const _2544 = Math.min(_6de7,medirTextoNumerico(ctx,texto));
const _1c5a = _c4c7 === 'right' ? x : _c4c7 === 'center' ? x + _aa2c/2 : x + _aa2c;
const _c420 = _1c5a - _2544;
const fonte = Number(/([0-9.]+)px/.exec(ctx.font)?.[1])|| 16;
const alto = y - fonte*.55,baixo = y + fonte*.55;
const _7f96 = esquerda + larguraBarra,_460f = topo + altura;
const cruza = larguraBarra>0 && altura>0 && _1c5a>esquerda && _c420<_7f96 && baixo>topo && alto<_460f;
const _2ece = cruza && _c420>=esquerda && _1c5a<=_7f96 && alto>=topo && baixo<=_460f;
let tinta=s.fg,_f954=false;
if(cruza){
const _ad81=barra.participante && _4180(barra.participante,s);
const eixo=barra.vertical ?[1-(baixo-topo)/altura,1-(alto-topo)/altura]:[(_c420-esquerda)/larguraBarra,(_1c5a-esquerda)/larguraBarra];
const _c328=s.barOpacity/100;
const _bfd1=eixo.map(t=>_6bab(s.bg,_ad81?_6bab(cor,barra.participante.corSecundaria,clamp(t,0,1)):cor,_c328));
if(!_2ece)_bfd1.push(s.bg,s.bg2);
const _2bc8=c=>Math.min(..._bfd1.map(a=>_ebf8(c,a)));
const clara='#ffffff',_9b0d='#111827';
tinta=_2bc8(clara)>=_2bc8(_9b0d)?clara:_9b0d;
_f954=_2bc8(tinta)<4.5 || !_2ece;
}
ctx.save();
ctx.fillStyle=tinta;
if(_f954){
ctx.strokeStyle=corContraste(tinta);
ctx.lineWidth=Math.max(.7,fonte*.065);
ctx.lineJoin='round';
}
desenharTexto(ctx,texto,x,y,_6de7,_c4c7,'reduzir',s.fonteMinima,0,_aa2c,_f954);
ctx.restore();
}
function _b655(_2a16,_e2ad,_f4e2){
const _45b4 = clamp(_f4e2,.01,1);
let _dd02 = _45b4;
for(const outra of _e2ad.entries){
if(outra === _2a16 || outra.opacidade <= .05 || outra.pos >= _e2ad.n + .35)continue;
_dd02 = Math.min(_dd02,Math.abs(_2a16.pos - outra.pos));
}
return 1 - .45 * _f6f2(clamp(1 - _dd02 / _45b4,0,1));
}
function desenharHorizontal(ctx,s,f,g){
const{W,B,pad,iw,y,bottom,slot,lh,vh}= g;
const list = s.layout === 'list',_a410 = s.namePosition !== 'inside',rankW = s.showRank ? Math.min(B * .054,iw * .085): 0,logo = Math.min(slot * .76,B * .065)* s.logoSize / 100,logoW = s.showLogos ? Math.min(logo,slot * .86)+ B * .012 : 0;
font(ctx,lh,s,650);
const _c3de = Math.max(0,...g.nomes.map(nome => ctx.measureText(nome).width));
const _bf35 = s.mostrarNomes ? iw * Math.max(s.larguraNomes / 100,s.namePosition === "\x61uto\x6datic\x6f" ? Math.min(.55,_c3de / iw * s.fonteMinima / 100): 0): 0;
font(ctx,vh,s,700,'valor');
const _c14f = B * .012;
const _62e9 = s.showValues ? larguraValores(ctx,s,g.maximoProjeto): 0;
const _c348 = s.showValues ? Math.min(iw * .40,Math.max(iw * .12,_62e9 + _c14f * 2)): _c14f;
const _9379 = s.showValues ? font(ctx,vh,s,700,'valor',{largura:Math.max(1,_c348-_c14f*2),maximo:g.maximoProjeto}): vh;
const _d42b = Math.max(0,Math.min(_bf35,iw - rankW - logoW - _c348 - iw * .15 - B * .012));
const bx = pad + rankW + logoW +(list ? 0 : _d42b + _c14f),bw = Math.max(1,W - pad - _c348 - bx),bh = Math.max(1,slot * s.barHeight / 100 * .92);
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
const _d6a6 = Math.max(bh,s.showLogos ? Math.min(logo,slot * .86): 0,
s.mostrarNomes ? lh * 1.5 : 0,s.showValues ? _9379 * 1.3 : 0,
s.showRank ? Math.min(lh * s.tamanhoPosicao / 100,slot * .70): 0)/ slot;
for(const r of f.entries){
const _e84f=_bad5(s,f,r.rank,f.n);
if(_e84f<=0)continue;
let cy = y +(r.pos + .5)* slot,alpha = clamp((f.n + .35 - r.pos)/ .6,0,1)* r.opacidade * _e84f * _b655(r,f,_d6a6);
ctx.save();
if(_e84f<1){ctx.beginPath();ctx.rect(pad,cy-slot/2,iw,slot);ctx.clip();cy+=slot*.055*(1-_e84f);}
ctx.globalAlpha = alpha;
const _570a = Math.max(0,Math.min(bw,bw * r.v / f.max));
const barX = list ? pad + rankW + logoW : bx,barW = list ? W - pad - barX : _570a;
const top = cy - bh / 2;
if(list){
ctx.fillStyle = s.gridColor;
ctx.globalAlpha = alpha * .14;
rr(ctx,pad,top,iw,bh,bh * .18);
ctx.globalAlpha = alpha;
ctx.fillStyle = r.color;
_7eec(ctx,r,s,pad,top,Math.max(2,B*.005),bh,bh*.1,true);
const _a77f = Math.max(1,barW - _c348 - B * .02);
ctx.globalAlpha = alpha * .8;
if(s.mostrarMedidor)_7eec(ctx,r,s,barX,cy + bh * .27,_a77f * r.v / f.max > _a77f ? _a77f : _a77f * r.v / f.max,Math.max(2,bh * .055),bh * .05);
ctx.globalAlpha = alpha;
}
else{
ctx.fillStyle = r.color;
ctx.globalAlpha = alpha * s.barOpacity / 100;
_7eec(ctx,r,s,bx,top,_570a,bh,bh*s.roundness/200);
ctx.globalAlpha = alpha;
}
if(s.showLeader&&r.rank===0&&_146c(s).efeitos){ctx.globalAlpha=alpha*.65;ctx.fillStyle=s.accent;rr(ctx,pad,top,Math.max(1,B*.003),bh,B*.002);ctx.globalAlpha=alpha;}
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
const _13c1 = list ? Math.max(1,barW - _c348 - _c14f * 2): _d42b;
if(s.mostrarNomes){
const _cc25 = Math.min(_13c1,ctx.measureText(r.name).width);
const _832c = s.showValues &&['inside',"\x61utom\x61\x74ico"].includes(s.valuePosition)? _c348 : 0;
const _3546 = Math.max(_cc25,_13c1)+ _832c + _c14f * 3;
const _5b96 = !_a410 && !list ? _f6f2(clamp((_570a - _3546)/ Math.max(1,B * .07),0,1)): 0;
if(_5b96 < 1){
ctx.globalAlpha = alpha *(1 - _5b96);
desenharTexto(ctx,r.name,nx,cy,_13c1,'left',s.ajustarRotulos,s.fonteMinima,slot * .95);
}
if(_5b96 > 0){
ctx.globalAlpha = alpha * _5b96;
ctx.fillStyle = s.barOpacity >= 75 ? _6b77(ctx,r,s,bx,top,_570a,bh): s.fg;
desenharTexto(ctx,r.name,bx + _c14f,cy,_13c1,'left',s.ajustarRotulos,s.fonteMinima,slot * .95);
}
ctx.globalAlpha = alpha;
}
if(s.showValues){
font(ctx,_9379,s,700,'valor');
const value = formatarValor(r.v,s,true,true);
const _30c7 = Math.max(1,_c348 - _c14f * 2);
const fora = list || s.valuePosition === 'fixed' ? W - pad - _c14f - _30c7 : bx + _570a + _c14f;
const _8b43 = _30c7 + _c14f * 2;
const _50a0 = !list &&['inside',"autom\x61t\x69\x63o"].includes(s.valuePosition)
? _f6f2(clamp((_570a - _8b43)/ Math.max(1,B *(s.valuePosition === "\x61\x75tomat\x69co" ? .12 : .055)),0,1)): 0;
const _0fbe = bx + _570a - _c14f - _30c7;
const vx = mix(fora,_0fbe,_50a0);
const x = vx + _30c7;
if(list){
ctx.fillStyle = s.fg;
desenharTexto(ctx,value,x,cy,_30c7,'right','reduzir',s.fonteMinima,0,_30c7);
}else{
_080f(ctx,s,value,x,cy,_30c7,'right',_30c7,{
esquerda: bx,topo: top,largura: _570a,altura: bh,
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
const _095c = s.showLogos && s.posicaoImagemColuna !== 'padrao';
const _bb7f = _095c &&['esquerda','direita'].includes(s.posicaoImagemColuna);
const acima = _095c && s.posicaoImagemColuna === 'acima';
const _d310 = _095c && s.posicaoImagemColuna === 'abaixo';
const _743e = _bb7f ? slot*.91*s.larguraImagemColuna/100 : slot*.91;
const _0ee4 = _bb7f ? slot*.91-_743e-slot*.035 : slot;
const _f1d5 = _bb7f ?(_743e+slot*.035)/2*(s.posicaoImagemColuna==='esquerda'?1:-1): 0;
const _e625 = _bb7f && s.valuePosition!=='fixed' ? _0ee4*.94 : slot*.94;
const _161f = Math.min(B * s.valueSize / 100,slot * .20,chartH * .07);
font(ctx,_161f,s,700,'valor');
const value = s.showValues ? font(ctx,_161f,s,700,'valor',{largura:_e625,maximo:g.maximoProjeto}): _161f;
const logo = s.showLogos && !_095c ? Math.min(slot * .55,chartH * .13,B * .07)* s.logoSize / 100 : 0;
const _3cf5 =(acima || _d310)? chartH*.38*s.tamanhoImagemColuna/100 : 0;
const foot =(s.mostrarNomes ? label * 2.5 : 0)+(s.showRank ? label * 1.2 : 0)+
(s.showLogos && !_095c ? Math.min(logo,slot * .7)+ label * .35 : _d310 ? _3cf5+label*.35 : 0)+ label * .8;
const _e316 = acima ? _3cf5+label*.35 : 0;
const base = bottom - foot,top = y + value * 1.5 + _e316,range = Math.max(1,base - top),barW = _0ee4 * s.barHeight / 100 * .85;
const _e7c8 = _bb7f ? range*s.tamanhoImagemColuna/100 : 0;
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
const _7120 = Math.max(barW / slot,s.mostrarNomes ? .96 : 0,
s.showValues ? .94 : 0,s.showLogos ? _095c ? .96 : Math.min(logo,slot * .7)/ slot : 0,
s.showRank ? .95 : 0);
for(const r of f.entries){
const _e667=_bad5(s,f,r.rank,f.n);
if(_e667<=0)continue;
const _1163=pad+(r.pos+.5-(f.cameraColunas?.deslocamento||0))*slot,x=_1163+slot*.055*(1-_e667),bh = range * clamp(r.v / f.max,0,1);
let alpha = f.cameraColunas ? r.opacidade : clamp((f.n + .35 - r.pos)/ .6,0,1)* r.opacidade * _e667 * _b655(r,f,_7120);
ctx.save();
if(_e667<1){ctx.beginPath();ctx.rect(_1163-slot/2,y,slot,bottom-y);ctx.clip();}
const _2827 = x+_f1d5;
ctx.globalAlpha = alpha * s.barOpacity / 100;
ctx.fillStyle = r.color;
_7eec(ctx,r,s,_2827-barW/2,base-bh,barW,bh,barW*s.roundness/200,true);
ctx.globalAlpha = alpha;
if(alpha<=0){ctx.restore();continue;}
if(s.showValues){
font(ctx,value,s,700,'valor');
const texto = formatarValor(r.v,s,true,true);
const _55aa = Math.min(_e625,larguraValores(ctx,s,g.maximoProjeto));
const _894e = value * 2.6 +(s.mostrarNomes && s.namePosition === 'inside' ? label * 2.6 : 0);
const _073b =['inside',"\x61u\x74\x6fmatico"].includes(s.valuePosition)&& _55aa <= barW * .92
? _f6f2(clamp((bh - _894e)/ Math.max(1,value *(s.valuePosition === "auto\x6dat\x69\x63o" ? 3 : 1.5)),0,1)): 0;
let yy = mix(base - bh - value * .7,base - bh + value,_073b);
if(s.valuePosition === 'fixed')yy = y + _e316 + value * .55;
_080f(ctx,s,texto,s.valuePosition === 'fixed' ? x : _2827,yy,_e625,'center',_55aa,{
esquerda: _2827 - barW / 2,topo: base - bh,largura: barW,altura: bh,
raio: barW * s.roundness / 200,cor: r.color,participante:r,vertical:true
});
}
let yy = base + label * .4;
if(_095c){
const _8951 = s.alinhamentoImagemColuna;
const _b1f2 = _8951==='base'?1:_8951==='topo'?0:.5;
ctx.globalAlpha = alpha*s.opacidadeImagemColuna/100;
if(_bb7f){
const xi = s.posicaoImagemColuna==='esquerda' ? x-slot*.455 : x+slot*.455-_743e;
desenharLogo(ctx,r,xi,top+(range-_e7c8)*_b1f2,_743e,s,_e7c8,_8951);
}else{
desenharLogo(ctx,r,x-_743e/2,acima?y:yy,_743e,s,_3cf5,acima?'base':'topo');
if(_d310)yy += _3cf5+label*.35;
}
ctx.globalAlpha=alpha;
}else if(s.showLogos){
const z = Math.min(logo,slot * .7);
desenharLogo(ctx,r,x - z / 2,yy,z,s);
yy += z + label * .35;
}
if(s.mostrarNomes){
font(ctx,label,s,650);
const _d051 = s.namePosition === 'inside' && ctx.measureText(r.name).width <= barW * .92
? _f6f2(clamp((bh - label * 2.6 -(s.showValues ? value * 2.6 : 0))/ Math.max(1,label * 2),0,1)): 0;
ctx.globalAlpha = alpha *(1 - _d051);ctx.fillStyle = s.fg;
desenharTexto(ctx,r.name,x,yy + label,slot * .96,'center',s.ajustarRotulos,s.fonteMinima,label * 2.4);
if(_d051 > 0){
ctx.globalAlpha = alpha * _d051;
ctx.fillStyle = s.barOpacity >= 75 ? _6b77(ctx,r,s,_2827-barW/2,base-bh,barW,bh,true): s.fg;
desenharTexto(ctx,r.name,_2827,base - label,barW * .92,'center',s.ajustarRotulos,s.fonteMinima);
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
const _dfa9 = new Set(["\x72an\x6bing-ca\x6dera","re\x76\x65l\x61cao",'corrida',"escala-ac\x75mu\x6cativa","ra\x72idad\x65s","\x64istancia\x73",'altitude',"pro\x66und\x69da\x64e",'mosaico','piramide',"p\x69l\x68a-ob\x6aetos"]);
const _27bf = new Set([..._dfa9,"ev\x6fl\x75cao-visua\x6c","\x64uel\x6f-atr\x69butos",'radar',"antes-d\x65p\x6fi\x73","d\x69sp\x65rsa\x6f","mapa","c\x61\x6cen\x64ario","quiz","cam\x70e\x6fnato","sankey","contadores\x2dsimul\x74a\x6eeos","cres\x63im\x65nt\x6f"]);
/*! @license Natural Earth 1:110m — public domain / domínio público.
 * Recorte simplificado da base local naturalearth_lowres.
 * https://www.naturalearthdata.com/about/terms-of-use/ */
const _1c81 =[
["FJI","Fiji",[[[[180.0,-16.07],[180.0,-16.56],[178.73,-17.01],[178.6,-16.64],[180.0,-16.07]]],[[[177.67,-17.38],[178.37,-17.34],[178.72,-17.63],[178.55,-18.15],[177.38,-18.16],[177.29,-17.72],[177.67,-17.38]]],[[[-179.79,-16.02],[-179.92,-16.5],[-180.0,-16.56],[-180.0,-16.07],[-179.79,-16.02]]]]],
["TZA","Tanzania",[[[[33.9,-0.95],[37.7,-3.1],[37.77,-3.68],[39.2,-4.68],[38.74,-5.91],[38.8,-6.48],[39.44,-6.84],[39.19,-8.49],[39.95,-10.1],[40.32,-10.32],[39.52,-10.9],[36.51,-11.72],[34.56,-11.52],[34.28,-10.16],[33.74,-9.42],[30.74,-8.34],[30.2,-7.08],[29.62,-6.52],[29.34,-4.5],[29.75,-4.45],[30.75,-3.36],[30.47,-2.41],[30.76,-2.29],[30.82,-1.7],[30.42,-1.13],[33.9,-0.95]]]]],
["ESH","W. Sahara",[[[[-8.67,27.66],[-8.69,25.88],[-11.97,25.93],[-11.94,23.37],[-12.87,23.28],[-13.12,22.77],[-12.93,21.33],[-16.85,21.33],[-17.06,21.0],[-17.02,21.42],[-14.75,21.5],[-14.22,22.31],[-13.89,23.69],[-12.5,24.77],[-12.03,26.03],[-11.72,26.1],[-11.39,26.88],[-8.79,27.12],[-8.67,27.66]]]]],
["CAN","Canada",[[[[-122.84,49.0],[-125.62,50.42],[-127.44,50.83],[-127.99,51.72],[-127.85,52.33],[-129.13,52.76],[-129.31,53.56],[-130.51,54.29],[-130.54,54.8],[-129.98,55.29],[-130.01,55.92],[-131.71,56.55],[-133.36,58.41],[-135.48,59.79],[-137.45,58.91],[-139.04,60.0],[-141.0,60.31],[-140.99,69.71],[-136.5,68.9],[-134.41,69.63],[-132.93,69.51],[-129.79,70.19],[-129.11,69.78],[-128.36,70.01],[-128.14,70.48],[-125.76,69.48],[-124.42,70.16],[-124.29,69.4],[-122.68,69.86],[-121.47,69.8],[-117.6,69.01],[-115.25,68.91],[-113.9,68.4],[-115.3,67.9],[-113.5,67.69],[-109.95,67.98],[-108.88,67.38],[-107.79,67.89],[-108.81,68.31],[-108.17,68.65],[-106.15,68.8],[-104.34,68.02],[-103.22,68.1],[-101.45,67.65],[-98.44,67.78],[-98.56,68.4],[-97.67,68.58],[-96.12,68.24],[-96.13,67.29],[-95.49,68.09],[-94.69,68.06],[-94.23,69.07],[-96.47,70.09],[-96.39,71.19],[-95.21,71.92],[-92.88,71.32],[-91.52,70.19],[-92.41,69.7],[-90.55,69.5],[-90.55,68.47],[-89.22,69.26],[-88.02,68.62],[-88.32,67.87],[-87.35,67.2],[-85.58,68.78],[-85.52,69.88],[-82.62,69.66],[-81.28,69.16],[-81.22,68.67],[-81.96,68.13],[-81.26,67.6],[-81.39,67.11],[-83.34,66.41],[-84.74,66.26],[-85.77,66.56],[-87.32,64.78],[-88.48,64.1],[-89.91,64.03],[-90.7,63.61],[-90.77,62.96],[-91.93,62.84],[-94.24,60.9],[-94.63,60.11],[-94.68,58.95],[-93.22,58.78],[-92.3,57.09],[-90.9,57.28],[-89.04,56.85],[-85.01,55.3],[-82.27,55.15],[-82.44,54.28],[-82.13,53.28],[-81.4,52.16],[-79.91,51.21],[-79.14,51.53],[-78.6,52.56],[-79.12,54.14],[-79.83,54.67],[-78.23,55.14],[-77.1,55.84],[-76.54,56.53],[-76.62,57.2],[-77.3,58.05],[-78.52,58.8],[-77.34,59.85],[-78.11,62.32],[-77.41,62.55],[-74.67,62.18],[-73.84,62.44],[-71.68,61.53],[-71.37,61.14],[-69.59,61.06],[-69.29,58.96],[-68.37,58.8],[-67.65,58.21],[-66.2,58.77],[-64.58,60.34],[-61.4,56.97],[-61.8,56.34],[-59.57,55.2],[-57.33,54.63],[-56.94,53.78],[-56.16,53.65],[-55.76,53.27],[-55.68,52.15],[-57.13,51.42],[-58.77,51.06],[-60.03,50.24],[-66.4,50.23],[-67.24,49.51],[-68.51,49.07],[-71.1,46.82],[-70.26,46.99],[-68.65,48.3],[-66.55,49.13],[-65.06,49.23],[-64.17,48.74],[-65.12,48.07],[-64.47,46.24],[-63.17,45.74],[-61.52,45.88],[-60.52,47.01],[-60.45,46.28],[-59.8,45.92],[-61.04,45.27],[-64.25,44.27],[-65.36,43.55],[-66.12,43.62],[-66.16,44.47],[-64.43,45.29],[-67.14,45.14],[-67.79,45.7],[-67.79,47.07],[-69.24,47.45],[-70.0,46.69],[-70.66,45.46],[-71.51,45.01],[-74.87,45.0],[-76.82,43.63],[-78.72,43.63],[-79.17,43.47],[-78.94,42.86],[-82.44,41.68],[-83.14,41.98],[-82.14,43.57],[-82.55,45.35],[-83.59,45.82],[-83.47,45.99],[-84.14,46.51],[-84.6,46.44],[-84.88,46.9],[-88.38,48.3],[-89.27,48.02],[-91.64,48.14],[-94.33,48.67],[-94.82,49.39],[-95.16,49.38],[-95.16,49.0],[-122.84,49.0]]],[[[-83.99,62.45],[-83.25,62.91],[-81.88,62.9],[-83.07,62.16],[-83.77,62.18],[-83.99,62.45]]],[[[-79.78,72.8],[-80.88,73.33],[-80.83,73.69],[-78.06,73.65],[-76.34,73.1],[-76.25,72.83],[-79.78,72.8]]],[[[-80.32,62.09],[-79.93,62.39],[-79.27,62.16],[-79.66,61.63],[-80.1,61.72],[-80.32,62.09]]],[[[-93.61,74.98],[-94.16,74.59],[-96.82,74.93],[-96.29,75.38],[-94.85,75.65],[-93.61,74.98]]],[[[-93.84,77.52],[-96.17,77.56],[-96.44,77.83],[-94.42,77.82],[-93.84,77.52]]],[[[-98.63,78.87],[-95.56,78.42],[-95.83,78.06],[-97.31,77.85],[-98.12,78.08],[-98.63,78.87]]],[[[-88.15,74.39],[-92.42,74.84],[-92.89,75.88],[-93.89,76.32],[-97.12,76.75],[-96.75,77.16],[-91.61,76.78],[-90.74,76.45],[-90.97,76.07],[-89.19,75.61],[-81.13,75.71],[-80.06,75.34],[-79.83,74.92],[-81.95,74.44],[-88.15,74.39]]],[[[-111.26,78.15],[-109.85,78.0],[-110.19,77.7],[-112.05,77.41],[-113.53,77.73],[-111.26,78.15]]],[[[-111.5,78.85],[-109.66,78.6],[-112.54,78.41],[-111.5,78.85]]],[[[-55.41,51.59],[-56.8,49.81],[-56.14,50.15],[-55.47,49.94],[-55.82,49.59],[-53.48,49.25],[-53.79,48.52],[-53.09,48.69],[-52.65,47.54],[-53.07,46.66],[-54.18,46.81],[-53.96,47.63],[-54.24,47.75],[-55.4,46.88],[-56.0,46.92],[-55.29,47.39],[-56.25,47.63],[-59.27,47.6],[-59.42,47.9],[-58.8,48.25],[-59.23,48.52],[-58.39,49.13],[-57.36,50.72],[-55.87,51.63],[-55.41,51.59]]],[[[-84.46,65.37],[-81.64,64.46],[-81.55,63.98],[-80.82,64.06],[-80.1,63.73],[-80.99,63.41],[-82.55,63.65],[-83.11,64.1],[-85.52,63.05],[-85.87,63.64],[-87.22,63.54],[-86.35,64.04],[-85.88,65.74],[-85.16,65.66],[-84.98,65.22],[-84.46,65.37]]],[[[-80.75,72.06],[-77.82,72.75],[-74.23,71.77],[-74.1,71.33],[-72.24,71.56],[-71.2,70.92],[-68.79,70.53],[-67.91,70.12],[-66.97,69.19],[-68.81,68.72],[-64.86,67.85],[-63.42,66.93],[-61.85,66.86],[-62.16,66.16],[-63.92,65.0],[-66.72,66.39],[-68.02,66.26],[-68.14,65.69],[-65.32,64.38],[-64.67,63.39],[-65.01,62.67],[-68.78,63.75],[-66.33,62.28],[-66.17,61.93],[-68.88,62.33],[-71.02,62.91],[-72.24,63.4],[-71.89,63.68],[-74.83,64.68],[-74.82,64.39],[-77.71,64.23],[-78.56,64.57],[-77.9,65.31],[-73.96,65.45],[-74.29,65.81],[-73.94,66.31],[-72.65,67.28],[-73.31,68.07],[-76.87,68.89],[-76.23,69.15],[-77.29,69.77],[-78.96,70.17],[-79.49,69.87],[-81.31,69.74],[-88.68,70.41],[-89.51,70.76],[-88.47,71.22],[-89.89,71.22],[-90.21,72.24],[-89.44,73.13],[-88.41,73.54],[-85.83,73.8],[-86.56,73.16],[-85.77,72.53],[-84.85,73.34],[-82.32,73.75],[-80.6,72.72],[-80.75,72.06]]],[[[-94.5,74.13],[-92.42,74.1],[-90.51,73.86],[-92.0,72.97],[-93.2,72.77],[-94.27,72.02],[-95.41,72.06],[-96.03,72.94],[-96.02,73.44],[-94.5,74.13]]],[[[-122.85,76.12],[-119.1,77.51],[-116.2,77.65],[-116.34,76.88],[-117.11,76.53],[-121.5,75.9],[-122.85,76.12]]],[[[-133.18,54.17],[-131.75,54.12],[-132.05,52.98],[-131.18,52.18],[-131.58,52.18],[-133.05,53.41],[-133.18,54.17]]],[[[-105.49,79.3],[-100.83,78.8],[-99.67,77.91],[-105.18,78.38],[-104.21,78.68],[-105.42,78.92],[-105.49,79.3]]],[[[-123.51,48.51],[-124.01,48.37],[-125.66,48.83],[-127.03,49.81],[-128.06,49.99],[-128.36,50.77],[-125.76,50.3],[-123.51,48.51]]],[[[-121.54,74.45],[-117.56,74.19],[-115.51,73.48],[-119.22,72.52],[-120.46,71.82],[-120.46,71.38],[-123.09,70.9],[-123.62,71.34],[-125.93,71.87],[-123.94,73.68],[-124.92,74.29],[-121.54,74.45]]],[[[-107.82,75.85],[-105.88,75.97],[-105.7,75.48],[-106.31,75.01],[-109.7,74.85],[-112.22,74.42],[-113.74,74.39],[-113.87,74.72],[-111.79,75.16],[-117.71,75.22],[-116.35,76.2],[-115.4,76.48],[-112.59,76.14],[-110.81,75.55],[-109.07,75.47],[-110.5,76.43],[-109.58,76.79],[-108.55,76.68],[-107.82,75.85]]],[[[-106.52,73.08],[-105.4,72.67],[-104.46,70.99],[-100.98,70.02],[-101.09,69.58],[-102.73,69.5],[-102.09,69.12],[-102.43,68.75],[-105.96,69.18],[-113.31,68.54],[-113.85,69.01],[-116.11,69.17],[-117.34,69.96],[-112.42,70.37],[-117.9,70.54],[-118.43,70.91],[-116.11,71.31],[-119.4,71.56],[-117.87,72.71],[-115.19,73.31],[-114.17,73.12],[-114.67,72.65],[-112.44,72.96],[-111.05,72.45],[-109.92,72.96],[-109.01,72.63],[-108.19,71.65],[-107.69,72.07],[-108.4,73.09],[-106.52,73.08]]],[[[-100.44,72.71],[-101.54,73.36],[-100.36,73.84],[-97.38,73.76],[-97.12,73.47],[-98.05,72.99],[-96.54,72.56],[-96.72,71.66],[-98.36,71.27],[-99.32,71.36],[-102.5,72.51],[-102.48,72.83],[-100.44,72.71]]],[[[-106.94,73.46],[-105.26,73.64],[-104.5,73.42],[-105.38,72.76],[-106.94,73.46]]],[[[-98.5,76.72],[-97.74,76.26],[-97.7,75.74],[-98.16,75.0],[-99.81,74.9],[-100.88,75.06],[-100.86,75.64],[-102.5,75.56],[-102.57,76.34],[-98.5,76.72]]],[[[-96.02,80.6],[-94.3,80.98],[-94.74,81.21],[-92.41,81.26],[-91.13,80.72],[-87.81,80.32],[-87.02,79.66],[-85.81,79.34],[-89.04,78.29],[-92.88,78.34],[-93.95,78.75],[-93.94,79.11],[-93.15,79.38],[-94.97,79.37],[-96.71,80.16],[-96.02,80.6]]],[[[-91.59,81.89],[-86.97,82.28],[-85.5,82.65],[-83.18,82.32],[-82.42,82.86],[-79.31,83.13],[-72.83,83.23],[-65.83,83.03],[-61.85,82.63],[-61.89,82.36],[-67.66,81.5],[-65.48,81.51],[-69.47,80.62],[-71.18,79.8],[-76.91,79.32],[-75.53,79.2],[-76.22,79.02],[-75.39,78.53],[-79.76,77.21],[-79.62,76.98],[-77.91,77.02],[-77.89,76.78],[-80.56,76.18],[-83.17,76.45],[-89.49,76.47],[-89.62,76.95],[-87.77,77.18],[-88.26,77.9],[-84.98,77.54],[-86.34,78.18],[-87.96,78.37],[-87.15,78.76],[-85.38,79.0],[-85.09,79.35],[-86.51,79.74],[-86.93,80.25],[-83.41,80.1],[-81.85,80.46],[-87.6,80.52],[-89.37,80.86],[-91.37,81.55],[-91.59,81.89]]],[[[-75.22,67.44],[-76.99,67.1],[-77.24,67.59],[-76.81,68.15],[-75.9,68.29],[-75.11,68.01],[-75.22,67.44]]],[[[-98.22,70.14],[-95.65,69.11],[-96.27,68.76],[-97.62,69.06],[-98.43,68.95],[-99.8,69.4],[-98.22,70.14]]],[[[-64.52,49.87],[-62.86,49.71],[-61.81,49.11],[-63.59,49.4],[-64.52,49.87]]],[[[-64.01,47.04],[-63.66,46.55],[-62.01,46.44],[-62.87,45.97],[-64.14,46.39],[-64.39,46.73],[-64.01,47.04]]]]],
["USA","United States of America",[[[[-122.84,49.0],[-95.16,49.0],[-95.16,49.38],[-94.82,49.39],[-94.33,48.67],[-91.64,48.14],[-89.27,48.02],[-88.38,48.3],[-84.88,46.9],[-84.6,46.44],[-84.14,46.51],[-83.47,45.99],[-83.59,45.82],[-82.55,45.35],[-82.14,43.57],[-83.12,42.08],[-82.69,41.68],[-78.94,42.86],[-79.17,43.47],[-78.72,43.63],[-76.82,43.63],[-74.87,45.0],[-71.51,45.01],[-70.66,45.46],[-70.0,46.69],[-69.24,47.45],[-67.79,47.07],[-67.79,45.7],[-66.96,44.81],[-70.12,43.68],[-70.81,42.87],[-70.82,42.33],[-70.49,41.81],[-70.08,41.78],[-70.19,42.15],[-69.88,41.92],[-69.97,41.64],[-73.71,40.93],[-72.24,41.12],[-71.94,40.93],[-73.95,40.75],[-74.26,40.47],[-73.96,40.43],[-74.18,39.71],[-74.91,38.94],[-75.53,39.5],[-75.06,38.4],[-75.94,37.22],[-75.72,37.94],[-76.23,38.32],[-76.35,39.15],[-76.54,38.72],[-76.33,38.08],[-76.99,38.24],[-76.3,37.92],[-76.26,36.97],[-75.97,36.9],[-75.73,35.55],[-76.36,34.81],[-77.4,34.51],[-79.06,33.49],[-81.34,31.44],[-81.31,30.04],[-80.06,26.88],[-80.38,25.21],[-81.17,25.2],[-81.71,25.87],[-82.86,27.89],[-82.65,28.55],[-83.71,29.94],[-84.1,30.09],[-85.11,29.64],[-86.4,30.4],[-89.59,30.16],[-89.22,29.29],[-89.41,29.16],[-90.88,29.15],[-91.63,29.68],[-92.5,29.55],[-93.23,29.78],[-94.69,29.48],[-97.14,27.83],[-97.38,26.69],[-97.14,25.87],[-97.53,25.84],[-99.02,26.37],[-99.52,27.54],[-100.96,29.38],[-101.66,29.78],[-102.48,29.76],[-103.11,28.97],[-103.94,29.27],[-104.46,29.57],[-105.04,30.64],[-106.51,31.75],[-108.24,31.75],[-108.24,31.34],[-111.02,31.33],[-114.81,32.53],[-114.72,32.72],[-117.13,32.54],[-117.3,33.05],[-118.52,34.03],[-120.62,34.61],[-120.74,35.16],[-121.71,36.16],[-122.51,37.78],[-123.73,38.95],[-123.87,39.77],[-124.4,40.31],[-124.21,42.0],[-124.53,42.77],[-123.9,45.52],[-124.08,46.86],[-124.69,48.18],[-124.57,48.38],[-123.12,48.04],[-122.59,47.1],[-122.34,47.36],[-122.84,49.0]]],[[[-155.86,20.27],[-154.81,19.51],[-155.69,18.92],[-156.07,19.7],[-155.86,20.27]]],[[[-156.0,20.76],[-156.41,20.57],[-156.71,20.93],[-156.61,21.01],[-156.0,20.76]]],[[[-157.25,21.22],[-156.79,21.07],[-157.33,21.1],[-157.25,21.22]]],[[[-158.03,21.72],[-157.65,21.32],[-157.71,21.26],[-158.13,21.31],[-158.29,21.58],[-158.03,21.72]]],[[[-159.37,22.21],[-159.46,21.88],[-159.8,22.07],[-159.6,22.24],[-159.37,22.21]]],[[[-167.46,60.21],[-165.67,60.29],[-165.58,59.91],[-166.19,59.75],[-167.46,60.21]]],[[[-153.23,57.97],[-152.14,57.59],[-154.01,56.73],[-154.52,56.99],[-154.67,57.46],[-153.23,57.97]]],[[[-140.99,69.71],[-141.0,60.31],[-139.04,60.0],[-137.45,58.91],[-135.48,59.79],[-133.36,58.41],[-131.71,56.55],[-130.01,55.92],[-129.98,55.29],[-130.54,54.8],[-131.97,55.5],[-132.25,56.37],[-133.54,57.18],[-134.08,58.12],[-136.63,58.21],[-139.87,59.54],[-142.57,60.08],[-143.96,60.0],[-147.11,60.88],[-148.22,60.67],[-148.02,59.98],[-151.72,59.16],[-151.86,59.74],[-151.41,60.73],[-150.35,61.03],[-150.62,61.28],[-154.02,59.35],[-153.29,58.86],[-154.23,58.15],[-156.31,57.42],[-156.56,56.98],[-158.12,56.46],[-158.43,55.99],[-163.07,54.69],[-164.94,54.57],[-161.8,55.89],[-160.56,56.01],[-158.68,57.02],[-157.72,57.57],[-157.55,58.33],[-157.04,58.92],[-158.19,58.62],[-158.52,58.79],[-159.06,58.42],[-159.71,58.93],[-159.98,58.57],[-160.36,59.07],[-161.97,58.67],[-161.87,59.63],[-162.52,59.99],[-163.82,59.8],[-165.35,60.51],[-165.35,61.07],[-166.12,61.5],[-165.73,62.07],[-164.56,63.15],[-163.07,63.06],[-162.26,63.54],[-161.53,63.46],[-160.77,63.77],[-160.96,64.22],[-161.52,64.4],[-160.78,64.79],[-162.76,64.34],[-163.55,64.56],[-164.96,64.45],[-166.43,64.69],[-168.11,65.67],[-164.47,66.58],[-163.65,66.58],[-163.79,66.08],[-161.68,66.12],[-165.39,68.04],[-166.76,68.36],[-166.2,68.88],[-164.43,68.92],[-163.17,69.37],[-162.93,69.86],[-161.91,70.33],[-159.04,70.89],[-158.12,70.82],[-156.58,71.36],[-155.07,71.15],[-154.34,70.7],[-152.21,70.83],[-152.27,70.6],[-150.74,70.43],[-144.92,69.99],[-143.59,70.15],[-140.99,69.71]]],[[[-171.73,63.78],[-170.49,63.69],[-168.69,63.3],[-169.53,62.98],[-170.67,63.38],[-171.55,63.32],[-171.79,63.41],[-171.73,63.78]]]]],
["KAZ","K\x61z\x61khst\x61n",[[[[87.36,49.21],[86.6,48.55],[85.77,48.46],[85.72,47.45],[85.16,47.0],[83.18,47.33],[82.46,45.54],[79.97,44.92],[80.87,43.18],[80.18,42.92],[80.26,42.35],[79.14,42.86],[75.64,42.88],[74.21,43.3],[73.65,43.09],[73.49,42.5],[71.84,42.85],[71.19,42.7],[70.96,42.27],[69.07,41.38],[68.63,40.67],[68.26,40.66],[67.99,41.14],[66.71,41.17],[66.51,41.99],[66.02,41.99],[66.1,43.0],[64.9,43.73],[62.01,43.5],[61.06,44.41],[58.5,45.59],[55.93,45.0],[55.97,41.31],[55.46,41.26],[54.76,42.04],[54.08,42.32],[52.5,41.78],[52.69,42.44],[52.5,42.79],[51.34,43.13],[50.31,44.61],[51.28,44.51],[51.32,45.25],[53.04,45.26],[53.04,46.85],[51.19,47.05],[49.1,46.4],[48.59,46.56],[48.69,47.08],[48.06,47.74],[47.32,47.72],[46.47,48.39],[47.04,49.15],[46.75,49.36],[47.55,50.45],[48.58,49.87],[48.7,50.61],[50.77,51.69],[52.33,51.72],[55.72,50.62],[56.78,51.04],[58.36,51.06],[59.64,50.55],[59.93,50.84],[61.34,50.8],[61.59,51.27],[59.97,51.96],[60.93,52.45],[60.74,52.72],[61.7,52.98],[60.98,53.66],[61.44,54.01],[65.18,54.35],[69.07,55.39],[70.87,55.17],[71.18,54.13],[72.22,54.38],[73.51,54.04],[73.43,53.49],[74.38,53.55],[76.89,54.49],[76.53,54.18],[77.8,53.4],[80.04,50.86],[80.57,51.39],[81.95,50.81],[83.38,51.07],[85.54,49.69],[86.83,49.83],[87.36,49.21]]]]],
["UZB","\x55z\x62\x65kistan",[[[[55.97,41.31],[55.93,45.0],[58.5,45.59],[61.06,44.41],[62.01,43.5],[64.9,43.73],[66.1,43.0],[66.02,41.99],[66.51,41.99],[66.71,41.17],[67.99,41.14],[68.26,40.66],[68.63,40.67],[69.07,41.38],[70.96,42.27],[71.26,42.17],[70.42,41.52],[71.16,41.14],[71.87,41.39],[73.06,40.87],[71.77,40.15],[70.6,40.22],[70.67,40.96],[69.33,40.73],[68.54,39.53],[67.7,39.58],[67.44,39.14],[68.18,38.9],[68.39,38.16],[67.83,37.14],[66.52,37.36],[66.55,37.97],[64.17,38.89],[62.37,40.05],[61.88,41.08],[60.47,41.22],[60.08,41.43],[59.98,42.22],[58.63,42.75],[56.93,41.83],[57.1,41.32],[55.97,41.31]]]]],
["PNG","Papua New Guinea",[[[[141.0,-2.6],[144.58,-3.86],[145.83,-4.88],[145.98,-5.47],[147.65,-6.08],[147.89,-6.61],[146.97,-6.72],[147.19,-7.39],[148.08,-8.04],[148.73,-9.1],[149.31,-9.07],[149.27,-9.51],[150.04,-9.68],[149.74,-9.87],[150.8,-10.29],[150.69,-10.58],[147.91,-10.13],[146.57,-8.94],[146.05,-8.07],[144.74,-7.63],[143.29,-8.25],[143.41,-8.98],[142.63,-9.33],[141.03,-9.12],[141.0,-2.6]]],[[[152.64,-3.66],[153.14,-4.5],[152.83,-4.77],[152.41,-3.79],[150.66,-2.74],[150.94,-2.5],[152.64,-3.66]]],[[[151.98,-5.48],[149.71,-6.32],[148.32,-5.75],[148.4,-5.44],[149.85,-5.51],[150.14,-5.0],[150.24,-5.53],[150.81,-5.46],[151.65,-4.76],[151.54,-4.17],[152.14,-4.15],[152.32,-4.87],[151.98,-5.48]]],[[[154.51,-5.14],[156.02,-6.54],[155.88,-6.82],[155.6,-6.92],[155.17,-6.54],[154.51,-5.14]]]]],
["IDN","\x49n\x64ones\x69a",[[[[141.0,-2.6],[141.03,-9.12],[140.14,-8.3],[139.13,-8.1],[138.88,-8.38],[137.61,-8.41],[138.04,-7.6],[138.67,-7.32],[137.93,-5.39],[135.99,-4.55],[135.16,-4.46],[133.66,-3.54],[133.37,-4.02],[132.98,-4.11],[132.75,-3.31],[131.99,-2.82],[133.78,-2.48],[133.7,-2.21],[132.23,-2.21],[131.84,-1.62],[130.94,-1.43],[130.52,-0.94],[132.38,-0.37],[133.99,-0.78],[134.42,-2.77],[135.46,-3.37],[136.29,-2.31],[137.44,-1.7],[138.33,-1.7],[141.0,-2.6]]],[[[124.97,-8.89],[125.09,-9.39],[124.44,-10.14],[123.46,-10.24],[123.98,-9.29],[124.97,-8.89]]],[[[134.21,-6.9],[134.11,-6.14],[134.5,-5.45],[134.72,-6.21],[134.21,-6.9]]],[[[117.88,4.14],[117.31,3.23],[118.05,2.29],[117.88,1.83],[119.0,0.9],[117.81,0.78],[117.48,0.1],[117.52,-0.8],[116.56,-1.49],[116.15,-4.01],[116.0,-3.66],[114.86,-4.11],[114.47,-3.5],[113.26,-3.12],[112.07,-3.48],[111.7,-2.99],[110.22,-2.93],[110.07,-1.59],[109.57,-1.31],[109.09,-0.46],[108.95,0.42],[109.07,1.34],[109.66,2.01],[109.83,1.34],[110.51,0.77],[111.8,0.9],[112.86,1.5],[113.81,1.22],[114.62,1.43],[115.87,4.31],[117.88,4.14]]],[[[128.14,-2.84],[130.47,-3.09],[130.83,-3.86],[129.99,-3.45],[127.9,-3.39],[128.14,-2.84]]],[[[126.87,-3.79],[126.18,-3.61],[125.99,-3.18],[127.0,-3.13],[127.25,-3.46],[126.87,-3.79]]],[[[127.93,2.17],[128.0,1.63],[128.59,1.54],[128.69,1.13],[128.64,0.26],[128.12,0.36],[127.97,-0.25],[128.38,-0.78],[128.1,-0.9],[127.4,1.01],[127.93,2.17]]],[[[122.93,0.88],[124.08,0.92],[125.07,1.64],[125.24,1.42],[124.44,0.43],[123.69,0.24],[122.72,0.43],[120.18,0.24],[120.04,-0.52],[120.94,-1.41],[121.48,-0.96],[123.34,-0.62],[123.26,-1.08],[122.82,-0.93],[122.39,-1.52],[121.51,-1.9],[122.45,-3.19],[122.27,-3.53],[123.17,-4.68],[123.16,-5.34],[122.63,-5.63],[122.24,-5.28],[122.72,-4.46],[121.74,-4.85],[121.49,-4.57],[121.62,-4.19],[120.9,-3.6],[120.97,-2.63],[120.31,-2.93],[120.43,-5.53],[119.8,-5.67],[119.37,-5.38],[119.65,-4.46],[119.5,-3.49],[119.08,-3.49],[118.77,-2.8],[119.83,0.15],[120.89,1.31],[122.93,0.88]]],[[[120.72,-10.24],[118.97,-9.56],[119.9,-9.36],[120.78,-9.97],[120.72,-10.24]]],[[[121.34,-8.54],[122.01,-8.46],[122.9,-8.09],[122.76,-8.65],[121.25,-8.93],[119.92,-8.81],[119.92,-8.44],[120.72,-8.24],[121.34,-8.54]]],[[[118.26,-8.36],[118.88,-8.28],[119.13,-8.71],[116.74,-9.03],[117.08,-8.46],[117.63,-8.45],[117.9,-8.1],[118.26,-8.36]]],[[[108.49,-6.42],[108.62,-6.78],[110.54,-6.88],[110.76,-6.47],[112.61,-6.95],[112.98,-7.59],[114.48,-7.78],[115.71,-8.37],[114.56,-8.75],[113.46,-8.35],[108.28,-7.77],[106.45,-7.35],[106.28,-6.92],[105.37,-6.85],[106.05,-5.9],[107.27,-5.95],[108.49,-6.42]]],[[[104.37,-1.08],[104.89,-2.34],[105.62,-2.43],[106.11,-3.06],[105.82,-5.85],[104.71,-5.87],[102.58,-4.22],[100.14,-0.65],[99.26,0.18],[98.6,1.82],[95.38,4.97],[95.29,5.48],[97.48,5.25],[100.64,2.1],[101.66,2.08],[102.5,1.4],[103.08,0.56],[103.84,0.1],[103.44,-0.71],[104.37,-1.08]]]]],
["ARG","Ar\x67ent\x69n\x61",[[[[-68.63,-52.64],[-67.75,-53.85],[-66.45,-54.45],[-65.05,-54.7],[-65.5,-55.2],[-66.45,-55.25],[-66.96,-54.9],[-68.63,-54.87],[-68.63,-52.64]]],[[[-57.63,-30.22],[-58.5,-34.43],[-57.23,-35.29],[-57.36,-35.98],[-56.74,-36.41],[-56.79,-36.9],[-57.75,-38.18],[-59.23,-38.72],[-62.34,-38.83],[-62.15,-40.68],[-62.75,-41.03],[-63.77,-41.17],[-64.73,-40.8],[-65.12,-41.06],[-64.98,-42.06],[-64.3,-42.36],[-63.76,-42.04],[-63.46,-42.56],[-65.18,-43.5],[-65.57,-45.04],[-66.51,-45.04],[-67.29,-45.55],[-67.58,-46.3],[-66.6,-47.03],[-65.64,-47.24],[-65.99,-48.13],[-67.17,-48.7],[-67.82,-49.87],[-69.14,-50.73],[-68.82,-51.77],[-68.15,-52.35],[-71.91,-52.01],[-72.33,-51.43],[-72.31,-50.68],[-72.98,-50.74],[-73.33,-50.38],[-73.42,-49.32],[-72.65,-48.88],[-72.33,-48.24],[-72.45,-47.74],[-71.55,-45.56],[-71.66,-44.97],[-71.22,-44.78],[-71.33,-44.41],[-71.79,-44.21],[-71.46,-43.79],[-71.92,-43.41],[-72.15,-42.25],[-71.75,-42.05],[-71.92,-40.83],[-71.41,-38.92],[-70.81,-38.55],[-71.12,-36.66],[-70.36,-36.01],[-70.39,-35.17],[-69.82,-34.19],[-69.81,-33.27],[-70.54,-31.37],[-69.92,-30.34],[-70.01,-29.37],[-69.66,-28.46],[-68.3,-26.9],[-68.59,-26.51],[-68.42,-24.52],[-67.33,-24.03],[-67.11,-22.74],[-66.27,-21.83],[-64.96,-22.08],[-64.38,-22.8],[-63.99,-21.99],[-62.85,-22.03],[-60.85,-23.88],[-57.78,-25.16],[-57.63,-25.6],[-58.62,-27.12],[-56.49,-27.55],[-55.7,-27.39],[-54.79,-26.62],[-54.63,-25.74],[-54.13,-25.55],[-53.63,-26.12],[-53.65,-26.92],[-55.16,-27.88],[-57.63,-30.22]]]]],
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
["GRL","Gr\x65\x65nl\x61nd",[[[[-46.76,82.63],[-43.41,83.23],[-39.9,83.18],[-38.62,83.55],[-27.1,83.52],[-20.85,82.73],[-22.69,82.34],[-31.9,82.2],[-24.84,81.79],[-22.9,82.09],[-22.07,81.73],[-23.17,81.15],[-15.77,81.91],[-12.77,81.72],[-12.21,81.29],[-16.85,80.35],[-20.05,80.18],[-17.73,80.13],[-19.7,78.75],[-19.67,77.64],[-18.47,76.99],[-21.68,76.63],[-19.83,76.1],[-19.6,75.25],[-20.67,75.16],[-19.37,74.3],[-21.59,74.22],[-20.43,73.82],[-20.76,73.46],[-23.57,73.31],[-22.31,72.63],[-22.3,72.18],[-24.28,72.6],[-24.79,72.33],[-22.13,71.47],[-21.75,70.66],[-23.54,70.47],[-25.54,71.43],[-25.2,70.75],[-26.36,70.23],[-22.35,70.13],[-27.75,68.47],[-31.78,68.12],[-32.81,67.74],[-34.2,66.68],[-36.35,65.98],[-39.81,65.46],[-40.67,64.84],[-40.68,64.14],[-41.19,63.48],[-42.82,62.68],[-42.42,61.9],[-43.38,60.1],[-44.79,60.04],[-46.26,60.85],[-48.26,60.86],[-49.23,61.41],[-49.9,62.38],[-51.63,63.63],[-52.14,64.28],[-52.28,65.18],[-53.66,66.1],[-53.3,66.84],[-53.97,67.19],[-52.98,68.36],[-51.48,68.73],[-50.87,69.93],[-53.46,69.28],[-54.68,69.61],[-54.75,70.29],[-54.36,70.82],[-51.39,70.57],[-54.0,71.55],[-55.0,71.41],[-55.83,71.65],[-54.72,72.59],[-57.32,74.71],[-58.6,75.1],[-58.59,75.52],[-61.27,76.1],[-68.5,76.06],[-71.4,77.01],[-66.76,77.38],[-73.3,78.04],[-73.16,78.43],[-65.71,79.39],[-65.32,79.76],[-68.02,80.12],[-67.15,80.52],[-62.23,81.32],[-62.65,81.77],[-57.21,82.19],[-54.13,82.2],[-53.04,81.89],[-50.39,82.44],[-44.52,81.66],[-46.9,82.2],[-46.76,82.63]]]]],
["ATF","Fr. S. Antarctic Lands",[[[[68.94,-48.63],[70.53,-49.07],[70.56,-49.26],[70.28,-49.71],[68.75,-49.78],[68.94,-48.63]]]]],
["TLS","Tim\x6fr-Le\x73\x74e",[[[[124.97,-8.89],[125.95,-8.43],[127.34,-8.4],[125.09,-9.39],[124.97,-8.89]]]]],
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
["NIC","N\x69\x63arag\x75a",[[[[-83.66,10.94],[-83.9,10.73],[-84.67,11.08],[-85.71,11.09],[-87.67,12.91],[-86.73,13.26],[-86.76,13.75],[-86.1,14.04],[-85.8,13.84],[-84.92,14.79],[-84.45,14.62],[-83.15,15.0],[-83.86,11.37],[-83.66,10.94]]]]],
["HND","Honduras",[[[[-83.15,15.0],[-84.45,14.62],[-84.92,14.79],[-85.8,13.84],[-86.1,14.04],[-86.76,13.75],[-86.73,13.26],[-87.32,12.98],[-87.79,13.38],[-87.86,13.89],[-88.5,13.85],[-89.35,14.42],[-89.15,15.07],[-87.9,15.86],[-84.98,16.0],[-83.15,15.0]]]]],
["SLV","El Salvador",[[[[-89.35,14.42],[-88.5,13.85],[-87.72,13.79],[-87.9,13.15],[-90.1,13.74],[-89.35,14.42]]]]],
["GTM","Gu\x61te\x6dala",[[[[-92.23,14.54],[-92.23,15.25],[-91.75,16.07],[-90.46,16.07],[-90.44,16.41],[-91.45,17.25],[-91.0,17.25],[-91.0,17.82],[-89.14,17.81],[-89.23,15.89],[-88.23,15.73],[-89.15,15.07],[-89.35,14.42],[-90.1,13.74],[-91.23,13.93],[-92.23,14.54]]]]],
["BLZ","Belize",[[[[-89.14,17.81],[-88.49,18.49],[-88.11,18.35],[-88.36,16.53],[-88.93,15.89],[-89.23,15.89],[-89.14,17.81]]]]],
["VEN","V\x65n\x65zuel\x61",[[[[-61.41,5.96],[-60.6,4.92],[-60.97,4.54],[-63.09,3.77],[-64.82,4.06],[-64.37,3.8],[-64.27,2.5],[-63.42,2.41],[-63.37,2.2],[-65.55,0.79],[-66.33,0.72],[-66.88,1.25],[-67.18,2.25],[-67.81,2.82],[-67.3,3.32],[-67.82,4.5],[-67.34,6.1],[-69.39,6.1],[-70.09,6.96],[-71.96,6.99],[-72.44,7.42],[-72.44,8.41],[-72.79,9.09],[-73.3,9.15],[-72.91,10.45],[-71.97,11.61],[-71.33,11.78],[-71.36,11.54],[-71.95,11.42],[-71.63,10.45],[-72.07,9.87],[-71.7,9.07],[-71.26,9.14],[-71.04,9.86],[-71.35,10.21],[-71.4,10.97],[-70.16,11.38],[-70.29,11.85],[-69.94,12.16],[-69.58,11.46],[-68.88,11.44],[-68.19,10.55],[-66.23,10.65],[-65.66,10.2],[-64.89,10.08],[-64.32,10.64],[-61.88,10.72],[-62.73,10.42],[-62.39,9.95],[-61.59,9.87],[-60.83,9.38],[-60.67,8.58],[-59.76,8.37],[-60.55,7.78],[-60.64,7.41],[-60.3,7.04],[-61.16,6.7],[-61.41,5.96]]]]],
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
["MRT","\x4d\x61u\x72itania",[[[[-17.06,21.0],[-16.85,21.33],[-12.93,21.33],[-13.12,22.77],[-12.87,23.28],[-11.94,23.37],[-11.97,25.93],[-8.69,25.88],[-8.68,27.4],[-4.92,24.97],[-6.45,24.96],[-5.32,16.2],[-5.54,15.5],[-9.55,15.49],[-10.65,15.13],[-11.67,15.39],[-11.83,14.8],[-12.17,14.62],[-13.44,16.04],[-14.58,16.6],[-16.12,16.46],[-16.46,16.14],[-16.15,18.11],[-16.28,20.09],[-17.06,21.0]]]]],
["BEN","Benin",[[[[2.69,6.26],[1.87,6.14],[1.62,6.83],[1.66,9.13],[1.43,9.83],[0.77,10.47],[1.45,11.55],[2.85,12.24],[3.61,11.66],[3.8,10.73],[3.71,10.06],[2.72,8.51],[2.69,6.26]]]]],
["NER","Niger",[[[[14.85,22.86],[15.1,21.31],[15.9,20.39],[15.25,16.63],[13.97,15.68],[13.54,14.37],[13.96,14.0],[13.95,13.35],[14.6,13.33],[14.18,12.48],[13.08,13.6],[12.3,13.04],[10.99,13.39],[9.01,12.83],[7.8,13.34],[6.82,13.12],[5.44,13.87],[4.11,13.53],[3.61,11.66],[2.85,12.24],[2.15,11.94],[2.18,12.63],[1.02,12.85],[0.99,13.34],[0.43,13.99],[0.37,14.93],[1.02,14.97],[1.39,15.32],[3.64,15.57],[3.72,16.18],[4.27,16.85],[4.27,19.16],[5.68,19.6],[12.0,23.47],[13.58,23.04],[14.14,22.49],[14.85,22.86]]]]],
["NGA","Nigeria",[[[[2.69,6.26],[2.72,8.51],[3.71,10.06],[3.68,12.55],[4.37,13.75],[5.44,13.87],[6.82,13.12],[7.8,13.34],[9.01,12.83],[10.99,13.39],[12.3,13.04],[13.08,13.6],[14.58,12.09],[14.42,11.57],[13.57,10.8],[11.75,6.98],[11.06,6.64],[10.12,7.04],[9.23,6.44],[8.5,4.77],[5.9,4.26],[4.33,6.27],[2.69,6.26]]]]],
["CMR","Cameroon",[[[[14.5,12.86],[14.89,12.22],[14.92,10.89],[15.47,9.98],[14.17,10.02],[13.95,9.55],[14.98,8.8],[15.44,7.69],[14.54,6.23],[14.48,4.73],[15.86,3.01],[15.94,1.73],[14.34,2.23],[9.65,2.28],[9.8,3.07],[8.49,4.5],[8.76,5.48],[9.23,6.44],[10.12,7.04],[11.06,6.64],[11.75,6.98],[13.57,10.8],[14.42,11.57],[14.58,12.09],[14.18,12.48],[14.5,12.86]]]]],
["TGO","Togo",[[[[0.9,11.0],[0.77,10.47],[1.43,9.83],[1.66,9.13],[1.62,6.83],[1.87,6.14],[1.06,5.93],[0.57,6.91],[0.71,8.31],[0.46,8.68],[0.37,10.19],[-0.05,10.71],[0.02,11.02],[0.9,11.0]]]]],
["GHA","Ghana",[[[[0.02,11.02],[0.71,8.31],[0.57,6.91],[1.06,5.93],[-1.96,4.71],[-2.86,4.99],[-3.24,6.25],[-2.56,8.22],[-2.94,10.96],[0.02,11.02]]]]],
["CIV","Côte d'Ivoire",[[[[-8.03,10.21],[-6.85,10.14],[-6.21,10.52],[-6.05,10.1],[-5.4,10.37],[-4.33,9.61],[-3.51,9.9],[-2.83,9.64],[-2.56,8.22],[-3.24,6.25],[-2.86,4.99],[-4.65,5.17],[-7.71,4.36],[-7.57,5.71],[-8.6,6.47],[-8.3,8.32],[-7.83,8.58],[-8.31,9.79],[-8.03,10.21]]]]],
["GIN","Guinea",[[[[-13.7,12.59],[-11.51,12.44],[-11.46,12.08],[-11.04,12.21],[-10.17,11.84],[-9.13,12.31],[-8.38,11.39],[-8.62,10.81],[-8.28,10.79],[-8.03,10.21],[-8.31,9.79],[-7.83,8.58],[-8.3,8.32],[-8.28,7.69],[-8.72,7.71],[-8.93,7.31],[-9.21,7.31],[-9.76,8.54],[-10.51,8.35],[-10.62,9.27],[-11.12,10.05],[-12.43,9.84],[-13.25,8.9],[-15.13,11.04],[-14.69,11.53],[-13.74,11.81],[-13.7,12.59]]]]],
["GNB","Gui\x6eea\x2dBis\x73au",[[[[-16.68,12.38],[-13.7,12.59],[-13.74,11.81],[-14.69,11.53],[-15.13,11.04],[-16.09,11.52],[-16.68,12.38]]]]],
["LBR","Liberia",[[[[-8.44,7.69],[-8.6,6.47],[-7.57,5.71],[-7.71,4.36],[-9.0,4.83],[-11.44,6.79],[-10.23,8.41],[-9.76,8.54],[-9.21,7.31],[-8.44,7.69]]]]],
["SLE","Sierra Leone",[[[[-13.25,8.9],[-12.43,9.84],[-11.12,10.05],[-10.62,9.27],[-10.51,8.35],[-10.23,8.41],[-11.44,6.79],[-12.95,7.8],[-13.25,8.9]]]]],
["BFA","Burkina Faso",[[[[-5.4,10.37],[-5.22,11.71],[-4.43,12.54],[-4.28,13.23],[-3.1,13.54],[-2.0,14.56],[-1.07,14.97],[0.37,14.93],[0.43,13.99],[0.99,13.34],[1.02,12.85],[2.18,12.63],[1.94,11.64],[0.9,11.0],[-2.94,10.96],[-2.83,9.64],[-3.51,9.9],[-4.33,9.61],[-5.4,10.37]]]]],
["CAF","Central African Rep.",[[[[27.37,5.23],[25.65,5.26],[24.81,4.9],[24.41,5.11],[23.3,4.61],[22.84,4.71],[22.41,4.03],[20.93,4.32],[19.47,5.03],[18.54,4.2],[18.45,3.5],[17.13,3.73],[16.01,2.27],[15.86,3.01],[14.48,4.73],[14.46,5.45],[14.54,6.23],[15.28,7.42],[17.96,7.89],[18.91,8.63],[18.81,8.98],[20.06,9.01],[21.0,9.48],[21.72,10.57],[22.86,11.14],[23.55,10.09],[23.46,8.95],[25.11,7.83],[25.12,7.5],[26.21,6.55],[26.47,5.95],[27.37,5.23]]]]],
["COG","Congo",[[[[18.45,3.5],[17.9,1.74],[17.64,-0.42],[16.41,-1.74],[15.97,-2.71],[16.01,-3.54],[14.58,-4.97],[14.14,-4.51],[13.6,-4.5],[13.26,-4.88],[12.62,-4.44],[11.91,-5.04],[11.09,-3.98],[11.86,-3.43],[11.48,-2.77],[12.5,-2.39],[12.58,-1.95],[13.11,-2.43],[13.99,-2.47],[14.43,-1.33],[14.32,-0.55],[13.84,0.04],[14.28,1.2],[13.28,1.31],[13.08,2.27],[14.34,2.23],[15.94,1.73],[16.54,3.2],[17.13,3.73],[18.45,3.5]]]]],
["GAB","Gabon",[[[[11.28,2.26],[12.95,2.32],[13.28,1.31],[14.28,1.2],[13.84,0.04],[14.32,-0.55],[14.43,-1.33],[13.99,-2.47],[13.11,-2.43],[12.58,-1.95],[12.5,-2.39],[11.48,-2.77],[11.86,-3.43],[11.09,-3.98],[8.8,-1.11],[9.49,1.01],[11.29,1.06],[11.28,2.26]]]]],
["GNQ","Eq. Guinea",[[[[9.65,2.28],[11.28,2.26],[11.29,1.06],[9.49,1.01],[9.31,1.16],[9.65,2.28]]]]],
["ZMB","Zambia",[[[[30.74,-8.34],[33.23,-9.68],[33.49,-10.53],[33.11,-11.61],[33.31,-12.44],[32.69,-13.71],[33.21,-13.97],[30.18,-14.8],[30.27,-15.51],[28.95,-16.04],[27.04,-17.94],[25.26,-17.74],[24.68,-17.35],[23.22,-17.52],[21.89,-16.08],[21.93,-12.9],[24.02,-12.91],[23.91,-10.93],[24.26,-10.95],[24.31,-11.26],[25.42,-11.33],[25.75,-11.78],[26.55,-11.92],[27.16,-11.61],[27.39,-12.13],[28.16,-12.27],[28.93,-13.25],[29.7,-13.26],[29.62,-12.18],[29.34,-12.36],[28.37,-11.79],[28.67,-9.61],[28.45,-9.16],[29.0,-8.41],[30.74,-8.34]]]]],
["MWI","Malawi",[[[[32.76,-9.23],[33.74,-9.42],[34.28,-10.16],[34.56,-13.58],[35.27,-13.89],[35.69,-14.61],[35.77,-15.9],[35.34,-16.11],[35.03,-16.8],[34.38,-16.18],[34.46,-14.61],[32.69,-13.71],[33.31,-12.44],[33.11,-11.61],[33.49,-10.53],[33.23,-9.68],[32.76,-9.23]]]]],
["MOZ","Moza\x6dbique",[[[[34.56,-11.52],[37.47,-11.57],[39.52,-10.9],[40.32,-10.32],[40.78,-14.69],[40.09,-16.1],[39.45,-16.72],[37.41,-17.59],[34.79,-19.78],[34.7,-20.5],[35.56,-22.09],[35.46,-24.12],[33.01,-25.36],[32.57,-25.73],[32.92,-26.22],[32.83,-26.74],[32.07,-26.73],[31.75,-25.48],[31.93,-24.37],[31.19,-22.25],[32.66,-20.3],[32.85,-16.71],[31.17,-15.86],[30.34,-15.88],[30.18,-14.8],[33.21,-13.97],[34.46,-14.61],[34.38,-16.18],[35.03,-16.8],[35.34,-16.11],[35.77,-15.9],[35.69,-14.61],[35.27,-13.89],[34.56,-13.58],[34.28,-12.28],[34.56,-11.52]]]]],
["SWZ","eSwatini",[[[[32.07,-26.73],[31.87,-27.18],[31.28,-27.29],[30.69,-26.74],[31.04,-25.73],[31.84,-25.84],[32.07,-26.73]]]]],
["AGO","Angola",[[[[13.0,-4.78],[12.63,-4.99],[12.18,-5.79],[11.91,-5.04],[12.62,-4.44],[13.0,-4.78]]],[[[12.32,-6.1],[16.33,-5.88],[17.47,-8.07],[19.02,-7.99],[19.42,-7.16],[20.09,-6.94],[20.6,-6.94],[20.51,-7.3],[21.73,-7.29],[21.88,-9.52],[22.21,-9.89],[22.16,-11.08],[23.46,-10.87],[23.91,-10.93],[24.02,-11.24],[24.02,-12.91],[21.93,-12.9],[21.89,-16.08],[23.22,-17.52],[21.38,-17.93],[18.96,-17.79],[18.26,-17.31],[14.06,-17.42],[13.46,-16.97],[11.73,-17.3],[11.64,-16.67],[12.18,-14.45],[12.74,-13.14],[13.63,-12.04],[13.74,-11.3],[12.88,-9.17],[13.24,-8.56],[12.32,-6.1]]]]],
["BDI","Burundi",[[[[30.47,-2.41],[30.75,-3.36],[29.75,-4.45],[29.34,-4.5],[29.02,-2.84],[29.63,-2.92],[29.94,-2.35],[30.47,-2.41]]]]],
["ISR","Israel",[[[[35.82,33.28],[35.55,32.39],[35.18,32.53],[34.97,31.87],[35.23,31.75],[34.93,31.35],[35.4,31.49],[35.42,31.1],[34.92,29.5],[34.27,31.22],[35.1,33.08],[35.82,33.28]]]]],
["LBN","Lebanon",[[[[35.82,33.28],[35.13,33.09],[36.0,34.64],[36.45,34.59],[36.61,34.2],[35.82,33.28]]]]],
["MDG","M\x61daga\x73c\x61r",[[[[49.19,-12.04],[50.06,-13.56],[50.38,-15.71],[50.2,-16.0],[49.86,-15.41],[49.67,-15.71],[49.77,-16.88],[49.5,-17.11],[49.44,-17.95],[47.1,-24.94],[45.41,-25.6],[44.04,-24.99],[43.35,-22.78],[43.43,-21.34],[43.89,-21.16],[44.46,-19.44],[43.96,-17.41],[44.45,-16.22],[46.31,-15.78],[47.71,-14.59],[48.01,-14.09],[47.87,-13.66],[48.29,-13.78],[49.19,-12.04]]]]],
["PSE","Pale\x73tin\x65",[[[[35.4,31.49],[34.93,31.35],[35.23,31.75],[34.97,31.87],[35.18,32.53],[35.55,32.39],[35.4,31.49]]]]],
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
["BGD","Banglad\x65s\x68",[[[[92.15,23.63],[92.65,21.32],[92.3,21.48],[92.37,20.67],[91.42,22.77],[90.5,22.81],[90.59,22.39],[90.27,21.84],[89.03,22.06],[88.53,23.63],[88.7,24.23],[88.08,24.5],[88.93,25.24],[88.21,25.77],[88.56,26.45],[89.83,25.97],[89.92,25.27],[92.38,24.98],[91.92,24.13],[91.47,24.07],[91.16,23.5],[91.71,22.99],[91.87,23.62],[92.15,23.63]]]]],
["BTN","Bhutan",[[[[90.02,28.3],[92.1,27.45],[92.03,26.84],[89.74,26.72],[88.84,27.1],[89.48,28.04],[90.02,28.3]]]]],
["NPL","Nepal",[[[[88.12,27.88],[88.06,26.41],[87.23,26.4],[85.25,26.73],[84.68,27.23],[83.3,27.36],[80.09,28.79],[80.48,29.73],[81.53,30.42],[85.82,28.2],[88.12,27.88]]]]],
["PAK","Pakistan",[[[[77.84,35.49],[76.87,34.65],[75.76,34.5],[74.24,34.75],[73.75,34.32],[74.45,32.76],[75.26,32.27],[74.41,31.69],[74.42,30.98],[71.78,27.91],[70.62,27.99],[69.51,26.94],[70.17,26.49],[70.28,25.72],[70.84,25.22],[71.04,24.36],[68.84,24.36],[68.18,23.69],[67.44,23.94],[66.37,25.43],[61.5,25.08],[61.87,26.24],[63.32,26.76],[63.23,27.22],[62.76,27.38],[62.73,28.26],[61.77,28.7],[60.87,29.83],[62.55,29.32],[65.05,29.47],[66.35,29.89],[66.38,30.74],[66.94,31.3],[67.68,31.3],[67.79,31.58],[68.93,31.62],[69.32,31.9],[69.26,32.5],[69.69,33.11],[70.32,33.36],[69.93,34.02],[70.88,33.99],[71.12,34.73],[71.61,35.15],[71.26,36.07],[71.85,36.51],[75.16,37.13],[75.9,36.67],[76.19,35.9],[77.84,35.49]]]]],
["AFG","Afg\x68anis\x74an",[[[[65.75,37.66],[68.14,37.02],[68.86,37.34],[69.2,37.15],[69.52,37.61],[70.12,37.59],[70.81,38.49],[71.35,38.26],[71.45,37.07],[71.84,36.74],[73.26,37.5],[74.98,37.42],[75.16,37.13],[71.85,36.51],[71.26,36.07],[71.61,35.15],[71.12,34.73],[70.88,33.99],[69.93,34.02],[70.32,33.36],[69.69,33.11],[69.26,32.5],[69.32,31.9],[68.93,31.62],[67.79,31.58],[67.68,31.3],[66.94,31.3],[66.38,30.74],[66.35,29.89],[65.05,29.47],[62.55,29.32],[60.87,29.83],[61.78,30.74],[61.7,31.38],[60.94,31.55],[60.54,32.98],[60.96,33.53],[60.53,33.68],[61.21,35.65],[62.23,35.27],[62.98,35.4],[63.19,35.86],[64.55,36.31],[64.75,37.11],[65.59,37.31],[65.75,37.66]]]]],
["TJK","Taji\x6bist\x61\x6e",[[[[67.83,37.14],[68.39,38.16],[68.18,38.9],[67.44,39.14],[67.7,39.58],[68.54,39.53],[69.33,40.73],[70.67,40.96],[70.46,40.5],[70.6,40.22],[71.01,40.24],[70.65,39.94],[69.56,40.1],[69.46,39.53],[70.55,39.6],[71.78,39.28],[73.68,39.43],[73.93,38.51],[74.86,38.38],[74.98,37.42],[73.26,37.5],[71.84,36.74],[71.45,37.07],[71.35,38.26],[70.81,38.49],[70.12,37.59],[69.52,37.61],[69.2,37.15],[68.86,37.34],[67.83,37.14]]]]],
["KGZ","\x4byr\x67yzsta\x6e",[[[[70.96,42.27],[71.19,42.7],[71.84,42.85],[73.49,42.5],[73.65,43.09],[74.21,43.3],[75.64,42.88],[79.14,42.86],[80.26,42.35],[78.19,41.19],[76.9,41.07],[76.53,40.43],[74.78,40.37],[73.82,39.89],[73.96,39.66],[73.68,39.43],[71.78,39.28],[70.55,39.6],[69.46,39.53],[69.56,40.1],[70.65,39.94],[71.01,40.24],[71.77,40.15],[73.06,40.87],[71.87,41.39],[71.16,41.14],[70.42,41.52],[71.26,42.17],[70.96,42.27]]]]],
["TKM","\x54urkmenis\x74\x61n",[[[[52.5,41.78],[54.08,42.32],[54.76,42.04],[55.46,41.26],[57.1,41.32],[56.93,41.83],[58.63,42.75],[59.98,42.22],[60.08,41.43],[60.47,41.22],[61.88,41.08],[62.37,40.05],[64.17,38.89],[66.55,37.97],[66.52,37.36],[65.75,37.66],[65.59,37.31],[64.75,37.11],[64.55,36.31],[63.19,35.86],[62.98,35.4],[62.23,35.27],[61.21,35.65],[61.12,36.49],[60.38,36.53],[59.23,37.41],[57.33,38.03],[55.51,37.96],[54.8,37.39],[53.92,37.2],[53.88,38.95],[53.1,39.29],[53.36,39.98],[52.69,40.03],[52.92,40.88],[53.86,40.63],[54.74,40.95],[53.72,42.12],[52.92,41.87],[52.81,41.14],[52.5,41.78]]]]],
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
["LTU","\x4cit\x68\x75ania",[[[[26.49,55.62],[26.59,55.17],[25.77,54.85],[25.54,54.28],[23.48,53.91],[22.73,54.33],[22.76,54.86],[21.27,55.19],[21.06,56.03],[22.2,56.34],[24.86,56.37],[26.49,55.62]]]]],
["LVA","Latvia",[[[[26.46,57.48],[27.77,57.24],[28.18,56.17],[26.49,55.62],[24.86,56.37],[22.2,56.34],[21.06,56.03],[21.09,56.78],[21.58,57.41],[22.52,57.75],[23.32,57.01],[24.12,57.03],[24.31,57.79],[25.16,57.97],[26.46,57.48]]]]],
["EST","Estonia",[[[[25.86,59.61],[28.13,59.3],[27.42,58.72],[27.72,57.79],[27.29,57.47],[26.46,57.48],[25.16,57.97],[24.31,57.79],[24.43,58.38],[24.06,58.26],[23.43,58.61],[23.34,59.19],[25.86,59.61]]]]],
["DEU","Germany",[[[[14.12,53.76],[14.35,53.25],[14.07,52.98],[15.02,51.11],[14.31,51.12],[12.24,50.27],[12.52,49.55],[13.6,48.88],[12.88,48.29],[12.93,47.47],[12.14,47.7],[10.54,47.57],[10.4,47.3],[8.52,47.83],[7.47,47.62],[8.1,49.02],[6.66,49.2],[6.19,49.46],[6.04,50.13],[5.99,51.85],[6.59,51.85],[6.84,52.23],[7.1,53.69],[7.94,53.75],[8.12,53.53],[8.8,54.02],[8.53,54.96],[9.92,54.98],[9.94,54.6],[10.95,54.36],[10.94,54.01],[12.52,54.47],[14.12,53.76]]]]],
["BGR","Bulgaria",[[[[22.66,44.23],[22.94,43.82],[25.57,43.69],[27.24,44.18],[28.56,43.71],[27.67,42.58],[28.0,42.01],[27.14,42.14],[26.12,41.83],[26.11,41.33],[25.2,41.23],[24.49,41.58],[22.95,41.34],[22.88,42.0],[22.38,42.32],[22.99,43.21],[22.5,43.64],[22.41,44.01],[22.66,44.23]]]]],
["GRC","Greece",[[[[26.29,35.3],[26.16,35.0],[24.72,34.92],[23.51,35.28],[23.7,35.71],[24.25,35.37],[26.29,35.3]]],[[[21.02,40.84],[24.49,41.58],[25.2,41.23],[26.11,41.33],[26.12,41.83],[26.6,41.56],[26.06,40.82],[24.93,40.95],[23.71,40.69],[24.41,40.12],[23.34,39.96],[22.81,40.48],[22.63,40.26],[23.35,39.19],[22.97,38.97],[24.03,38.22],[24.04,37.66],[23.12,37.92],[23.41,37.41],[22.77,37.31],[23.15,36.42],[22.49,36.41],[21.67,36.84],[21.12,38.31],[20.15,39.62],[21.02,40.84]]]]],
["TUR","Turkey",[[[[44.77,37.17],[44.29,37.0],[42.78,37.39],[39.52,36.72],[38.17,36.9],[37.07,36.62],[36.74,36.82],[36.69,36.26],[36.15,35.82],[35.78,36.27],[36.16,36.65],[34.71,36.8],[34.03,36.22],[32.51,36.11],[31.7,36.64],[30.62,36.68],[30.39,36.26],[29.7,36.14],[28.73,36.68],[27.64,36.66],[27.05,37.65],[26.32,38.21],[26.8,38.99],[26.17,39.46],[27.28,40.42],[28.82,40.46],[29.24,41.22],[31.15,41.09],[33.51,42.02],[35.17,42.04],[38.35,40.95],[40.37,41.01],[41.55,41.54],[42.62,41.58],[43.58,41.09],[43.66,40.25],[44.79,39.71],[44.11,39.43],[44.42,38.28],[44.23,37.97],[44.77,37.17]]],[[[26.12,41.83],[27.14,42.14],[28.0,42.01],[28.12,41.62],[28.99,41.3],[28.81,41.05],[27.62,41.0],[26.36,40.15],[26.06,40.82],[26.6,41.56],[26.12,41.83]]]]],
["ALB","Albania",[[[[21.02,40.84],[20.15,39.62],[19.41,40.25],[19.54,41.72],[19.3,42.2],[19.74,42.69],[20.52,42.22],[20.61,41.09],[21.02,40.84]]]]],
["HRV","Croatia",[[[[16.56,46.5],[17.63,45.95],[18.83,45.91],[19.39,45.24],[19.01,44.86],[17.0,45.23],[16.32,45.0],[15.96,45.23],[15.75,44.82],[17.67,43.03],[18.56,42.65],[18.45,42.48],[16.02,43.51],[15.17,44.24],[15.38,44.32],[14.9,45.08],[14.26,45.23],[13.95,44.8],[13.66,45.14],[13.72,45.5],[15.33,45.45],[15.77,46.24],[16.56,46.5]]]]],
["CHE","S\x77itzer\x6can\x64",[[[[9.59,47.53],[9.48,47.1],[10.44,46.89],[10.36,46.48],[9.18,46.44],[8.97,46.04],[8.32,46.16],[7.27,45.78],[6.5,46.43],[6.02,46.27],[6.04,46.73],[6.77,47.29],[6.74,47.54],[8.32,47.61],[8.52,47.83],[9.59,47.53]]]]],
["LUX","\x4cu\x78e\x6dbourg",[[[[6.04,50.13],[6.19,49.46],[5.67,49.53],[5.78,50.09],[6.04,50.13]]]]],
["BEL","Belgium",[[[[6.16,50.8],[5.67,49.53],[4.8,49.99],[4.29,49.91],[3.12,50.78],[2.66,50.8],[2.51,51.15],[4.97,51.48],[6.16,50.8]]]]],
["NLD","Ne\x74\x68\x65rlands",[[[[6.91,53.48],[7.09,53.14],[6.84,52.23],[6.59,51.85],[5.99,51.85],[6.16,50.8],[4.97,51.48],[3.31,51.35],[3.83,51.62],[4.71,53.09],[6.91,53.48]]]]],
["PRT","Portugal",[[[[-9.03,41.88],[-8.26,42.28],[-8.01,41.79],[-6.67,41.88],[-6.39,41.38],[-6.85,41.11],[-7.07,39.71],[-7.5,39.63],[-7.1,39.03],[-7.37,38.37],[-7.03,38.08],[-7.54,37.43],[-7.45,37.1],[-7.86,36.84],[-8.9,36.87],[-8.84,38.27],[-9.53,38.74],[-8.77,40.76],[-9.03,41.88]]]]],
["ESP","Spain",[[[[-7.45,37.1],[-7.54,37.43],[-7.03,38.08],[-7.37,38.37],[-7.1,39.03],[-7.5,39.63],[-7.07,39.71],[-6.85,41.11],[-6.39,41.38],[-6.67,41.88],[-8.01,41.79],[-8.26,42.28],[-9.03,41.88],[-8.98,42.59],[-9.39,43.03],[-7.98,43.75],[-1.9,43.42],[-1.5,43.03],[0.34,42.58],[0.7,42.8],[1.83,42.34],[2.99,42.47],[3.04,41.89],[2.09,41.23],[0.81,41.01],[-0.28,39.31],[0.11,38.74],[-0.47,38.29],[-0.68,37.64],[-1.44,37.44],[-2.15,36.67],[-4.37,36.68],[-5.38,35.95],[-5.87,36.03],[-6.52,36.94],[-7.45,37.1]]]]],
["IRL","Ireland",[[[[-6.2,53.87],[-6.03,53.15],[-6.79,52.26],[-8.56,51.67],[-9.98,51.82],[-9.17,52.86],[-9.69,53.88],[-7.57,55.13],[-7.37,54.6],[-7.57,54.06],[-6.2,53.87]]]]],
["NCL","New Caledonia",[[[[164.46,-20.12],[167.12,-22.16],[166.74,-22.4],[165.47,-21.68],[164.03,-20.11],[164.46,-20.12]]]]],
["SLB","Solomon Is.",[[[[161.32,-10.2],[162.4,-10.83],[161.7,-10.82],[161.32,-10.2]]],[[[161.68,-9.6],[161.53,-9.78],[160.58,-8.32],[160.92,-8.32],[161.68,-9.6]]],[[[160.85,-9.87],[159.85,-9.79],[159.7,-9.24],[160.36,-9.4],[160.85,-9.87]]],[[[159.64,-8.02],[159.92,-8.54],[158.21,-7.42],[158.36,-7.32],[159.64,-8.02]]],[[[156.54,-6.6],[157.54,-7.35],[156.9,-7.18],[156.54,-6.6]]]]],
["NZL","New Zealand",[[[[177.21,-39.15],[176.01,-41.29],[175.24,-41.69],[174.65,-41.28],[175.23,-40.46],[174.9,-39.91],[173.82,-39.51],[173.85,-39.15],[174.57,-38.8],[174.7,-37.38],[174.32,-36.53],[172.64,-34.53],[173.01,-34.45],[173.55,-35.01],[174.33,-35.27],[175.34,-37.21],[175.36,-36.53],[175.81,-36.8],[175.96,-37.56],[177.44,-37.96],[178.01,-37.58],[178.52,-37.7],[177.97,-39.17],[177.21,-39.15]]],[[[169.67,-43.56],[171.13,-42.51],[172.1,-40.96],[172.8,-40.49],[173.25,-41.33],[173.96,-40.93],[174.25,-41.35],[174.25,-41.77],[172.71,-43.37],[173.08,-43.85],[171.45,-44.24],[170.62,-45.91],[169.33,-46.64],[166.68,-46.22],[166.51,-45.85],[167.05,-45.11],[168.3,-44.12],[169.67,-43.56]]]]],
["AUS","\x41ustral\x69\x61",[[[[146.36,-41.14],[148.29,-40.88],[148.36,-42.06],[148.02,-42.41],[147.91,-43.21],[147.56,-42.94],[146.87,-43.63],[146.05,-43.55],[144.72,-41.16],[144.74,-40.7],[146.36,-41.14]]],[[[126.15,-32.22],[124.22,-32.96],[123.66,-33.89],[119.89,-33.98],[118.02,-35.06],[116.63,-35.03],[115.03,-34.2],[115.05,-33.62],[115.71,-33.26],[115.8,-32.21],[115.0,-30.03],[115.04,-29.46],[113.34,-26.12],[113.78,-26.55],[113.44,-25.62],[114.23,-26.3],[114.22,-25.79],[113.39,-24.38],[113.84,-23.06],[113.74,-22.48],[114.15,-21.76],[114.23,-22.52],[114.65,-21.83],[116.71,-20.7],[117.44,-20.75],[119.25,-19.95],[120.86,-19.68],[122.24,-18.2],[122.31,-17.25],[123.01,-16.41],[123.43,-17.27],[123.86,-17.07],[123.5,-16.6],[123.82,-16.11],[124.26,-16.33],[124.38,-15.57],[125.17,-14.68],[125.67,-14.51],[125.69,-14.23],[126.13,-14.35],[126.14,-14.1],[127.07,-13.82],[128.36,-14.87],[129.62,-14.97],[129.41,-14.42],[130.34,-13.36],[130.18,-13.11],[130.62,-12.54],[131.22,-12.18],[132.58,-12.11],[132.56,-11.6],[131.82,-11.27],[132.36,-11.13],[133.55,-11.79],[135.3,-12.25],[136.49,-11.86],[136.95,-12.35],[136.31,-13.29],[135.96,-13.32],[136.08,-13.72],[135.43,-14.72],[135.5,-15.0],[139.11,-17.06],[139.26,-17.37],[140.22,-17.71],[140.88,-17.37],[141.27,-16.39],[141.7,-15.04],[141.69,-12.41],[142.52,-10.67],[143.52,-12.83],[143.92,-14.55],[144.56,-14.17],[145.37,-14.98],[145.49,-16.29],[145.89,-16.91],[146.39,-18.96],[148.85,-20.39],[148.72,-20.63],[149.29,-21.26],[149.68,-22.34],[150.08,-22.12],[150.48,-22.56],[150.73,-22.4],[150.9,-23.46],[152.86,-25.27],[153.14,-26.07],[153.09,-27.26],[153.57,-28.11],[152.89,-31.64],[152.45,-32.55],[151.71,-33.04],[150.33,-35.67],[150.0,-37.43],[149.42,-37.77],[148.3,-37.81],[146.32,-39.04],[144.88,-38.42],[145.03,-37.9],[143.61,-38.81],[140.64,-38.02],[139.99,-37.4],[139.57,-36.14],[139.08,-35.73],[138.12,-35.61],[138.45,-35.13],[138.21,-34.38],[137.72,-35.08],[136.83,-35.26],[137.89,-33.64],[137.81,-32.9],[136.37,-34.09],[135.99,-34.89],[135.21,-34.48],[135.24,-33.95],[134.09,-32.85],[134.27,-32.62],[131.33,-31.5],[129.54,-31.59],[127.1,-32.28],[126.15,-32.22]]]]],
["LKA","Sri Lanka",[[[[81.79,7.52],[81.64,6.48],[80.35,5.97],[79.87,6.76],[79.7,8.2],[80.15,9.82],[80.84,9.27],[81.79,7.52]]]]],
["CHN","China",[[[[109.48,18.2],[108.66,18.51],[108.63,19.37],[109.12,19.82],[110.79,20.08],[111.01,19.7],[110.34,18.68],[109.48,18.2]]],[[[80.26,42.35],[80.18,42.92],[80.87,43.18],[79.97,44.92],[82.46,45.54],[83.18,47.33],[85.16,47.0],[85.72,47.45],[85.77,48.46],[86.6,48.55],[87.75,49.3],[88.01,48.6],[88.85,48.07],[90.28,47.69],[90.97,46.89],[90.59,45.72],[90.95,45.29],[93.48,44.98],[95.31,44.24],[96.35,42.73],[100.85,42.66],[103.31,41.91],[104.52,41.91],[104.96,41.6],[106.13,42.13],[109.24,42.52],[110.41,42.87],[111.83,43.74],[111.35,44.46],[111.87,45.1],[113.46,44.81],[115.99,45.73],[117.42,46.67],[119.66,46.69],[119.77,47.05],[118.06,48.07],[117.3,47.7],[115.74,47.73],[115.49,48.14],[116.68,49.89],[117.88,49.51],[119.29,50.14],[119.28,50.58],[120.74,51.96],[120.73,52.52],[120.18,52.75],[121.0,53.25],[122.25,53.43],[123.57,53.46],[125.95,52.79],[127.66,49.76],[129.4,49.44],[130.58,48.73],[130.99,47.79],[132.51,47.79],[135.03,48.48],[133.1,45.14],[131.88,45.32],[131.03,44.97],[131.29,44.11],[131.14,42.93],[130.63,42.9],[130.64,42.4],[129.99,42.99],[129.6,42.42],[128.05,41.99],[128.21,41.47],[127.34,41.5],[126.87,41.82],[124.27,39.93],[121.05,38.9],[121.59,39.36],[121.38,39.75],[122.17,40.42],[121.64,40.95],[119.64,39.9],[119.02,39.25],[118.04,39.2],[117.53,38.74],[118.06,38.06],[118.88,37.9],[118.91,37.45],[119.7,37.16],[120.82,37.87],[122.36,37.45],[122.52,36.93],[121.1,36.65],[119.66,35.61],[119.15,34.91],[120.23,34.36],[120.62,33.38],[121.91,31.69],[121.89,30.95],[121.26,30.68],[121.5,30.14],[122.09,29.83],[121.68,28.23],[121.13,28.14],[118.66,24.55],[115.89,22.78],[114.76,22.67],[114.15,22.22],[113.81,22.55],[113.24,22.05],[110.79,21.4],[110.44,20.34],[109.89,20.28],[109.63,21.01],[109.86,21.4],[107.04,21.81],[106.57,22.22],[106.73,22.79],[105.33,23.35],[104.48,22.82],[102.71,22.71],[101.65,22.32],[101.8,21.17],[101.27,21.2],[101.15,21.85],[100.42,21.56],[99.24,22.12],[99.53,22.95],[98.9,23.14],[98.66,24.06],[97.6,23.9],[97.72,25.08],[98.67,25.92],[98.68,27.51],[97.91,28.34],[96.25,28.41],[96.59,28.83],[96.12,29.45],[95.4,29.03],[94.57,29.28],[92.5,27.9],[91.7,27.77],[90.02,28.3],[88.81,27.3],[88.73,28.09],[88.12,27.88],[85.82,28.2],[84.23,28.84],[83.9,29.32],[82.33,30.12],[81.53,30.42],[81.11,30.18],[78.74,31.52],[78.46,32.62],[79.18,32.48],[79.21,32.99],[78.81,33.51],[78.91,34.32],[77.84,35.49],[76.19,35.9],[75.9,36.67],[74.98,37.42],[74.86,38.38],[73.93,38.51],[73.68,39.43],[73.96,39.66],[73.82,39.89],[74.78,40.37],[76.53,40.43],[76.9,41.07],[78.19,41.19],[80.26,42.35]]]]],
["TWN","Taiwan",[[[[121.95,25.0],[121.18,22.79],[120.75,21.97],[120.11,23.56],[121.5,25.3],[121.95,25.0]]]]],
["ITA","Italy",[[[[10.44,46.89],[11.05,46.75],[12.15,47.12],[12.38,46.77],[13.81,46.51],[13.94,45.59],[13.14,45.74],[12.33,45.38],[12.26,44.6],[12.59,44.09],[13.53,43.59],[14.03,42.76],[15.14,41.96],[15.93,41.96],[16.17,41.74],[15.89,41.54],[18.38,40.36],[18.29,39.81],[17.74,40.28],[16.87,40.44],[16.45,39.8],[17.17,39.42],[17.05,38.9],[16.64,38.84],[16.1,37.99],[15.68,37.91],[16.11,38.96],[15.41,40.05],[11.19,42.36],[10.51,42.93],[10.2,43.92],[8.89,44.37],[7.44,43.69],[7.55,44.13],[7.01,44.25],[6.75,45.03],[7.1,45.33],[6.84,45.99],[7.27,45.78],[8.32,46.16],[8.97,46.04],[9.18,46.44],[10.36,46.48],[10.44,46.89]]],[[[12.57,38.13],[15.52,38.23],[15.1,36.62],[12.43,37.61],[12.57,38.13]]],[[[8.71,40.9],[9.21,41.21],[9.81,40.5],[9.67,39.18],[9.21,39.24],[8.81,38.91],[8.43,39.17],[8.16,40.95],[8.71,40.9]]]]],
["DNK","Denmark",[[[[9.92,54.98],[8.53,54.96],[8.12,55.52],[8.09,56.54],[8.54,57.11],[9.42,57.17],[10.58,57.73],[10.25,56.89],[10.91,56.46],[9.65,55.47],[9.92,54.98]]],[[[12.37,56.11],[12.69,55.61],[12.09,54.8],[11.04,55.36],[10.9,55.78],[12.37,56.11]]]]],
["GBR","United Kingdom",[[[[-6.2,53.87],[-7.57,54.06],[-7.37,54.6],[-7.57,55.13],[-6.73,55.17],[-5.66,54.55],[-6.2,53.87]]],[[[-3.09,53.4],[-2.95,53.98],[-3.63,54.62],[-4.84,54.79],[-5.08,55.06],[-4.72,55.51],[-5.05,55.78],[-5.59,55.31],[-5.64,56.28],[-6.15,56.79],[-5.79,57.82],[-5.01,58.63],[-3.01,58.64],[-4.07,57.55],[-1.96,57.68],[-2.22,56.87],[-3.12,55.97],[-2.09,55.91],[-1.11,54.62],[-0.43,54.46],[0.47,52.93],[1.68,52.74],[1.56,52.1],[1.05,51.81],[1.45,51.29],[0.55,50.77],[-2.49,50.5],[-2.96,50.7],[-3.62,50.23],[-4.54,50.34],[-5.25,49.96],[-5.78,50.16],[-4.31,51.21],[-3.41,51.43],[-4.98,51.59],[-5.27,51.99],[-4.22,52.3],[-4.77,52.84],[-4.58,53.5],[-3.09,53.4]]]]],
["ISL","Iceland",[[[[-14.51,66.46],[-14.74,65.81],[-13.61,65.13],[-14.91,64.36],[-18.66,63.5],[-22.76,63.96],[-21.78,64.4],[-23.96,64.89],[-22.18,65.08],[-22.23,65.38],[-24.33,65.61],[-23.65,66.26],[-22.13,66.41],[-20.58,65.73],[-19.06,66.28],[-17.8,65.99],[-16.17,66.53],[-14.51,66.46]]]]],
["AZE","\x41zerba\x69jan",[[[[46.4,41.86],[47.82,41.15],[48.58,41.81],[49.62,40.57],[50.39,40.26],[49.57,40.18],[49.22,39.05],[48.86,38.82],[48.88,38.32],[48.01,38.79],[48.36,39.29],[48.06,39.58],[46.51,38.77],[46.48,39.46],[45.61,39.9],[45.89,40.22],[44.97,41.25],[45.22,41.41],[46.5,41.06],[46.15,41.72],[46.4,41.86]]],[[[46.14,38.74],[45.46,38.87],[44.79,39.71],[45.74,39.47],[46.14,38.74]]]]],
["GEO","Georgia",[[[[39.96,43.43],[42.39,43.22],[43.93,42.55],[45.47,42.5],[46.4,41.86],[46.15,41.72],[46.64,41.18],[45.22,41.41],[43.58,41.09],[42.62,41.58],[41.55,41.54],[41.7,41.96],[41.45,42.65],[39.96,43.43]]]]],
["PHL","Ph\x69\x6cippi\x6ees",[[[[121.26,12.21],[120.32,13.47],[121.18,13.43],[121.53,13.07],[121.26,12.21]]],[[[122.38,9.71],[122.95,10.88],[123.5,10.94],[123.34,10.27],[124.08,11.23],[123.98,10.28],[123.0,9.02],[122.38,9.71]]],[[[126.22,9.29],[126.54,7.19],[126.2,6.27],[125.83,7.29],[125.36,6.79],[125.68,6.05],[125.4,5.58],[124.22,6.16],[123.94,6.89],[124.24,7.36],[123.61,7.83],[123.3,7.42],[122.83,7.46],[122.09,6.9],[121.92,7.19],[122.31,8.03],[123.49,8.69],[123.84,8.24],[124.6,8.51],[124.76,8.96],[125.47,8.99],[125.41,9.76],[126.22,9.29]]],[[[119.69,10.55],[117.17,8.37],[118.99,10.38],[119.51,11.37],[119.69,10.55]]],[[[122.25,18.48],[122.17,17.81],[122.52,17.09],[122.25,16.26],[121.66,15.93],[121.51,15.12],[121.73,14.33],[122.7,14.34],[123.95,13.78],[124.08,12.54],[122.93,13.55],[122.67,13.19],[122.03,13.78],[121.13,13.64],[120.63,13.86],[120.99,14.53],[120.69,14.76],[120.56,14.4],[119.92,15.41],[119.88,16.36],[120.29,16.03],[120.72,18.51],[121.94,18.22],[122.25,18.48]]],[[[122.0,10.44],[121.88,11.89],[123.12,11.58],[123.1,11.17],[122.0,10.44]]],[[[125.23,12.54],[125.78,11.05],[125.01,11.31],[125.28,10.36],[124.8,10.13],[124.76,10.84],[124.46,10.89],[124.3,11.5],[124.89,11.42],[124.88,11.79],[124.27,12.56],[125.23,12.54]]]]],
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
["SOMAL\x49\x4cAN\x44","So\x6da\x6ci\x6cand",[[[[48.95,11.41],[48.94,9.45],[47.79,8.0],[46.95,8.0],[43.68,9.18],[42.56,10.57],[43.15,11.46],[44.12,10.45],[48.95,11.41]]]]],
["UGA","Uganda",[[[[33.9,-0.95],[30.77,-1.01],[29.58,-1.34],[29.88,0.6],[31.17,2.2],[30.77,2.34],[30.83,3.51],[31.25,3.78],[31.88,3.56],[33.39,3.79],[34.01,4.25],[34.48,3.56],[35.04,1.91],[33.89,0.11],[33.9,-0.95]]]]],
["RWA","Rwanda",[[[[30.42,-1.13],[30.82,-1.7],[30.76,-2.29],[29.94,-2.35],[29.63,-2.92],[29.02,-2.84],[29.29,-1.62],[30.42,-1.13]]]]],
["BIH","Bosnia and Herz.",[[[[18.56,42.65],[16.46,44.04],[15.75,44.82],[15.96,45.23],[16.32,45.0],[17.0,45.23],[19.37,44.86],[19.12,44.42],[19.6,44.04],[19.45,43.57],[18.71,43.2],[18.56,42.65]]]]],
["MKD","Mac\x65d\x6f\x6eia",[[[[22.38,42.32],[22.88,42.0],[22.95,41.34],[21.02,40.84],[20.61,41.09],[20.46,41.52],[20.76,42.05],[22.38,42.32]]]]],
["SRB","Serbia",[[[[18.83,45.91],[20.22,46.13],[21.48,45.18],[21.56,44.77],[22.15,44.48],[22.71,44.58],[22.41,44.01],[22.99,43.21],[22.55,42.46],[21.58,42.25],[21.78,42.68],[20.81,43.27],[20.26,42.81],[19.22,43.52],[19.6,44.04],[19.12,44.42],[19.37,44.86],[19.01,44.86],[19.39,45.24],[18.83,45.91]]]]],
["MNE","Mo\x6eten\x65\x67ro",[[[[20.07,42.59],[19.74,42.69],[19.3,42.2],[19.37,41.88],[18.45,42.48],[18.71,43.2],[19.22,43.52],[20.34,42.9],[20.07,42.59]]]]],
["KOSOVO","Kosovo",[[[[20.59,41.86],[20.07,42.59],[20.64,43.22],[21.78,42.68],[21.58,42.25],[20.59,41.86]]]]],
["TTO","Trinidad and Tobago",[[[[-61.68,10.76],[-60.9,10.86],[-60.94,10.11],[-61.95,10.09],[-61.68,10.76]]]]],
["SSD","S. Sudan",[[[[30.83,3.51],[29.72,4.6],[27.98,4.41],[27.21,5.55],[26.47,5.95],[26.21,6.55],[25.12,7.5],[25.11,7.83],[23.89,8.62],[24.54,8.92],[25.07,10.27],[25.79,10.41],[26.75,9.47],[27.11,9.64],[28.97,9.4],[30.0,10.29],[30.84,9.71],[31.35,9.81],[32.4,11.08],[32.07,11.97],[33.21,12.18],[33.21,10.72],[33.72,10.33],[33.97,8.68],[33.83,8.38],[33.29,8.35],[32.95,7.78],[33.57,7.71],[34.08,7.23],[35.3,5.51],[33.39,3.79],[31.88,3.56],[31.25,3.78],[30.83,3.51]]]]]
];
const _b9aa = new Set(["es\x63\x61la-\x6fbjetos","escala\x2dac\x75mulati\x76a"]);
const _b37c = new Set(["dista\x6eci\x61\x73",'altitude',"\x70\x72ofund\x69dade"]);
function _9206(m){
const eixo=_b37c.has(m.s.layout);
return m.data.filter(r=>r.values[0]!=null&&(eixo?r.values[0]>=0:r.values[0]>0))
.sort((a,b)=>a.values[0]-b.values[0]||a.index-b.index);
}
function estadoCameraAcumulada(m,_005c){
const itens=_9206(m),n=itens.length;
const pos=clamp(_005c,0,1)*Math.max(0,n-1),i=Math.min(Math.max(0,n-1),Math.floor(pos+1e-9)),j=Math.min(n-1,i+1);
const q=j>i?clamp(pos-i,0,1):0;
const _66e3=_146c(m.s),_213e=clamp(.72*_66e3.revelacao,.40,.86);
const zoom=_66e3.janela===0?0:_f6f2(clamp(q/_213e,0,1));
const entrada=_66e3.janela===0?0:_f6f2(clamp((q-_213e)/(1-_213e),0,1));
return{itens,n,i,j,q,zoom,entrada};
}
function _62ed(n,cols,x,y,w,h){
cols=Math.max(1,Math.min(n,cols));const _9e62=Math.max(1,Math.ceil(n/cols));
return Array.from({length:n},(_,i)=>{const linha=Math.floor(i/cols),_6566=Math.min(cols,n-linha*cols),cw=w/_6566,ch=h/_9e62;
return{x:x+(i%cols+.5)*cw,y:y+linha*ch,w:cw,h:ch};});
}
function _b76a(_4816,n,cols,x,y,w,h){
cols=Math.max(1,Math.min(n,cols));
const _19ed=[];
for(let i=0;i<n;i+=cols)_19ed.push(_4816.slice(i,Math.min(n,i+cols)));
const pesos=_19ed.map(l=>Math.sqrt(Math.max(...l.map(o=>o.ratio*Math.max(1,o.a)),Number.MIN_VALUE)));
const soma=pesos.reduce((a,b)=>a+b,0)||1;
let yy=y;const _4f3e=[];
_19ed.forEach((l,i)=>{
const ch=h*(.42/_19ed.length+.58*pesos[i]/soma);
const ps=l.map(o=>Math.sqrt(Math.max(o.ratio*o.a,Number.MIN_VALUE))),total=ps.reduce((a,b)=>a+b,0)||1;
let xx=x;
l.forEach((o,j)=>{const cw=w*(.42/l.length+.58*ps[j]/total);_4f3e.push({x:xx+cw/2,y:yy,w:cw,h:ch});xx+=cw;});
yy+=ch;
});
return _4f3e;
}
function _c233(ctx,s,f,m,g){
const{B,pad,iw,y,chartH:H}=g,e=estadoCameraAcumulada(m,f.progress),{itens,n,i,j,zoom,entrada}=e;
const _2cab=s.idiomaNumeros,tr=(pt,en,es)=>frase(pt,en,es,_2cab);
const texto=(v,x,yy,w,tam,cor=s.fg)=>{if(w<2||tam<2)return;font(ctx,tam,s,500);ctx.fillStyle=cor;desenharTexto(ctx,v,x,yy,w,'center',"ret\x69ce\x6ec\x69as",75);};
const fs=Math.max(1,Math.min(B*s.labelSize/100,H*.055,iw*.045));
if(!n){texto(_364a('Sem dados',_2cab),pad+iw/2,y+H/2,iw,fs);return;}
const eixo=_b37c.has(s.layout),modo=s.organizacaoComparacao;
const _f644=itens[n-1].values[0],_5a75=_f644||1;
const _ec1c=itens.map(r=>{const im=s.showLogos?obterImagem(r.image):null;return{r,im,ratio:r.values[0]/_5a75,a:im&&im.naturalHeight>0?im.naturalWidth/im.naturalHeight:1};});
const _d7bd=itens[0].values[0]===0?itens.some(r=>r.values[0]>0&&r.values[0]/_5a75<1/20):itens[0].values[0]/_5a75<1/20;
const _5630=s.ampliarPequenos&&(eixo||modo!=="sobr\x65po\x73i\x63ao")&&(_d7bd||(!eixo&&modo==='grupos'));
const _02aa=!eixo&&modo==="sobre\x70osica\x6f";
const cab=H*.10,rod=H*.08,_03ab=(_5630||_02aa||eixo)?H*.28:0;
const area={x:pad,y:y+cab,w:iw,h:H-cab-rod-_03ab};
const py=area.y+area.h+H*.025,ph=Math.max(0,_03ab-H*.035);
const _8972=i+1+(entrada>0&&j>i?1:0),_7ff4=entrada>.5?j:i;
const _e1ec=n===1?_bad5(s,{...f,apresentacao:true},0,1):1;
texto(`${_8972} / ${n} · ${tr('Escala linear comum','Common linear scale','Escala lineal común')}`,pad+iw/2,y+cab*.42,iw,Math.min(fs*.85,cab*.45),s.muted);
const _6e31=tr('Visão geral','Overview','Vista general');
const cols=modo==="hori\x7aont\x61\x6c"?n:modo==='grade'||modo==='grupos'||modo==="aut\x6fmat\x69co"?Math.max(1,Math.min(n,Math.ceil(Math.sqrt(n*area.w/Math.max(1,area.h))))):n;
const grade=n=>!eixo&&(modo==="au\x74omati\x63o"||modo==='grupos')?_b76a(_ec1c,n,cols,area.x,area.y,area.w,area.h):_62ed(n,cols,area.x,area.y,area.w,area.h);
const celA=grade(i+1),celB=grade(j+1);
const _fa68=c=>c.h*.72,_2c9e=c=>c.w*.88;
const _541c=(cells,k)=>{let px=Infinity;for(let z=0;z<=k;z++){const o=_ec1c[z],c=cells[z];if(o.ratio>0)px=Math.min(px,_fa68(c)/o.ratio,_2c9e(c)/(o.ratio*o.a));}return Number.isFinite(px)?px:0;};
const sa=_541c(celA,i),sb=_541c(celB,j),fator=mix(sa,sb,zoom);
const _f7bd=_02aa?mix(_541c(Array(i+1).fill(area),i),_541c(Array(j+1).fill(area),j),zoom):fator;
let _b0dd=false;
const forma=(o,cx,base,h,alpha,_3d4d=false)=>{
if(alpha<=0||!Number.isFinite(h))return;const w=h*o.a;
ctx.save();ctx.globalAlpha=alpha;
if(h<1||w<1){_b0dd=true;ctx.strokeStyle=o.r.color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx-2,base-3);ctx.lineTo(cx+2,base-3);ctx.stroke();}
else if(o.im){if(_3d4d)ctx.globalAlpha*=.32;ctx.drawImage(o.im,cx-w/2,base-h,w,h);}
else{ctx.fillStyle=o.r.color;ctx.strokeStyle=o.r.color;ctx.beginPath();ctx.arc(cx,base-h/2,h/2,0,Math.PI*2);if(_3d4d){ctx.lineWidth=Math.min(2,Math.max(.5,h*.05));ctx.stroke();}else ctx.fill();}
ctx.restore();
};
const _da01=(o,c,alpha)=>{if(c.w<32||c.h<24||alpha<=0)return;ctx.save();ctx.globalAlpha=alpha;const tam=Math.min(fs,c.w*.11,c.h*.11),base=c.y+c.h*.75;
if(s.mostrarNomes)texto(o.r.name,c.x,base+c.h*.09,c.w*.92,tam);
if(s.showValues)texto(formatarValor(o.r.values[0],s),c.x,base+c.h*(s.mostrarNomes?.20:.12),c.w*.92,Math.min(B*s.valueSize/100,c.w*.12,c.h*.12),o.r.color);
ctx.restore();};
if(eixo){
const _cb33=s.layout==="dis\x74\x61n\x63ias",_71a1=s.layout==="pro\x66\x75nd\x69dade";
const teto=mix(_ec1c[i].ratio,_ec1c[j].ratio,zoom)||1;
const ax=area.x+area.w*.14,ay=area.y+area.h*.12,aw=area.w*.72,ah=area.h*.74;
const coord=r=>clamp(r/teto,0,1);
const ponto=r=>_cb33?[ax+aw*coord(r),ay+ah*.50]:[ax+aw*.5,ay+ah*(_71a1?coord(r):1-coord(r))];
const a=ponto(0),b=ponto(teto);ctx.strokeStyle=s.gridColor;ctx.lineWidth=Math.max(1,B*.002);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
for(let k=0;k<=4;k++){const[x,yy]=ponto(teto*k/4);texto(formatarValor(_5a75*teto*k/4,s),_cb33?x:x-aw*.25,_cb33?yy+ah*.30:yy,_cb33?aw*.23:aw*.42,Math.min(fs*.75,ah*.10),s.muted);}
const raio=Math.max(1,Math.min(B*.009,aw*.012,ah*.035));
const _412f=[],_7334=[];
for(let k=0;k<=j;k++){const alpha=(k<=i?1:entrada)*_e1ec;if(alpha<=0)continue;const o=_ec1c[k],[x,yy]=ponto(o.ratio);let lane=0;const p=_cb33?x:yy;while(lane<5&&_412f.some(z=>z.lane===lane&&Math.abs(p-z.p)<raio*2.2))lane++;_412f.push({p,lane});const delta=lane*raio*2.3;_7334.push({o,x,yy,alpha,delta});
ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=o.r.color;ctx.strokeStyle=o.r.color;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+(_cb33?0:delta),yy-(_cb33?delta:0));ctx.stroke();ctx.beginPath();ctx.arc(x+(_cb33?0:delta),yy-(_cb33?delta:0),raio,0,Math.PI*2);ctx.fill();ctx.restore();}
const _dd73=[];
for(const marca of _7334.reverse()){
const{o,x,yy,alpha,delta}=marca;
const tam=Math.min(fs*.80,_cb33?ah*.10:aw*.045),_5c1d=_cb33?Math.min(aw*.28,area.w*.24):aw*.29;
if(tam<4||_5c1d<12||!s.mostrarNomes&&!s.showValues)continue;
const cx=_cb33?clamp(x,area.x+_5c1d/2,area.x+area.w-_5c1d/2):x+aw*.32;
const cy=_cb33?yy-ah*.31:yy;
const ch=tam*(s.mostrarNomes&&s.showValues?2.7:1.45);
const box={l:cx-_5c1d/2,r:cx+_5c1d/2,t:cy-ch/2,b:cy+ch/2};
if(box.t<area.y||box.b>area.y+area.h||_dd73.some(b=>box.l<b.r&&box.r>b.l&&box.t<b.b&&box.b>b.t))continue;
_dd73.push(box);ctx.save();ctx.globalAlpha=alpha;
if(s.mostrarNomes)texto(o.r.name,cx,cy-(s.showValues?tam*.6:0),_5c1d,tam);
if(s.showValues)texto(formatarValor(o.r.values[0],s),cx,cy+(s.mostrarNomes?tam*.65:0),_5c1d,tam*.88,o.r.color);
ctx.restore();
}
if(s.showLogos){const sz=Math.min(area.h*.19,area.w*.12);desenharLogo(ctx,_ec1c[_7ff4].r,area.x+area.w-sz,area.y,sz,{...s,logoShape:'original'});}
}else if(_02aa){
const base=area.y+area.h*.85,cx=area.x+area.w/2;
if(s.linhaBaseComparacao){ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(area.x,base);ctx.lineTo(area.x+area.w,base);ctx.stroke();}
for(let k=j;k>=0;k--)forma(_ec1c[k],cx,base,_f7bd*_ec1c[k].ratio,(k<=i?1:entrada)*_e1ec,true);
}else{
for(let k=0;k<=j;k++){const a=celA[k]||celB[k],b=celB[k],c={x:mix(a.x,b.x,zoom),y:mix(a.y,b.y,zoom),w:mix(a.w,b.w,zoom),h:mix(a.h,b.h,zoom)},alpha=(k<=i?1:entrada)*_e1ec,base=c.y+c.h*.74;
if(alpha<=0)continue;
if(s.linhaBaseComparacao){ctx.save();ctx.globalAlpha=.32*alpha;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(c.x-c.w*.48,base);ctx.lineTo(c.x+c.w*.48,base);ctx.stroke();ctx.restore();}
forma(_ec1c[k],c.x,base,_f7bd*_ec1c[k].ratio,alpha);
_da01(_ec1c[k],c,alpha);
}
}
if(_03ab>0){
ctx.save();ctx.globalAlpha=.16;ctx.fillStyle=s.gridColor;rr(ctx,pad,py,iw,ph,B*.006);ctx.restore();
const _d522=_ec1c.slice(0,_8972).filter(o=>_5630&&o.ratio>0&&(modo==='grupos'||o.ratio<1/12)&&(!eixo||o.ratio<1/12));
const _2886=[];
for(const o of _d522){const _5cbc=_2886[_2886.length-1];if(!_5cbc||o.ratio/_5cbc[0].ratio>10)_2886.push([o]);else _5cbc.push(o);}
const _14e0=_2886.length>0&&!_02aa;
if(_14e0){
const vis=_2886.slice(0,Math.max(1,Math.min(4,Math.floor(iw/90))));
const gw=iw/vis.length;
vis.forEach((grupo,z)=>{const gx=pad+z*gw,cells=_62ed(grupo.length,Math.max(1,Math.ceil(Math.sqrt(grupo.length*gw/Math.max(1,ph*.65)))),gx,py+ph*.28,gw,ph*.68),max=grupo[grupo.length-1].ratio;
let _dc02=Infinity;for(let k=0;k<grupo.length;k++){const o=grupo[k],c=cells[k],r=o.ratio/max;_dc02=Math.min(_dc02,c.h*.60/r,c.w*.8/(r*o.a));}
const amp=eixo?(1/max)*(mix(_ec1c[i].ratio,_ec1c[j].ratio,zoom)||1):_f7bd>0&&max>0?_dc02/max/_f7bd:0;
const _f2c9=Number.isFinite(amp)&&amp>0?' ×'+new Intl.NumberFormat(_2cab,{maximumSignificantDigits:3,notation:amp>1e6?"\x73\x63ientifi\x63":'standard'}).format(amp):'';
if(eixo){
texto(tr('Eixo de detalhe até ','Detail axis up to ','Eje de detalle hasta ')+formatarValor(_5a75*max,s),gx+gw/2,py+ph*.13,gw*.94,Math.min(fs*.65,ph*.14),s.muted);
const x0=gx+gw*.08,w=gw*.84,yy=py+ph*.54;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(x0,yy);ctx.lineTo(x0+w,yy);ctx.stroke();
grupo.forEach((o,k)=>{const x=x0+w*(o.ratio/max),r=Math.max(1,Math.min(B*.004,ph*.055));ctx.fillStyle=o.r.color;ctx.beginPath();ctx.arc(x,yy-(k%3)*r*2.3,r,0,Math.PI*2);ctx.fill();});
if(s.mostrarNomes)texto(grupo.map(o=>o.r.name).join(' · '),gx+gw/2,py+ph*.84,gw*.94,Math.min(fs*.55,ph*.12));
return;
}
texto(tr('Detalhe','Detail','Detalle')+_f2c9,gx+gw/2,py+ph*.13,gw*.94,Math.min(fs*.65,ph*.14),s.muted);
grupo.forEach((o,k)=>{const c=cells[k];const alpha=o===_ec1c[j]&&j>i?entrada:1;forma(o,c.x,c.y+c.h*.65,_dc02*(o.ratio/max),alpha);if(c.w>=28&&c.h>=22&&s.mostrarNomes){ctx.save();ctx.globalAlpha=alpha;texto(o.r.name,c.x,c.y+c.h*.86,c.w*.92,Math.min(fs*.6,c.h*.18,c.w*.11));ctx.restore();}});
});
}else{
const lista=_ec1c.slice(0,_8972),cells=_62ed(lista.length,Math.max(1,Math.ceil(Math.sqrt(lista.length*iw/Math.max(1,ph*.74)))),pad,py+ph*.21,iw,ph*.76);
texto(tr('Participantes apresentados','Revealed participants','Participantes presentados'),pad+iw/2,py+ph*.10,iw,Math.min(fs*.65,ph*.14),s.muted);
lista.forEach((o,k)=>{const c=cells[k],tam=Math.min(c.h*.26,c.w*.085,fs*.75);ctx.fillStyle=o.r.color;ctx.fillRect(c.x-c.w*.42,c.y+c.h*.34,Math.max(1,Math.min(c.w*.08,5)),Math.max(1,c.h*.30));if(c.w>=34&&c.h>=15){if(s.mostrarNomes)texto(o.r.name,c.x,c.y+c.h*.28,c.w*.78,tam);if(s.showValues)texto(formatarValor(o.r.values[0],s),c.x,c.y+c.h*.73,c.w*.78,tam,o.r.color);}});
}
}
const atual=_ec1c[_7ff4];
const _120f=[f.progress>=1?_6e31:'',s.destacarNovo&&s.mostrarNomes?atual.r.name:'',s.showValues&&s.destacarNovo?formatarValor(atual.r.values[0],s):''].filter(Boolean);
texto(_120f.join(' · '),pad+iw/2,y+H-rod*(_b0dd?.72:.45),iw,Math.min(fs*.8,rod*.40),s.muted);
if(_b0dd)texto(tr('Traços: objetos menores que 1 px','Ticks: objects below 1 px','Trazos: objetos menores de 1 px'),pad+iw/2,y+H-rod*.20,iw,Math.min(fs*.62,rod*.32),s.muted);
}
function _0836(ctx,s,f,m,g){
const{B,pad,iw,y,chartH}=g,_70bf=f.progress,_d0fa=chartH;
const texto=(v,x,yy,w,fs,cor=s.fg,align='center',_620f=false)=>{
font(ctx,Math.max(1,fs),s,600,_620f?'valor':'geral',_620f?{largura:w,maximo:m.max}:null);
ctx.fillStyle=cor;desenharTexto(ctx,v,x,yy,Math.max(1,w),align,'reduzir',s.fonteMinima,fs*2,_620f?Math.min(w,larguraValores(ctx,s,m.max)):0);
};
const fs=Math.min(B*s.labelSize/100,_d0fa*.065,iw*.07),vs=Math.min(B*s.valueSize/100*1.5,_d0fa*.11,iw*.10);
const val=v=>v==null?_364a('Sem dados',s.idiomaNumeros):formatarValor(v,s,true,true);
const _8d9a=(r,x,yy,w,v=r.values[0])=>{
const _31bd=Math.min(fs,_d0fa*.065),_0654=Math.min(vs,_d0fa*.085);
if(s.mostrarNomes)texto(r.name,x,yy,w,_31bd);
if(s.showValues)texto(val(v),x,Math.min(y+_d0fa-_0654*.65,yy+Math.max(_31bd,_0654)*1.35),w,_0654,r.color,'center',true);
};
const _da93=(r,x,yy,sz,_b46c=false)=>{
if(!s.showLogos)return;
desenharLogo(ctx,r,x-sz/2,yy,sz,_b46c?{...s,logoShape:'original'}:s);
};
const dados=m.data.filter(r=>r.values[0]!=null),teto=Math.max(Number.MIN_VALUE,...dados.map(r=>r.values[0]));
const lista=[...dados].sort((a,b)=>(s.sort==='asc'?b.values[0]-a.values[0]:a.values[0]-b.values[0])||a.index-b.index);
const n=lista.length;
const pos=clamp(_70bf,0,1)*Math.max(0,n-1),_a621=Math.min(n-1,Math.floor(pos+1e-8));
const q=pos-Math.floor(pos);
const _5edd=Math.min(n-1,Math.floor(_70bf*n));
const _f967=Math.max(1,Math.min(12,s.top));
const barra=(x,yy,w,h,r,v,max=teto)=>{ctx.save();const alpha=ctx.globalAlpha;ctx.fillStyle=s.gridColor;ctx.globalAlpha=alpha*.2;rr(ctx,x,yy,w,h,h*.35);ctx.globalAlpha=alpha;_7eec(ctx,r,s,x,yy,w*clamp(v/max,0,1),h,h*.35);ctx.restore();};
if(_dfa9.has(s.layout)&&!n){texto(_364a('Sem dados',s.idiomaNumeros),pad+iw/2,y+_d0fa/2,iw,fs);return;}
switch(s.layout){
case "ranki\x6eg\x2dc\x61mera":{
const vis=Math.min(n,Math.max(1,Math.min(_f967,iw<_d0fa?3:5))),cw=iw/vis;
const _42aa=_146c(s);
const _398f=Math.floor(pos)+(_42aa.janela===0?0:_e08b(s,q,0,.8));
const _096e=clamp(_398f-(vis-1)/2,0,Math.max(0,n-vis));
for(let i=Math.max(0,Math.floor(_096e));i<Math.min(n,Math.ceil(_096e+vis));i++){
const r=lista[i],cx=pad+(i-_096e+.5)*cw,v=r.values[0],base=y+_d0fa*.73,h=_d0fa*(s.showLogos?.40:.51)*(v/teto);
const _6cad=n<=vis?_bad5(s,f,i,n):1;
if(_6cad<=0)continue;
ctx.save();ctx.globalAlpha=_6cad;
_7eec(ctx,r,s,cx-cw*.36,base-h,cw*.72,Math.max(0,h),B*.006,true);
const _f660=Math.min(cw*.55,_d0fa*.14,Math.max(0,base-h-y-_d0fa*.13-fs*.3));
if(_f660>1)_da93(r,cx,base-h-_f660-fs*.3,_f660);
const _6f65=Math.min(cx-pad,pad+iw-cx)/cw;
ctx.save();ctx.globalAlpha=_6cad*_f6f2(clamp((_6f65-.46)/.04,0,1));
if(s.showRank)texto('#'+(n-i),cx,y+_d0fa*.06,cw*.9,Math.min(fs,_d0fa*.075),s.accent);
_8d9a(r,cx,y+_d0fa*.80,cw*.92);ctx.restore();ctx.restore();
}break;
}
case "revel\x61c\x61o":{
const r=lista[_5edd],cx=pad+iw/2;
ctx.save();ctx.globalAlpha=.55+.45*_e08b(s,_9ae1(_70bf,n),0,.26);
if(s.showRank)texto('#'+(n-_5edd),cx,y+_d0fa*.13,iw,Math.min(_d0fa*.15,iw*.16),s.accent);
_da93(r,cx,y+_d0fa*.24,Math.min(iw*.52,_d0fa*.36));
if(!s.showLogos){ctx.fillStyle=r.color;rr(ctx,cx-iw*.20,y+_d0fa*.35,iw*.40,_d0fa*.08,B*.01);}
_8d9a(r,cx,y+_d0fa*.72,iw*.94);
barra(pad+iw*.15,y+_d0fa*.92,iw*.7,_d0fa*.035,r,r.values[0]);ctx.restore();break;
}
case 'corrida':{
const _37bc=[...dados].sort((a,b)=>b.values[0]-a.values[0]||a.index-b.index).slice(0,_f967),ch=_d0fa/_37bc.length;
const _83d6=iw*.28,pista=iw*.66,_c73f=pad+_83d6,sz=Math.min(ch*.45,iw*.11);
for(let i=0;i<_37bc.length;i++){
const r=_37bc[i],v=r.values[0],yy=y+i*ch,x=_c73f+sz/2+(pista-sz)*_70bf*(v/teto);
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.15;rr(ctx,_c73f,yy+ch*.10,pista,ch*.78,B*.004);ctx.globalAlpha=1;
ctx.save();ctx.strokeStyle=s.gridColor;ctx.setLineDash([B*.012,B*.012]);
ctx.lineDashOffset=_146c(s).efeitos?-(pista-sz)*_70bf*(v/teto):0;ctx.beginPath();ctx.moveTo(_c73f,yy+ch*.5);ctx.lineTo(_c73f+pista,yy+ch*.5);ctx.stroke();ctx.restore();
if(s.showLogos)_da93(r,x,yy+ch*.5-sz/2,sz,true);else{ctx.fillStyle=r.color;rr(ctx,x-sz/2,yy+ch*.38,sz,ch*.24,ch*.08);}
if(s.mostrarNomes)texto(r.name,pad,yy+ch*.32,_83d6*.94,Math.min(fs,ch*.23),s.fg,'left');
if(s.showValues)texto(val(v),pad,yy+ch*.67,_83d6*.94,Math.min(vs,ch*.25),r.color,'left',true);
}
break;
}
case "es\x63ala-ac\x75\x6dulativa":
_c233(ctx,s,f,m,g);break;
case "r\x61r\x69da\x64es":{
const r=lista[_5edd],v=r.values[0];
if(v>100){texto(frase('Use percentuais de 0 a 100','Use percentages from 0 to 100','Usa porcentajes de 0 a 100',s.idiomaNumeros),pad+iw/2,y+_d0fa*.5,iw,fs);break;}
const cx=pad+iw/2,cel=Math.min(iw*.84/10,_d0fa*.59/10),gx=cx-cel*5,gy=y+_d0fa*.05;
for(let i=0;i<100;i++){const xx=gx+i%10*cel,yy=gy+Math.floor(i/10)*cel,parte=clamp(v-i,0,1);ctx.fillStyle=s.gridColor;ctx.globalAlpha=.25;rr(ctx,xx,yy,cel*.85,cel*.85,cel*.12);ctx.globalAlpha=1;if(parte){ctx.save();ctx.globalAlpha=.25+.75*_e08b(s,_9ae1(_70bf,n),i/100*.55,.32);ctx.fillStyle=r.color;ctx.fillRect(xx,yy,cel*.85*parte,cel*.85);ctx.restore();}}
_8d9a(r,cx,y+_d0fa*.76,iw*.96);break;
}
case "ev\x6fluc\x61o-\x76isual":{
const j=Math.min(m.n-1,Math.floor(_70bf*m.n));
const r=m.data.find(a=>a.values[j]!=null&&a.values[j]>0),cx=pad+iw/2;
texto(m.p.periods[j],cx,y+_d0fa*.09,iw,Math.min(_d0fa*.12,iw*.13),s.accent);
if(!r){texto(_364a('Sem dados',s.idiomaNumeros),cx,y+_d0fa*.5,iw,fs);break;}
ctx.save();ctx.globalAlpha=.35+.65*_e08b(s,_9ae1(_70bf,m.n),0,.3);
_da93(r,cx,y+_d0fa*.20,Math.min(iw*.75,_d0fa*.60),true);ctx.restore();
if(s.mostrarNomes)texto(r.name,cx,y+_d0fa*.89,iw*.94,fs*1.3);break;
}
case "d\x75elo\x2datri\x62utos": case 'radar':{
const pares=m.data.slice(0,2),j=Math.min(m.n-1,Math.floor(_70bf*m.n)),max=Math.max(Number.MIN_VALUE,...pares.flatMap(r=>r.values.filter(v=>v!=null)));
if(pares.length<2){texto(frase('Adicione dois participantes','Add two participants','Añade dos participantes',s.idiomaNumeros),pad+iw/2,y+_d0fa*.5,iw,fs);break;}
for(let i=0;i<2;i++){const r=pares[i],cx=pad+iw*(.25+i*.5);_da93(r,cx,y+_d0fa*.01,Math.min(_d0fa*.18,iw*.22));if(s.mostrarNomes)texto(r.name,cx,y+_d0fa*.24,iw*.47,fs,r.color);}
if(s.layout==="\x64ue\x6co-atribut\x6fs"){
texto(m.p.periods[j],pad+iw/2,y+_d0fa*.39,iw,fs*1.2,s.accent);
for(let i=0;i<2;i++){const r=pares[i],v=r.values[j],x=pad+iw*(.04+i*.50);if(s.showValues)texto(val(v),x+iw*.21,y+_d0fa*.55,iw*.42,vs,r.color,'center',true);if(v!=null){ctx.save();ctx.globalAlpha=.3+.7*_e08b(s,_9ae1(_70bf,m.n),0,.35);barra(x,y+_d0fa*.67,iw*.42,_d0fa*.06,r,v,max);ctx.restore();}}
}else{
const k=Math.min(12,m.n),cx=pad+iw/2,cy=y+_d0fa*.65,rad=Math.min(iw*.28,_d0fa*.24);
if(k<3){texto(frase('Use ao menos três atributos','Use at least three attributes','Usa al menos tres atributos',s.idiomaNumeros),cx,cy,iw,fs);break;}
const ponto=(i,v)=>[cx+Math.sin(i*2*Math.PI/k)*rad*v,cy-Math.cos(i*2*Math.PI/k)*rad*v];
for(const z of[.25,.5,.75,1]){ctx.strokeStyle=s.gridColor;ctx.beginPath();for(let i=0;i<k;i++){const[x,y2]=ponto(i,z);i?ctx.lineTo(x,y2):ctx.moveTo(x,y2);}ctx.closePath();ctx.stroke();}
const lados=[[],[]];for(let i=0;i<k;i++){const[x,yy]=ponto(i,1);lados[x<cx?0:1].push({i,yy,x});}
for(let lado=0;lado<2;lado++){const grupo=lados[lado].sort((a,b)=>a.yy-b.yy||a.i-b.i),passo=_d0fa*.57/Math.max(1,grupo.length);for(let j2=0;j2<grupo.length;j2++){const{i}=grupo[j2],_f4e0=y+_d0fa*.37+(j2+.5)*passo,[px,py]=ponto(i,1.04);
ctx.save();ctx.strokeStyle=i===j?s.accent:s.gridColor;ctx.globalAlpha=.55;ctx.lineWidth=Math.max(1,B*.001);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(pad+iw*(lado?.77:.23),_f4e0);ctx.stroke();ctx.restore();
texto(m.p.periods[i],pad+iw*(lado?.99:.01),_f4e0,iw*.20,Math.min(fs*.68,passo*.52),i===j?s.accent:s.muted,lado?'right':'left');}}
for(const r of pares){ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(1,B*.003);for(let i=0;i<k;i++){const a=r.values[i],b=r.values[(i+1)%k];if(a==null||b==null)continue;const q=_e08b(s,_70bf,i/k,1/k),p1=ponto(i,a/max),p2=ponto(i+1,b/max);if(q<=0)continue;ctx.beginPath();ctx.moveTo(...p1);ctx.lineTo(mix(p1[0],p2[0],q),mix(p1[1],p2[1],q));ctx.stroke();}}
}break;
}
case "di\x73\x74\x61ncias": case 'altitude': case "prof\x75ndida\x64\x65":
_c233(ctx,s,f,m,g);break;
case 'mosaico':{
const total=dados.reduce((a,r)=>a+r.values[0],0);let xx=pad;
if(!total){texto(frase('Total igual a zero','Total equals zero','Total igual a cero',s.idiomaNumeros),pad+iw/2,y+_d0fa/2,iw,fs);break;}
for(const[i,r]of[...dados].sort((a,b)=>b.values[0]-a.values[0]).entries()){const w=iw*(r.values[0]/total),_a0e4=_bad5(s,{...f,apresentacao:true},i,dados.length);ctx.save();ctx.globalAlpha=_a0e4;ctx.fillStyle=r.color;ctx.fillRect(xx,y+_d0fa*.09,w,_d0fa*.58);if(_a0e4>.6&&w>iw*.09&&s.mostrarNomes)texto(r.name,xx+w/2,y+_d0fa*.32,w*.90,Math.min(fs,w*.12),corContraste(r.color));if(_a0e4>.6&&w>iw*.09&&s.showValues)texto(val(r.values[0]),xx+w/2,y+_d0fa*.44,w*.90,Math.min(vs,w*.13),corContraste(r.color),'center',true);ctx.restore();xx+=w;}
_8d9a(lista[_5edd],pad+iw/2,y+_d0fa*.79,iw*.96);break;
}
case 'piramide':{
const itens=[...dados].sort((a,b)=>a.values[0]-b.values[0]).slice(-_f967),ch=_d0fa/itens.length;
for(const[i,r]of itens.entries()){const alpha=_e08b(s,_70bf,i/itens.length,1/itens.length);if(!alpha)continue;ctx.save();ctx.globalAlpha=alpha;const w=iw*.85*(r.values[0]/teto),cx=pad+iw/2,yy=y+i*ch;_7eec(ctx,r,s,cx-w/2,yy+ch*.10,w,ch*.38,B*.003);if(s.mostrarNomes)texto(r.name,cx,yy+ch*.67,iw*.94,Math.min(fs,ch*.20));if(s.showValues)texto(val(r.values[0]),cx,yy+ch*.88,iw*.94,Math.min(vs,ch*.18),r.color,'center',true);ctx.restore();}break;
}
case "\x70ilh\x61-objet\x6fs":{
const r=lista[_5edd],v=r.values[0],_7f12=Math.max(0,...dados.map(d=>d.values[0])),cx=pad+iw/2,cel=Math.min(iw*.8/10,_d0fa*.58/10),gx=cx-cel*5,gy=y+_d0fa*.05;
const _e367=_7f12>0?clamp(v/_7f12,0,1)*100:0,passo=_7f12/100;
for(let i=0;i<100;i++){const fr=clamp(_e367-i,0,1);if(!fr)continue;const parte=_9ae1(_70bf,n);const alpha=_e08b(s,parte,i/Math.max(1,Math.ceil(_e367))*.65,.22);if(!alpha)continue;ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=r.color;ctx.fillRect(gx+i%10*cel,gy+(9-Math.floor(i/10))*cel,cel*.82*fr,cel*.82);ctx.restore();}
let _1c87;
if(_7f12===0)_1c87=frase('Escala: ','Scale: ','Escala: ',s.idiomaNumeros)+_4507(val(0));
else if(passo<.5*10**(-s.decimals)){
const _516e=new Intl.NumberFormat(s.idiomaNumeros,{notation:"s\x63ie\x6eti\x66ic",maximumSignificantDigits:6}).format(_7f12);
const _f7c2=s.numberFormat==='puro'?_516e:s.prefix+_516e+s.suffix;
_1c87=frase('100 blocos = ','100 blocks = ','100 bloques = ',s.idiomaNumeros)+_f7c2;
}else _1c87=frase('Cada bloco cheio = ','Each full block = ','Cada bloque lleno = ',s.idiomaNumeros)+_4507(val(passo));
texto(_1c87,cx,y+_d0fa*.68,iw,fs*.8,s.muted);_8d9a(r,cx,y+_d0fa*.79,iw*.95);break;
}
case "ant\x65s-dep\x6fi\x73":{
const r=m.data[0];if(!r||m.n<2){texto(_364a('Sem dados',s.idiomaNumeros),pad+iw/2,y+_d0fa/2,iw,fs);break;}
const a=r.values[0],b=r.values[m.n-1],max=Math.max(Number.MIN_VALUE,a||0,b||0);
if(s.mostrarNomes)texto(r.name,pad+iw/2,y+_d0fa*.08,iw,fs*1.2);
for(const[i,v]of[a,b].entries()){ctx.save();ctx.globalAlpha=i?_e08b(s,_70bf,0,.5):1;const cx=pad+iw*(.25+.5*i);texto(m.p.periods[i?m.n-1:0],cx,y+_d0fa*.22,iw*.46,fs,s.muted);if(s.showValues)texto(val(v),cx,y+_d0fa*.39,iw*.46,vs,r.color,'center',true);if(v!=null)barra(cx-iw*.21,y+_d0fa*.55,iw*.42,_d0fa*.06,r,v,max);ctx.restore();}
const _60de=a!=null&&b!=null&&a>0?(b/a-1)*100:null;
if(_70bf>=.5&&s.showValues&&Number.isFinite(_60de))texto(_60de.toLocaleString(s.idiomaNumeros,{maximumFractionDigits:1})+'%',pad+iw/2,y+_d0fa*.79,iw,vs,s.accent);break;
}
case "\x64i\x73p\x65rsao":{
const pts=m.data.filter(r=>r.values[0]!=null&&r.values[1]!=null),mx=Math.max(Number.MIN_VALUE,...pts.map(r=>r.values[0])),my=Math.max(Number.MIN_VALUE,...pts.map(r=>r.values[1]));
const x=pad+iw*.13,w=iw*.76,yy=y+_d0fa*.12,h=_d0fa*.70;
ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy+h);ctx.lineTo(x+w,yy+h);ctx.stroke();
texto(m.p.periods[0]||'X',x+w/2,yy+h+fs,iw*.65,fs,s.muted);texto(m.p.periods[1]||'Y',x,yy-fs*.5,iw*.25,fs,s.muted);
const _8d39=pts.slice(0,Math.max(1,Math.ceil(pts.length*_70bf))).map(r=>({r,x:x+w*(r.values[0]/mx),y:yy+h*(1-r.values[1]/my)}));
const raio=Math.max(2,B*.008),_d491=_8d39.map(p=>({l:p.x-raio,r:p.x+raio,t:p.y-raio,b:p.y+raio}));
for(const[i,p]of _8d39.entries()){ctx.save();ctx.globalAlpha=.35+.65*_e08b(s,_70bf,i/Math.max(1,pts.length),.45/Math.max(1,pts.length));ctx.fillStyle=p.r.color;ctx.beginPath();ctx.arc(p.x,p.y,raio,0,2*Math.PI);ctx.fill();
if(_146c(s).efeitos&&i===_8d39.length-1&&_70bf<.94){const q=_9ae1(_70bf,Math.max(1,pts.length));ctx.strokeStyle=p.r.color;ctx.globalAlpha=.65*(1-q);ctx.lineWidth=Math.max(1,B*.0025);ctx.beginPath();ctx.arc(p.x,p.y,raio*(1.3+.5*q),0,2*Math.PI);ctx.stroke();}
ctx.restore();}
if(s.mostrarNomes)for(const p of _8d39){const sz=fs*.72,larg=Math.min(iw*.22,Math.max(sz*2,p.r.name.length*sz*.58)),cx=clamp(p.x,pad+larg/2,pad+iw-larg/2);for(const cy of[p.y-raio-sz,p.y+raio+sz]){const r={l:cx-larg/2,r:cx+larg/2,t:cy-sz*.7,b:cy+sz*.7};if(r.t<yy||r.b>yy+h||_d491.some(o=>r.l<o.r&&r.r>o.l&&r.t<o.b&&r.b>o.t))continue;texto(p.r.name,cx,cy,larg,sz);_d491.push(r);break;}}
break;
}
case 'mapa':{
const mapaW=Math.min(iw,_d0fa*.66*2),mapaH=mapaW/2,x=pad+(iw-mapaW)/2,yy=y+_d0fa*.04;
const ler=(r)=>{
const a=r.values[f.j],b=r.values[Math.min(m.n-1,f.j+1)];
if(m.n===1||f.q===0)return a;if(f.q>=1)return b;
if(s.interpolation==='step')return a;
return a!=null&&b!=null?mix(a,b,f.f):null;
};
const porId=new Map();for(const r of m.data){porId.set(r.id.toUpperCase(),r);porId.set(r.name.toUpperCase().split(/\s*[:|·]\s*/)[0],r);}
const _09f2=[];
const _b899=_1c81.map(([iso,nome])=>porId.get(iso)||porId.get(nome.toUpperCase())).filter(r=>r&&ler(r)!=null);
const _4436=[...new Map(_b899.map(r=>[r.index,r])).values()].sort((a,b)=>a.index-b.index);
const _9dd1=new Map(_4436.map((r,i)=>[r.index,i]));
const foco=_146c(s).efeitos&&!f.apresentacao&&_70bf<.92?_4436[Math.min(_4436.length-1,Math.floor(_70bf/.92*_4436.length))]:null;
const _7bce=Math.max(-1,..._1c81.map(([iso,nome])=>{const r=porId.get(iso)||porId.get(nome.toUpperCase());return r?(ler(r)??-1):-1;}));
ctx.save();ctx.translate(x,yy);ctx.scale(mapaW/360,mapaH/180);
for(const[iso,nome,poligonos]of _1c81){
const r=porId.get(iso)||porId.get(nome.toUpperCase()),v=r?ler(r):null;
if(r)_09f2.push({r,v});
ctx.beginPath();for(const pol of poligonos)for(const anel of pol){for(let i=0;i<anel.length;i++){const[lon,lat]=anel[i];i?ctx.lineTo(lon+180,90-lat):ctx.moveTo(lon+180,90-lat);}ctx.closePath();}
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.24;ctx.fill('evenodd');
const _9539=r&&v!=null?_bad5(s,f,_9dd1.get(r.index)??0,_4436.length):1;
if(v!=null){ctx.fillStyle=s.accent;ctx.globalAlpha=(.18+.82*clamp(v/m.max,0,1))*_9539;ctx.fill('evenodd');}
ctx.globalAlpha=.65;ctx.strokeStyle=s.bg;ctx.lineWidth=.22;ctx.stroke();
if(v!=null&&_146c(s).efeitos&&(r===foco||!foco&&v===_7bce)){ctx.globalAlpha=.90*_9539;ctx.strokeStyle=s.fg;ctx.lineWidth=r===foco?1.15:.55;ctx.stroke();}ctx.globalAlpha=1;
}ctx.restore();
const faixa=y+_d0fa*.77;texto(f.label+' · '+(f.apresentacao&&_146c(s).revelacao!==0&&f.progress<.86?frase('Revelando regiões','Revealing regions','Mostrando regiones',s.idiomaNumeros):frase('cinza: sem dados','gray: no data','gris: sin datos',s.idiomaNumeros)),pad+iw/2,y+_d0fa*.72,iw,fs,s.muted);
if(s.showValues){const grad=ctx.createLinearGradient(pad+iw*.16,faixa,pad+iw*.84,faixa);grad.addColorStop(0,s.gridColor);grad.addColorStop(1,s.accent);ctx.fillStyle=grad;ctx.fillRect(pad+iw*.16,faixa,iw*.68,_d0fa*.025);texto(val(0),pad+iw*.16,faixa+_d0fa*.07,iw*.30,fs*.83,s.muted);texto(val(m.max),pad+iw*.84,faixa+_d0fa*.07,iw*.30,fs*.83,s.muted);}
const _df06=_09f2.filter(o=>o.v!=null);if(!_df06.length)texto(frase('Sem valores geográficos reconhecidos','No recognized geographic values','Sin valores geográficos reconocidos',s.idiomaNumeros),pad+iw/2,y+_d0fa*.94,iw,fs*.8,s.muted);
else if(s.mostrarNomes){const maior=foco?_df06.find(o=>o.r===foco):_df06.sort((a,b)=>b.v-a.v)[0];if(maior)texto((foco?frase('Em destaque: ','Focus: ','En destaque: ',s.idiomaNumeros):'')+maior.r.name+(s.showValues?' · '+_4507(val(maior.v)):''),pad+iw/2,y+_d0fa*.94,iw,fs*.83);}
break;
}
case "calendar\x69\x6f":{
const r=m.data[0];if(!r)break;
const dias=m.p.periods.map((p,j)=>{const t=/^\d{4}-\d{2}-\d{2}$/.test(p)?Date.parse(p+'T00:00:00Z'):NaN;return{t,j,p};}).filter(e=>Number.isFinite(e.t)&&new Date(e.t).toISOString().slice(0,10)===e.p).sort((a,b)=>a.t-b.t);
if(!dias.length){texto(frase('Use datas AAAA-MM-DD','Use YYYY-MM-DD dates','Usa fechas AAAA-MM-DD',s.idiomaNumeros),pad+iw/2,y+_d0fa/2,iw,fs);break;}
const _5212=Math.min(dias.length-1,Math.floor(_70bf*dias.length)),atual=dias[_5212],_1712=86400000*7,base=atual.t-((new Date(atual.t).getUTCDay()+6)%7)*86400000;
const _a39a=Math.min(16,Math.max(4,Math.floor(iw/Math.max(1,_d0fa*.075)))),ini=base-(_a39a-1)*_1712,cel=Math.min(iw*.92/_a39a,_d0fa*.64/7),gx=pad+(iw-cel*_a39a)/2,gy=y+_d0fa*.12;
const _ae3d=new Map(dias.filter((d,j)=>j<=_5212).map(d=>[d.t,r.values[d.j]]));
for(let c=0;c<_a39a;c++)for(let k=0;k<7;k++){const t=ini+c*_1712+k*86400000,v=_ae3d.get(t),xx=gx+c*cel,y2=gy+k*cel;ctx.fillStyle=v==null?s.gridColor:s.accent;ctx.globalAlpha=v==null?.14:.23+.77*clamp(v/m.max,0,1);rr(ctx,xx,y2,cel*.87,cel*.87,cel*.13);ctx.globalAlpha=1;if(t===atual.t){ctx.strokeStyle=s.fg;ctx.lineWidth=Math.max(1,B*(.002+.002*_39e6(s,_70bf,dias.length)));ctx.strokeRect(xx,y2,cel*.87,cel*.87);}}
texto(new Date(atual.t).toLocaleDateString(s.idiomaNumeros,{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"UTC"}),pad+iw/2,y+_d0fa*.83,iw,fs,s.muted);if(s.showValues)texto(val(r.values[atual.j]),pad+iw/2,y+_d0fa*.94,iw,vs,s.accent,'center',true);break;
}
case 'quiz':{
const j=Math.min(m.n-1,Math.floor(_70bf*m.n)),frac=_70bf===1?1:_70bf*m.n-j,_1a05=frac>=.65,_bb7e=m.data.filter(r=>r.values[j]===0||r.values[j]===1),_9072=_bb7e.filter(r=>r.values[j]===1);
texto(m.p.periods[j],pad+iw/2,y+_d0fa*.10,iw*.96,Math.min(fs*1.7,_d0fa*.11,iw*.09),s.fg);
if(_9072.length!==1||_bb7e.length<2||_bb7e.length>8){texto(frase('Use 1 resposta correta e ao menos 1 alternativa','Use 1 correct answer and at least 1 alternative','Usa 1 respuesta correcta y al menos 1 alternativa',s.idiomaNumeros),pad+iw/2,y+_d0fa*.5,iw,fs);break;}
const ch=_d0fa*.62/_bb7e.length;for(const[i,r]of _bb7e.entries()){const y2=y+_d0fa*.21+i*ch,cor=_1a05&&r.values[j]===1?s.accent:s.gridColor;ctx.fillStyle=cor;ctx.globalAlpha=_1a05&&r.values[j]===1?.8:.22;rr(ctx,pad+iw*.04,y2,iw*.92,ch*.82,B*.01);ctx.globalAlpha=1;texto(r.name,pad+iw/2,y2+ch*.41,iw*.85,Math.min(fs*1.05,ch*.34),_1a05&&r.values[j]===1?corContraste(s.accent):s.fg);}
if(!_1a05&&_146c(s).efeitos){ctx.fillStyle=s.gridColor;ctx.globalAlpha=.3;rr(ctx,pad+iw*.12,y+_d0fa*.85,iw*.76,_d0fa*.012,B*.003);ctx.globalAlpha=1;ctx.fillStyle=s.accent;rr(ctx,pad+iw*.12,y+_d0fa*.85,iw*.76*clamp(1-frac/.65,0,1),_d0fa*.012,B*.003);}
texto(_1a05?frase('Resposta correta','Correct answer','Respuesta correcta',s.idiomaNumeros):frase('Qual é a resposta?','What is the answer?','¿Cuál es la respuesta?',s.idiomaNumeros),pad+iw/2,y+_d0fa*.93,iw,fs,s.accent);break;
}
case "ca\x6d\x70eo\x6eato":{
const qtd=m.data.length,_65fc=Math.log2(qtd);if(![2,4,8,16].includes(qtd)||m.n<_65fc){texto(frase('Use 2, 4, 8 ou 16 equipes e uma coluna por rodada','Use 2, 4, 8 or 16 teams and one column per round','Usa 2, 4, 8 o 16 equipos y una columna por ronda',s.idiomaNumeros),pad+iw/2,y+_d0fa*.5,iw,fs);break;}
const fase=Math.min(_65fc-1,Math.floor(_70bf*_65fc));let vivos=m.data.slice(),_f1d3=[];
for(let j=0;j<=fase;j++){_f1d3=[];const _6cc7=[];for(let i=0;i<vivos.length;i+=2){const a=vivos[i],b=vivos[i+1],va=a?.values[j],vb=b?.values[j];const vencedor=a&&b&&va!=null&&vb!=null&&va!==vb?(va>vb?a:b):null;_f1d3.push({a,b,va,vb,vencedor});_6cc7.push(vencedor);}vivos=_6cc7;}
texto(m.p.periods[fase],pad+iw/2,y+_d0fa*.06,iw,fs*1.25,s.accent);const ch=_d0fa*.78/_f1d3.length;
for(const[i,p]of _f1d3.entries()){const yy=y+_d0fa*.12+i*ch;for(const[k,r]of[p.a,p.b].entries()){const x=pad+iw*(.04+k*.52),v=k?p.vb:p.va,cor=r===p.vencedor&&r?s.accent:s.gridColor;ctx.fillStyle=cor;ctx.globalAlpha=r&&r===p.vencedor&&_146c(s).efeitos?.22+.24*_e08b(s,_9ae1(_70bf,_65fc),0,.55):.22;rr(ctx,x,yy,iw*.44,ch*.82,B*.008);ctx.globalAlpha=1;if(r&&s.mostrarNomes)texto(r.name,x+iw*.22,yy+ch*.26,iw*.40,Math.min(fs,ch*.22),s.fg);if(s.showValues)texto(val(v),x+iw*.22,yy+ch*.56,iw*.40,Math.min(vs,ch*.26),r?.color||s.muted,'center',true);}texto('×',pad+iw/2,yy+ch*.42,iw*.07,Math.min(fs,ch*.3),s.muted);}
if(fase===_65fc-1&&_f1d3[0].vencedor&&s.mostrarNomes)texto(frase('Campeão: ','Winner: ','Campeón: ',s.idiomaNumeros)+_f1d3[0].vencedor.name,pad+iw/2,y+_d0fa*.96,iw,fs,s.accent);break;
}
case 'sankey':{
if(m.data.length>12||m.n>12){texto(frase('Limite: 12 origens e 12 destinos','Limit: 12 origins and 12 destinations','Límite: 12 orígenes y 12 destinos',s.idiomaNumeros),pad+iw/2,y+_d0fa*.5,iw,fs);break;}
const _79c8=m.data,_6a66=m.p.periods,_8f15=_79c8.map(r=>_6a66.map((_,j)=>r.values[j]??0)),totO=_8f15.map(a=>a.reduce((x,y)=>x+y,0)),totD=_6a66.map((_,j)=>_8f15.reduce((a,r)=>a+r[j],0)),total=totO.reduce((a,b)=>a+b,0);
if(!total){const _6804=_79c8.some(r=>r.values.some(v=>v!=null));texto(_6804?frase('Total igual a zero','Total equals zero','Total igual a cero',s.idiomaNumeros):_364a('Sem dados',s.idiomaNumeros),pad+iw/2,y+_d0fa*.5,iw,fs);break;}
const x1=pad+iw*.25,x2=pad+iw*.75,gap=Math.min(_d0fa*.025,_d0fa*.25/Math.max(_79c8.length,_6a66.length)),h=_d0fa*.76-Math.max(_79c8.length-1,_6a66.length-1)*gap;
const _1185=v=>h*(v/total);
let yy=y+_d0fa*.08;const o=totO.map(v=>{const z=yy;yy+=_1185(v)+gap;return z;});yy=y+_d0fa*.08;const d=totD.map(v=>{const z=yy;yy+=_1185(v)+gap;return z;});const op=[...o],dp=[...d];
ctx.save();ctx.beginPath();ctx.rect(x1,y,Math.max(0,(x2-x1)*(_146c(s).revelacao===0?1:_e08b(s,_70bf,0,.9))),_d0fa);ctx.clip();for(const[i,r]of _79c8.entries())for(let j=0;j<_6a66.length;j++){const z=_1185(_8f15[i][j]);if(!z)continue;const a=op[i],b=dp[j];ctx.fillStyle=r.color;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(x1,a);ctx.bezierCurveTo((x1+x2)/2,a,(x1+x2)/2,b,x2,b);ctx.lineTo(x2,b+z);ctx.bezierCurveTo((x1+x2)/2,b+z,(x1+x2)/2,a+z,x1,a+z);ctx.closePath();ctx.fill();op[i]+=z;dp[j]+=z;}ctx.restore();
const fn=(nome,v,x,yy,cor,dir)=>{ctx.fillStyle=cor;ctx.fillRect(x-(dir===1?0:iw*.014),yy,iw*.014,_1185(v));const px=x+dir*iw*.027,cy=yy+_1185(v)/2;if(s.mostrarNomes)texto(nome,px,cy,iw*.21,Math.min(fs*.74,Math.max(1,_1185(v)*.5)),s.fg,dir===1?'left':'right');};
_79c8.forEach((r,i)=>fn(r.name,totO[i],x1,o[i],r.color,-1));_6a66.forEach((nome,i)=>fn(nome,totD[i],x2,d[i],s.accent,1));
if(s.showValues)texto(frase('Fluxo informado: ','Reported flow: ','Flujo informado: ',s.idiomaNumeros)+_4507(val(total)),pad+iw/2,y+_d0fa*.94,iw,fs,s.muted);break;
}
case "contad\x6f\x72es-simult\x61neos":{
texto(f.label,pad+iw/2,y+_d0fa*.04,iw,fs,s.muted);const itens=m.data.slice(0,Math.min(12,s.top)),cols=iw<_d0fa?Math.min(2,itens.length):Math.min(3,itens.length),_7e74=Math.ceil(itens.length/Math.max(1,cols)),cw=iw/Math.max(1,cols),ch=_d0fa*.90/Math.max(1,_7e74);
for(const[i,r]of itens.entries()){const _9b06=_bad5(s,f,i,itens.length);if(_9b06<=0)continue;const x=pad+i%cols*cw,yy=y+_d0fa*.10+Math.floor(i/cols)*ch,a=r.values[f.j],b=r.values[Math.min(m.n-1,f.j+1)],v=m.n===1||f.q===0?a:f.q>=1?b:s.interpolation==='step'?a:a!=null&&b!=null?mix(a,b,f.f):null;ctx.save();if(_9b06<1){ctx.beginPath();ctx.rect(x,yy,cw,ch);ctx.clip();ctx.translate(0,ch*.04*(1-_9b06));}ctx.fillStyle=r.color;ctx.globalAlpha=.14*_9b06;rr(ctx,x+cw*.035,yy+ch*.05,cw*.93,ch*.90,B*.012);ctx.globalAlpha=_9b06;ctx.fillStyle=r.color;const mudou=a!=null&&b!=null&&a!==b;
ctx.save();ctx.globalAlpha=_9b06*(.65+.35*(mudou?_39e6(s,_70bf,Math.max(1,m.n-1)):0));rr(ctx,x+cw*.035,yy+ch*.05,cw*.93,ch*.025,B*.004);ctx.restore();if(s.mostrarNomes)texto(r.name,x+cw*.5,yy+ch*.32,cw*.84,Math.min(fs,ch*.20));if(s.showValues)texto(val(v),x+cw*.5,yy+ch*.60,cw*.85,Math.min(vs*1.5,ch*.29),r.color,'center',true);ctx.restore();}
break;
}
case "c\x72e\x73ciment\x6f":{
const r=m.data[0];if(!r)break;const x=pad+iw*.08,yy=y+_d0fa*.12,w=iw*.84,h=_d0fa*.60,max=Math.max(Number.MIN_VALUE,...r.values.filter(v=>v!=null));
ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy+h);ctx.lineTo(x+w,yy+h);ctx.stroke();ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(2,B*.004);
const _875f=_146c(s).camera?Math.min(1,5/Math.max(1,m.n-1)):1,_4934=clamp(_70bf-_875f*.85,0,1-_875f);
const px=j=>x+((m.n===1?.5:j/(m.n-1))-_4934)/_875f*w,py=v=>yy+h*(1-v/max);
ctx.save();ctx.beginPath();ctx.rect(x,yy-B*.015,w,h+B*.03);ctx.clip();
for(let j=0;j<m.n-1;j++){const a=r.values[j],b=r.values[j+1],z=m.n===1?0:clamp(_70bf*(m.n-1)-j,0,1);if(a==null||b==null||!z)continue;ctx.beginPath();ctx.moveTo(px(j),py(a));if(s.interpolation==='step'){ctx.lineTo(mix(px(j),px(j+1),z),py(a));if(z===1)ctx.lineTo(px(j+1),py(b));}else ctx.lineTo(mix(px(j),px(j+1),z),py(mix(a,b,s.interpolation==='smooth'?_f6f2(z):z)));ctx.stroke();}
const t=clamp(_70bf,0,1)*Math.max(0,m.n-1),j=Math.min(m.n-1,Math.floor(t)),a=r.values[j],b=r.values[Math.min(m.n-1,j+1)],q=t-j,v=q===0?a:s.interpolation==='step'?a:a!=null&&b!=null?mix(a,b,s.interpolation==='smooth'?_f6f2(q):q):null;
if(v!=null){
const xx=mix(px(j),px(Math.min(j+1,m.n-1)),q),_16ec=py(v),_893e=m.n===1?_bad5(s,f,0,1):1;
if(m.n===1){ctx.save();ctx.globalAlpha=_893e;ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(2,B*.003);ctx.setLineDash([B*.01,B*.008]);ctx.beginPath();ctx.moveTo(xx,yy+h);ctx.lineTo(xx,mix(yy+h,_16ec,_893e));ctx.stroke();ctx.restore();}
ctx.globalAlpha=_893e;ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(xx,_16ec,Math.min(B*.014,_d0fa*.03),0,Math.PI*2);ctx.fill();
}ctx.restore();ctx.save();ctx.globalAlpha=m.n===1?_bad5(s,f,0,1):1;texto(m.p.periods[j],pad+iw/2,y+_d0fa*.79,iw,fs,s.muted);if(s.showValues)texto(val(v),pad+iw/2,y+_d0fa*.93,iw,vs,s.accent,'center',true);ctx.restore();break;
}
}
}
function _06f5(s,g,_0f40){
const _a6cd = _6d14(s);
const _342e = Number(s.mostrarNomes)+ Number(s.showValues)+ Number(_a6cd);
const medir = colunas =>{
const largura = g.iw / colunas;
const altura = g.chartH / Math.ceil(_0f40 / colunas);
const fonte = g.B * Math.max(s.mostrarNomes ? s.labelSize : 0,s.showValues ? s.valueSize : 0,_a6cd ? s.tamanhoContextoComparacao : 0)/100;
const linha = Math.min(altura * .19,largura * .15,s.gradeComparacao === "adap\x74ati\x76\x61" ? fonte*1.25 : Infinity);
const areaImagem = altura - linha * _342e;
const lado = Math.min(largura * .86,areaImagem * .9);
return{colunas,largura,altura,linha,areaImagem,lado};
};
const _aadc = clamp(Math.round(Math.sqrt(_0f40 * g.iw / g.chartH)),1,_0f40);
let _ed60 = medir(_aadc);
if(s.gradeComparacao === "adap\x74\x61tiv\x61"){
for(let _0dac = 1;_0dac <= _0f40;_0dac++){
const _8729 = medir(_0dac);
if(_8729.lado > _ed60.lado)_ed60 = _8729;
}
}
return _ed60;
}
function _b53c(s,item,_c319,_4e43){
const tipo = s.contextoComparacao,atual = item.values[_c319],periodo = _4e43[_c319];
if(tipo === 'nenhum' || atual == null)return null;
const _c609 = s.idiomaNumeros;
if(tipo === 'periodo')return{texto:periodo,sentido:0};
if(tipo === "person\x61\x6ciz\x61do"){
const _cc58 ={nome:item.name,periodo,valor:formatarValor(atual,s)};
const texto = s.textoContextoComparacao.replace(/\{(nome|periodo|valor)\}/g,(_,k)=>_cc58[k]).trim();
return texto ?{texto,sentido:0}: null;
}
if(tipo === 'recorde'){
const _44e1 = item.values.slice(0,_c319).filter(v=>v!=null);
return _44e1.length && atual > Math.max(..._44e1)
?{texto:frase('Novo máximo observado','New observed high','Nuevo máximo observado',_c609)+' · '+periodo,sentido:1}: null;
}
const _c901 = item.values[_c319-1];
if(_c901 == null ||(tipo === "\x70\x65rcen\x74ual" && _c901 === 0))return null;
const delta = tipo === "per\x63entua\x6c" ?((atual-_c901)/_c901)*100 : atual-_c901;
if(!Number.isFinite(delta))return null;
const sinal = delta > 0 ? '+' : delta < 0 ? '−' : '';
const valor = Math.abs(delta);
const _4a12 = tipo === "\x64iferen\x63a" ? s.decimals : 2;
const _8b55 = 10**(-_4a12);
const _9b9b ={...s,decimals:_4a12,decimaisFixos:false};
const _063a =(valor !== 0 && valor < _8b55 ? '<'+formatarValor(_8b55,_9b9b,tipo==="d\x69f\x65ren\x63a"): formatarValor(valor,_9b9b,tipo==="\x64ife\x72\x65nca"));
const _1cca = tipo === "pe\x72centu\x61l" ? '%' : tipo === 'pontos' ? ' p.p.' : '';
return{texto:sinal+_063a+_1cca+' · '+periodo+' vs '+_4e43[_c319-1],sentido:Math.sign(delta)};
}
function _f488(ctx,s,item,info,x,y,_d745,linha,B){
if(!info || linha <= 0 || _d745 <= 0)return;
const cor = s.corContextoComparacao === "part\x69cip\x61n\x74e" ? item.color :
s.corContextoComparacao === 'destaque' ? s.accent :
info.sentido > 0 ? '#166534' : info.sentido < 0 ? '#991b1b' : s.bg;
const fs = Math.min(linha*.72,B*s.tamanhoContextoComparacao/100);
ctx.save();
font(ctx,fs,s,600);
const w = Math.min(_d745*.94,ctx.measureText(info.texto).width+fs*1.2);
const h = Math.min(linha*.92,fs*1.4);
ctx.fillStyle=cor;
rr(ctx,x-w/2,y-h/2,w,h,h*.25);
ctx.fillStyle=_ebf8('#ffffff',cor)>=_ebf8('#000000',cor)?'#ffffff':'#000000';
desenharTexto(ctx,info.texto,x,y,Math.max(0,w-fs*.7),'center','reduzir',s.fonteMinima);
ctx.restore();
}
function _1efd(ctx,s,f,m,g){
const total = m.data.length;
const _89d4 = Math.min(s.duration,s.duracaoEntradaParticipantes);
const _c4ae = f.j +(f.q >= 1 ? 1 : 0);
const _d50e = m.p.periods[_c4ae];
const _3b6b = _53bb(s,g);
if(_3b6b){
const _1747 = m.anotacoesComparacao.get(JSON.stringify(['',_d50e]));
if(_1747)_f488(ctx,
{...s,corContextoComparacao:'destaque'},{color:s.accent},
{texto:_d50e+' · '+_1747,sentido:0},g.pad+g.iw/2,g.y+_3b6b/2,g.iw,_3b6b,g.B);
g ={...g,y:g.y+_3b6b,chartH:g.chartH-_3b6b};
}
const _32c7 = _89d4 > 0 ? 1 + Math.floor(clamp(f.tempoVideo / _89d4,0,1)*(total - 1)): total;
const _57fd = m.participantesEntrada.slice(0,_32c7).map(item =>{
const valor = item.values[_c4ae];
const _50f3 = item.values[_c4ae + 1];
const tamanho = valor != null && _50f3 != null && f.q < 1 ? mix(valor,_50f3,f.f): valor;
return{item,valor,tamanho,numero: s.animarValorComparacao ? tamanho : valor};
});
const _2a60 = s.participantesComparacao === 'lideres';
const _3a87 = _2a60 ? f.n : total;
const _b53a = _2a60 ? _57fd.filter(r => r.numero != null)
.sort((a,b)=> s.sort === 'asc' ? a.numero-b.numero : b.numero-a.numero).slice(0,_3a87): _57fd;
if(!_b53a.length){
font(ctx,g.B*s.labelSize/100,s,600);
ctx.fillStyle=s.fg;
desenharTexto(ctx,_364a('Sem dados',s.idiomaNumeros),g.pad+g.iw/2,g.y+g.chartH/2,g.iw,'center');
return;
}
const _ecd6 = s.gradeComparacao === "a\x64ap\x74ativ\x61" ? _b53a.length : _3a87;
const{colunas,largura,altura,linha,areaImagem,lado}= _06f5(s,g,_ecd6);
const _f308 = _6d14(s);
const _b4eb = _f308 && s.posicaoContextoComparacao === 'superior';
const _05b1 = !_f308 || s.escopoContextoComparacao !== 'lider' ? null :
_b53a.reduce((a,r)=>{
if(r.numero == null)return a;
return !a ||(_2a60 && s.sort==='asc' ? r.numero<a.numero : r.numero>a.numero)? r : a;
},null);
const teto = s.scale === 'dynamic' ? Math.max(0,..._b53a.map(r=>r.tamanho ?? 0))|| 1 : s.scale === 'fixed' ? Math.max(1,s.scaleMax): m.max;
for(let i = 0;i < _b53a.length;i++){
const{item,numero,tamanho:medida}= _b53a[i];
const vagas = Math.min(colunas,_ecd6-Math.floor(i/colunas)*colunas);
const sobra = s.gradeComparacao === "adapt\x61tiv\x61" ?(colunas-vagas)*largura/2 : 0;
const x = g.pad + sobra +(i % colunas + .5)* largura;
const topo = g.y + Math.floor(i / colunas)* altura;
const y = topo +(_b4eb ? linha : 0)+ areaImagem / 2;
const _9a65 = lado * clamp((medida ?? 0)/ teto,0,1);
const _2550 = s.showLogos && _9a65 > 0 ? obterImagem(item.image): null;
if(_2550 && _2550.naturalWidth && _2550.naturalHeight){
const _fad1 = _9a65 / Math.max(_2550.naturalWidth,_2550.naturalHeight);
const w = _2550.naturalWidth * _fad1,h = _2550.naturalHeight * _fad1;
ctx.drawImage(_2550,x-w/2,y-h/2,w,h);
}else if(_9a65 > 0){
ctx.fillStyle = item.color;
ctx.beginPath();
ctx.arc(x,y,_9a65/2,0,Math.PI*2);
ctx.fill();
}
let _d71e = topo +(_b4eb ? linha : 0)+ areaImagem + linha / 2;
if(_f308 &&(s.escopoContextoComparacao === 'todos' || _b53a[i]=== _05b1 ||
(s.escopoContextoComparacao === "\x73\x65lecionad\x6fs" && m.idsContextoComparacao.has(item.id)))){
const _793a = s.mostrarAnotacoesComparacao && m.anotacoesComparacao.get(JSON.stringify([item.id,_d50e]));
const info = _793a ?{texto:_793a,sentido:0}: _b53c(s,item,_c4ae,m.p.periods);
_f488(ctx,s,item,info,x,_b4eb ? topo+linha/2 : _d71e+linha*(Number(s.mostrarNomes)+Number(s.showValues)),largura,linha,g.B);
}
if(s.mostrarNomes){
font(ctx,Math.min(linha*.86,g.B*s.labelSize/100),s,600);
ctx.fillStyle = s.fg;
desenharTexto(ctx,item.name,x,_d71e,largura*.94,'center',s.ajustarRotulos,s.fonteMinima);
_d71e += linha;
}
if(s.showValues){
font(ctx,Math.min(linha*.9,g.B*s.valueSize/100),s,650,'valor');
ctx.fillStyle = s.fg;
const texto = numero == null ? _364a('Sem dados',s.idiomaNumeros): formatarValor(numero,s,true,true);
desenharTexto(ctx,texto,x,_d71e,largura*.94,'center','reduzir',s.fonteMinima);
}
}
}
function desenharGrafico(ctx,s,f,m,g){
const{W,B,pad,iw,y,bottom,chartH}= g;
const _f6fd = Math.min(B * s.labelSize / 100,chartH * .065);
ctx.save();
ctx.beginPath();ctx.rect(pad,y,iw,chartH);ctx.clip();
if(_27bf.has(s.layout)){
_0836(ctx,s,f,m,g);
}else if(s.layout === "escala-\x6f\x62j\x65tos" && s.evoluirComparacao){
_1efd(ctx,s,f,m,g);
}else if(s.layout === "\x65s\x63ala\x2dobjetos"){
_c233(ctx,s,f,m,g);
}else if(s.layout === "duelo-s\x65que\x6e\x63ial"){
_0b25(ctx,s,f,m,g);
}else if(s.layout === 'contador'){
const _7f6e = Math.max(1,f.n);
const _c090 = chartH / _7f6e;
f.entries.forEach(r =>{
const _ec75=_bad5(s,f,r.rank,f.n);
if(_ec75<=0)return;
const _bb26=y+(r.pos+.5)*_c090,cy=_bb26+_c090*.06*(1-_ec75);
ctx.save();if(_ec75<1){ctx.beginPath();ctx.rect(pad,_bb26-_c090/2,iw,_c090);ctx.clip();}
ctx.globalAlpha = r.opacidade * clamp((f.n + .35 - r.pos)/ .6,0,1)* _b655(r,f,.64)*_ec75;
const i = r.rank;
const _b283 = Math.min(B * s.valueSize / 100 * 1.8,_c090 * .5);
ctx.fillStyle = r.color;
_7eec(ctx,r,s,pad,cy-_c090*.32,B*.009,_c090*.64,B*.003,true);
font(ctx,Math.min(_f6fd,_c090 * .25),s,600);ctx.fillStyle = s.fg;
if(s.mostrarNomes)desenharTexto(ctx,(s.showRank ? s.prefixoPosicao +(i + 1)+ '  ' : '')+ r.name,pad + B * .025,cy,iw * .48,'left',s.ajustarRotulos,s.fonteMinima);
font(ctx,_b283,s,750,'valor',{largura:iw*.44,maximo:m.max});ctx.fillStyle = _f9b9(r.color,s);
if(s.showValues)desenharTexto(ctx,formatarValor(r.v,s,true,true),W - pad,cy,iw * .44,'right',s.ajustarRotulos,s.fonteMinima,0,iw * .44);
ctx.restore();
});
ctx.globalAlpha = 1;
}else if(s.layout === 'rosca'){
const _491e = new Set(m.seriesHistoricas.slice(0,f.n).map(r => r.index));
const _f59c = m.data.filter(r => _491e.has(r.index)).map(r =>({...r,v: f.values[r.index]}));
const _80e4 = f.values.reduce((soma,valor,i)=> soma +(_491e.has(i)? 0 : valor),0);
if(_491e.size < m.data.length)_f59c.push({name:_364a('Outros',s.idiomaNumeros),color:s.gridColor,v:_80e4});
const total = _f59c.reduce((a,r)=> a + r.v,0);
const _9b60 = iw < chartH * 1.15;
const raio = Math.min(_9b60 ? iw * .37 : iw * .24,chartH *(_9b60 ? .25 : .43));
const cx = _9b60 ? W / 2 : pad + iw * .27;
const cy = _9b60 ? y + chartH * .28 : y + chartH / 2;
let _126c = -Math.PI / 2;
const _a65c=f.apresentacao?_bad5(s,f,0,1):1;
const _a867=_126c+2*Math.PI*_a65c;
ctx.save();ctx.globalAlpha=f.apresentacao?1:.30+.70*_e08b(s,f.progress,0,.15);
if(total > 0)_f59c.forEach(r =>{
const fim = _126c + Math.PI * 2 * r.v / total;
if(_a867>_126c&&fim>_126c){ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,raio,_126c,Math.min(fim,_a867));ctx.closePath();ctx.fillStyle=r.color;ctx.fill();}
_126c=fim;
});
ctx.restore();
if(s.aberturaRosca > 0){
ctx.beginPath();ctx.arc(cx,cy,raio * s.aberturaRosca / 100,0,Math.PI * 2);ctx.fillStyle = s.bg;ctx.fill();
if(s.showValues){
const base = Math.min(_f6fd,raio * .23),_44e9 = raio * s.aberturaRosca / 55;
font(ctx,base,s,700,'valor',{largura:_44e9,maximo:m.tetoTotal});
ctx.fillStyle = s.fg;
desenharTexto(ctx,formatarValor(total,s,true,true),cx,cy,_44e9,'center','reduzir',s.fonteMinima,0,larguraValores(ctx,s,m.tetoTotal));
}
}
const lx = _9b60 ? pad : pad + iw * .55,lw = W - pad - lx;
const ly = _9b60 ? y + chartH * .56 : y;
const passo =(bottom - ly)/ Math.max(1,_f59c.length);
const _215a ={...s,numberFormat: 'full',decimals: 1,prefix: '',suffix: '%'};
let _2b72=0;
_f59c.forEach((r,i)=>{
const _95f3=total?_2b72/total:0;_2b72+=r.v;
const alpha=f.apresentacao&&_a65c<1?_f6f2(clamp((_a65c-_95f3)/Math.max(.01,total?r.v/total:1),0,1)):1;
ctx.globalAlpha =(r.index === undefined ?(s.showZero || r.v > 0 ? 1 : 0): f.opacidades[r.index])*alpha;
const yy = ly +(i + .5)* passo,fs = Math.min(_f6fd,passo * .55);
ctx.fillStyle = r.color;rr(ctx,lx,yy - fs * .4,fs * .8,fs * .8,fs * .12);
font(ctx,fs,s,600);ctx.fillStyle = s.fg;
if(s.mostrarNomes)desenharTexto(ctx,r.name,lx + fs * 1.2,yy,lw * .55 - fs * 1.2,'left',s.ajustarRotulos,s.fonteMinima);
if(s.showValues){
font(ctx,fs,_215a,600,'valor',{largura: lw * .42,maximo: 100});
desenharTexto(ctx,formatarValor(total ? r.v / total * 100 : 0,_215a,true,true),lx + lw,yy,lw * .42,'right','reduzir',s.fonteMinima,0,lw * .42);
}
});
ctx.globalAlpha = 1;
}else if(['podio','bolhas',"\x63omp\x61r\x61tivo","\x69\x6edicadore\x73","c\x72onol\x6fgi\x61","\x65mpilhada\x73"].includes(s.layout)){
desenharComposicaoEspecial(ctx,s,f,m,g);
}else{
const _11ef = m.seriesHistoricas.slice(0,f.n);
const _bef9 = iw < chartH * 1.2;
const _084b = _bef9 && _11ef.length > 1 ? 2 : 1;
const _0391 = Math.max(1,Math.ceil(_11ef.length / _084b));
const _67be = _bef9 ? Math.min(chartH * .43,_0391 * _f6fd * 2.5 + _f6fd): chartH;
const _9b80 = _bef9 ? iw / _084b - B * .015 : iw * .32;
const _01a6 = s.showGrid && s.mostrarEixo ? iw * .16 : 0;
const _aae6 = pad + _01a6;
const _8e59 = Math.max(1,iw - _01a6 -(_bef9 ? B * .008 : _9b80 + B * .025));
const _5f75 = _bef9 ? bottom - _67be : bottom;
const topo = y + _f6fd,base = Math.max(topo + 1,_5f75 - _f6fd * 1.5);
const _8c5c = s.scale === 'fixed' ? s.scaleMax : m.max;
const _618e=_146c(s).camera&&m.n>6;
const _942c=_618e?Math.max(.08,...m.coords.slice(5).map((q,i)=>q-m.coords[i])):1,_7e8e=clamp(f.progress-_942c*.85,0,1-_942c),_a096=_7e8e+_942c;
const px = q => _aae6 + _8e59 *(q-_7e8e)/_942c,py = v => base -(base - topo)* clamp(v / _8c5c,0,1);
if(s.showGrid)for(let i=0;i<=4;i++){
ctx.strokeStyle=s.gridColor;ctx.globalAlpha=.3;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(_aae6,py(_8c5c*i/4));ctx.lineTo(_aae6+_8e59,py(_8c5c*i/4));ctx.stroke();ctx.globalAlpha=1;
if(s.mostrarEixo){font(ctx,_f6fd*.65,s);ctx.fillStyle=s.muted;desenharTexto(ctx,formatarValor(_8c5c*i/4,s,false),_aae6-B*.008,py(_8c5c*i/4),Math.max(1,_01a6-B*.012),'right');}
}
_11ef.forEach((r,i)=>{
const _1452=m.n===1?_bad5(s,f,i,_11ef.length):1;
if(_1452<=0)return;
ctx.save();ctx.globalAlpha=_1452;ctx.beginPath();ctx.rect(_aae6,topo-_f6fd*.35,_8e59,base-topo+_f6fd*.7);ctx.clip();
ctx.strokeStyle=r.color;ctx.lineWidth=Math.max(1,B*s.espessuraLinha/1000);ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
ctx.moveTo(px(0),py(r.vals[0]));
for(let j=0;j<m.n-1 && m.coords[j]<f.progress;j++){
const _9e68=Math.min(f.progress,m.coords[j+1]);
const _88b2=(_9e68-m.coords[j])/(m.coords[j+1]-m.coords[j]);
if(s.interpolation==='step'){ctx.lineTo(px(_9e68),py(r.vals[j]));if(_88b2>=1)ctx.lineTo(px(_9e68),py(r.vals[j+1]));}
else{const _a989=s.interpolation==='smooth'?8:1;for(let k=1;k<=_a989;k++){const q=_88b2*k/_a989;ctx.lineTo(px(mix(m.coords[j],m.coords[j+1],q)),py(mix(r.vals[j],r.vals[j+1],s.interpolation==='smooth'?_f6f2(q):q)));}}
}
ctx.stroke();
if(s.layout === 'area' && m.n>1){
ctx.lineTo(px(f.progress),base);ctx.lineTo(px(0),base);ctx.closePath();
ctx.globalAlpha = s.opacidadeArea / 100;ctx.fillStyle = r.color;ctx.fill();
ctx.globalAlpha = 1;
}
ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(m.n===1?_aae6+_8e59/2:px(f.progress),py(f.values[r.index]),Math.max(2,B*.004),0,Math.PI*2);ctx.fill();
ctx.restore();ctx.save();ctx.globalAlpha=_1452;
const passo = _67be / _0391;
const yy =(_bef9 ? _5f75 : y)+(Math.floor(i / _084b)+ .5)* passo;
const fs = Math.min(_f6fd,passo * .29);
const lx = _bef9 ? pad +(i % _084b)* iw / _084b : _aae6 + _8e59 + B * .025;
font(ctx,fs,s,650);ctx.fillStyle=r.color;if(s.mostrarNomes)desenharTexto(ctx,r.name,lx,yy-fs*.55,_9b80,'left',s.ajustarRotulos);
if(s.showValues){font(ctx,fs,s,650,'valor',{largura:_9b80,maximo:m.max});ctx.fillStyle=s.fg;desenharTexto(ctx,formatarValor(f.values[r.index],s,true,true),lx,yy+fs*.65,_9b80,'left','reduzir',s.fonteMinima,0,larguraValores(ctx,s,m.max));}
ctx.restore();
});
font(ctx,_f6fd*.7,s);ctx.fillStyle=s.muted;const _1f13=m.coords.findIndex(q=>q>=_7e8e-1e-9),_50fa=m.coords.reduce((a,q,i)=>q<=_a096+1e-9?i:a,0);if(_1f13>=0&&_1f13<=_50fa){const x1=px(m.coords[_1f13]),x2=px(m.coords[_50fa]);const _2725=Math.max(1,Math.min(_8e59*.45,(x2-x1)*.48));if(_1f13===_50fa)desenharTexto(ctx,m.p.periods[_1f13],m.n===1?_aae6+_8e59/2:clamp(x1,_aae6+_8e59*.15,_aae6+_8e59*.85),_5f75-_f6fd*.5,_8e59*.3,'center');else{desenharTexto(ctx,m.p.periods[_1f13],x1,_5f75-_f6fd*.5,_2725);desenharTexto(ctx,m.p.periods[_50fa],x2,_5f75-_f6fd*.5,_2725,'right');}}
}
ctx.restore();
}
function desenharComposicaoEspecial(ctx,s,f,m,g){
const{B,pad,iw,y,bottom,chartH}= g;
const _f964 = m.seriesHistoricas.slice(0,f.n);
const _9881 = B * .018;
const _6ec8 = Math.min(B * s.labelSize / 100,chartH * .1);
const valor = Math.min(B * s.valueSize / 100 * 1.35,chartH * .14);
const _47d9 = iw < chartH * .95;
const texto =(_0a1d,x,yy,largura,_af7d,cor,uso = 'geral',_97b7 = 'center',_cbdb = 0)=>{
if(largura <= 0 || _af7d <= 0)return;
font(ctx,_af7d,s,650,uso);ctx.fillStyle = cor;
if(uso === 'valor'){
const maximo = s.layout === "empil\x68\x61d\x61s" ? Math.max(m.tetoEmpilhado,s.scale === 'fixed' ? s.scaleMax : 0): m.max;
font(ctx,_af7d,s,650,uso,{largura,maximo,textoExtra:s.layout==="\x63ro\x6eologia"?_364a('Sem dados',s.idiomaNumeros):''});
const _28f1 = Math.max(larguraValores(ctx,s,maximo),s.layout === "cro\x6e\x6fl\x6fgia" ? ctx.measureText(_364a('Sem dados',s.idiomaNumeros)).width : 0);
desenharTexto(ctx,_0a1d,x,yy,largura,_97b7,'reduzir',s.fonteMinima,_cbdb,_28f1);
}else desenharTexto(ctx,_0a1d,x,yy,largura,_97b7,s.ajustarRotulos,s.fonteMinima,_cbdb);
};
if(s.layout === 'podio'){
const n=f.n,_9135=iw/n,base=bottom-chartH*.025;
const ordem=n===3?[1,0,2]:n===2?[0,1]:[0],_f1f4=[.43,.29,.19];
const _4005=ordem.map(i=>pad+(i+.5)*_9135),topos=_f1f4.slice(0,n).map(a=>base-chartH*a);
const fs=Math.min(_6ec8,_9135*.12,chartH*.048),vs=Math.min(valor,_9135*.14,chartH*.060);
const _061d=_9135*.80,_fe57=Math.max(chartH*.09,(s.mostrarNomes?fs*1.45:0)+(s.showValues?vs*1.25:0)+chartH*.020);
const logo=s.showLogos?Math.min(_fe57*.68,_061d*.23):0;
const _dae1=_146c(s).efeitos;
for(let i=0;i<n;i++){
const r=m.data[f.order[i]],cx=_4005[i],h=base-topos[i];
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.24;rr(ctx,cx-_9135*.43,topos[i],_9135*.86,h,B*.008);
if(r){ctx.globalAlpha=.29*_bad5(s,f,n-1-i,n);_7eec(ctx,r,s,cx-_9135*.43,topos[i],_9135*.86,h,B*.008,true);}
ctx.globalAlpha=1;
if(s.showRank)texto(String(i+1),cx,topos[i]+h*.5,_9135*.72,Math.min(B*.10,h*.48),s.fg);
}
const _221b=f.entries.filter(r=>r.pos<n-.05).map(r=>{
const pos=clamp(r.pos,0,n-1),i=Math.floor(pos),j=Math.min(n-1,i+1),q=pos-i;
const x=mix(_4005[i],_4005[j],q),topo=mix(topos[i],topos[j],q);
const curva=Math.sin(Math.PI*q);
const _4713=_bad5(s,f,n-1-r.rank,n);
const yy=clamp(topo-_fe57*.55-chartH*.018-(_dae1?curva*chartH*.055:0)-_fe57*.24*(1-_4713),y+_fe57/2,base-_fe57/2);
return{r,x,yy,alpha:r.opacidade*clamp((n-.05-r.pos)/.35,0,1)*_4713};
}).sort((a,b)=>a.r.index-b.r.index);
if(_221b.length>n)_221b.sort((a,b)=>b.alpha-a.alpha||a.r.index-b.r.index);
const _833b=[];
for(const c of _221b){
if(c.alpha<=0)continue;
const{r,x}=c;
const _8e80=_061d/2+_9135*.43,folga=_9135*.12;
let teto=base;
for(let i=0;i<n;i++){
const peso=_f6f2(clamp((_8e80+folga-Math.abs(_4005[i]-x))/folga,0,1));
teto=Math.min(teto,mix(base,topos[i],peso));
}
const _a097=teto-_fe57/2-chartH*.008;
const livre=yy=>yy>=y+_fe57/2&&yy<=_a097&&!_833b.some(o=>Math.abs(o.x-x)<_061d&&Math.abs(o.yy-yy)<_fe57+chartH*.008);
let yy=Math.min(c.yy,_a097);
const _c18f=_fe57+chartH*.012,_9674=_9135*.12;
for(const o of _833b){
const peso=_f6f2(clamp((_061d+_9674-Math.abs(o.x-x))/_9674,0,1));
if(!peso||Math.abs(o.yy-yy)>=_c18f)continue;
const acima=o.yy-_c18f,_72f3=o.yy+_c18f;
const _815f=acima>=y+_fe57/2?acima:_72f3<=_a097?_72f3:yy;
yy=mix(yy,_815f,peso);
}
if(!livre(yy)){
const _d869=[y+_fe57/2,_a097,..._833b.flatMap(o=>[o.yy-_c18f,o.yy+_c18f])].filter(livre);
_d869.sort((a,b)=>Math.abs(a-yy)-Math.abs(b-yy));
yy=_d869[0];
}
if(yy===undefined)continue;
_833b.push({x,yy});ctx.save();ctx.globalAlpha=c.alpha;
ctx.fillStyle=s.bg;rr(ctx,x-_061d/2,yy-_fe57/2,_061d,_fe57,B*.008);
ctx.fillStyle=r.color;rr(ctx,x-_061d/2,yy-_fe57/2,Math.max(1,B*.004),_fe57,B*.002);
if(logo>0)desenharLogo(ctx,r,x-_061d/2+_061d*.035,yy-logo/2,logo,s);
const _379e=logo?logo+_061d*.065:0,tx=x+_379e/2,tw=Math.max(1,_061d*.91-_379e);
if(s.mostrarNomes)texto(r.name,tx,yy-(s.showValues?vs*.67:0),tw,fs,s.fg,'geral','center',fs*1.45);
if(s.showValues)texto(formatarValor(r.v,s,true,true),tx,yy+(s.mostrarNomes?fs*.70:0),tw,vs,_f9b9(r.color,s),'valor');
ctx.restore();
}
ctx.globalAlpha=1;
return;
}
if(s.layout === 'bolhas' || s.layout === "i\x6edic\x61dores" || s.layout === "compara\x74ivo"){
const n = _f964.length;
const _c821 = s.layout === "co\x6dparativ\x6f" ?(_47d9 ? 1 : n): Math.max(1,Math.min(n,Math.round(Math.sqrt(n * iw / Math.max(1,chartH)* .72))));
const _0fc6 = Math.ceil(n / _c821),cw = iw / _c821,ch = chartH / _0fc6;
const _c4c5 = s.scale === 'fixed' ? s.scaleMax : m.max;
for(const[i,r]of _f964.entries()){
const _ae2d=_bad5(s,f,i,n);
if(_ae2d<=0)continue;
const linha=Math.floor(i/_c821),_7cce=Math.min(_c821,n-linha*_c821);
const x=pad+(_c821-_7cce)*cw/2+(i%_c821)*cw,yy=y+linha*ch,cx=x+cw/2;
const v = f.values[r.index],_e204=s.layout==="\x63\x6fm\x70arativo"||s.layout==="i\x6e\x64icador\x65s";
const fs=Math.min(_6ec8*(_e204?1.45:1),cw*.12,ch*.15),vs=Math.min(valor*(_e204?2.5:1),cw*.17,ch*.23);
const _7722 = Math.max(1,cw-_9881*2);
ctx.save();if(_ae2d<1){ctx.beginPath();ctx.rect(x,yy,cw,ch);ctx.clip();ctx.translate(0,ch*.045*(1-_ae2d));}ctx.globalAlpha=_ae2d;
if(s.layout === 'bolhas'){
const _2096 = Math.max(0,Math.min(cw*.43,ch*.30)* s.tamanhoBolhas/100);
const raio = _2096 * Math.sqrt(clamp(v / _c4c5,0,1));
if(raio > 0){ctx.fillStyle=r.color;ctx.globalAlpha=.88*_ae2d;ctx.beginPath();ctx.arc(cx,yy+ch*.34,raio,0,Math.PI*2);ctx.fill();ctx.globalAlpha=_ae2d;
if(_146c(s).efeitos&&f.order[0]===r.index){ctx.strokeStyle=s.accent;ctx.lineWidth=Math.max(1,B*.002);ctx.stroke();}}
if(s.mostrarNomes)texto(r.name,cx,yy+ch*.75,_7722,fs,s.fg,'geral','center',fs*2);
if(s.showValues)texto(formatarValor(v,s,true,true),cx,yy+ch*.90,_7722,vs,r.color,'valor');
}else{
const lider=_146c(s).efeitos&&f.order[0]===r.index;
ctx.globalAlpha=(lider?.26:.16)*_ae2d;ctx.fillStyle=r.color;rr(ctx,x+_9881/2,yy+_9881/2,cw-_9881,ch-_9881,Math.min(B*.012,ch*.07));ctx.globalAlpha=_ae2d;
if(s.mostrarNomes)texto(r.name,cx,yy+ch*.22,_7722,fs,s.fg,'geral','center',fs*2);
if(s.showValues)texto(formatarValor(v,s,true,true),cx,yy+ch*.49,_7722,vs,_f9b9(r.color,s),'valor');
if(s.layout === "\x63om\x70ara\x74ivo"){
const bx=x+cw*.09,bw=cw*.82,bh=Math.min(ch*.07,B*.025);
ctx.fillStyle=s.gridColor;ctx.globalAlpha=.32*_ae2d;rr(ctx,bx,yy+ch*.78,bw,bh,bh*.5);ctx.globalAlpha=_ae2d;
_7eec(ctx,r,s,bx,yy+ch*.78,bw*clamp(v/_c4c5,0,1),bh,bh*.5);
}else if(s.mostrarVariacao && s.showValues && m.n>1){
const _517a = r.values.findIndex(a => a != null && a > 0);
const _1308 = f.j +(f.q >= 1 && m.n > 1 ? 1 : 0);
const atual = r.values[_1308];
const base = _517a >= 0 ? r.values[_517a]: null;
const _6cdd = _517a >= 0 && _1308 > _517a && atual != null ?(atual/base-1)*100 : null;
const delta = Number.isFinite(_6cdd)? _6cdd : null;
const frase = delta == null ? _364a('Variação indisponível',s.idiomaNumeros):(delta > 0 ? '+' : '')+ delta.toLocaleString(s.idiomaNumeros,{maximumFractionDigits:1})+ '% · ' + m.p.periods[_1308]+ ' vs ' + m.p.periods[_517a];
if(delta!==null)texto(frase,cx,yy+ch*.79,_7722,Math.min(fs*.83,ch*.12),s.muted);
}
}
ctx.restore();
}
return;
}
if(s.layout === "cr\x6fnol\x6fgia"){
const r = _f964[0],_caa2 = f.j +(f.q >= 1 && m.n > 1 ? 1 : 0);
const n = Math.min(m.n,Math.round(s.periodosVisiveis));
const _e3ef=j=>clamp(j-n+1,0,m.n-n);
const _f53d=_146c(s),_db82=_f53d.janela===0||n===1?Number(f.q>=1):_e08b(s,f.q,clamp(1-.5*_f53d.janela,0,.9),.5*_f53d.janela);
const _13de=mix(_e3ef(f.j),_e3ef(Math.min(m.n-1,f.j+1)),_db82);
const _a1fb = _47d9 ? iw : iw / n,_dcdd = _47d9 ? chartH*.82/n : chartH*.68;
if(s.mostrarNomes)texto(r.name,pad+iw/2,y+chartH*.065,iw,_6ec8,s.fg);
ctx.save();ctx.beginPath();ctx.rect(pad,y+chartH*.16,iw,chartH*.82);ctx.clip();
for(let j=Math.floor(_13de);j<Math.min(m.n,Math.ceil(_13de+n));j++){
const i=j-_13de,cx=_47d9?pad+iw*.5:pad+(i+.5)*_a1fb,_6aa9=m.n===1?_bad5(s,f,0,1):1,cy=(_47d9?y+chartH*.16+(i+.5)*_dcdd:y+chartH*.55)+_dcdd*.055*(1-_6aa9);
const ativo=j===_caa2,_aeb7=j>_caa2,v=r.values[j];
const borda=_f6f2(clamp((Math.min(i+.5,n-i-.5)-.35)/.15,0,1));
ctx.globalAlpha=(_aeb7?.28:ativo&&_f53d.efeitos&&m.n>1?.65+.35*_e08b(s,f.q,0,.35):1)*borda*_6aa9;ctx.fillStyle=ativo?s.accent:s.gridColor;
rr(ctx,cx-_a1fb*.43,cy-_dcdd*.32,_a1fb*.86,Math.max(1,_dcdd*.64),Math.min(B*.01,_dcdd*.1));
const cor=corContraste(ativo?s.accent:s.gridColor),fs=Math.min(_6ec8,_dcdd*.18,_a1fb*.12);
texto(m.p.periods[j],cx,cy-fs*.8,_a1fb*.77,fs,cor);
if(s.showValues && !_aeb7)texto(v==null?_364a('Sem dados',s.idiomaNumeros):formatarValor(v,s,true,true),cx,cy+fs*.8,_a1fb*.77,Math.min(valor,_dcdd*.22,_a1fb*.15),cor,'valor');
}
ctx.restore();ctx.globalAlpha=1;
return;
}
const _39bd = new Set(_f964.map(r=>r.index));
const _f910 =[..._f964];
if(_39bd.size < m.data.length)_f910.push({name:_364a('Outros',s.idiomaNumeros),color:s.gridColor,index:-1});
const _5b88 = _47d9 || iw < chartH * 1.2;
const _23f8 = _5b88 ? Math.min(2,_f910.length): 1;
const _0cea = Math.ceil(_f910.length/_23f8);
const hLeg = _5b88 ? Math.min(chartH*.43,_0cea*_6ec8*1.8+_6ec8): chartH;
const wLeg = _5b88 ? iw/_23f8 : iw*.30;
const _2450=s.showGrid&&s.mostrarEixo?iw*.15:0;
const gx=pad+_2450,gw=Math.max(1,iw-_2450-(_5b88?0:wLeg+_9881));
const fim=_5b88?bottom-hLeg:bottom,topo=y+_6ec8*.35,base=Math.max(topo+1,fim-_6ec8*1.6);
const _92e0=s.scale==='fixed'?s.scaleMax:m.tetoEmpilhado;
if(s.showGrid)for(let k=0;k<=4;k++){
const yy=base-(base-topo)*k/4;ctx.globalAlpha=.3;ctx.strokeStyle=s.gridColor;ctx.beginPath();ctx.moveTo(gx,yy);ctx.lineTo(gx+gw,yy);ctx.stroke();ctx.globalAlpha=1;
if(s.mostrarEixo)texto(formatarValor(_92e0*k/4,s,false,true),gx-_9881*.25,yy,_2450-_9881*.4,_6ec8*.65,s.muted,'valor','right');
}
const n=Math.min(m.n,Math.round(s.periodosVisiveis)),_b623=f.j+(f.q>=1&&m.n>1?1:0);
const _28ac=Math.max(0,Math.min(f.j+f.q-n+2,m.n-n)),slot=gw/n;
ctx.save();ctx.beginPath();ctx.rect(gx,topo,gw,Math.max(1,fim-topo));ctx.clip();
for(let j=Math.floor(_28ac);j<Math.min(m.n,Math.ceil(_28ac+n));j++){
const _9718=j<=_b623?1:j===f.j+1&&_146c(s).janela!==0?_e08b(s,f.q,0,1):0;
if(_9718<=0)continue;
ctx.globalAlpha=_9718;
const _efed=m.data.map(r=>r.vals[j]);
const cx=gx+(j-_28ac+.5)*slot;let _130a=0;
for(const[indiceParte,r]of _f910.entries()){
ctx.globalAlpha=_9718*(m.n===1?_bad5(s,f,indiceParte,_f910.length):1);
const v=r.index<0?_efed.reduce((a,b,i)=>a+(_39bd.has(i)?0:b),0):_efed[r.index];
const a=clamp(_130a/_92e0,0,1),b=clamp((_130a+v)/_92e0,0,1);_130a+=v;
ctx.fillStyle=r.color;ctx.fillRect(cx-slot*.36,base-(base-topo)*b,slot*.72,(base-topo)*(b-a));
}
ctx.globalAlpha=_9718;
texto(m.p.periods[j],cx,fim-_6ec8*.65,slot*.95,Math.min(_6ec8*.75,slot*.18),s.muted);
}
ctx.restore();ctx.globalAlpha=1;
for(const[i,r]of _f910.entries()){
const passo=hLeg/Math.max(1,_0cea),lx=_5b88?pad+(i%_23f8)*wLeg:gx+gw+_9881;
const yy=(_5b88?fim:y)+(Math.floor(i/_23f8)+.5)*passo,fs=Math.min(_6ec8,passo*.5);
ctx.fillStyle=r.color;rr(ctx,lx,yy-fs*.32,fs*.64,fs*.64,fs*.1);
if(s.mostrarNomes)texto(r.name,lx+fs,yy,wLeg*(s.showValues?.57:.94)-fs,fs,s.fg,'geral','left');
if(s.showValues){const v=r.index<0?f.values.reduce((a,b,i)=>a+(_39bd.has(i)?0:b),0):f.values[r.index];texto(formatarValor(v,s,true,true),lx+wLeg-_9881*.25,yy,wLeg*(s.mostrarNomes?.40:.85)-_9881*.25,fs,r.color,'valor','right');}
}
}
function estadoComparacao(m,_637d){
const itens=m.sequenciaComparacao,n=itens.length;
if(!n)return{itens:[],escala:1,indice:0,total:0};
const medir=r=>{if(!r)return null;const im=m.s.showLogos?obterImagem(r.image):null;return{r,im,v:r.values[0],aspecto:im?im.naturalWidth/im.naturalHeight:1};};
const _39b8=m.s.layout==="es\x63ala-obje\x74o\x73";
const _1ca0=(a,b)=>Math.max(a.v,b?.v||0,_39b8?a.v*a.aspecto:0,_39b8&&b?b.v*b.aspecto:0,Number.MIN_VALUE);
if(n===1){const a=medir(itens[0]);return{itens:[{...a,x:.5,alpha:1}],escala:_1ca0(a),indice:0,total:1};}
const _d3be=n-1,pos=clamp(_637d,0,1)*_d3be;
const i=Math.min(n-2,Math.floor(pos)),q=pos-i;
const a=medir(itens[i]),b=medir(itens[i+1]),c=medir(itens[i+2]);
const escala=_1ca0(a,b);
const hs=Math.min(m.s.holdStart,m.s.duration*.4),he=Math.min(m.s.holdEnd,m.s.duration*.4);
const _28c1=Math.max(.01,(m.s.duration-hs-he)/_d3be);
const _de9a=Math.min(.45,m.s.transition*_146c(m.s).janela/_28c1);
const _31cb=Math.min(.35,_de9a);
if(i===0 && _31cb>0 && q<_31cb){
const p=q/_31cb,zoom=_f6f2(clamp(p/.72,0,1));
return{itens:[{...a,x:mix(.5,.25,zoom),alpha:1},{...b,x:.75,alpha:_f6f2(clamp((p-.72)/.28,0,1))}],escala:mix(_1ca0(a),escala,zoom),indice:i,total:_d3be};
}
if(!c || _de9a<=0 || q<1-_de9a)return{itens:[{...a,x:.25,alpha:1},{...b,x:.75,alpha:1}],escala,indice:i,total:_d3be};
const trans=(q-(1-_de9a))/_de9a,zoom=_f6f2(clamp((trans-.25)/.5,0,1));
const atual=mix(escala,_1ca0(b,c),zoom);
return{itens:[{...a,x:.25,alpha:1-_f6f2(clamp(trans/.25,0,1))},{...b,x:mix(.75,.25,zoom),alpha:1},{...c,x:.75,alpha:_f6f2(clamp((trans-.75)/.25,0,1))}],escala:atual,indice:i,total:_d3be};
}
function _0b25(ctx,s,f,m,g){
const{B,pad,iw,y,chartH}=g,_ff79=estadoComparacao(m,f.progress);
const _af9e=s.layout==="escala-obje\x74o\x73",largura=iw*.43;
const base=y+chartH*.68,maxPx=Math.max(1,Math.min(chartH*.59,largura*.92));
const fs=Math.min(B*s.labelSize/100,chartH*.09,largura*.14);
const vs=Math.min(B*s.valueSize/100*1.3,chartH*.085,largura*.15);
if(!_ff79.itens.length){font(ctx,fs,s);ctx.fillStyle=s.muted;desenharTexto(ctx,_364a('Sem dados',s.idiomaNumeros),pad+iw/2,y+chartH/2,iw,'center');return;}
if(_af9e){ctx.strokeStyle=s.gridColor;ctx.globalAlpha=.45;ctx.beginPath();ctx.moveTo(pad,base);ctx.lineTo(pad+iw,base);ctx.stroke();ctx.globalAlpha=1;}
for(const item of _ff79.itens){
if(item.alpha<=0)continue;
const{r,im,v,aspecto}=item,cx=pad+iw*item.x;
ctx.save();ctx.globalAlpha=item.alpha*(_ff79.total===1&&_ff79.itens.length===1?_bad5(s,{...f,apresentacao:true},0,1):1);
if(_af9e){
const _1a50=maxPx*(v/_ff79.escala),w=_1a50*aspecto;
if(im && _1a50>0 && w>0)ctx.drawImage(im,cx-w/2,base-_1a50,w,_1a50);
else if(_1a50>0){ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(cx,base-_1a50/2,_1a50/2,0,Math.PI*2);ctx.fill();}
}else{
if(s.showLogos)desenharLogo(ctx,r,cx-maxPx*.22,y+chartH*.05,maxPx*.44,s);
const h=Math.min(chartH*.09,B*.045),yy=y+chartH*.50;
ctx.fillStyle=s.gridColor;ctx.globalAlpha=item.alpha*.20;rr(ctx,cx-largura/2,yy,largura,h,h/2);
ctx.globalAlpha=item.alpha;_7eec(ctx,r,s,cx-largura/2,yy,largura*clamp(v/_ff79.escala,0,1),h,h/2);
}
font(ctx,fs,s,600);ctx.fillStyle=s.fg;
if(s.mostrarNomes)desenharTexto(ctx,r.name,cx,base+chartH*.075,largura,'center',s.ajustarRotulos,s.fonteMinima,fs*2);
if(s.showValues){font(ctx,vs,s,650,'valor',{largura,maximo:m.max});ctx.fillStyle=_f9b9(r.color,s);desenharTexto(ctx,formatarValor(v,s,true,true),cx,base+chartH*.20,largura,'center','reduzir',s.fonteMinima,0,larguraValores(ctx,s,m.max));}
ctx.restore();
}
if(m.n>1){font(ctx,Math.min(fs*.65,chartH*.055),s);ctx.fillStyle=s.muted;desenharTexto(ctx,frase('Comparação da primeira coluna','First column comparison','Comparación de la primera columna',s.idiomaNumeros),pad+iw/2,y+chartH*.025,iw,'center');}
}
function medirMovimento(p){
if(!p||p.tipo==="\x73e\x71\x75encia"||!p.items?.length)return null;
try{
const _8008=url=>url&&images.get(url)?.complete&&images.get(url)?.naturalWidth?url:'';
const s={...p.settings,background:_8008(p.settings.background)},
_688c={...p,settings:s,items:p.items.map(r=>({...r,image:_8008(r.image)}))};
const _10a5=criarModelo(_688c),c=document.createElement('canvas'),fator=320/Math.max(s.width,s.height);
c.width=Math.max(1,Math.round(s.width*fator));c.height=Math.max(1,Math.round(s.height*fator));
const ctx=c.getContext('2d',{alpha:true,willReadFrequently:true}),amostras=17;
const _01af=Math.min(s.holdStart,s.duration*.4),fim=s.duration-pausaFinalEfetiva(_10a5);
let _0716=null,mudancas=0,_8d17=0,_785c=0,maxAlteracao=0;
for(let i=0;i<amostras;i++){
desenharQuadro(c,_10a5,mix(_01af,fim,i/(amostras-1)),{transparent:!!s.transparent,somenteGrafico:true,resolucaoReferencia:true});
const _a075=ctx.getImageData(0,0,c.width,c.height).data;
if(_0716){let _d050=0;for(let k=0;k<_a075.length;k+=4){
const a=_a075[k+3]/255,b=_0716[k+3]/255;
if(Math.max(Math.abs(_a075[k]*a-_0716[k]*b),Math.abs(_a075[k+1]*a-_0716[k+1]*b),Math.abs(_a075[k+2]*a-_0716[k+2]*b),Math.abs(_a075[k+3]-_0716[k+3]))>8)_d050++;
}
const _3b16=_d050/(_a075.length/4);maxAlteracao=Math.max(maxAlteracao,_3b16);
if(_3b16>=.0005){mudancas++;_8d17=0;_0716=_a075;}else{_8d17++;_785c=Math.max(_785c,_8d17);}
}else _0716=_a075;
}
return{amostras,mudancas,maiorPausa:_785c*(fim-_01af)/(amostras-1),tempoUtil:fim-_01af,maxAlteracao};
}catch(e){return null;}
}
function formatarTempo(t){
return `${String(Math.floor(t / 60)).padStart(2,'0')}:${String(Math.floor(t % 60)).padStart(2,'0')}`;
}
function duracaoSuavizacaoAudio(s,_2219 = s.duration){
return s.fadeAudio ? Math.min(.6,_2219 / 4): 0;
}
function ganhoAudioNoInstante(s,tempo,_ea46 = s.duration){
const fade = duracaoSuavizacaoAudio(s,_ea46);
return clamp(s.volume / 100 *(fade ? Math.min(1,tempo / fade,(_ea46 - tempo)/ fade): 1),0,1);
}
function nomeMidia(p){
const _5afc = String(p.settings.title || 'ChartVid').normalize('NFC').replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g,' ').replace(/\s+/g,' ').trim().slice(0,120).replace(/[. ]+$/g,'');
return 'ChartVid.com - ' +(_5afc || 'ChartVid');
}
const motor = Object.freeze({inicioCalendario,pausaFinalCalendario,participantesPorEntrada,nomeMidia,duracaoSuavizacaoAudio,ganhoAudioNoInstante,suportaImagemLider,suportaEncerramento,resultadoEncerramento,pausaFinalEfetiva,
estilosGrafico,
suportaPerfilAnimacao: _1d7f => estilosGrafico.some(e=>e[0]===_1d7f),
medirMovimento,
suportaImagemParticipante,suportaCorSecundaria,
defaults,
fontesLocais,
fontesGoogle,
opcoesFontes,
nomeFonteGoogle,
familiaFonte,
carregarFonte,
fonteDisponivel: _40df => fontesLocais.includes(_40df)|| _2e3a.has(_40df),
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
definirPermissaoFonte(fn){_9635 = fn;}
});
const _8d3a = new WeakMap();
const _3b92 = `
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
    input[type=range] { flex: 1 1 0; width: 0; min-width: 24px; margin: 0; accent-color: var(--player-destaque); min-height: 36px; }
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
    }
`;
const _0cb5 = Object.freeze({
reproduzir:[['path',{d:'m9 5 11 7-11 7z'}]],
pausar:[['path',{d:'M8 5v14M16 5v14'}]],
reiniciar:[['path',{d:'M3 10a9 9 0 1 1 2 8M3 4v6h6'}]],
som:[['path',{d:'m11 5-6 4H2v6h3l6 4zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14'}]],
silenciar:[['path',{d:'m11 5-6 4H2v6h3l6 4zM16 9l6 6m0-6-6 6'}]],
tela:[['path',{d:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5'}]],
imagem:[['rect',{x:3,y:3,width:18,height:18,rx:2}],['circle',{cx:8,cy:8,r:1}],['path',{d:'m3 17 5-5 4 4 3-3 6 6'}]],
mais:[['circle',{cx:5,cy:12,r:1}],['circle',{cx:12,cy:12,r:1}],['circle',{cx:19,cy:12,r:1}]],
fechar:[['path',{d:'m6 6 12 12M6 18 18 6'}]]
});
function _f3bd(_3ac8){
if(typeof _3ac8 === 'string'){
const no = _3ac8.startsWith('#')? document.getElementById(_3ac8.slice(1)): null;
_3ac8 = JSON.parse(no ? no.textContent : _3ac8);
}
if(_3ac8 instanceof Element)_3ac8 = JSON.parse(_3ac8.textContent);
validarEstruturaProjetoExterno(_3ac8);
return _3ac8?.tipo === "\x73eq\x75enc\x69a" ? normalizarSequencia(_3ac8): normalizarProjeto(_3ac8);
}
function _ff7c(_5832){
try{
const url = new URL(_5832);
return['http:','https:'].includes(url.protocol)? url.hostname.toLowerCase().replace(/\.$/,''): '';
}catch{return '';}
}
function _0692(_69dc){
return _69dc === 'chartvid.com' || _69dc.endsWith('.chartvid.com');
}
function _3213(_d18f = window.location.href,_548f = window.parent !== window,_731b = window.location.ancestorOrigins?.[0]|| document.referrer){
const atual = _ff7c(_d18f);
if(_0692(atual)&& _548f){
return _ff7c(_731b)|| 'unknown';
}
return atual || 'unknown';
}
function _ad3b(_0b40,_b8f2,t){
const _1967 = _3213();
if(_0692(_1967)&& _b8f2.creditos !== true)return;
const _2052 = document.createElement('div');
_2052.className = 'credito';
const link = document.createElement('a');
const url = new URL('https://chartvid.com/');
url.searchParams.set("utm_m\x65d\x69um",'embed');
url.searchParams.set("\x75\x74m_\x63ampaign",'widget');
url.searchParams.set("u\x74\x6d_s\x6furce",_1967);
link.href = url.href;
link.target = '_blank';
link.rel = 'noopener noreferrer';
link.textContent = t('Criado com ChartVid','Created with ChartVid','Creado con ChartVid');
_2052.append(link);
_0b40.append(_2052);
}
function criar(_08fd ={}){
const _69d1 = typeof _08fd.elemento === 'string' ? document.querySelector(_08fd.elemento): _08fd.elemento;
if(!(_69d1 instanceof HTMLElement))throw Error('Elemento do widget não encontrado.');
let _3857 = _f3bd(_08fd.projeto);
_8d3a.get(_69d1)?.destruir();
const _8b1c =['pt-BR','en-US','es-ES'].includes(_08fd.idioma)? _08fd.idioma : _3857.settings.idiomaNumeros;
const t =(pt,en,es)=> frase(pt,en,es,_8b1c);
const _f9f0 = document.createElement('div');
const _2a7f = _f9f0.attachShadow({mode:'open'});
const css = document.createElement('style');
css.textContent = _3b92;
_2a7f.append(css);
const _6174 = document.createElement('div');
_6174.className = 'player';
const palco = document.createElement('div');
palco.className = 'palco';
const _0d6d = document.createElement('canvas');
_0d6d.setAttribute('role','img');
palco.append(_0d6d);
const _ba66 = document.createElement('div');
_ba66.className = "contro\x6ce\x73";
const barra = document.createElement('input');
barra.type = 'range';barra.min = '0';barra.max = '10000';barra.step = '1';
barra.setAttribute("\x61ria\x2d\x6cabel",t('Linha do tempo','Timeline','Línea de tiempo'));
const _c902 =(b,icone,_ad02)=>{
if(b.getAttribute("a\x72ia-\x6cab\x65l")=== _ad02)return;
b.setAttribute("ar\x69a-label",_ad02);b.title=_ad02;
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute("\x61ria-h\x69dde\x6e",'true');svg.setAttribute("foc\x75sa\x62\x6ce",'false');
for(const[tipo,atributos]of _0cb5[icone]){
const forma=document.createElementNS('http://www.w3.org/2000/svg',tipo);
for(const[nome,valor]of Object.entries(atributos))forma.setAttribute(nome,String(valor));
svg.append(forma);
}
const texto=document.createElement('span');texto.textContent=_ad02;
if(b.classList.contains("bot\x61o-i\x63\x6fne"))texto.className="rot\x75l\x6f-oc\x75lto";
b.replaceChildren(svg,texto);
};
const botao =(_4a25,icone,acao,_d786=false)=>{
const b = document.createElement('button');
b.type = 'button';if(_d786)b.className="bot\x61\x6f-icone";
_c902(b,icone,_4a25);b.addEventListener('click',acao);
return b;
};
const _7adc = botao(t("\x52ep\x72oduz\x69r",'Play',"\x52e\x70rodu\x63ir"),"\x72e\x70roduzir",()=> _ea62 ? pausar(): reproduzir(),true);
_7adc.classList.add('alternar');
const _e54c = botao(t("Re\x69n\x69ciar",'Restart',"R\x65\x69niciar"),"reini\x63\x69ar",()=>{_e52f(true);irPara(0);});
const _0186 = document.createElement('span');_0186.className = 'tempo';
_0186.setAttribute('role','timer');_0186.setAttribute("aria\x2dli\x76\x65",'off');
const _eefe=document.createElement('span'),_abeb=document.createElement('span');
_abeb.className="t\x65mp\x6f\x2dtotal";_0186.append(_eefe,_abeb);
const _e181 = document.createElement('select');
_e181.setAttribute("ar\x69a\x2dlabe\x6c",t("\x56elo\x63idade",'Speed',"Ve\x6coci\x64a\x64"));
for(const v of[.5,.75,1,1.25,1.5,2]){
const o = document.createElement('option');o.value = String(v);o.textContent = v + '×';_e181.append(o);
}
_e181.value = '1';
const som = botao(t('Ativar som','Enable sound','Activar sonido'),'som',()=>{
_256b = !_256b;_697c(true);_a5f6();
});
const tela = botao(t('Tela cheia',"\x46ull\x73\x63reen",'Pantalla completa'),'tela',async()=>{
_e52f(true);
try{
if(_2a7f.fullscreenElement || document.fullscreenElement === _f9f0)await document.exitFullscreen();
else await _6174.requestFullscreen();
}catch{_941e.textContent = t('Tela cheia indisponível.','Fullscreen unavailable.','Pantalla completa no disponible.');}
});
tela.hidden = !_6174.requestFullscreen;
const _318b = botao(t('Baixar quadro PNG da prévia','Download preview PNG','Descargar fotograma PNG'),'imagem',()=>{_e52f(true);baixarImagem();});
_318b.hidden = _08fd.baixarImagem !== true;
const mais=botao(t('Mais opções','More options','Más opciones'),'mais',()=>_b7a6?_e52f(true):_8993(),true);
mais.setAttribute("aria-\x65\x78p\x61nded",'false');mais.setAttribute("aria-\x63ontr\x6fls","opc\x6fes\x2dpla\x79er");
const _78bf=document.createElement('div');
_78bf.id="op\x63o\x65s-player";_78bf.className='opcoes';_78bf.hidden=true;
_78bf.setAttribute('popover','manual');_78bf.setAttribute('role','region');
const _fc9c=t('Opções do player','Player options','Opciones del reproductor');
_78bf.setAttribute("ari\x61-\x6cabe\x6c",_fc9c);
const _e746=document.createElement('div');_e746.className="opc\x6fes-cabe\x63a\x6cho";
const _0ad3=document.createElement('p');_0ad3.className="opc\x6fes-\x74i\x74ulo";_0ad3.textContent=_fc9c;
const _e05f=botao(t('Fechar opções','Close options','Cerrar opciones'),'fechar',()=>_e52f(true),true);
_e746.append(_0ad3,_e05f);
const _d9b0=document.createElement('label');_d9b0.className="vel\x6fc\x69d\x61de";
const _d332=document.createElement('span');_d332.textContent=t("Ve\x6co\x63id\x61de",'Speed',"V\x65lo\x63id\x61d");
_d9b0.append(_d332,_e181);
_78bf.append(_e746,_e54c,_d9b0,som,tela,_318b);
_ba66.append(_7adc,barra,_0186,mais);
_ba66.hidden = _08fd.controles === false;
const _941e = document.createElement('p');_941e.className = 'estado';_941e.setAttribute('role','status');
_6174.append(palco,_ba66,_78bf,_941e);
_ad3b(_6174,_08fd,t);
_2a7f.append(_6174);_69d1.append(_f9f0);
let _296e = criarModelo(_3857),tempo = 0,_31e4 = 1,frame = 0,_b7b6 = null;
let _ea62 = _08fd.reproduzirAutomaticamente === true && !matchMedia('(prefers-reduced-motion: reduce)').matches;
let _e3f4 = true,_fd88 = false,audio = null,_256b = false;
let _b7a6=false,_76f3=false,_effb=0;
const _67a9 = _08fd.repetir === true;
const _cfc9=no=>no?.parentElement||no?.getRootNode?.().host||null;
function _10e5(){
const v=window.visualViewport,_a1b2=8;
let esquerda=(v?.offsetLeft||0)+_a1b2,topo=(v?.offsetTop||0)+_a1b2;
let direita=(v?.offsetLeft||0)+(v?.width||innerWidth)-_a1b2;
let base=(v?.offsetTop||0)+(v?.height||innerHeight)-_a1b2;
let _3701=esquerda,_847a=topo,_249d=direita,_6cd9=base;
for(let no=_cfc9(mais);no;no=_cfc9(no)){
const css=getComputedStyle(no),r=no.getBoundingClientRect();
if(/auto|scroll|hidden|clip/.test(css.overflowX)){_3701=Math.max(_3701,r.left);_249d=Math.min(_249d,r.right);}
if(/auto|scroll|hidden|clip/.test(css.overflowY)){_847a=Math.max(_847a,r.top);_6cd9=Math.min(_6cd9,r.bottom);}
if(no===_2a7f.fullscreenElement||no===document.fullscreenElement)break;
}
if(!_76f3){esquerda=_3701;topo=_847a;direita=_249d;base=_6cd9;}
const ancora=mais.getBoundingClientRect();
return{esquerda,topo,direita,base,ancora,visivel:ancora.width>0&&ancora.height>0&&ancora.right>_3701&&ancora.left<_249d&&ancora.bottom>_847a&&ancora.top<_6cd9};
}
function _2e28(){
if(!_b7a6)return;
const l=_10e5();
if(!mais.isConnected||!l.visivel||l.direita<=l.esquerda||l.base<=l.topo){_e52f();return;}
_78bf.style.left='0px';_78bf.style.top='0px';
const _0896=_78bf.getBoundingClientRect().width/_78bf.offsetWidth;
const _f1e7=Number.isFinite(_0896)&&_0896>0?_0896:1;
_78bf.style.maxWidth=(l.direita-l.esquerda)/_f1e7+'px';
const _9f0b=Math.max(0,l.base-l.ancora.bottom-6),acima=Math.max(0,l.ancora.top-l.topo-6);
const _8db5=Math.min((_78bf.scrollHeight+2)*_f1e7,360*_f1e7);
const _d732=_9f0b<_8db5&&acima>_9f0b;
const _2c94=_d732?acima:_9f0b;
const css=getComputedStyle(_78bf);
const _468f=Math.max(80,_e54c.offsetTop+_e54c.offsetHeight+(parseFloat(css.paddingBottom)||0)+_78bf.clientTop)*_f1e7;
_78bf.style.maxHeight=Math.max(1,Math.min(360*_f1e7,_2c94>=_468f?_2c94:l.base-l.topo))/_f1e7+'px';
const _f027=_78bf.getBoundingClientRect();
const _fbc5=Math.max(l.esquerda,Math.min(l.ancora.right-_f027.width,l.direita-_f027.width));
const topo=Math.max(l.topo,Math.min(_d732?l.ancora.top-6-_f027.height:l.ancora.bottom+6,l.base-_f027.height));
_78bf.style.left=(_fbc5-_f027.left)/_f1e7+'px';
_78bf.style.top=(topo-_f027.top)/_f1e7+'px';
_78bf.style.removeProperty("visibi\x6ci\x74y");
_d96d(_2a7f.activeElement);
}
function _236c(){
if(!_b7a6||_effb)return;
_effb=requestAnimationFrame(()=>{_effb=0;_2e28();});
}
function _12cf(){return[..._78bf.querySelectorAll('button,select')].filter(no=>!no.disabled&&!no.hidden&&no.getClientRects().length);}
function _d96d(campo){
if(!_b7a6||!_78bf.contains(campo))return;
const p=_78bf.getBoundingClientRect(),r=campo.getBoundingClientRect();
const _a767=p.height/_78bf.offsetHeight||1;
const topo=p.top+4,base=p.bottom-4;
const delta=r.height>base-topo?(r.top+r.bottom-topo-base)/2:r.top<topo?r.top-topo:r.bottom>base?r.bottom-base:0;
if(Math.abs(delta)>1)_78bf.scrollTop+=delta/_a767;
}
function _9878(campo){campo?.focus({preventScroll:true});if(campo)_d96d(campo);}
function _e52f(_2674=false){
if(!_b7a6)return;
_b7a6=false;cancelAnimationFrame(_effb);_effb=0;
if(_76f3){try{_78bf.hidePopover();}catch{}}
_76f3=false;_78bf.hidden=true;mais.setAttribute("\x61ria\x2d\x65xpanded",'false');
for(const prop of['left','top',"max-hei\x67\x68t","ma\x78-wi\x64th","vi\x73\x69\x62ility"])_78bf.style.removeProperty(prop);
if(_2674&&mais.isConnected&&mais.getClientRects().length)mais.focus({preventScroll:true});
}
function _8993(_c874=false){
if(_fd88||_ba66.hidden)return;
_b7a6=true;_78bf.hidden=false;_78bf.style.visibility='hidden';_78bf.scrollTop=0;
mais.setAttribute("ar\x69a\x2dexp\x61nded",'true');
if(typeof _78bf.showPopover==='function'){
try{_78bf.showPopover();_76f3=true;}catch{_76f3=false;}
}
_78bf.classList.toggle("op\x63oes\x2df\x61llback",!_76f3);
_2e28();
if(_b7a6)_9878(_c874?_12cf().at(-1):_e54c);
}
function _df17(e){const _b2ed=e.composedPath();return !_b2ed.includes(_78bf)&&!_b2ed.includes(mais);}
function _54b2(e){if(_b7a6&&_df17(e))_e52f();}
function _499b(e){if(_b7a6){if(_df17(e))_e52f();else _d96d(e.composedPath()[0]);}}
function _d1a6(e){
if(_b7a6&&e.key==='Escape'){
e.preventDefault();e.stopImmediatePropagation();_e52f(true);return;
}
if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
const alvo=e.composedPath()[0];
if(alvo===mais&&["\x41rrow\x44o\x77n",'ArrowUp'].includes(e.key)){
e.preventDefault();_8993(e.key==='ArrowUp');
}else if(_b7a6&&alvo.tagName==='BUTTON'&&_78bf.contains(alvo)&&["\x41rro\x77Dow\x6e",'ArrowUp','Home','End'].includes(e.key)){
const _205d=_12cf(),atual=_205d.indexOf(alvo);
const _22bf=e.key==='Home'?0:e.key==='End'?_205d.length-1:(atual+(e.key==="A\x72r\x6fw\x44own"?1:-1)+_205d.length)%_205d.length;
e.preventDefault();_9878(_205d[_22bf]);
}
}
function _090c(e){if(_b7a6&&!e.composedPath().includes(_78bf))_236c();}
function _100c(e){if(e.target.tagName==='DIALOG'&&e.target.contains(_f9f0))_e52f();}
document.addEventListener("poin\x74er\x64o\x77n",_54b2,true);
document.addEventListener('focusin',_499b);
_2a7f.addEventListener('focusin',_499b);
document.addEventListener('keydown',_d1a6,true);
document.addEventListener('scroll',_090c,true);
document.addEventListener('close',_100c,true);
window.addEventListener('resize',_236c);
window.visualViewport?.addEventListener('resize',_236c);
window.visualViewport?.addEventListener('scroll',_236c);
const voz=criarReprodutorDublagem(()=>{_941e.textContent=t('Dublagem indisponível.','Voice clip unavailable.','Doblaje no disponible.');});
let _c2b7=[];
function _4d0c(){
voz.limpar();_c2b7=_08fd.audio===true?dublagensAtivas(_3857):[];
if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio = null;}
_256b = false;
if(_08fd.audio === true && _3857.settings.audio){
audio = new Audio(_3857.settings.audio);audio.preload = 'metadata';
const faixa = audio;
audio.addEventListener("\x6c\x6fadedmet\x61data",()=>{if(!_fd88 && audio === faixa)_697c(true);});
audio.addEventListener('error',()=>{if(!_fd88 && audio === faixa)_941e.textContent = t('Áudio indisponível.','Audio unavailable.','Audio no disponible.');});
}
som.hidden = !audio&&!_c2b7.length;
}
function _697c(_cfcb = false){
const _ebb8=voz.sincronizar(_c2b7,tempo,_256b&&_ea62&&_e3f4&&!document.hidden,_cfcb,_31e4);
if(!audio)return;
const s = _3857.settings;
const _d07f = audio.duration;
const alvo = s.audioLoop && Number.isFinite(_d07f)&& _d07f > 0 ? tempo % _d07f : tempo;
if(Number.isFinite(_d07f)&&(_cfcb || Math.abs(audio.currentTime - alvo)> .3))audio.currentTime = Math.min(alvo,_d07f);
audio.volume = ganhoAudioNoInstante(s,tempo)*(_ebb8 ? .2 : 1);
audio.playbackRate = _31e4;
audio.loop = s.audioLoop;
if(_256b && _ea62 && _e3f4 && !document.hidden &&(s.audioLoop || !Number.isFinite(_d07f)|| tempo < _d07f)){
if(audio.paused){const faixa=audio;audio.play().catch(()=>{if(!_fd88 && audio === faixa && _ea62 && _e3f4 && !document.hidden){_256b = false;_a5f6();}});}
}else audio.pause();
}
function _a5f6(){
barra.value = String(Math.round(tempo/_3857.settings.duration*10000));
const atual=formatarTempo(tempo),total=formatarTempo(_3857.settings.duration);
_eefe.textContent=atual;_abeb.textContent=' / '+total;
const _f00d=t(atual+' de '+total,atual+' of '+total,atual+' de '+total);
_0186.setAttribute("aria-\x6cab\x65\x6c",_f00d);_0186.title=atual+' / '+total;
barra.setAttribute("ar\x69a-v\x61luetext",_f00d);
_c902(_7adc,_ea62?'pausar':"r\x65pro\x64uzir",_ea62?t('Pausar','Pause','Pausar'):t("Rep\x72o\x64uz\x69r",'Play',"R\x65\x70roducir"));
_c902(som,_256b?"\x73\x69lencia\x72":'som',_256b?t("Si\x6cen\x63iar",'Mute',"S\x69lenci\x61r"):t('Ativar som','Enable sound','Activar sonido'));
som.setAttribute("ari\x61\x2dpresse\x64",String(_256b));
_c902(tela,'tela',_2a7f.fullscreenElement||document.fullscreenElement===_f9f0
?t('Sair da tela cheia','Exit fullscreen','Salir de pantalla completa')
:t('Tela cheia',"Fu\x6clsc\x72e\x65n",'Pantalla completa'));
}
function _d6dd(){
if(_fd88)return;
desenharQuadro(_0d6d,_296e,tempo,{resolucaoReferencia:true});
_a5f6();
}
function _8117(){
if(_fd88)return;
_ba66.classList.toggle("\x63ontroles-estre\x69\x74os",_ba66.clientWidth<260);
_ba66.classList.toggle("controle\x73\x2dminim\x6fs",_ba66.clientWidth<210);
_236c();
const s = _3857.settings;
const _9a39 = Math.max(1,_69d1.clientWidth || 960);
const _8459 = Math.min(1,Math.min(1920,1200*Math.max(1,window.devicePixelRatio||1))/Math.max(s.width,s.height),_9a39*Math.min(2,window.devicePixelRatio||1)/s.width);
const w = Math.max(2,Math.round(s.width*_8459)),h = Math.max(2,Math.round(s.height*_8459));
if(_0d6d.width !== w || _0d6d.height !== h){_0d6d.width=w;_0d6d.height=h;}
_d6dd();
}
function tick(agora){
frame = 0;
if(!_ea62 || !_e3f4 || document.hidden || _fd88){_b7b6 = null;return;}
if(_b7b6 !== null)tempo += Math.max(0,(agora-_b7b6)/1000)*_31e4;
_b7b6 = agora;
if(tempo >= _3857.settings.duration){
if(_67a9){tempo %= _3857.settings.duration;_697c(true);}
else{tempo = _3857.settings.duration;_ea62 = false;}
}
_d6dd();_697c();
if(_ea62)frame = requestAnimationFrame(tick);
}
function _0a2f(){
if(document.hidden)_e52f();
if(frame)cancelAnimationFrame(frame);
frame = 0;_b7b6 = null;
if(_ea62 && _e3f4 && !document.hidden && !_fd88)frame = requestAnimationFrame(tick);
_697c(true);_a5f6();
}
function reproduzir(){
if(_fd88)return;
if(tempo >= _3857.settings.duration)tempo=0;
_ea62=true;_d6dd();_0a2f();
}
function pausar(){_ea62=false;_0a2f();}
function irPara(_2a21){
if(_fd88 || !Number.isFinite(Number(_2a21)))return;
tempo=clamp(Number(_2a21),0,_3857.settings.duration);_d6dd();_0a2f();
}
function definirVelocidade(valor){
if(![.5,.75,1,1.25,1.5,2].includes(Number(valor)))return;
_31e4=Number(valor);_e181.value=String(_31e4);_0a2f();
}
function baixarImagem(){
if(_fd88)return;
try{
_0d6d.toBlob(blob =>{
if(!blob || _fd88)return;
const url=URL.createObjectURL(blob),a=document.createElement('a');
a.href=url;a.download=nomeMidia(_3857)+'.png';document.body.append(a);a.click();a.remove();
setTimeout(()=>URL.revokeObjectURL(url),30000);
},'image/png');
}catch{_941e.textContent=t('Não foi possível baixar o quadro.','Could not download frame.','No se pudo descargar el fotograma.');}
}
function atualizarProjeto(_d900){
if(_fd88)return;
const novo=_f3bd(_d900);
_e52f(true);
_3857=novo;_296e=criarModelo(_3857);tempo=0;_941e.textContent='';
_0d6d.setAttribute("\x61ri\x61-la\x62el",_3857.settings.title || 'ChartVid');
_4d0c();_8117();_0a2f();
}
barra.addEventListener('input',()=>irPara(Number(barra.value)/10000*_3857.settings.duration));
_e181.addEventListener('change',()=>definirVelocidade(_e181.value));
const _1b79 = typeof ResizeObserver === 'function' ? new ResizeObserver(_8117): null;
_1b79?.observe(_69d1);
if(!_1b79)window.addEventListener('resize',_8117);
const _48ad = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([e])=>{_e3f4=e.isIntersecting;_0a2f();}): null;
_48ad?.observe(_f9f0);
document.addEventListener("vi\x73ibi\x6citych\x61nge",_0a2f);
document.addEventListener("\x66ullsc\x72\x65enchange",_a5f6);
const _e0f7 = observarMidia(()=>{_296e=criarModelo(_3857);_d6dd();});
function destruir(){
if(_fd88)return;
_e52f();
_fd88=true;_ea62=false;
if(frame)cancelAnimationFrame(frame);
_1b79?.disconnect();_48ad?.disconnect();_e0f7();
window.removeEventListener('resize',_8117);document.removeEventListener("vis\x69bility\x63\x68ange",_0a2f);
document.removeEventListener("\x66ullsc\x72eenchang\x65",_a5f6);
document.removeEventListener("poi\x6eterd\x6fw\x6e",_54b2,true);
document.removeEventListener('focusin',_499b);_2a7f.removeEventListener('focusin',_499b);
document.removeEventListener('keydown',_d1a6,true);
document.removeEventListener('scroll',_090c,true);document.removeEventListener('close',_100c,true);
window.removeEventListener('resize',_236c);
window.visualViewport?.removeEventListener('resize',_236c);
window.visualViewport?.removeEventListener('scroll',_236c);
if(audio){audio.pause();audio.removeAttribute('src');audio.load();}
voz.limpar();_f9f0.remove();_8d3a.delete(_69d1);
}
const api = Object.freeze({reproduzir,pausar,irPara,definirVelocidade,atualizarProjeto,baixarImagem,destruir,
get tempo(){return tempo;},get duracao(){return _3857.settings.duration;},get reproduzindo(){return _ea62;}});
_8d3a.set(_69d1,api);
_0d6d.setAttribute("aria\x2d\x6c\x61bel",_3857.settings.title || 'ChartVid');
_4d0c();_8117();_0a2f();
return api;
}
async function carregar(_a0cf){
const _d77f = await fetch(_a0cf.url,{credentials:'omit',referrerPolicy:"no-re\x66err\x65\x72"});
if(!_d77f.ok)throw Error('Não foi possível carregar o JSON: ' + _d77f.status);
const _95b0=100*1024*1024;
if(Number(_d77f.headers.get("c\x6fntent\x2dleng\x74h"))>_95b0){await _d77f.body?.cancel().catch(()=>{});throw Error('Projeto acima de 100 MB.');}
if(!_d77f.body)throw Error('Resposta JSON sem conteúdo.');
const _5f72=_d77f.body.getReader(),dec=new TextDecoder('utf-8',{fatal:true}),_e308=[];let total=0;
try{
for(;;){const{done,value}=await _5f72.read();if(done)break;total+=value.byteLength;if(total>_95b0)throw Error('Projeto acima de 100 MB.');_e308.push(dec.decode(value,{stream:true}));}
_e308.push(dec.decode());
}catch(e){await _5f72.cancel().catch(()=>{});throw e;}finally{_5f72.releaseLock();}
return criar({..._a0cf,projeto:JSON.parse(_e308.join(''))});
}
function iniciar(raiz = document){
const _141c =[];
for(const elemento of raiz.querySelectorAll('[data-chartvid]')){
if(_8d3a.has(elemento))continue;
try{
_141c.push(criar({elemento,projeto:'#'+elemento.dataset.chartvid,
reproduzirAutomaticamente:elemento.dataset.autoplay === 'true',
repetir:elemento.dataset.repetir === 'true',controles:elemento.dataset.controles !== 'false',
audio:elemento.dataset.audio === 'true',baixarImagem:elemento.dataset.imagem === 'true',
creditos:elemento.dataset.creditos === 'true',idioma:elemento.dataset.idioma}));
}catch(erro){
elemento.textContent='ChartVid: '+erro.message;
}
}
return _141c;
}
window.ChartVid = Object.freeze({versao:'1.1.0',criar,carregar,iniciar,motor});
if(document.readyState === 'loading')document.addEventListener("D\x4fMCo\x6etentLoad\x65d",()=>iniciar(),{once:true});
else iniciar();
})();
