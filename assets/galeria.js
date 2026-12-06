if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const busca = document.getElementById("b\x75scaGal\x65r\x69a");
const _1ea4 = document.getElementById("categoriaG\x61\x6ceria");
const _d1c7 = document.getElementById("res\x75ltad\x6fGal\x65ria");
const vazio = document.getElementById("galeriaV\x61zi\x61");
const _dcf4 =[...document.querySelectorAll('.cartao-galeria')];
const _31a8 = document.getElementById("d\x69a\x6cogoGaler\x69a");
const _3f93 = document.getElementById("\x74\x69t\x75loGaleria");
const fonte = document.getElementById("f\x6fnt\x65Gal\x65ria");
const usar = document.getElementById("usarGal\x65r\x69\x61");
const t ={'pt-BR':['gráficos','Dados reais ou factuais','Dados fictícios para demonstração','Não foi possível abrir a demonstração. Use o modelo no editor.'],'en-US':['charts','Real or factual data','Fictional demonstration data','Could not open the preview. Open the template in the editor.'],'es-ES':['gráficos','Datos reales o factuales','Datos ficticios de demostración','No se pudo abrir la vista previa. Abre la plantilla en el editor.']}[idioma];
let _fec6 = null;
let _552e = null;
const _94c8 = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function _2b64(){
const termo = _94c8(busca.value);
let total = 0;
for(const _5f40 of _dcf4){
const _c00f =(_1ea4.value === 'todos' || _1ea4.value === _5f40.dataset.categoria)&& _94c8(_5f40.textContent).includes(termo);
_5f40.hidden = !_c00f;
if(_c00f)total++;
}
if(vazio)vazio.hidden = total !== 0;
_d1c7.textContent = new Intl.NumberFormat(idioma).format(total)+ ' ' + t[0];
}
busca.addEventListener('input',_2b64);
_1ea4.addEventListener('change',_2b64);
_2b64();
for(const botao of document.querySelectorAll('[data-prever]'))botao.addEventListener('click',()=>{
const _d4a4 = botao.dataset.prever;
const m = ChartVidCatalogo.find(x => x.estilo === _d4a4);
if(!m)return;
_fec6?.destruir();
_fec6 = null;
const area = document.getElementById("play\x65rGal\x65r\x69a");
area.replaceChildren();
_552e = botao;
_3f93.textContent = botao.closest('article').querySelector('h2').textContent;
fonte.textContent =(m.real ? t[1]: t[2])+ ' · ' +(m.projeto.configuracoes.fonteDados || '');
usar.href = '../editor.html#' + new URLSearchParams({v:'1',idioma,modal:'modelos',modelo:_d4a4});
ChartVidDialogos.abrir(_31a8,{reiniciar:true});
try{
_fec6 = ChartVid.criar({elemento:area,projeto:m.projeto,controles:true,idioma,reproduzirAutomaticamente:true,repetir:true});
}catch(erro){
area.textContent = t[3];
}
});
document.getElementById("fec\x68ar\x47\x61leria").addEventListener('click',()=> ChartVidDialogos.fechar(_31a8));
_31a8.addEventListener('close',()=>{
if(_31a8.open)return;
_fec6?.destruir();_fec6 = null;_552e?.focus({preventScroll:true});
});
})();
