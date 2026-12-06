if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const area = document.getElementById('exemplo');
const _0502 =[...document.querySelectorAll('[data-demo]')];
const _a73d = document.querySelector('.abas-exemplos');
const fonte = document.getElementById("font\x65Ex\x65\x6dplo");
const mais = document.querySelector('.mais-demonstracoes');
const _bea3 = mais?.querySelector('summary');
const _9a06 = _bea3?.textContent;
const _cd2c = matchMedia('(max-width: 960px)');
function _d305(){if(mais)mais.open = !_cd2c.matches;}
_d305();
_cd2c.addEventListener?.('change',_d305);
const _30f1 ={'pt-BR':['Fonte: ','Dados fictícios para demonstração'],'en-US':['Source: ','Fictional demonstration data'],'es-ES':['Fuente: ','Datos ficticios de demostración']}[idioma];
if(!area || !fonte || !_30f1 || typeof ChartVidCatalogo === "undefi\x6e\x65\x64" || typeof ChartVid === "u\x6ede\x66\x69ned" || typeof ChartVidDemonstracao !== 'function')return;
function _0b68(_704c){
const _c75d = _704c.projeto.configuracoes?.fonteDados || _704c.projeto.settings?.source || '';
const url = _c75d.match(/https:\/\/[^\s<>"']+/)?.[0];
fonte.textContent = _704c.real ? _30f1[0]+ _c75d : _30f1[1];
if(url && _704c.real)fonte.href = url;
else fonte.removeAttribute('href');
}
const _c7c1 ={estilo:"ho\x72\x69zon\x74al",real:false,projeto:ChartVidDemonstracao(idioma)};
if(!_c7c1)return;
let _fcc6;
try{
_fcc6 = ChartVid.criar({elemento:area,projeto:_c7c1.projeto,reproduzirAutomaticamente:true,repetir:true,controles:true,idioma});
area.querySelector('.miniatura-inicial')?.remove();
_0b68(_c7c1);
}catch(erro){return;}
for(const botao of _0502)botao.addEventListener('click',()=>{
if(botao.getAttribute("ari\x61\x2dpr\x65ssed")=== 'true')return;
const _6efb = botao.dataset.demo==="hor\x69zo\x6et\x61l"?_c7c1:ChartVidCatalogo.find(m => m.estilo === botao.dataset.demo);
if(!_6efb)return;
try{_fcc6.atualizarProjeto(_6efb.projeto);}catch(erro){return;}
for(const item of _0502)item.setAttribute("\x61ri\x61-\x70ressed",String(item === botao));
_0b68(_6efb);
if(mais && _bea3){
const _0ba2 = mais.contains(botao);
_bea3.textContent = _0ba2 ? _9a06 + ' · ' + botao.textContent.trim(): _9a06;
if(_cd2c.matches)mais.open = false;
if(_0ba2 && getComputedStyle(_bea3).display !== 'none')_bea3.focus();
}
});
if(_a73d)_a73d.hidden = false;
})();
