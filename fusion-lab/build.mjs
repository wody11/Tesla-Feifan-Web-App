import {readdir,readFile,writeFile} from "node:fs/promises";
import {join,relative,extname} from "node:path";
import {createHash} from "node:crypto";
const root=new URL("./site/",import.meta.url), files=["index.html","demo/index.html","shell/appearance.css","shell/handoff.css","shell/gauge-view.js","shell/demo-tone.js","shell/demo-gauge-trace.js","shell/handoff.js"];
const type={".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8"};
const assets={},manifest={};
for(const name of files){const b=await readFile(new URL(name,root)),p="/"+name; assets[p]=[type[extname(name)],b.toString("base64")];manifest[p]={sha256:createHash("sha256").update(b).digest("hex"),size:b.length};}
await writeFile(new URL("./assets.generated.mjs",import.meta.url),"export default "+JSON.stringify(assets)+";\n");
await writeFile(new URL("./public-asset-hashes.json",import.meta.url),JSON.stringify(manifest,null,2)+"\n");
console.log(Object.keys(manifest).length+" static assets built");
