/* ChartVid Music Lab — motor de composição e síntese procedural, sem samples nem modelos externos.
 * As trilhas são calculadas no navegador. Não é uma rede neural.
 * RC139 — código isolado para uso no editor e em testes. */
(()=>{'use strict';
const STYLES={
 ambient:{name:'Ambient',desc:'Camadas de sintetizadores suaves, notas longas e uma melodia espaçada. Ideal para gráficos e vídeos contemplativos.',bpm:68,modes:['lydian','major','major'],drum:'none',melo:.26,arp:.29,pad:.055,lead:.065,bass:.058,keys:.018,wet:.27,swing:0,brightness:1250,texture:.009,instruments:'Pads aéreos · sinos suaves · baixo profundo'},
 piano:{name:'Piano suave',desc:'Notas expressivas, acordes delicados e pausas naturais, como uma pequena trilha para documentário.',bpm:64,modes:['major','minor','lydian'],drum:'none',melo:.61,arp:.11,pad:.018,lead:.035,bass:.038,keys:.106,wet:.23,swing:0,brightness:2300,texture:.001,instruments:'Piano sintético · notas sustentadas · ambiência'},
 lofi:{name:'Lo-fi',desc:'Harmonia jazzy, baixo macio, bumbo, caixa e chimbal com pequenas imperfeições de tempo.',bpm:81,modes:['dorian','major','minor'],drum:'lofi',melo:.32,arp:.16,pad:.046,lead:.046,bass:.084,keys:.077,wet:.12,swing:.14,brightness:1850,texture:.005,instruments:'Teclas elétricas · baixo redondo · beat lo-fi'},
 chill:{name:'Chillhop',desc:'Batida descontraída, contrapontos de baixo e melodias curtas com repetição e resposta.',bpm:92,modes:['mixolydian','dorian','major'],drum:'chill',melo:.42,arp:.25,pad:.030,lead:.079,bass:.095,keys:.070,wet:.15,swing:.10,brightness:2200,texture:.003,instruments:'Rhodes sintético · pluck · baixo · bateria suave'},
 cinema:{name:'Cinemático',desc:'Harmonias emotivas, pads largos, crescimento gradual de intensidade e finais suaves.',bpm:72,modes:['minor','major','lydian'],drum:'cinema',melo:.28,arp:.30,pad:.075,lead:.063,bass:.087,keys:.050,wet:.32,swing:0,brightness:1380,texture:.008,instruments:'Camadas orquestrais sintéticas · piano · pulsos graves'},
 retro:{name:'Synthwave',desc:'Pulso eletrônico regular, arpejos e timbres retrô que acompanham gráficos mais dinâmicos.',bpm:108,modes:['minor','dorian','mixolydian'],drum:'retro',melo:.38,arp:.83,pad:.052,lead:.071,bass:.10,keys:.014,wet:.17,swing:0,brightness:2100,texture:.002,instruments:'Sintetizador analógico · arpejador · baixo · beat eletrônico'},
 jazz:{name:'Jazz lounge',desc:'Acordes com sétima e nona, baixo caminhante, síncopes, swing e bateria discreta de lounge.',bpm:84,modes:['dorian','mixolydian','major'],drum:'jazz',melo:.44,arp:.15,pad:.021,lead:.074,bass:.091,keys:.095,wet:.13,swing:.20,brightness:1850,texture:.002,instruments:'Piano elétrico sintético · baixo caminhante · swing'},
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
const NAMES_A=['Neblina','Aurora','Brisa','Maré','Violeta','Horizonte','Luar','Sussurro','Refúgio','Orvalho','Jardim','Ecos','Constelação','Café','Aragem','Estrelas','Serenata','Sonho'];
const NAMES_B=['sem pressa','de veludo','na janela','distante','do amanhã','de cristal','flutuante','da noite','do vale','azul','em paz','escondida','no infinito','de verão','do pôr do sol'];
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const PITCH_NAMES=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
function nameChord(c,d){
 const base=degreeNote(c.key.midi,c.mode.intervals,d),third=degreeNote(c.key.midi,c.mode.intervals,d+2)-base,fifth=degreeNote(c.key.midi,c.mode.intervals,d+4)-base,seventh=degreeNote(c.key.midi,c.mode.intervals,d+6)-base;
 const quality=fifth===6?(seventh===10?'m7♭5':'°'):third===3?(seventh===11?'m(maj7)':'m7'):(seventh===11?'maj7':'7');
 return PITCH_NAMES[((base%12)+12)%12]+quality;
}
const choice=(array,r)=>array[Math.floor(r()*array.length)];
const mix=(a,b,t)=>a+(b-a)*t;
const freq=m=>440*Math.pow(2,(m-69)/12);
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function prng(seed){let x=seed>>>0||1;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296;};}
function randomSeed(){if(window.crypto&&crypto.getRandomValues){const n=new Uint32Array(1);crypto.getRandomValues(n);return n[0]||1;}return (Date.now()^Math.floor(Math.random()*4294967296))>>>0||1;}
function degreeNote(root,intervals,degree){const d=((degree%7)+7)%7,octave=Math.floor(degree/7);return root+intervals[d]+12*octave;}
function closestMidi(n,target,min=50,max=85){let best=n,dist=1e9;for(let k=-3;k<=3;k++){const m=n+12*k;if(m<min||m>max)continue;const d=Math.abs(m-target);if(d<dist){dist=d;best=m;}}return best;}
// Mantém deslocamentos pequenos entre notas dos acordes: voice leading.
function chordVoicing(root,mode,degree,prev,style,r){
 const additions=style==='jazz'?[0,2,4,6,8]:style==='ambient'||style==='cinema'||style==='zen'?[0,2,4,6]:[0,2,4,6];
 const raw=additions.map(a=>degreeNote(root,mode.intervals,degree+a+7));
 const previous=prev&&prev.length?prev:[61,65,70,75,79];
 return raw.map((n,i)=>closestMidi(n,previous[Math.min(i,previous.length-1)]||63+i*4,style==='jazz'?54:55,style==='jazz'?88:84));
}
// Motivos recorrentes: pequenas frases têm memória; os últimos compassos são respostas aos primeiros.
function makeMotif(r,style,density,complexity){
 const result=[];let current=choice([7,9,11],r);
 const base=style.melo*(.48+.23*density)*(complexity==='minimal'?.64:complexity==='adventure'?1.20:1);
 for(let i=0;i<16;i++){
  let active=r()<base*(i%4===0?1.39:i%2===0?1.07:.73);
  if(i===0||i===8)active=true;
  if(!active){result.push(null);continue;}
  if(i%4===0&&r()<.66)current=choice([7,9,11,13],r);
  else{const steps=[-2,-1,-1,0,1,1,2];const leap=complexity==='adventure'&&r()<.17?choice([-4,4],r):choice(steps,r);current=clamp(current+leap,5,14);}
  result.push({degree:current,len:choice([.63,.85,1.25,1.65],r),v:.76+r()*.33});
 }
 return result;
}
function compose(seed,options,theme=null){
 const r=prng(seed),o=options,style=STYLES[o.genre],key=theme?theme.key:choice(KEYS,r);
 let modes=style.modes;
 if(o.mood==='warm')modes=['major','lydian'];
 if(o.mood==='dream')modes=['lydian','dorian','major'];
 if(o.mood==='softdark')modes=['minor','dorian'];
 const mode=theme?theme.mode:MODES[choice(modes,r)];
 const progression=theme?theme.progression.slice():choice(mode.progressions,r).slice();
 const secondsPerBeat=60/o.bpm,barSeconds=4*secondsPerBeat,bars=Math.ceil(o.duration/barSeconds);
 const drumType=o.drums==='off'?'none':o.drums==='on'?(style.drum==='none'?'soft':style.drum):style.drum;
 const intro=bars>=5?1:0,outro=bars>=4?1:0;
 const events=[],creativity=o.creativity;
 let melody=theme?theme.motif.map(n=>n?{...n}:null):makeMotif(r,style,o.density,o.complexity),previousVoicing=null;
 let lastNote=0;
 const push=(type,t,n,d,v,p=0)=>{if(t>=o.duration-.025||v<=0||d<=0)return;events.push({type,t:Math.max(0,t),f:n==null?0:freq(n),d:Math.max(.045,Math.min(d,o.duration-t+.02)),v,p});};
 const noted=(deg)=>degreeNote(key.midi,mode.intervals,deg);
 function groove(bar,start,strength,isEnd){
  if(drumType==='none'||strength<=0)return;
  const swing=style.swing*secondsPerBeat,dt=secondsPerBeat/4;
  const jitter=()=> (r()-.5)*(drumType==='lofi'?.040:.021);
  const hit=(type,step,vol,dur=.13)=>{const time=start+step*dt+(step%4===2?swing:0)+jitter();push(type,time,null,dur,vol*strength*(.87+r()*.18));};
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
   if(r()>.32)hit('kick',choice([7,8,10,11],r),.11,.22);
   [4,12].forEach(s=>hit('snare',s,drumType==='chill'?.13:.117,.18));
   for(let s=0;s<16;s+=2)if(r()>.15)hit('hat',s,(s%4===0?.031:.023),.085);
   if(o.density>=4||isEnd){for(let s=1;s<16;s+=4)if(r()<.30+o.density*.045)hit('shaker',s,.020,.07);}
  }
  if(isEnd&&drumType!=='none'&&drumType!=='soft'){
   [13,14,15].forEach((step,i)=>{if(r()<.66)hit(i===1?'snare':'hat',step,.038+i*.012,.07);});
  }
 }
 for(let bar=0;bar<bars;bar++){
  const start=bar*barSeconds;
  const section=bar<intro?'intro':bar>=bars-outro?'outro':bar>=Math.ceil(bars*.56)?'b':'a';
  const degree=progression[bar%progression.length];
  const dyn=section==='intro'?.63:section==='outro'?.66:section==='b'?1.13:.95;
  const breath=(bar>0&&bar%4===3)?.84:1;
  const chord=chordVoicing(key.midi,mode,degree,previousVoicing,o.genre,r);previousVoicing=chord;
  const chordLevel=style.pad*dyn*breath*(o.complexity==='minimal'?.8:1);
  chord.forEach((n,i)=>{
    // Espaçamento das vozes e harmônicos suaves; vozes se deslocam minimamente entre os acordes.
    const duration=barSeconds*(o.genre==='piano'||o.genre==='jazz'?.67:1.20);
    if(o.genre==='piano'||o.genre==='jazz'||o.genre==='lofi'){
      push('keys',start+.020*i,n,duration,style.keys*dyn*(i===0?.68:.72),-.3+i*.16);
    }else push('pad',start+.039*i,n,duration,chordLevel*(.72+.12*r()),-.40+i*.20);
  });
  if(style.keys>.02&&!(o.genre==='piano'||o.genre==='jazz'||o.genre==='lofi')&&bar%2===0){
    push('keys',start+.03,noted(degree+7),secondsPerBeat*1.9,style.keys*dyn,.12);
  }
  // Linha de baixo segue a fundamental ou uma nota próxima do próximo acorde.
  const bassNotes=o.genre==='jazz'?4:o.genre==='retro'?4:o.genre==='lofi'||o.genre==='chill'?2:1;
  for(let b=0;b<bassNotes;b++){
    if(section==='intro'&&b>0)continue;
    const step=b*(4/bassNotes);
    const approach=o.genre==='jazz'&&b===3&&r()<.68;
    const targetDegree=approach?progression[(bar+1)%progression.length]-1:degree+(b===2&&r()<.35?4:0);
    const mid=closestMidi(noted(targetDegree),o.genre==='jazz'?45:41,34,56);
    push('bass',start+step*secondsPerBeat,mid,secondsPerBeat*(o.genre==='jazz'?.83:o.genre==='retro'?.75:1.38),style.bass*dyn*(section==='intro'?.7:1)*(b>0?.79:1));
  }
  const phrase=Math.floor(bar/2);
  const variation=section==='b'?.28+creativity*.36:creativity*.14;
  for(let slot=0;slot<8;slot++){
    const idx=(bar%2)*8+slot,source=melody[idx];
    if(!source)continue;
    if(section==='intro'&&(slot%2!==0||r()<.55))continue;
    if(section==='outro'&&r()<.5)continue;
    let relative=source.degree;
    // Uma frase muda um pouco na repetição, sem perder o tema.
    if(phrase>0&&r()<variation)relative=clamp(relative+choice([-2,-1,1,2],r),5,14);
    const candidate=noted(degree+relative);
    const midi=closestMidi(candidate,lastNote||72,o.genre==='jazz'?58:60,90);
    lastNote=midi;
    const t=start+slot*secondsPerBeat/2+(slot%2?style.swing*secondsPerBeat:0)+(r()-.5)*.027;
    const len=secondsPerBeat*source.len*(section==='b'?1.04:1);
    const noteType=o.genre==='piano'||o.genre==='jazz'?'keys':o.genre==='zen'?'bell':o.genre==='retro'?'lead':o.genre==='lofi'?'keys':o.genre==='chill'?'pluck':'lead';
    const base=noteType==='keys'?style.keys:style.lead;
    push(noteType,t,midi,len,base*source.v*dyn*(slot%2===0?1:.82),(.5-r())*.38);
  }
  // Arpejo harmônico: os eventos usam as notas do próprio acorde.
  const pattern=o.genre==='retro'?[0,2,1,3,1,2,0,3]:o.genre==='cinema'?[0,1,2,3,2,1,3,2]:[0,2,1,2,3,1,2,1];
  for(let i=0;i<8;i++){
    if(o.genre==='piano'&&i%2!==0)continue;
    const probability=style.arp*(.4+o.density*.19)*(section==='intro'?.48:section==='b'?1.18:.93);
    if(r()>probability)continue;
    const n=chord[pattern[i%pattern.length]%chord.length]+(o.genre==='retro'?12:0);
    const t=start+i*secondsPerBeat*.5+(i%2?style.swing*secondsPerBeat:0);
    push(o.genre==='zen'?'bell':o.genre==='retro'?'pluck':o.genre==='lofi'?'keys':'arp',t,n,secondsPerBeat*(o.genre==='retro'?.40:1.23),Math.max(.018,style.lead*.35)*dyn*(.7+r()*.28),-.4+r()*.8);
  }
  const endPhrase=bar%4===3;
  groove(bar,start,dyn*(section==='intro'?.55:section==='outro'?.62:1),endPhrase&&section!=='outro');
 }
 events.sort((a,b)=>a.t-b.t);
 const rootTitle=theme?theme.rootTitle:choice(NAMES_A,r)+' '+choice(NAMES_B,r);
 const title=theme?rootTitle+' · variação':rootTitle;
 return {seed,genre:o.genre,style,options:o,duration:o.duration,bpm:o.bpm,mode,key,progression,bars,intro,outro,events,drumType,title,rootTitle,motif:melody};
}

function noiseBuffer(ctx,seed,soft=false){const rng=prng(seed^0x5cb7383d);const count=Math.floor(ctx.sampleRate*2.3);const b=ctx.createBuffer(1,count,ctx.sampleRate),data=b.getChannelData(0);let brown=0;for(let i=0;i<count;i++){const v=rng()*2-1;brown=brown*.974+v*.026;data[i]=soft?clamp(brown*2.7,-1,1):v*.72;}return b;}
function impulse(ctx,seed){const rng=prng(seed^0x749f830b),size=Math.floor(ctx.sampleRate*1.45),b=ctx.createBuffer(2,size,ctx.sampleRate);for(let ch=0;ch<2;ch++){const a=b.getChannelData(ch);for(let i=0;i<size;i++){const t=i/size;a[i]=(rng()*2-1)*Math.pow(1-t,2.3);}}return b;}
function createGraph(ctx,c,base,level){
 const input=ctx.createGain(),dry=ctx.createGain(),wet=ctx.createGain(),rev=ctx.createConvolver(),delay=ctx.createDelay(.7),feedback=ctx.createGain(),delayed=ctx.createGain(),comp=ctx.createDynamicsCompressor(),fade=ctx.createGain(),volume=ctx.createGain(),anal=ctx.createAnalyser();
 dry.gain.value=.94;wet.gain.value=c.style.wet;rev.buffer=impulse(ctx,c.seed);
 delay.delayTime.value=c.genre==='retro'?.245:.32;feedback.gain.value=.12;delayed.gain.value=c.genre==='retro'?.080:.045;
 input.connect(dry);dry.connect(comp);
 input.connect(rev);rev.connect(wet);wet.connect(comp);
 input.connect(delay);delay.connect(delayed);delayed.connect(comp);delay.connect(feedback);feedback.connect(delay);
 comp.threshold.value=-21;comp.ratio.value=3.1;comp.knee.value=12;comp.attack.value=.008;comp.release.value=.18;
 comp.connect(fade);fade.connect(volume);volume.connect(anal);anal.fftSize=1024;anal.smoothingTimeConstant=.80;anal.connect(ctx.destination);
 volume.gain.value=level;
 const end=base+c.duration;
 fade.gain.setValueAtTime(0,base);fade.gain.linearRampToValueAtTime(1,base+Math.min(.38,c.duration*.05));fade.gain.setValueAtTime(1,Math.max(base+.45,end-1.3));fade.gain.linearRampToValueAtTime(.0001,end);
 return {ctx,input,noise:noiseBuffer(ctx,c.seed),wind:noiseBuffer(ctx,c.seed,true),volume,analyser:anal,sources:[],base};
}
function route(ctx,out,bus,pan){if(Math.abs(pan)>.02&&typeof ctx.createStereoPanner==='function'){const p=ctx.createStereoPanner();p.pan.value=pan;out.connect(p);p.connect(bus);}else{out.connect(bus);}}
function synth(ctx,g,c,e,base){
 const when=base+e.t,type=e.type;const pad=type==='pad',bass=type==='bass',keys=type==='keys',bell=type==='bell',pluck=type==='pluck',arp=type==='arp';
 const attack=pad?.22:keys?.004:bell?.003:pluck?.005:bass?.019:arp?.008:.018;
 const tail=pad?.85:keys?.46:bell?.60:pluck?.39:bass?.29:arp?.36:.58;
 const d=Math.max(.07,Math.min(e.d,c.duration-e.t+.03));
 const peak=Math.max(.0001,e.v);const amp=ctx.createGain();amp.gain.setValueAtTime(.00001,when);amp.gain.linearRampToValueAtTime(peak,when+Math.min(attack,d*.32));
 if(pad){amp.gain.setValueAtTime(peak*.86,when+Math.max(attack+.015,d-tail));}else amp.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*(keys?.20:.49)),when+Math.max(attack+.018,d-tail));
 amp.gain.exponentialRampToValueAtTime(.00001,when+d);
 const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=bass?550:pad?c.style.brightness:keys?3200:bell?5600:pluck?2900:c.style.brightness*1.5;filter.Q.value=.4;
 amp.connect(filter);route(ctx,filter,g.input,e.p);
 let parts=[];
 if(bass)parts=[['sine',1,.86,0],['triangle',1,.18,2]];
 else if(keys)parts=[['sine',1,.72,0],['triangle',1,.25,3],['sine',2,.20,0],['sine',3,.08,0]];
 else if(bell)parts=[['sine',1,.82,0],['sine',2.01,.27,0],['sine',3.94,.12,0]];
 else if(pad)parts=[['sine',1,.74,-4],['triangle',1,.23,5]];
 else if(pluck)parts=[['triangle',1,.78,0],['sine',2,.22,0]];
 else parts=[['sine',1,.81,-1],['triangle',1,.18,3]];
 for(const [wave,harmonic,amount,detune] of parts){const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=wave;osc.frequency.setValueAtTime(e.f*harmonic,when);osc.detune.value=detune;gain.gain.value=amount;osc.connect(gain);gain.connect(amp);osc.start(when);osc.stop(when+d+.03);g.sources.push(osc);}
}
function drum(ctx,g,e,base){
 const when=base+e.t;
 if(e.type==='kick'||e.type==='tom'){
  const osc=ctx.createOscillator(),amp=ctx.createGain(),tom=e.type==='tom';osc.type='sine';osc.frequency.setValueAtTime(tom?170:141,when);osc.frequency.exponentialRampToValueAtTime(tom?63:48,when+(tom?.31:.21));amp.gain.setValueAtTime(.00001,when);amp.gain.linearRampToValueAtTime(e.v,when+.01);amp.gain.exponentialRampToValueAtTime(.00001,when+(tom?.38:.27));osc.connect(amp);amp.connect(g.input);osc.start(when);osc.stop(when+(tom?.4:.29));g.sources.push(osc);
 }
 if(e.type==='snare'||e.type==='hat'||e.type==='shaker'){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain();src.buffer=g.noise;
  filter.type=e.type==='snare'?'bandpass':'highpass';filter.frequency.value=e.type==='snare'?1680:e.type==='hat'?5200:3000;filter.Q.value=e.type==='snare'?.68:.55;
  amp.gain.setValueAtTime(Math.max(.0001,e.v),when);amp.gain.exponentialRampToValueAtTime(.00001,when+e.d);
  src.connect(filter);filter.connect(amp);route(ctx,amp,g.input,e.p);src.start(when,0,Math.min(e.d+.02,1));src.stop(when+e.d+.025);g.sources.push(src);
 }
}
function startTexture(ctx,g,c,base){if(c.style.texture<.001)return;const src=ctx.createBufferSource(),low=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=g.wind;src.loop=true;low.type='lowpass';low.frequency.value=c.genre==='zen'?690:460;gain.gain.value=c.style.texture;src.connect(low);low.connect(gain);gain.connect(g.input);src.start(base);src.stop(base+c.duration+.04);g.sources.push(src);}
function scheduleEvent(ctx,g,c,e,base){if(['kick','tom','snare','hat','shaker'].includes(e.type))drum(ctx,g,e,base);else synth(ctx,g,c,e,base);}

