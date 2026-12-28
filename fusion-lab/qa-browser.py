import pathlib,subprocess,sys,socket,urllib.request,time,json,os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
server=subprocess.Popen([sys.executable,str(root/'serve-local.py'),'--port',str(port)],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
result=[]
try:
 url=f'http://127.0.0.1:{port}/'
 for _ in range(30):
  try:
   if urllib.request.urlopen(url,timeout=1).status==200:break
  except:time.sleep(.2)
 with sync_playwright() as p:
  chrome=pathlib.Path(os.environ.get('PROGRAMFILES',''))/'Google/Chrome/Application/chrome.exe'
  b=p.chromium.launch(**({'executable_path':str(chrome)} if chrome.is_file() else {}),headless=True,args=['--no-first-run','--disable-background-networking','--disable-sync','--disable-component-update','--mute-audio'])
  for width,height in [(390,844),(768,1024),(1280,800)]:
   ctx=b.new_context(viewport={'width':width,'height':height},service_workers='block')
   requests=[]; errors=[]
   def route(r):
    if r.request.url.startswith(url):r.continue_()
    else:requests.append(r.request.url);r.abort()
   ctx.route('**/*',route)
   page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e))); page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   page.goto(url,wait_until='domcontentloaded');page.wait_for_timeout(300)
   captures=[]
   def snap(name,full_page=False):
    if width==390:
     (root/'docs/images').mkdir(parents=True,exist_ok=True)
     page.screenshot(path=str(root/'docs/images'/name),full_page=full_page)
     captures.append(name)
   snap('mobile-home.png')
   page.locator('#enter-demo').click();page.wait_for_timeout(200);assert page.locator('#handoff-status-content').is_visible()
   assert page.locator('.mock-wheel').is_visible()
   assert '本地演示' in page.locator('#handoff-status-content').inner_text()
   snap('mobile-status.png',full_page=True)
   page.locator('.dock [data-route=gauge]').click();page.wait_for_timeout(1500)
   assert page.locator('#gauge-face').is_visible() and '正在准备' not in page.locator('#gauge-face').inner_text()
   initial=page.locator('#gauge-face').inner_text();page.wait_for_timeout(2300)
   snap('mobile-gauge.png')
   after=page.locator('#gauge-face').inner_text(); assert initial!=after,(initial,after)
   page.locator('.dock [data-route=settings]').click();page.locator('#gauge-style').select_option('classic');page.locator('.dock [data-route=gauge]').click();page.wait_for_timeout(800)
   assert page.locator('#gauge-face').is_visible()
   page.locator('#gauge-face.dash-classic').wait_for(timeout=3000)
   snap('mobile-gauge-classic.png')
   page.locator('.dock [data-route=settings]').click();page.locator('#gauge-style').select_option('hud');page.locator('.dock [data-route=gauge]').click();page.wait_for_timeout(800)
   assert page.locator('#gauge-face').is_visible()
   page.locator('#gauge-face.dash-hud').wait_for(timeout=3000)
   snap('mobile-gauge-hud.png')
   # HUD can suppress nav. Navigate through visible HUD exit control if necessary.
   if not page.locator('.dock [data-route=settings]').is_visible():
    page.locator('#gauge-face button').first.click(timeout=5000)
   page.locator('.dock [data-route=settings]').click(force=True,timeout=5000)
   snap('mobile-settings.png')
   page.locator('#view-theme').select_option('dark');assert page.locator('body').get_attribute('data-theme')=='dark'
   page.locator('#pressure-unit').select_option('1');assert page.locator('#pressure-unit').input_value()=='1'
   page.locator('#tone-toggle').click();assert page.locator('#tone-toggle').get_attribute('aria-checked')=='true'
   snap('mobile-settings-dark.png')
   page.locator('#tone-toggle').click();assert page.locator('#tone-toggle').get_attribute('aria-checked')=='false'
   page.locator('#view-theme').select_option('light')
   page.locator('[data-route=ambient-light]').click();assert page.locator('#lamp-canvas').is_visible()
   page.locator('#light-color').fill('#ff8844');assert page.locator('#light-color').input_value()=='#ff8844'
   page.locator('#light-bright').focus();page.locator('#light-bright').press('End');assert page.locator('#light-bright').input_value()=='100'
   snap('mobile-ambient.png')
   page.locator('.dock [data-route=me]').click();snap('mobile-me.png')
   page.locator('#help-open').click();assert page.locator('#sheet').is_visible();snap('mobile-help.png')
   page.locator('#sheet-done').click()
   page.locator('#link-action').click();assert page.locator('#connect-pane').is_visible()
   print('width',width,'errors',errors,'requests',requests,flush=True)
   result.append({'width':width,'height':height,'passed':not errors and not requests,'errors':errors,'external_requests':requests,'gauge_updated':initial!=after,'screenshots':captures,'display_settings':True,'ambient_preview':True,'simulated_tone_toggle':True})
   ctx.close()
  b.close()
finally:
 server.terminate();server.wait(timeout=5)
 print(json.dumps(result,ensure_ascii=False),flush=True)
(root/'browser-qa.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
assert len(result)==3 and all(r['passed'] for r in result),result
assert len(result[0]['screenshots'])==10,result[0]
