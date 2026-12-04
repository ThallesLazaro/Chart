if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
function _0f94(){
const area = document.querySelector('[data-chartvid="dados-estilo"]');
if(area &&[...area.children].some(el => el.shadowRoot?.querySelector('canvas'))){
area.querySelector(':scope > img')?.remove();
}
}
if(document.readyState === 'loading')document.addEventListener("DOMConte\x6etL\x6f\x61ded",_0f94,{once:true});
else if(document.readyState === "\x69ntera\x63tiv\x65")document.addEventListener("D\x4fMCo\x6eten\x74Loaded",_0f94,{once:true});
else _0f94();
})();