function wavBlob(buffer){const n=buffer.length,channels=Math.min(2,buffer.numberOfChannels),size=44+n*channels*2,bytes=new ArrayBuffer(size),view=new DataView(bytes);function name(offset,s){for(let i=0;i<s.length;i++)view.setUint8(offset+i,s.charCodeAt(i));}name(0,'RIFF');view.setUint32(4,size-8,true);name(8,'WAVE');name(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels,true);view.setUint32(24,buffer.sampleRate,true);view.setUint32(28,buffer.sampleRate*channels*2,true);view.setUint16(32,channels*2,true);view.setUint16(34,16,true);name(36,'data');view.setUint32(40,n*channels*2,true);const data=Array.from({length:channels},(_,i)=>buffer.getChannelData(i));let idx=44;for(let i=0;i<n;i++)for(let ch=0;ch<channels;ch++){const v=clamp(data[ch][i],-1,1);view.setInt16(idx,v<0?Math.round(v*32768):Math.round(v*32767),true);idx+=2;}return new Blob([bytes],{type:'audio/wav'});}
async function renderAudio(c,level=1,sampleRate=24000,channels=2){
 const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!Offline)throw Error('OfflineAudioContext não disponível neste navegador.');
 const rate=sampleRate,ctx=new Offline(channels,Math.round(c.duration*rate),rate),g=createGraph(ctx,c,0,level);startTexture(ctx,g,c,0);
 for(const e of c.events)scheduleEvent(ctx,g,c,e,0);
 return await ctx.startRendering();
}

