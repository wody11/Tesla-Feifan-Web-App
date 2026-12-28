import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const files=new Map([
  ['/',['index.html','text/html; charset=utf-8']],
  ['/index.html',['index.html','text/html; charset=utf-8']],
  ['/source-ui.css',['source-ui.css','text/css; charset=utf-8']],
  ['/demo.css',['demo.css','text/css; charset=utf-8']],
  ['/demo.js',['demo.js','text/javascript; charset=utf-8']]
]);
const root=new URL('./public/',import.meta.url);
const csp="default-src 'self'; connect-src 'none'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:";
export function createServer(){
  return http.createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    const f=files.get(url.pathname);
    res.setHeader('Content-Security-Policy',csp);
    res.setHeader('Permissions-Policy','bluetooth=(), camera=(), microphone=(), geolocation=()');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end('Method not allowed');return;}
    if(!f){res.writeHead(404);res.end('Not found');return;}
    try{const data=await readFile(fileURLToPath(new URL(f[0],root)));res.writeHead(200,{'Content-Type':f[1],'Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:data);}
    catch{res.writeHead(500);res.end('Could not read demo asset');}
  });
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){
  const port=Number(process.env.PORT||8766);
  createServer().listen(port,'127.0.0.1',()=>console.log('Development demo: http://127.0.0.1:'+port+'/'));
}