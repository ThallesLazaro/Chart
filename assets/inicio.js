if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const area = document.getElementById('exemplo');
const _8ccd =[...document.querySelectorAll('[data-demo]')];
const fonte = document.getElementById("f\x6f\x6eteExemplo");
const mais = document.querySelector('.mais-demonstracoes');
const _9a3f = mais?.querySelector('summary');
const _6732 = _9a3f?.textContent;
const _30ca = matchMedia('(max-width: 960px)');
function _7b27(){if(mais)mais.open = !_30ca.matches;}
_7b27();
_30ca.addEventListener?.('change',_7b27);
const _af67 ={'pt-BR':['Fonte: ','Dados fictícios para demonstração'],'en-US':['Source: ','Fictional demonstration data'],'es-ES':['Fuente: ','Datos ficticios de demostración']}[idioma];
if(!area || !fonte || !_af67 || typeof ChartVidCatalogo === "\x75n\x64\x65fined" || typeof ChartVid === "und\x65f\x69ne\x64")return;
function _bc2c(_a135){
const _b9d4 = _a135.projeto.configuracoes.fonteDados || '';
const url = _b9d4.match(/https:\/\/[^\s<>"']+/)?.[0];
fonte.textContent = _a135.real ? _af67[0]+ _b9d4 : _af67[1];
if(url && _a135.real)fonte.href = url;
else fonte.removeAttribute('href');
}
const _40e9 = ChartVidCatalogo.find(m => m.estilo === "ho\x72iz\x6fntal");
if(!_40e9)return;
let _66cf;
try{
_66cf = ChartVid.criar({elemento:area,projeto:_40e9.projeto,reproduzirAutomaticamente:true,repetir:true,controles:true,idioma});
area.querySelector('.miniatura-inicial')?.remove();
_bc2c(_40e9);
}catch(erro){return;}
for(const botao of _8ccd)botao.addEventListener('click',()=>{
if(botao.getAttribute("aria\x2dp\x72esse\x64")=== 'true')return;
const _0f99 = ChartVidCatalogo.find(m => m.estilo === botao.dataset.demo);
if(!_0f99)return;
try{_66cf.atualizarProjeto(_0f99.projeto);}catch(erro){return;}
for(const item of _8ccd)item.setAttribute("\x61ria\x2dpre\x73sed",String(item === botao));
_bc2c(_0f99);
if(mais && _9a3f){
const _2d3e = mais.contains(botao);
_9a3f.textContent = _2d3e ? _6732 + ' · ' + botao.textContent.trim(): _6732;
if(_30ca.matches)mais.open = false;
if(_2d3e && getComputedStyle(_9a3f).display !== 'none')_9a3f.focus();
}
});
})();
