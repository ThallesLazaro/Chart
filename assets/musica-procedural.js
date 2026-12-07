if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
(()=>{'use strict';
const _0d4e={
ambient:{name:'Ambient',desc:'Camadas de sintetizadores suaves, notas longas e uma melodia espaçada. Ideal para gráficos e vídeos contemplativos.',bpm:68,modes:['lydian','major','major'],drum:'none',melo:.26,arp:.29,pad:.055,lead:.065,bass:.058,keys:.018,wet:.27,swing:0,brightness:1250,texture:.009,instruments:'Pads aéreos · sinos suaves · baixo profundo'},
piano:{name:'Piano suave',desc:'Notas expressivas, acordes delicados e pausas naturais, como uma pequena trilha para documentário.',bpm:64,modes:['major','minor','lydian'],drum:'none',melo:.61,arp:.11,pad:.018,lead:.035,bass:.038,keys:.106,wet:.23,swing:0,brightness:2300,texture:.001,instruments:'Piano sintético · notas sustentadas · ambiência'},
lofi:{name:'Lo-fi',desc:'Harmonia jazzy, baixo macio, bumbo, caixa e chimbal com pequenas imperfeições de tempo.',bpm:81,modes:['dorian','major','minor'],drum:'lofi',melo:.32,arp:.16,pad:.046,lead:.046,bass:.084,keys:.077,wet:.12,swing:.14,brightness:1850,texture:.005,instruments:'Teclas elétricas · baixo redondo · beat lo-fi'},
chill:{name:'Chillhop',desc:'Batida descontraída, contrapontos de baixo e melodias curtas com repetição e resposta.',bpm:92,modes:["m\x69xoly\x64\x69an",'dorian','major'],drum:'chill',melo:.42,arp:.25,pad:.030,lead:.079,bass:.095,keys:.070,wet:.15,swing:.10,brightness:2200,texture:.003,instruments:'Rhodes sintético · pluck · baixo · bateria suave'},
cinema:{name:'Cinemático',desc:'Harmonias emotivas, pads largos, crescimento gradual de intensidade e finais suaves.',bpm:72,modes:['minor','major','lydian'],drum:'cinema',melo:.28,arp:.30,pad:.075,lead:.063,bass:.087,keys:.050,wet:.32,swing:0,brightness:1380,texture:.008,instruments:'Camadas orquestrais sintéticas · piano · pulsos graves'},
retro:{name:"Sy\x6ethw\x61\x76e",desc:'Pulso eletrônico regular, arpejos e timbres retrô que acompanham gráficos mais dinâmicos.',bpm:108,modes:['minor','dorian',"m\x69\x78olydi\x61n"],drum:'retro',melo:.38,arp:.83,pad:.052,lead:.071,bass:.10,keys:.014,wet:.17,swing:0,brightness:2100,texture:.002,instruments:'Sintetizador analógico · arpejador · baixo · beat eletrônico'},
jazz:{name:'Jazz lounge',desc:'Acordes com sétima e nona, baixo caminhante, síncopes, swing e bateria discreta de lounge.',bpm:84,modes:['dorian',"\x6dixol\x79dia\x6e",'major'],drum:'jazz',melo:.44,arp:.15,pad:.021,lead:.074,bass:.091,keys:.095,wet:.13,swing:.20,brightness:1850,texture:.002,instruments:'Piano elétrico sintético · baixo caminhante · swing'},
zen:{name:'Zen & natureza',desc:'Sinos em escala pentatônica, vento sintético e espaços de silêncio para uma trilha meditativa.',bpm:55,modes:['major','lydian','dorian'],drum:'none',melo:.23,arp:.20,pad:.032,lead:.041,bass:.037,keys:.039,wet:.33,swing:0,brightness:1800,texture:.021,instruments:'Sinos etéreos · flautas sintéticas · vento criado por ruído'}
};
const MODES={
major:{name:'maior',intervals:[0,2,4,5,7,9,11],progressions:[[0,4,5,3],[0,3,4,0],[5,3,0,4],[0,5,1,4],[0,2,3,4]]},
lydian:{name:'lídio',intervals:[0,2,4,6,7,9,11],progressions:[[0,4,1,3],[0,5,3,4],[0,3,0,4]]},
minor:{name:'menor',intervals:[0,2,3,5,7,8,10],progressions:[[0,5,2,6],[0,3,6,5],[0,5,3,4],[0,6,3,4]]},
dorian:{name:'dórico',intervals:[0,2,3,5,7,9,10],progressions:[[0,3,4,6],[0,5,3,4],[0,3,6,4]]},
mixolydian:{name:'mixolídio',intervals:[0,2,4,5,7,9,10],progressions:[[0,6,3,0],[0,4,3,6],[0,5,3,4]]}
};
const KEYS=[{name:'Dó',midi:48},{name:'Ré',midi:50},{name:'Mi♭',midi:51},{name:'Mi',midi:52},{name:'Fá',midi:53},{name:'Sol',midi:55},{name:'Lá',midi:57},{name:'Si♭',midi:58}];
const _3d42=['Neblina','Aurora','Brisa','Maré','Violeta',"Ho\x72izon\x74\x65",'Luar','Sussurro','Refúgio','Orvalho','Jardim','Ecos','Constelação','Café','Aragem','Estrelas','Serenata','Sonho'];
const _5315=['sem pressa','de veludo','na janela','distante','do amanhã','de cristal',"flu\x74\x75an\x74e",'da noite','do vale','azul','em paz',"esc\x6f\x6e\x64ida",'no infinito','de verão','do pôr do sol'];
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const _f1f4=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
function _85e0(c,d){
const base=_354c(c.key.midi,c.mode.intervals,d),third=_354c(c.key.midi,c.mode.intervals,d+2)-base,fifth=_354c(c.key.midi,c.mode.intervals,d+4)-base,_7c0e=_354c(c.key.midi,c.mode.intervals,d+6)-base;
const _1340=fifth===6?(_7c0e===10?'m7♭5':'°'):third===3?(_7c0e===11?'m(maj7)':'m7'):(_7c0e===11?'maj7':'7');
return _f1f4[((base%12)+12)%12]+_1340;
}
const _4399=(array,r)=>array[Math.floor(r()*array.length)];
const mix=(a,b,t)=>a+(b-a)*t;
const freq=m=>440*Math.pow(2,(m-69)/12);
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function prng(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296;};}
function _5032(){if(window.crypto&&crypto.getRandomValues){const n=new Uint32Array(1);crypto.getRandomValues(n);return n[0]||1;}return(Date.now()^Math.floor(Math.random()*4294967296))>>>0||1;}
function _354c(root,_b0f1,_ad40){const d=((_ad40%7)+7)%7,_3987=Math.floor(_ad40/7);return root+_b0f1[d]+12*_3987;}
function _0294(n,_5b71,min=50,max=85){let best=n,dist=1e9;for(let k=-3;k<=3;k++){const m=n+12*k;if(m<min||m>max)continue;const d=Math.abs(m-_5b71);if(d<dist){dist=d;best=m;}}return best;}
function _4073(root,mode,_000a,prev,style,r){
const _e072=style==='jazz'?[0,2,4,6,8]:style==='ambient'||style==='cinema'||style==='zen'?[0,2,4,6]:[0,2,4,6];
const raw=_e072.map(a=>_354c(root,mode.intervals,_000a+a+7));
const _5902=prev&&prev.length?prev:[61,65,70,75,79];
return raw.map((n,i)=>_0294(n,_5902[Math.min(i,_5902.length-1)]||63+i*4,style==='jazz'?54:55,style==='jazz'?88:84));
}
function _d5e2(r,style,_2329,_2369){
const _4766=[];let _3908=_4399([7,9,11],r);
const base=style.melo*(.48+.23*_2329)*(_2369==='minimal'?.64:_2369==="\x61dv\x65n\x74ure"?1.20:1);
for(let i=0;i<16;i++){
let _9d86=r()<base*(i%4===0?1.39:i%2===0?1.07:.73);
if(i===0||i===8)_9d86=true;
if(!_9d86){_4766.push(null);continue;}
if(i%4===0&&r()<.66)_3908=_4399([7,9,11,13],r);
else{const steps=[-2,-1,-1,0,1,1,2];const leap=_2369==="\x61d\x76e\x6eture"&&r()<.17?_4399([-4,4],r):_4399(steps,r);_3908=clamp(_3908+leap,5,14);}
_4766.push({degree:_3908,len:_4399([.63,.85,1.25,1.65],r),v:.76+r()*.33});
}
return _4766;
}
function _f245(seed,_2b68,theme=null){
const r=prng(seed),o=_2b68,style=_0d4e[o.genre],key=theme?theme.key:_4399(KEYS,r);
let modes=style.modes;
if(o.mood==='warm')modes=['major','lydian'];
if(o.mood==='dream')modes=['lydian','dorian','major'];
if(o.mood==='softdark')modes=['minor','dorian'];
const mode=theme?theme.mode:MODES[_4399(modes,r)];
const progression=theme?theme.progression.slice():_4399(mode.progressions,r).slice();
const _1f2b=60/o.bpm,_85d9=4*_1f2b,bars=Math.ceil(o.duration/_85d9);
const drumType=o.drums==='off'?'none':o.drums==='on'?(style.drum==='none'?'soft':style.drum):style.drum;
const intro=bars>=5?1:0,outro=bars>=4?1:0;
const events=[],_db8e=o.creativity;
let _9057=theme?theme.motif.map(n=>n?{...n}:null):_d5e2(r,style,o.density,o.complexity),_91cb=null;
let _c65c=0;
const push=(type,t,n,d,v,p=0)=>{if(t>=o.duration-.025||v<=0||d<=0)return;events.push({type,t:Math.max(0,t),f:n==null?0:freq(n),d:Math.max(.045,Math.min(d,o.duration-t+.02)),v,p});};
const noted=(deg)=>_354c(key.midi,mode.intervals,deg);
function _207b(bar,start,_f2dd,isEnd){
if(drumType==='none'||_f2dd<=0)return;
const swing=style.swing*_1f2b,dt=_1f2b/4;
const _9176=()=>(r()-.5)*(drumType==='lofi'?.040:.021);
const hit=(type,step,vol,dur=.13)=>{const time=start+step*dt+(step%4===2?swing:0)+_9176();push(type,time,null,dur,vol*_f2dd*(.87+r()*.18));};
if(drumType==='soft'||drumType==='cinema'){
if(bar%2===0)hit('kick',0,.12,.27);
if(drumType==='cinema'&&bar%4===3)hit('tom',12,.13,.34);
if(r()<.27)hit('shaker',8,.016,.09);
}else if(drumType==='retro'){
[0,4,8,12].forEach(s=>hit('kick',s,.20,.24));
[4,12].forEach(s=>hit('snare',s,.14,.14));
for(let s=0;s<16;s+=2)if(r()>.06)hit('hat',s,.030,s%4===0?.09:.065);
if(o.density>=4){[3,7,11,15].forEach(s=>{if(r()>.42)hit('hat',s,.019,.06);});}
}else if(drumType==='jazz'){
[0,10].forEach(s=>{if(r()>.14)hit('kick',s,.092,.19);});
[4,12].forEach(s=>hit('snare',s,.062,.13));
[0,3,6,8,11,14].forEach(s=>hit('shaker',s,.032,.12));
if(bar%4===3)hit('snare',15,.032,.1);
}else{
hit('kick',0,drumType==='chill'?.19:.17,.26);
if(r()>.32)hit('kick',_4399([7,8,10,11],r),.11,.22);
[4,12].forEach(s=>hit('snare',s,drumType==='chill'?.13:.117,.18));
for(let s=0;s<16;s+=2)if(r()>.15)hit('hat',s,(s%4===0?.031:.023),.085);
if(o.density>=4||isEnd){for(let s=1;s<16;s+=4)if(r()<.30+o.density*.045)hit('shaker',s,.020,.07);}
}
if(isEnd&&drumType!=='none'&&drumType!=='soft'){
[13,14,15].forEach((step,i)=>{if(r()<.66)hit(i===1?'snare':'hat',step,.038+i*.012,.07);});
}
}
for(let bar=0;bar<bars;bar++){
const start=bar*_85d9;
const _5e32=bar<intro?'intro':bar>=bars-outro?'outro':bar>=Math.ceil(bars*.56)?'b':'a';
const _2ca4=progression[bar%progression.length];
const dyn=_5e32==='intro'?.63:_5e32==='outro'?.66:_5e32==='b'?1.13:.95;
const _412c=(bar>0&&bar%4===3)?.84:1;
const chord=_4073(key.midi,mode,_2ca4,_91cb,o.genre,r);_91cb=chord;
const _21de=style.pad*dyn*_412c*(o.complexity==='minimal'?.8:1);
chord.forEach((n,i)=>{
const _53f2=_85d9*(o.genre==='piano'||o.genre==='jazz'?.67:1.20);
if(o.genre==='piano'||o.genre==='jazz'||o.genre==='lofi'){
push('keys',start+.020*i,n,_53f2,style.keys*dyn*(i===0?.68:.72),-.3+i*.16);
}else push('pad',start+.039*i,n,_53f2,_21de*(.72+.12*r()),-.40+i*.20);
});
if(style.keys>.02&&!(o.genre==='piano'||o.genre==='jazz'||o.genre==='lofi')&&bar%2===0){
push('keys',start+.03,noted(_2ca4+7),_1f2b*1.9,style.keys*dyn,.12);
}
const _0f1c=o.genre==='jazz'?4:o.genre==='retro'?4:o.genre==='lofi'||o.genre==='chill'?2:1;
for(let b=0;b<_0f1c;b++){
if(_5e32==='intro'&&b>0)continue;
const step=b*(4/_0f1c);
const _0748=o.genre==='jazz'&&b===3&&r()<.68;
const _41a0=_0748?progression[(bar+1)%progression.length]-1:_2ca4+(b===2&&r()<.35?4:0);
const mid=_0294(noted(_41a0),o.genre==='jazz'?45:41,34,56);
push('bass',start+step*_1f2b,mid,_1f2b*(o.genre==='jazz'?.83:o.genre==='retro'?.75:1.38),style.bass*dyn*(_5e32==='intro'?.7:1)*(b>0?.79:1));
}
const _0ae4=Math.floor(bar/2);
const _0a64=_5e32==='b'?.28+_db8e*.36:_db8e*.14;
for(let slot=0;slot<8;slot++){
const idx=(bar%2)*8+slot,_5f7c=_9057[idx];
if(!_5f7c)continue;
if(_5e32==='intro'&&(slot%2!==0||r()<.55))continue;
if(_5e32==='outro'&&r()<.5)continue;
let _69a3=_5f7c.degree;
if(_0ae4>0&&r()<_0a64)_69a3=clamp(_69a3+_4399([-2,-1,1,2],r),5,14);
const _27cc=noted(_2ca4+_69a3);
const midi=_0294(_27cc,_c65c||72,o.genre==='jazz'?58:60,90);
_c65c=midi;
const t=start+slot*_1f2b/2+(slot%2?style.swing*_1f2b:0)+(r()-.5)*.027;
const len=_1f2b*_5f7c.len*(_5e32==='b'?1.04:1);
const _3aad=o.genre==='piano'||o.genre==='jazz'?'keys':o.genre==='zen'?'bell':o.genre==='retro'?'lead':o.genre==='lofi'?'keys':o.genre==='chill'?'pluck':'lead';
const base=_3aad==='keys'?style.keys:style.lead;
push(_3aad,t,midi,len,base*_5f7c.v*dyn*(slot%2===0?1:.82),(.5-r())*.38);
}
const _6577=o.genre==='retro'?[0,2,1,3,1,2,0,3]:o.genre==='cinema'?[0,1,2,3,2,1,3,2]:[0,2,1,2,3,1,2,1];
for(let i=0;i<8;i++){
if(o.genre==='piano'&&i%2!==0)continue;
const _72c8=style.arp*(.4+o.density*.19)*(_5e32==='intro'?.48:_5e32==='b'?1.18:.93);
if(r()>_72c8)continue;
const n=chord[_6577[i%_6577.length]%chord.length]+(o.genre==='retro'?12:0);
const t=start+i*_1f2b*.5+(i%2?style.swing*_1f2b:0);
push(o.genre==='zen'?'bell':o.genre==='retro'?'pluck':o.genre==='lofi'?'keys':'arp',t,n,_1f2b*(o.genre==='retro'?.40:1.23),Math.max(.018,style.lead*.35)*dyn*(.7+r()*.28),-.4+r()*.8);
}
const _8e19=bar%4===3;
_207b(bar,start,dyn*(_5e32==='intro'?.55:_5e32==='outro'?.62:1),_8e19&&_5e32!=='outro');
}
events.sort((a,b)=>a.t-b.t);
const rootTitle=theme?theme.rootTitle:_4399(_3d42,r)+' '+_4399(_5315,r);
const title=theme?rootTitle+' · variação':rootTitle;
return{seed,genre:o.genre,style,options:o,duration:o.duration,bpm:o.bpm,mode,key,progression,bars,intro,outro,events,drumType,title,rootTitle,motif:_9057};
}
function _a0e0(ctx,seed,soft=false){const rng=prng(seed^0x5cb7383d);const count=Math.floor(ctx.sampleRate*2.3);const b=ctx.createBuffer(1,count,ctx.sampleRate),data=b.getChannelData(0);let brown=0;for(let i=0;i<count;i++){const v=rng()*2-1;brown=brown*.974+v*.026;data[i]=soft?clamp(brown*2.7,-1,1):v*.72;}return b;}
function _1f16(ctx,seed){const rng=prng(seed^0x749f830b),size=Math.floor(ctx.sampleRate*1.45),b=ctx.createBuffer(2,size,ctx.sampleRate);for(let ch=0;ch<2;ch++){const a=b.getChannelData(ch);for(let i=0;i<size;i++){const t=i/size;a[i]=(rng()*2-1)*Math.pow(1-t,2.3);}}return b;}
function _1cb4(ctx,c,base,level){
const input=ctx.createGain(),dry=ctx.createGain(),wet=ctx.createGain(),rev=ctx.createConvolver(),delay=ctx.createDelay(.7),_2c71=ctx.createGain(),_8425=ctx.createGain(),comp=ctx.createDynamicsCompressor(),fade=ctx.createGain(),volume=ctx.createGain(),anal=ctx.createAnalyser();
dry.gain.value=.94;wet.gain.value=c.style.wet;rev.buffer=_1f16(ctx,c.seed);
delay.delayTime.value=c.genre==='retro'?.245:.32;_2c71.gain.value=.12;_8425.gain.value=c.genre==='retro'?.080:.045;
input.connect(dry);dry.connect(comp);
input.connect(rev);rev.connect(wet);wet.connect(comp);
input.connect(delay);delay.connect(_8425);_8425.connect(comp);delay.connect(_2c71);_2c71.connect(delay);
comp.threshold.value=-21;comp.ratio.value=3.1;comp.knee.value=12;comp.attack.value=.008;comp.release.value=.18;
comp.connect(fade);fade.connect(volume);volume.connect(anal);anal.fftSize=1024;anal.smoothingTimeConstant=.80;anal.connect(ctx.destination);
volume.gain.value=level;
const end=base+c.duration;
fade.gain.setValueAtTime(0,base);fade.gain.linearRampToValueAtTime(1,base+Math.min(.38,c.duration*.05));fade.gain.setValueAtTime(1,Math.max(base+.45,end-1.3));fade.gain.linearRampToValueAtTime(.0001,end);
return{ctx,input,noise:_a0e0(ctx,c.seed),wind:_a0e0(ctx,c.seed,true),volume,analyser:anal,sources:[],base};
}
function route(ctx,out,bus,pan){if(Math.abs(pan)>.02&&typeof ctx.createStereoPanner==='function'){const p=ctx.createStereoPanner();p.pan.value=pan;out.connect(p);p.connect(bus);}else{out.connect(bus);}}
function synth(ctx,g,c,e,base){
const when=base+e.t,type=e.type;const pad=type==='pad',bass=type==='bass',keys=type==='keys',bell=type==='bell',pluck=type==='pluck',arp=type==='arp';
const _6366=pad?.22:keys?.004:bell?.003:pluck?.005:bass?.019:arp?.008:.018;
const tail=pad?.85:keys?.46:bell?.60:pluck?.39:bass?.29:arp?.36:.58;
const d=Math.max(.07,Math.min(e.d,c.duration-e.t+.03));
const peak=Math.max(.0001,e.v);const amp=ctx.createGain();amp.gain.setValueAtTime(.00001,when);amp.gain.linearRampToValueAtTime(peak,when+Math.min(_6366,d*.32));
if(pad){amp.gain.setValueAtTime(peak*.86,when+Math.max(_6366+.015,d-tail));}else amp.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*(keys?.20:.49)),when+Math.max(_6366+.018,d-tail));
amp.gain.exponentialRampToValueAtTime(.00001,when+d);
const _8e58=ctx.createBiquadFilter();_8e58.type='lowpass';_8e58.frequency.value=bass?550:pad?c.style.brightness:keys?3200:bell?5600:pluck?2900:c.style.brightness*1.5;_8e58.Q.value=.4;
amp.connect(_8e58);route(ctx,_8e58,g.input,e.p);
let parts=[];
if(bass)parts=[['sine',1,.86,0],['triangle',1,.18,2]];
else if(keys)parts=[['sine',1,.72,0],['triangle',1,.25,3],['sine',2,.20,0],['sine',3,.08,0]];
else if(bell)parts=[['sine',1,.82,0],['sine',2.01,.27,0],['sine',3.94,.12,0]];
else if(pad)parts=[['sine',1,.74,-4],['triangle',1,.23,5]];
else if(pluck)parts=[['triangle',1,.78,0],['sine',2,.22,0]];
else parts=[['sine',1,.81,-1],['triangle',1,.18,3]];
for(const[wave,harmonic,amount,detune]of parts){const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=wave;osc.frequency.setValueAtTime(e.f*harmonic,when);osc.detune.value=detune;gain.gain.value=amount;osc.connect(gain);gain.connect(amp);osc.start(when);osc.stop(when+d+.03);g.sources.push(osc);}
}
function drum(ctx,g,e,base){
const when=base+e.t;
if(e.type==='kick'||e.type==='tom'){
const osc=ctx.createOscillator(),amp=ctx.createGain(),tom=e.type==='tom';osc.type='sine';osc.frequency.setValueAtTime(tom?170:141,when);osc.frequency.exponentialRampToValueAtTime(tom?63:48,when+(tom?.31:.21));amp.gain.setValueAtTime(.00001,when);amp.gain.linearRampToValueAtTime(e.v,when+.01);amp.gain.exponentialRampToValueAtTime(.00001,when+(tom?.38:.27));osc.connect(amp);amp.connect(g.input);osc.start(when);osc.stop(when+(tom?.4:.29));g.sources.push(osc);
}
if(e.type==='snare'||e.type==='hat'||e.type==='shaker'){
const src=ctx.createBufferSource(),_500c=ctx.createBiquadFilter(),amp=ctx.createGain();src.buffer=g.noise;
_500c.type=e.type==='snare'?'bandpass':'highpass';_500c.frequency.value=e.type==='snare'?1680:e.type==='hat'?5200:3000;_500c.Q.value=e.type==='snare'?.68:.55;
amp.gain.setValueAtTime(Math.max(.0001,e.v),when);amp.gain.exponentialRampToValueAtTime(.00001,when+e.d);
src.connect(_500c);_500c.connect(amp);route(ctx,amp,g.input,e.p);src.start(when,0,Math.min(e.d+.02,1));src.stop(when+e.d+.025);g.sources.push(src);
}
}
function _1fd8(ctx,g,c,base){if(c.style.texture<.001)return;const src=ctx.createBufferSource(),low=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=g.wind;src.loop=true;low.type='lowpass';low.frequency.value=c.genre==='zen'?690:460;gain.gain.value=c.style.texture;src.connect(low);low.connect(gain);gain.connect(g.input);src.start(base);src.stop(base+c.duration+.04);g.sources.push(src);}
function _86ff(ctx,g,c,e,base){if(['kick','tom','snare','hat','shaker'].includes(e.type))drum(ctx,g,e,base);else synth(ctx,g,c,e,base);}
function _79df(_dc8b){const n=_dc8b.length,_51d7=Math.min(2,_dc8b.numberOfChannels),size=44+n*_51d7*2,bytes=new ArrayBuffer(size),view=new DataView(bytes);function name(_a9bd,s){for(let i=0;i<s.length;i++)view.setUint8(_a9bd+i,s.charCodeAt(i));}name(0,'RIFF');view.setUint32(4,size-8,true);name(8,'WAVE');name(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,_51d7,true);view.setUint32(24,_dc8b.sampleRate,true);view.setUint32(28,_dc8b.sampleRate*_51d7*2,true);view.setUint16(32,_51d7*2,true);view.setUint16(34,16,true);name(36,'data');view.setUint32(40,n*_51d7*2,true);const data=Array.from({length:_51d7},(_,i)=>_dc8b.getChannelData(i));let idx=44;for(let i=0;i<n;i++)for(let ch=0;ch<_51d7;ch++){const v=clamp(data[ch][i],-1,1);view.setInt16(idx,v<0?Math.round(v*32768):Math.round(v*32767),true);idx+=2;}return new Blob([bytes],{type:'audio/wav'});}
async function _1319(c,level=1,_9a51=24000,_ad34=2){
const _3d59=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!_3d59)throw Error('OfflineAudioContext não disponível neste navegador.');
const rate=_9a51,ctx=new _3d59(_ad34,Math.round(c.duration*rate),rate),g=_1cb4(ctx,c,0,level);_1fd8(ctx,g,c,0);
for(const e of c.events)_86ff(ctx,g,c,e,0);
return await ctx.startRendering();
}
function _a20c(opts={}){
const genre=Object.prototype.hasOwnProperty.call(_0d4e,opts.genre)?opts.genre:'ambient';
const style=_0d4e[genre];
const _94fb=(v,min,max,def)=>Number.isFinite(Number(v))?clamp(Number(v),min,max):def;
return{genre,duration:_94fb(opts.duration,2,120,30),bpm:_94fb(opts.bpm,45,140,style.bpm),
drums:['auto','on','off'].includes(opts.drums)?opts.drums:'auto',
mood:['auto','warm','dream','softdark'].includes(opts.mood)?opts.mood:'auto',
complexity:['balanced','minimal',"\x61\x64ve\x6eture"].includes(opts.complexity)?opts.complexity:'balanced',
density:_94fb(opts.density,1,5,3),creativity:_94fb(opts.creativity,0,1,.55)};
}
window.ChartVidMusica=Object.freeze({
estilos:Object.freeze(Object.fromEntries(Object.entries(_0d4e).map(([k,v])=>[k,Object.freeze({nome:v.name,bpm:v.bpm,descricao:v.desc})]))),
sementeAleatoria:_5032,
compor(_2d95={},tema=null){const n=_a20c(_2d95);const seed=(Number(_2d95.seed)>>>0)||_5032();return _f245(seed,n,tema && tema.genre===n.genre && Math.abs(tema.duration-n.duration)<.001?tema:null);},
renderizar(plano,{taxa=24000,canais=2,nivel=1}={}){
if(!(plano&&Array.isArray(plano.events)))return Promise.reject(Error('Composição inválida.'));
if(![1,2].includes(canais)||taxa<16000||taxa>48000)return Promise.reject(Error('Configuração de áudio inválida.'));
return _1319(plano,nivel,taxa,canais);
},
wav:_79df
});
})();
