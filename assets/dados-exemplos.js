if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
window.ChartVidExemplos = Object.freeze({
"brasilEstados2022":{
"periodos":[
"2022"
],
"nomes":[
"São Paulo",
"Minas Gerais",
"Rio de Janeiro",
"Bahia",
"Paraná"
],
"cores":[
"#2563eb",
"#0d9488",
"#f59e0b",
"#a855f7",
"#f97316"
],
"dados":[
[
44411238
],
[
20539989
],
[
16055174
],
[
14141626
],
[
11444380
]
],
"fonte": "IBGE, Censo Demográfico 2022, população residente por UF, 2ª apuração publicada em 22/12/2023; https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Populacao_e_domicilios_Primeiros_resultados/Resultados_da_2a_apuracao_20231027/POP2022_Municipios_Primeiros_Resultados_20231222.pdf",
"fonteCurta": "IBGE · Censo 2022 (2ª apuração, 2023)"
},
"brasilRegioes2022":{
"periodos":[
"2022"
],
"nomes":[
"Norte",
"Nordeste",
"Sudeste",
"Sul",
"Centro-Oeste"
],
"nomesPorIdioma":{
"pt-BR":[
"Norte",
"Nordeste",
"Sudeste",
"Sul",
"Centro-Oeste"
],
"en-US":[
"North",
"Northeast",
"Southeast",
"South",
"Central-West"
],
"es-ES":[
"Norte",
"Nordeste",
"Sudeste",
"Sur",
"Centro-Oeste"
]
},
"cores":[
"#38bdf8",
"#f8b56d",
"#8b84f1",
"#42d6bb",
"#f47cab"
],
"dados":[
[
17354884
],
[
54658515
],
[
84840113
],
[
29937706
],
[
16289538
]
],
"fonte": "IBGE, Censo Demografico 2022, populacao residente por Grandes Regioes, resultados da 2a apuracao divulgados em 22/12/2023; https://agenciagov.ebc.com.br/noticias/202403/censo-2022-informacoes-de-populacao-e-domicilios-por-setores-censitarios-auxiliam-gestao-publica",
"fonteCurta": "IBGE · Censo 2022 (2023)"
},
"censo":{
"periodos":[
"1910",
"1920",
"1930",
"1940",
"1950",
"1960",
"1970",
"1980",
"1990",
"2000",
"2010",
"2020"
],
"nomes":[
"Califórnia",
"Texas",
"Flórida",
"Nova York"
],
"dados":[
[
2377549,
3426861,
5677251,
6907387,
10586223,
15717204,
19953134,
23667902,
29760021,
33871648,
37253956,
39538223
],
[
3896542,
4663228,
5824715,
6414824,
7711194,
9579677,
11196730,
14229191,
16986510,
20851820,
25145561,
29145505
],
[
752619,
968470,
1468211,
1897414,
2771305,
4951560,
6789443,
9746324,
12937926,
15982378,
18801310,
21538187
],
[
9113614,
10385227,
12588066,
13479142,
14830192,
16782304,
18236967,
17558072,
17990455,
18976457,
19378102,
20201249
]
],
"cores":[
"#A3E635",
"#A78BFA",
"#22D3EE",
"#FACC78"
],
"fonte": "U.S. Census Bureau — Historical Population Change Data (1910–2020). https://www.census.gov/data/tables/time-series/dec/popchange-data-text.html",
"fonteCurta": "U.S. Census Bureau · 1910–2020"
},
"diametros":{
"periodos":[
"NASA"
],
"nomes":[
"Mercúrio",
"Vênus",
"Terra",
"Marte",
"Júpiter",
"Saturno",
"Urano",
"Netuno"
],
"cores":[
"#a3a3a3",
"#e4ad70",
"#4d9cf4",
"#e47752",
"#d7a580",
"#e7c98f",
"#7ee1db",
"#6679e5"
],
"imagens":[
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#a3a3a3\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e4ad70\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#4d9cf4\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e47752\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#d7a580\"/><path d=\"M8 42 Q30 32 47 43 T92 44 M7 57 Q35 69 55 57 T93 58\" fill=\"none\" stroke=\"#ffffff\" opacity=\".28\" stroke-width=\"7\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e7c98f\"/><path d=\"M8 42 Q30 32 47 43 T92 44 M7 57 Q35 69 55 57 T93 58\" fill=\"none\" stroke=\"#ffffff\" opacity=\".28\" stroke-width=\"7\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#7ee1db\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#6679e5\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>"
],
"fonte": "NASA NSSDC — Planetary Fact Sheet (Metric), tabela atualizada em 13/11/2026; oito planetas. https://nssdc.gsfc.nasa.gov/planetary/factsheet/ · Ilustrações esquemáticas originais do ChartVid (não são fotografias).",
"fonteCurta": "NASA NSSDC · Planetary Fact Sheet",
"dados":[
[
4879
],
[
12104
],
[
12756
],
[
6792
],
[
142984
],
[
120536
],
[
51118
],
[
49528
]
]
},
"velocidades":{
"periodos":[
"NASA"
],
"nomes":[
"Mercúrio",
"Vênus",
"Terra",
"Marte",
"Júpiter",
"Saturno",
"Urano",
"Netuno"
],
"cores":[
"#a3a3a3",
"#e4ad70",
"#4d9cf4",
"#e47752",
"#d7a580",
"#e7c98f",
"#7ee1db",
"#6679e5"
],
"imagens":[
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#a3a3a3\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e4ad70\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#4d9cf4\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e47752\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#d7a580\"/><path d=\"M8 42 Q30 32 47 43 T92 44 M7 57 Q35 69 55 57 T93 58\" fill=\"none\" stroke=\"#ffffff\" opacity=\".28\" stroke-width=\"7\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e7c98f\"/><path d=\"M8 42 Q30 32 47 43 T92 44 M7 57 Q35 69 55 57 T93 58\" fill=\"none\" stroke=\"#ffffff\" opacity=\".28\" stroke-width=\"7\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#7ee1db\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\"><defs><clipPath id=\"p\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath></defs><g clip-path=\"url(#p)\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#6679e5\"/><path d=\"M15 37 Q34 13 55 28 T87 49 Q65 42 56 58 T21 70\" fill=\"#ffffff\" opacity=\".20\"/></g></svg>"
],
"fonte": "NASA NSSDC — Planetary Fact Sheet (Metric), tabela atualizada em 13/11/2026; oito planetas. https://nssdc.gsfc.nasa.gov/planetary/factsheet/ · Ilustrações esquemáticas originais do ChartVid (não são fotografias).",
"fonteCurta": "NASA NSSDC · Planetary Fact Sheet",
"dados":[
[
4.3
],
[
10.4
],
[
11.2
],
[
5.0
],
[
59.5
],
[
35.5
],
[
21.3
],
[
23.5
]
]
}
});
