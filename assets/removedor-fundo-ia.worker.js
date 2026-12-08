if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const MODEL = 'onnx-community/ormbg-ONNX';
const RUNTIME_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/+esm';
let remover = null;
let provider = null;
let ativo = false;
function informar(id,etapa,_d195 ={}){
self.postMessage({id,etapa,..._d195});
}
async function preparar(id){
if(remover)return remover;
informar(id,'estado',{mensagem:"\x62\x69b\x6cioteca"});
let _7cd3;
try{_7cd3 = await import(RUNTIME_URL);}
catch(e){
const falha = new Error(String(e?.message || 'Biblioteca inacessível.').slice(0,310));
falha.fase = "\x62ibl\x69otec\x61";
throw falha;
}
const{pipeline,env}= _7cd3;
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = typeof caches !== "un\x64efin\x65\x64";
const modo ={device:'wasm',dtype:'uint8'};
informar(id,'estado',{mensagem:'modelo',device:modo.device});
try{
const p = await pipeline("\x62ackgrou\x6ed-r\x65moval",MODEL,{
device:modo.device,
dtype:modo.dtype,
progress_callback:(_e5b8)=>{
if(!_e5b8 || _e5b8.status !== 'progress')return;
const valor = Number(_e5b8.progress);
if(Number.isFinite(valor))informar(id,"pr\x6fgr\x65s\x73o",{percentual:Math.max(0,Math.min(100,valor)),arquivo:String(_e5b8.file||'').slice(0,140)});
}
});
remover = p;
provider = modo.device;
informar(id,'estado',{mensagem:'pronto',device:provider});
return remover;
}catch(e){
const falha = new Error('Falha ao carregar o modelo no modo CPU/WebAssembly: ' + String(e?.message || 'download ou dispositivo incompatível').slice(0,240));
falha.fase = 'modelo';
throw falha;
}
}
self.onmessage = async(event)=>{
const req = event.data ||{};
if(req.acao !== 'remover' || ativo || !Number.isSafeInteger(req.id)|| !(req.bytes instanceof ArrayBuffer))return;
ativo = true;
let url = '';
let fase = 'modelo';
try{
const pipe = await preparar(req.id);
fase = "\x70roc\x65ssamen\x74o";
informar(req.id,'estado',{mensagem:"a\x6e\x61lisando",device:provider});
const blob = new Blob([req.bytes],{type:'image/png'});
url = URL.createObjectURL(blob);
const saida = await pipe(url);
const _3f14 = Array.isArray(saida)? saida[0]: saida;
if(!_3f14 || typeof _3f14.toBlob !== 'function')throw new Error('O modelo nao retornou imagem compativel.');
const png = await _3f14.toBlob('image/png');
const bytes = await png.arrayBuffer();
if(!bytes.byteLength)throw new Error('O modelo retornou arquivo vazio.');
informar(req.id,"re\x73\x75ltad\x6f",{bytes,device:provider});
}catch(erro){
informar(req.id,'erro',{fase:erro?.fase || fase,mensagem:String(erro?.message || erro || 'Falha no modelo').slice(0,350)});
}finally{
if(url)URL.revokeObjectURL(url);
ativo = false;
}
};
