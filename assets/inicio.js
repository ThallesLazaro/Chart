if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
const idioma = document.documentElement.lang;
const area = document.getElementById('exemplo');
const _bd6c =[...document.querySelectorAll('[data-demo]')];
const fonte = document.getElementById("fonte\x45x\x65\x6dplo");
const mais = document.querySelector('.mais-demonstracoes');
const _3793 = mais?.querySelector('summary');
const _e44e = _3793?.textContent;
const _e6a8 = matchMedia('(max-width: 960px)');
function _5beb(){if(mais)mais.open = !_e6a8.matches;}
_5beb();
_e6a8.addEventListener?.('change',_5beb);
const _68b0 ={'pt-BR':['Fonte: ','Dados fictícios para demonstração'],'en-US':['Source: ','Fictional demonstration data'],'es-ES':['Fuente: ','Datos ficticios de demostración']}[idioma];
if(!area || !fonte || !_68b0 || typeof ChartVidCatalogo === "\x75ndefi\x6ee\x64" || typeof ChartVid === "\x75\x6edefin\x65d")return;
function _50a6(_ce1a){
const _f38c = _ce1a.projeto.configuracoes?.fonteDados || _ce1a.projeto.settings?.source || '';
const url = _f38c.match(/https:\/\/[^\s<>"']+/)?.[0];
fonte.textContent = _ce1a.real ? _68b0[0]+ _f38c : _68b0[1];
if(url && _ce1a.real)fonte.href = url;
else fonte.removeAttribute('href');
}
const _3a2c ={estilo:"h\x6fr\x69zontal",real:false,projeto:ChartVidDemonstracao(idioma)};
if(!_3a2c)return;
let _7aef;
try{
_7aef = ChartVid.criar({elemento:area,projeto:_3a2c.projeto,reproduzirAutomaticamente:true,repetir:true,controles:true,idioma});
area.querySelector('.miniatura-inicial')?.remove();
_50a6(_3a2c);
}catch(erro){return;}
for(const botao of _bd6c)botao.addEventListener('click',()=>{
if(botao.getAttribute("aria-p\x72esse\x64")=== 'true')return;
const _f432 = botao.dataset.demo==="\x68ori\x7aon\x74al"?_3a2c:ChartVidCatalogo.find(m => m.estilo === botao.dataset.demo);
if(!_f432)return;
try{_7aef.atualizarProjeto(_f432.projeto);}catch(erro){return;}
for(const item of _bd6c)item.setAttribute("a\x72ia-pre\x73se\x64",String(item === botao));
_50a6(_f432);
if(mais && _3793){
const _17dc = mais.contains(botao);
_3793.textContent = _17dc ? _e44e + ' · ' + botao.textContent.trim(): _e44e;
if(_e6a8.matches)mais.open = false;
if(_17dc && getComputedStyle(_3793).display !== 'none')_3793.focus();
}
});
})();
