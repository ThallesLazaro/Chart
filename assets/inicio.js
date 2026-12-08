if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const area = document.getElementById('exemplo');
const _ab13 =[...document.querySelectorAll('[data-demo]')];
const _8dae = document.querySelector('.abas-exemplos');
const fonte = document.getElementById("\x66o\x6eteEx\x65mplo");
const mais = document.querySelector('.mais-demonstracoes');
const _e873 = mais?.querySelector('summary');
const _b561 = _e873?.textContent;
const _42a3 = matchMedia('(max-width: 960px)');
function _a7ae(){if(mais)mais.open = !_42a3.matches;}
_a7ae();
_42a3.addEventListener?.('change',_a7ae);
const _6ad5 ={'pt-BR':['Fonte: ','Dados fictícios para demonstração'],'en-US':['Source: ','Fictional demonstration data'],'es-ES':['Fuente: ','Datos ficticios de demostración']}[idioma];
if(!area || !fonte || !_6ad5 || typeof ChartVidCatalogo === "\x75ndef\x69ne\x64" || typeof ChartVid === "\x75ndefi\x6eed" || typeof ChartVidDemonstracao !== 'function')return;
function _0728(_ff1a){
const _ea60 = _ff1a.projeto.configuracoes?.fonteDados || _ff1a.projeto.settings?.source || '';
const url = _ea60.match(/https:\/\/[^\s<>"']+/)?.[0];
fonte.textContent = _ff1a.real ? _6ad5[0]+ _ea60 : _6ad5[1];
if(url && _ff1a.real)fonte.href = url;
else fonte.removeAttribute('href');
}
const _be8b ={estilo:"horizon\x74\x61\x6c",real:false,projeto:ChartVidDemonstracao(idioma)};
if(!_be8b)return;
let _b25e;
try{
_b25e = ChartVid.criar({elemento:area,projeto:_be8b.projeto,reproduzirAutomaticamente:true,repetir:true,controles:true,idioma});
area.querySelector('.miniatura-inicial')?.remove();
_0728(_be8b);
}catch(erro){return;}
for(const botao of _ab13)botao.addEventListener('click',()=>{
if(botao.getAttribute("aria\x2dpr\x65sse\x64")=== 'true')return;
const _add0 = botao.dataset.demo==="h\x6f\x72i\x7aontal"?_be8b:ChartVidCatalogo.find(m => m.estilo === botao.dataset.demo);
if(!_add0)return;
try{_b25e.atualizarProjeto(_add0.projeto);}catch(erro){return;}
for(const item of _ab13)item.setAttribute("a\x72ia-pr\x65sse\x64",String(item === botao));
_0728(_add0);
if(mais && _e873){
const _9632 = mais.contains(botao);
_e873.textContent = _9632 ? _b561 + ' · ' + botao.textContent.trim(): _b561;
if(_42a3.matches)mais.open = false;
if(_9632 && getComputedStyle(_e873).display !== 'none')_e873.focus();
}
});
if(_8dae)_8dae.hidden = false;
})();
(function(){
const secao=document.getElementById("ex\x70\x6corar-grafi\x63os");
if(!secao)return;
const _dc6b=[...secao.querySelectorAll('.cartao-descobrir')];
const _dbc2=secao.querySelector('#controlesDescobrir');
const _6e62=[..._dbc2.querySelectorAll('[data-filtrar-graficos]')];
const busca=secao.querySelector('#buscarGraficosHome');
const barra=secao.querySelector('#barraDescobrir');
const _69dc=secao.querySelector('#quantidadeGraficosHome');
const _540b=secao.querySelector('#mostrarGraficosHome');
const vazio=secao.querySelector('#semGraficosHome');
if(_dc6b.length!==52 || new Set(_dc6b.map(c=>c.dataset.estilo)).size!==52)return;
let _08a9='todos',_2857=false;
const _dd5c=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
const _a706=new Map(_dc6b.map(c=>[c,_dd5c(c.textContent)]));
function _f90c(){
const q=_dd5c(busca.value.trim());
const _b999=_dc6b.filter(c=>(_08a9==='todos'||c.dataset.grupo===_08a9)&&(!q||_a706.get(c).includes(q)));
const _e0c8=_2857||_08a9!=='todos'||!!q;
let _b6ac=0;
const _a7b0=new Set(_b999);
for(const c of _dc6b){c.hidden=!_a7b0.has(c)||(_b6ac>=12&&!_e0c8);if(_a7b0.has(c))_b6ac++;}
const _18a3=_e0c8?_b999.length:Math.min(_b999.length,12);
_69dc.textContent=`${secao.dataset.labelExibindo} ${_18a3} ${secao.dataset.labelDe} ${_b999.length}`;
vazio.hidden=_b999.length!==0;
_540b.hidden=_e0c8&&_08a9!=='todos'||!!q||_b999.length<=12;
_540b.textContent=_2857?secao.dataset.labelMenos:secao.dataset.labelMostrar;
_540b.setAttribute("aria-e\x78p\x61\x6eded",String(_2857));
}
_6e62.forEach(b=>b.addEventListener('click',()=>{
_08a9=b.dataset.filtrarGraficos;
_2857=_08a9!=='todos';
_6e62.forEach(item=>item.setAttribute("a\x72i\x61-p\x72essed",String(item===b)));
_f90c();
}));
busca.addEventListener('input',_f90c);
_540b.addEventListener('click',()=>{_2857=!_2857;_f90c();});
_dbc2.hidden=false;barra.hidden=false;_f90c();
})();
