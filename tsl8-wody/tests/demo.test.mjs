import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from '../serve.mjs';
test('static demo entrypoint and all local assets', async()=>{
  const server=createServer();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  try{
    for(const path of ['/','/source-ui.css','/demo.css','/demo.js']){
      const r=await fetch(origin+path);assert.equal(r.status,200,path);assert.match(r.headers.get('content-security-policy'),/connect-src 'none'/);
    }
    const html=await (await fetch(origin+'/')).text();
    for(const tab of ['status','ble','settings','me']){assert.ok(html.includes('data-tab="'+tab+'"'));assert.ok(html.includes('data-panel="'+tab+'"'));}
    assert.match(html,/升级不可用（演示）/);
    for(const path of ['/api/package','/admin.html','/private/test.bin','/data/licenses.sqlite3','/ble/transport.js']){
      assert.equal((await fetch(origin+path)).status,404,path);
    }
    assert.equal((await fetch(origin+'/',{method:'POST',body:'demo'})).status,405);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
test('no real hardware or external network calls in demo runtime',async()=>{
  const script=await readFile(new URL('../public/demo.js',import.meta.url),'utf8');
  assert.doesNotMatch(script,/navigator\.bluetooth|requestDevice|writeValue|fetch\s*\(|WebSocket|XMLHttpRequest|\/api\//);
  const style=await readFile(new URL('../public/source-ui.css',import.meta.url),'utf8');
  assert.doesNotMatch(style,/url\s*\(|@import/i);
});