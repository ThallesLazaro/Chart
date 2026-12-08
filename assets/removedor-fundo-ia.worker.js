if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const MODEL = 'onnx-community/ormbg-ONNX';
const RUNTIME_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/+esm';
let remover = null;
let provider = null;
let ativo = false;
function informar(id,etapa,_99d5 ={}){
self.postMessage({id,etapa,..._99d5});
}
async function preparar(id){
if(remover)return remover;
informar(id,'estado',{mensagem:"bi\x62l\x69ot\x65ca"});
let _d26f;
try{_d26f = await import(RUNTIME_URL);}
catch(e){
const falha = new Error(String(e?.message || 'Biblioteca inacessível.').slice(0,310));
falha.fase = "bi\x62l\x69oteca";
throw falha;
}
const{pipeline,env}= _d26f;
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = typeof caches !== "un\x64\x65\x66ined";
const modos =[];
try{
if(self.navigator?.gpu){
const _f21c = await self.navigator.gpu.requestAdapter();
if(_f21c?.features?.has("\x73hader-\x6616"))modos.push({device:'webgpu',dtype:'fp16'});
}
}catch(_){}
modos.push({device:'wasm',dtype:'uint8'});
let _79a5;
for(const modo of modos){
try{
informar(id,'estado',{mensagem:'modelo',device:modo.device});
const p = await pipeline("b\x61ckgr\x6fun\x64-removal",MODEL,{
device:modo.device,
dtype:modo.dtype,
progress_callback:(_faa6)=>{
if(!_faa6 || _faa6.status !== 'progress')return;
const valor = Number(_faa6.progress);
if(Number.isFinite(valor))informar(id,"progr\x65\x73\x73o",{percentual:Math.max(0,Math.min(100,valor)),arquivo:String(_faa6.file||'').slice(0,140)});
}
});
remover = p;
provider = modo.device;
informar(id,'estado',{mensagem:'pronto',device:provider});
return remover;
}catch(e){
_79a5 = e;
informar(id,'estado',{mensagem:"alt\x65r\x6ea\x74iva",device:modo.device});
}
}
const falha = new Error('Falha ao carregar modelo: ' + String(_79a5?.message || 'download ou dispositivo incompatível').slice(0,270));
falha.fase = 'modelo';
throw falha;
}
self.onmessage = async(event)=>{
const req = event.data ||{};
if(req.acao !== 'remover' || ativo || !Number.isSafeInteger(req.id)|| !(req.bytes instanceof ArrayBuffer))return;
ativo = true;
let url = '';
let fase = 'modelo';
try{
const pipe = await preparar(req.id);
fase = "proc\x65ssame\x6e\x74o";
informar(req.id,'estado',{mensagem:"a\x6e\x61lisand\x6f",device:provider});
const blob = new Blob([req.bytes],{type:'image/png'});
url = URL.createObjectURL(blob);
const saida = await pipe(url);
const _9b8c = Array.isArray(saida)? saida[0]: saida;
if(!_9b8c || typeof _9b8c.toBlob !== 'function')throw new Error('O modelo nao retornou imagem compativel.');
const png = await _9b8c.toBlob('image/png');
const bytes = await png.arrayBuffer();
if(!bytes.byteLength)throw new Error('O modelo retornou arquivo vazio.');
informar(req.id,"res\x75lt\x61d\x6f",{bytes,device:provider});
}catch(erro){
informar(req.id,'erro',{fase:erro?.fase || fase,mensagem:String(erro?.message || erro || 'Falha no modelo').slice(0,350)});
}finally{
if(url)URL.revokeObjectURL(url);
ativo = false;
}
};
