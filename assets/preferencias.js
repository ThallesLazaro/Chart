if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(function(){
let tema = 'dark';
try{if(localStorage.getItem("ran\x6bin\x67-\x74heme")=== 'light')tema = 'light';}catch{}
document.documentElement.dataset.theme = tema;
})();
