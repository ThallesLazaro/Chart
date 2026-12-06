if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const busca = document.getElementById("busca\x47al\x65ria");
const _52d5 = document.getElementById("cate\x67o\x72iaGaler\x69a");
const _ec4d = document.getElementById("\x72esult\x61doGaler\x69a");
const vazio = document.getElementById("ga\x6ce\x72i\x61Vazia");
const _4bcb = document.querySelector('.filtros-galeria');
const _330c = document.getElementById("\x6cimp\x61rFiltrosGaler\x69a");
const _8c48 = document.getElementById("es\x74\x61doPreviaGaleria");
const _5934 =[...document.querySelectorAll('.cartao-galeria')];
const _d4a1 = document.getElementById("dial\x6fgoG\x61leria");
const _fe81 = document.getElementById("tituloG\x61l\x65\x72ia");
const fonte = document.getElementById("fonteGal\x65\x72i\x61");
const usar = document.getElementById("usa\x72G\x61le\x72ia");
const area = document.getElementById("p\x6c\x61yerGaleri\x61");
const t ={
'pt-BR':{singular:'gráfico',plural:'gráficos',real:'Dados reais ou factuais',ficticio:'Dados fictícios para demonstração',erro:'Não foi possível abrir a demonstração. Use o modelo no editor.'},
'en-US':{singular:'chart',plural:'charts',real:'Real or factual data',ficticio:'Fictional demonstration data',erro:'Could not open the preview. Open the template in the editor.'},
'es-ES':{singular:'gráfico',plural:'gráficos',real:'Datos reales o factuales',ficticio:'Datos ficticios de demostración',erro:'No se pudo abrir la vista previa. Abre la plantilla en el editor.'}
}[idioma];
if(!busca || !_52d5 || !_ec4d || !_4bcb || !t)return;
let _4021 = null;
let _117c = null;
let _62e7 = 0;
const _0d80 = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const _8bc0 = new Map(_5934.map(_43ba =>[_43ba,_0d80(
[..._43ba.querySelectorAll('h2, .rotulo, .nome-modelo-galeria')].map(item => item.textContent).join(' ')
)]));
function _6b51(){
const termo = _0d80(busca.value);
let total = 0;
for(const _9941 of _5934){
const _fa39 =(_52d5.value === 'todos' || _52d5.value === _9941.dataset.categoria)&& _8bc0.get(_9941).includes(termo);
_9941.hidden = !_fa39;
if(_fa39)total++;
}
if(vazio)vazio.hidden = total !== 0;
_ec4d.textContent = new Intl.NumberFormat(idioma).format(total)+ ' ' +(total === 1 ? t.singular : t.plural);
if(_330c)_330c.disabled = !busca.value && _52d5.value === 'todos';
}
busca.addEventListener('input',_6b51);
_52d5.addEventListener('change',_6b51);
_330c?.addEventListener('click',()=>{
busca.value = '';
_52d5.value = 'todos';
_6b51();
busca.focus({preventScroll:true});
});
_6b51();
_4bcb.hidden = false;
const _a2e4 = typeof ChartVidCatalogo !== "unde\x66\x69\x6eed" && Array.isArray(ChartVidCatalogo)&&
typeof ChartVid !== "unde\x66i\x6eed" && typeof ChartVid.criar === 'function' &&
typeof ChartVidDialogos !== "un\x64efin\x65\x64" && _d4a1 && _fe81 && fonte && usar && area;
if(!_a2e4){
if(_8c48)_8c48.hidden = false;
return;
}
area.addEventListener('focusin',_7baf =>{
const alvo = _7baf.composedPath()[0];
const _7bd2 = _7baf.target;
if(alvo === _7bd2 || !(alvo instanceof HTMLElement))return;
const _92e6 = ++_62e7;
requestAnimationFrame(()=> requestAnimationFrame(()=>{
if(_92e6 !== _62e7 || !_d4a1.open || !alvo.isConnected || !area.contains(_7bd2))return;
let ativo = document.activeElement;
while(ativo?.shadowRoot?.activeElement)ativo = ativo.shadowRoot.activeElement;
if(ativo !== alvo)return;
const _ad27 = _d4a1.getBoundingClientRect();
const topo = Math.max(0,_ad27.top)+ 12;
const base = Math.min(innerHeight,_ad27.bottom)- 12;
if(base <= topo)return;
const campo = alvo.getBoundingClientRect();
const _0c16 = campo.height > base - topo
?(campo.top + campo.bottom - topo - base)/ 2
: campo.top < topo ? campo.top - topo : campo.bottom > base ? campo.bottom - base : 0;
const _6c4a = _ad27.height / _d4a1.offsetHeight;
if(Math.abs(_0c16)> 1)_d4a1.scrollTop += _0c16 /(Number.isFinite(_6c4a)&& _6c4a > 0 ? _6c4a : 1);
}));
});
for(const botao of document.querySelectorAll('[data-prever]')){
if(!ChartVidCatalogo.some(m => m.estilo === botao.dataset.prever))continue;
botao.hidden = false;
botao.addEventListener('click',()=>{
const _80ef = botao.dataset.prever;
const m = ChartVidCatalogo.find(x => x.estilo === _80ef);
if(!m)return;
_4021?.destruir();
_4021 = null;
_62e7++;
area.replaceChildren();
_117c = botao;
_fe81.textContent = botao.closest('article').querySelector('h2').textContent;
const _f932 = m.projeto.configuracoes?.fonteDados || m.projeto.settings?.source || '';
fonte.textContent =(m.real ? t.real : t.ficticio)+(_f932 ? ' · ' + _f932 : '');
usar.href = '../editor.html#' + new URLSearchParams({v:'1',idioma,modal:'modelos',modelo:_80ef});
ChartVidDialogos.abrir(_d4a1,{reiniciar:true});
try{
_4021 = ChartVid.criar({elemento:area,projeto:m.projeto,controles:true,idioma,reproduzirAutomaticamente:true,repetir:true});
}catch(erro){
area.textContent = t.erro;
}
});
}
document.getElementById("f\x65ch\x61rG\x61leria").addEventListener('click',()=> ChartVidDialogos.fechar(_d4a1));
_d4a1.addEventListener('close',()=>{
if(_d4a1.open)return;
_62e7++;
_4021?.destruir();_4021 = null;_117c?.focus({preventScroll:true});
});
})();
