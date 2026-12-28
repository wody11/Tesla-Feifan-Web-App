from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
base=Path(__file__).resolve().parent/"site"
allowed={"index.html","demo/index.html","shell/appearance.css","shell/handoff.css","shell/gauge-view.js","shell/demo-tone.js","shell/demo-gauge-trace.js","shell/handoff.js"}
types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8"}
class Handler(BaseHTTPRequestHandler):
 def do_GET(self): self.respond(True)
 def do_HEAD(self): self.respond(False)
 def respond(self,body):
  p=urlsplit(self.path).path
  p={" /":"index.html","/":"index.html","/demo":"demo/index.html","/demo/":"demo/index.html"}.get(p,p.lstrip("/"))
  if p not in allowed: self.send_error(404); return
  f=base/p; data=f.read_bytes(); self.send_response(200); self.send_header("Content-Type",types[f.suffix]); self.send_header("Content-Length",len(data)); self.send_header("Cache-Control","no-store"); self.send_header("Permissions-Policy","bluetooth=(), camera=(), microphone=(), geolocation=()"); self.send_header("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"); self.end_headers()
  if body:self.wfile.write(data)
if __name__=="__main__":
 import argparse
 p=argparse.ArgumentParser(); p.add_argument("--port",type=int,default=8789);a=p.parse_args()
 print(f"Local mock only: http://127.0.0.1:{a.port}/",flush=True)
 ThreadingHTTPServer(("127.0.0.1",a.port),Handler).serve_forever()
