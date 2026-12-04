if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const busca = document.getElementById("bu\x73caG\x61leria");
const _7b5f = document.getElementById("cat\x65goriaGa\x6ceria");
const _f5bf = document.getElementById("res\x75ltadoGal\x65ria");
const vazio = document.getElementById("\x67ale\x72iaV\x61zia");
const _2387 =[...document.querySelectorAll('.cartao-galeria')];
const _a663 = document.getElementById("dia\x6co\x67oGaleria");
const _aec6 = document.getElementById("tituloG\x61\x6ceria");
const fonte = document.getElementById("fo\x6ete\x47a\x6ceria");
const usar = document.getElementById("\x75sarGa\x6cer\x69a");
const t ={'pt-BR':['gráficos','Dados reais ou factuais','Dados fictícios para demonstração','Não foi possível abrir a demonstração. Use o modelo no editor.'],'en-US':['charts','Real or factual data','Fictional demonstration data','Could not open the preview. Open the template in the editor.'],'es-ES':['gráficos','Datos reales o factuales','Datos ficticios de demostración','No se pudo abrir la vista previa. Abre la plantilla en el editor.']}[idioma];
let _0e67 = null;
let _3cdf = null;
const _5ed8 = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function _a0ca(){
const termo = _5ed8(busca.value);
let total = 0;
for(const _d08a of _2387){
const _3052 =(_7b5f.value === 'todos' || _7b5f.value === _d08a.dataset.categoria)&& _5ed8(_d08a.textContent).includes(termo);
_d08a.hidden = !_3052;
if(_3052)total++;
}
if(vazio)vazio.hidden = total !== 0;
_f5bf.textContent = new Intl.NumberFormat(idioma).format(total)+ ' ' + t[0];
}
busca.addEventListener('input',_a0ca);
_7b5f.addEventListener('change',_a0ca);
_a0ca();
for(const botao of document.querySelectorAll('[data-prever]'))botao.addEventListener('click',()=>{
const _9c5d = botao.dataset.prever;
const m = ChartVidCatalogo.find(x => x.estilo === _9c5d);
if(!m)return;
_0e67?.destruir();
_0e67 = null;
const area = document.getElementById("pl\x61yerG\x61leria");
area.replaceChildren();
_3cdf = botao;
_aec6.textContent = botao.closest('article').querySelector('h2').textContent;
fonte.textContent =(m.real ? t[1]: t[2])+ ' · ' +(m.projeto.configuracoes.fonteDados || '');
usar.href = '../editor.html?lang=' + encodeURIComponent(idioma)+ '&estilo=' + encodeURIComponent(_9c5d);
ChartVidDialogos.abrir(_a663);
try{
_0e67 = ChartVid.criar({elemento:area,projeto:m.projeto,controles:true,idioma,reproduzirAutomaticamente:true,repetir:true});
}catch(erro){
area.textContent = t[3];
}
});
document.getElementById("f\x65char\x47a\x6ceria").addEventListener('click',()=> ChartVidDialogos.fechar(_a663));
_a663.addEventListener('close',()=>{
if(_a663.open)return;
_0e67?.destruir();_0e67 = null;_3cdf?.focus({preventScroll:true});
});
})();
