import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const host="lab.example.invalid", env={PUBLISH_READY:"1",PUBLIC_HOST:host};
const url=(p)=>"https://"+host+p;
test("allowlisted assets and hash match",async()=>{
 const manifest=JSON.parse(await readFile(new URL("./public-asset-hashes.json",import.meta.url)));
 for(const [path,meta] of Object.entries(manifest)){const r=await worker.fetch(new Request(url(path)),env);assert.equal(r.status,200,path);assert.equal(createHash("sha256").update(Buffer.from(await r.arrayBuffer())).digest("hex"),meta.sha256);assert.match(r.headers.get("permissions-policy"),/bluetooth=\(\)/);assert.match(r.headers.get("content-security-policy"),/connect-src 'none'/);}
 for(const p of ["/","/demo","/demo/"]){assert.equal((await worker.fetch(new Request(url(p)),env)).status,200);}
});
test("public disabled by default; alternate domains and protocols refused",async()=>{for(const [target,e] of [[url("/"),{}],[url("/"),{...env,PUBLISH_READY:"0"}],["https://wrong.invalid/",env],["http://"+host+"/",env]])assert.equal((await worker.fetch(new Request(target),e)).status,404);});
test("no device, firmware, secret or write endpoints",async()=>{for(const path of ["/api/device-info","/api/catalog","/ble/device.js","/admin.html","/firmware.bin","/.env","/worker.mjs","/wrangler.jsonc","/../private"])assert.equal((await worker.fetch(new Request(url(path)),env)).status,404,path);for(const method of ["POST","PUT","PATCH","DELETE","OPTIONS"])assert.equal((await worker.fetch(new Request(url("/"),{method}),env)).status,405);const head=await worker.fetch(new Request(url("/"),{method:"HEAD"}),env);assert.equal(await head.text(),"");});
