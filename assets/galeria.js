if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const busca = document.getElementById("\x62uscaG\x61\x6ceria");
const _8582 = document.getElementById("categ\x6friaG\x61ler\x69a");
const _caf8 = document.getElementById("r\x65sulta\x64oG\x61leria");
const vazio = document.getElementById("gal\x65r\x69aVaz\x69a");
const _80ec = document.querySelector('.filtros-galeria');
const _433a = document.getElementById("l\x69mparF\x69ltrosGaleri\x61");
const _9887 = document.getElementById("estado\x50reviaG\x61le\x72ia");
const _5429 =[...document.querySelectorAll('.cartao-galeria')];
const _c917 = document.getElementById("dia\x6cogo\x47ale\x72ia");
const _f7d7 = document.getElementById("t\x69tulo\x47aleria");
const fonte = document.getElementById("fon\x74eG\x61le\x72ia");
const usar = document.getElementById("usarGa\x6ce\x72i\x61");
const area = document.getElementById("\x70layerG\x61leria");
const t ={
'pt-BR':{singular:'gráfico',plural:'gráficos',real:'Dados reais ou factuais',ficticio:'Dados fictícios para demonstração',erro:'Não foi possível abrir a demonstração. Use o modelo no editor.'},
'en-US':{singular:'chart',plural:'charts',real:'Real or factual data',ficticio:'Fictional demonstration data',erro:'Could not open the preview. Open the template in the editor.'},
'es-ES':{singular:'gráfico',plural:'gráficos',real:'Datos reales o factuales',ficticio:'Datos ficticios de demostración',erro:'No se pudo abrir la vista previa. Abre la plantilla en el editor.'}
}[idioma];
if(!busca || !_8582 || !_caf8 || !_80ec || !t)return;
let _8676 = null;
let _0c35 = null;
let _6040 = 0;
const _d259 = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const _d5ec = new Map(_5429.map(_4cd6 =>[_4cd6,_d259(
[..._4cd6.querySelectorAll('h2, .rotulo, .nome-modelo-galeria')].map(item => item.textContent).join(' ')
)]));
function _6763(){
const termo = _d259(busca.value);
let total = 0;
for(const _a6b9 of _5429){
const _3531 =(_8582.value === 'todos' || _8582.value === _a6b9.dataset.categoria)&& _d5ec.get(_a6b9).includes(termo);
_a6b9.hidden = !_3531;
if(_3531)total++;
}
if(vazio)vazio.hidden = total !== 0;
_caf8.textContent = new Intl.NumberFormat(idioma).format(total)+ ' ' +(total === 1 ? t.singular : t.plural);
if(_433a)_433a.disabled = !busca.value && _8582.value === 'todos';
}
busca.addEventListener('input',_6763);
_8582.addEventListener('change',_6763);
_433a?.addEventListener('click',()=>{
busca.value = '';
_8582.value = 'todos';
_6763();
busca.focus({preventScroll:true});
});
_6763();
_80ec.hidden = false;
const _1b71 = typeof ChartVidCatalogo !== "u\x6ed\x65fi\x6eed" && Array.isArray(ChartVidCatalogo)&&
typeof ChartVid !== "\x75n\x64efin\x65d" && typeof ChartVid.criar === 'function' &&
typeof ChartVidDialogos !== "\x75ndefin\x65d" && _c917 && _f7d7 && fonte && usar && area;
if(!_1b71){
if(_9887)_9887.hidden = false;
return;
}
function _d3b3(){
const _dee0=area.firstElementChild?.shadowRoot;
if(!_dee0 || _dee0.querySelector('[data-ajuste-previa-galeria]'))return;
const _c307=document.createElement('style');
_c307.dataset.ajustePreviaGaleria='';
_c307.textContent=`
            :host { height:100%; }
            .player:not(:fullscreen) { height:100%; min-height:0; display:flex; flex-direction:column; }
            .player .palco { flex:1 1 0; min-height:0; grid-template:minmax(0,1fr) / minmax(0,1fr); }
            .player canvas,.player:fullscreen canvas { width:auto; height:auto; max-width:100%; max-height:100%; object-fit:contain; }
            .player:not(:fullscreen) > :is(.controles,.estado,.credito) { flex:none; }
        `;
_dee0.append(_c307);
}
area.addEventListener('focusin',_b7b3 =>{
const alvo = _b7b3.composedPath()[0];
const _5110 = _b7b3.target;
if(alvo === _5110 || !(alvo instanceof HTMLElement))return;
const _da73 = ++_6040;
requestAnimationFrame(()=> requestAnimationFrame(()=>{
if(_da73 !== _6040 || !_c917.open || !alvo.isConnected || !area.contains(_5110))return;
let ativo = document.activeElement;
while(ativo?.shadowRoot?.activeElement)ativo = ativo.shadowRoot.activeElement;
if(ativo !== alvo)return;
const _32b8 = _c917.getBoundingClientRect();
const topo = Math.max(0,_32b8.top)+ 12;
const base = Math.min(innerHeight,_32b8.bottom)- 12;
if(base <= topo)return;
const campo = alvo.getBoundingClientRect();
const _55e6 = campo.height > base - topo
?(campo.top + campo.bottom - topo - base)/ 2
: campo.top < topo ? campo.top - topo : campo.bottom > base ? campo.bottom - base : 0;
const _9693 = _32b8.height / _c917.offsetHeight;
if(Math.abs(_55e6)> 1)_c917.scrollTop += _55e6 /(Number.isFinite(_9693)&& _9693 > 0 ? _9693 : 1);
}));
});
for(const botao of document.querySelectorAll('[data-prever]')){
if(!ChartVidCatalogo.some(m => m.estilo === botao.dataset.prever))continue;
botao.hidden = false;
botao.addEventListener('click',()=>{
const _22dc = botao.dataset.prever;
const m = ChartVidCatalogo.find(x => x.estilo === _22dc);
if(!m)return;
_8676?.destruir();
_8676 = null;
_6040++;
area.replaceChildren();
_0c35 = botao;
_f7d7.textContent = botao.closest('article').querySelector('h2').textContent;
const _742d = m.projeto.configuracoes?.fonteDados || m.projeto.settings?.source || '';
fonte.textContent =(m.real ? t.real : t.ficticio)+(_742d ? ' · ' + _742d : '');
usar.href = '../editor.html#' + new URLSearchParams({v:'1',idioma,modal:'modelos',modelo:_22dc});
ChartVidDialogos.abrir(_c917,{reiniciar:true});
try{
_8676 = ChartVid.criar({elemento:area,projeto:m.projeto,controles:true,idioma,reproduzirAutomaticamente:true,repetir:true});
_d3b3();
}catch(erro){
area.textContent = t.erro;
}
});
}
document.getElementById("fechar\x47a\x6c\x65ria").addEventListener('click',()=> ChartVidDialogos.fechar(_c917));
_c917.addEventListener('close',()=>{
if(_c917.open)return;
_6040++;
_8676?.destruir();_8676 = null;_0c35?.focus({preventScroll:true});
});
})();