function normalize(opts={}){
 const genre=Object.prototype.hasOwnProperty.call(STYLES,opts.genre)?opts.genre:'ambient';
 const style=STYLES[genre];
 const between=(v,min,max,def)=>Number.isFinite(Number(v))?clamp(Number(v),min,max):def;
 return {genre,duration:between(opts.duration,2,120,30),bpm:between(opts.bpm,45,140,style.bpm),
  drums:['auto','on','off'].includes(opts.drums)?opts.drums:'auto',
  mood:['auto','warm','dream','softdark'].includes(opts.mood)?opts.mood:'auto',
  complexity:['balanced','minimal','adventure'].includes(opts.complexity)?opts.complexity:'balanced',
  density:between(opts.density,1,5,3),creativity:between(opts.creativity,0,1,.55)};
}
window.ChartVidMusica=Object.freeze({
 estilos:Object.freeze(Object.fromEntries(Object.entries(STYLES).map(([k,v])=>[k,Object.freeze({nome:v.name,bpm:v.bpm,descricao:v.desc})]))),
 sementeAleatoria:randomSeed,
 compor(config={},tema=null){const n=normalize(config);const seed=(Number(config.seed)>>>0)||randomSeed();return compose(seed,n,tema && tema.genre===n.genre && Math.abs(tema.duration-n.duration)<.001?tema:null);},
 renderizar(plano,{taxa=24000,canais=2,nivel=1}={}){
  if(!(plano&&Array.isArray(plano.events)))return Promise.reject(Error('Composição inválida.'));
  if(![1,2].includes(canais)||taxa<16000||taxa>48000)return Promise.reject(Error('Configuração de áudio inválida.'));
  return renderAudio(plano,nivel,taxa,canais);
 },
 wav:wavBlob
});
})();
