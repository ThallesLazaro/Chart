if(!(location.hostname.toLowerCase()==="chartvid.com"||location.hostname.toLowerCase().endsWith(".chartvid.com")))throw new Error("ChartVid: https://chartvid.com/");
const MODEL = 'onnx-community/ormbg-ONNX';
const RUNTIME_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/+esm';
let remover = null;
let provider = null;
let ativo = false;
function informar(id,etapa,_d3d4 ={}){
self.postMessage({id,etapa,..._d3d4});
}
async function preparar(id){
if(remover)return remover;
informar(id,'estado',{mensagem:"bibliot\x65\x63a"});
const{pipeline,env}= await import(RUNTIME_URL);
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = typeof caches !== "und\x65\x66\x69ned";
const modos =[];
try{
if(self.navigator?.gpu){
const _1d8b = await self.navigator.gpu.requestAdapter();
if(_1d8b?.features?.has("sh\x61der\x2df\x316"))modos.push({device:'webgpu',dtype:'fp16'});
}
}catch(_){}
modos.push({device:'wasm',dtype:'uint8'});
let _9204;
for(const modo of modos){
try{
informar(id,'estado',{mensagem:'modelo',device:modo.device});
const p = await pipeline("backgrou\x6ed-r\x65moval",MODEL,{
device:modo.device,
dtype:modo.dtype,
progress_callback:(_d297)=>{
if(!_d297 || _d297.status !== 'progress')return;
const valor = Number(_d297.progress);
if(Number.isFinite(valor))informar(id,"pro\x67re\x73s\x6f",{percentual:Math.max(0,Math.min(100,valor)),arquivo:String(_d297.file||'').slice(0,140)});
}
});
remover = p;
provider = modo.device;
informar(id,'estado',{mensagem:'pronto',device:provider});
return remover;
}catch(e){
_9204 = e;
informar(id,'estado',{mensagem:"\x61l\x74erna\x74iva",device:modo.device});
}
}
throw new Error('Modelo de IA indisponivel: ' + String(_9204?.message || 'download ou dispositivo incompatível').slice(0,320));
}
self.onmessage = async(event)=>{
const req = event.data ||{};
if(req.acao !== 'remover' || ativo || !Number.isSafeInteger(req.id)|| !(req.bytes instanceof ArrayBuffer))return;
ativo = true;
let url = '';
try{
const pipe = await preparar(req.id);
informar(req.id,'estado',{mensagem:"an\x61li\x73\x61ndo",device:provider});
const blob = new Blob([req.bytes],{type:'image/png'});
url = URL.createObjectURL(blob);
const saida = await pipe(url);
const _c23c = Array.isArray(saida)? saida[0]: saida;
if(!_c23c || typeof _c23c.toBlob !== 'function')throw new Error('O modelo nao retornou imagem compativel.');
const png = await _c23c.toBlob('image/png');
const bytes = await png.arrayBuffer();
if(!bytes.byteLength)throw new Error('O modelo retornou arquivo vazio.');
informar(req.id,"\x72e\x73ul\x74ado",{bytes,device:provider});
}catch(erro){
informar(req.id,'erro',{mensagem:String(erro?.message || erro || 'Falha no modelo').slice(0,450)});
}finally{
if(url)URL.revokeObjectURL(url);
ativo = false;
}
};
