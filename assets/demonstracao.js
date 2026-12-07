if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
window.ChartVidDemonstracao = function(_c860){
const _1385 ={
'pt-BR':['A disputa pela liderança','Evolução de desempenho · dados fictícios','Dados fictícios para demonstração'],
'en-US':['The race for the lead','Performance over time · fictional data','Fictional demonstration data'],
'es-ES':['La lucha por el liderazgo','Evolución del rendimiento · datos ficticios','Datos ficticios de demostración']
};
const t=_1385[_c860]|| _1385['pt-BR'];
const _9447=[
['Atlas','#2585D8','#56BFF2',[84,91,96,88,77,82,92]],
['Nova','#6956D4','#A18BF5',[42,57,74,93,98,91,77]],
['Orion','#138B7D','#42D3B7',[29,41,55,65,78,85,89]],
['Vega','#BC7F25','#F2BC65',[63,70,66,55,53,49,45]],
['Luna','#B34D83','#EC91B6',[16,24,31,38,41,37,29]]
];
return{version:1,settings:{...ChartVid.motor.defaults,title:t[0],subtitle:t[1],source:t[2],idiomaNumeros:_c860,layout:"h\x6frizo\x6et\x61l",theme:'gradient',bg:'#10243B',bg2:'#0B1220',fg:'#F1F5F9',muted:'#A7BAD1',gridColor:'#435A75',accent:'#38BDF8',top:5,modoDensidade:'fixo',decimals:0,duration:18,barHeight:72,roundness:35,larguraNomes:28,yearSize:12,showRank:true,zerosPosicao:false,showLogos:true,logoShape:'original',logoSize:84,showSource:true,showGrid:true,mostrarMedidor:false,showProgress:true,showLeader:true,watermark:'',...{"bg":"#111B2F","bg2":"#213851","fg":"#F7FAFF","muted":"#B7C8DC","accent":"#FFCC66","gridColor":"#526783","theme":"gradient","font":"Trebuchet MS","padding":7,"roundness":26,"barOpacity":95,"titleSize":5.1,"labelSize":4.1,"valueSize":4.2,"barHeight":76,"titleAlign":"left","showProgress":true,"fonteMinima":80,"tituloDuasLinhas":true,"ajustarRotulos":"reduzir"}},periods:['2020','2021','2022','2023','2024','2025','2026'],items:_9447.map(([name,color,corSecundaria,values],i)=>({id:'demo-'+i,name,color,corSecundaria,values,image:'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${color}"/><text x="50" y="68" font-family="Arial" font-size="53" font-weight="bold" text-anchor="middle" fill="#ffffff">${name[0]}</text></svg>`)}))};
};
