import assets from "./assets.generated.mjs";
const baseHeaders={"Cache-Control":"private, no-store, max-age=0","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","X-Robots-Tag":"noindex, nofollow","Permissions-Policy":"bluetooth=(), camera=(), microphone=(), geolocation=()","Content-Security-Policy":"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"};
function deny(status){return new Response("Unavailable",{status,headers:{...baseHeaders,"Content-Type":"text/plain; charset=utf-8"}})}
export default {async fetch(request,env){
 const u=new URL(request.url);
 if(env.PUBLISH_READY!=="1"||!env.PUBLIC_HOST||u.protocol!=="https:"||u.hostname!==env.PUBLIC_HOST)return deny(404);
 if(request.method!=="GET"&&request.method!=="HEAD")return deny(405);
 const path=u.pathname==="/"?"/index.html":u.pathname==="/demo"||u.pathname==="/demo/"?"/demo/index.html":u.pathname;
 if(!Object.hasOwn(assets,path))return deny(404);
 const [type,body]=assets[path];return new Response(request.method==="HEAD"?null:Uint8Array.from(atob(body),c=>c.charCodeAt(0)),{headers:{...baseHeaders,"Content-Type":type}});
}};
