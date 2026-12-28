
"use strict";
(()=>{
 const $=id=>document.getElementById(id), gauge=window.TSLFusionGauge, tone=window.TSLFusionDemoTone;
 let demo=false,route="status",style="advanced";
 const titles={status:"TSL 控制台（演示）",gauge:"仪表（模拟）",settings:"显示设置",me:"我的", "ambient-light":"氛围灯预览"};
 tone.set(false);window.TSLFusionMode="idle";
 function show(name){
  if(!Object.hasOwn(titles,name))return;route=name;
  document.querySelectorAll("section[data-view]").forEach(el=>el.hidden=el.dataset.view!==name);
  document.querySelectorAll(".dock button").forEach(b=>b.dataset.route===name?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  $("title").textContent=titles[name];$("connect-pane").hidden=demo;$("handoff-status-content").hidden=!demo;
  $("gauge-guard").hidden=demo;$("gauge-block").hidden=!demo;
  if(name==="gauge"&&demo){gauge.startDemo(style,()=>{style="advanced";$("gauge-style").value=style;gauge.setDemoStyle(style);});}
  else gauge.stopDemo();
  if(name==="ambient-light")drawLamps();
 }
 function connectDemo(on){
  demo=on;window.TSLFusionMode=on?"demo":"idle";
  if(!on)gauge.reset();
  document.body.dataset.demo=String(on);
  $("link-label").textContent=on?"退出演示":"演示";$("link-dot").dataset.kind=on?"good":"";
  show("status");
 }
 document.querySelectorAll("[data-route]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.route)));
 $("enter-demo").addEventListener("click",()=>connectDemo(true));$("link-action").addEventListener("click",()=>connectDemo(!demo));
 $("gauge-style").addEventListener("change",e=>{style=e.target.value;if(route==="gauge"&&demo)gauge.setDemoStyle(style);});
 $("pressure-unit").addEventListener("change",e=>gauge.selectPressureUnit(Number(e.target.value)||0));
 $("view-theme").addEventListener("change",e=>document.body.dataset.theme=e.target.value);
 $("tone-toggle").addEventListener("click",()=>{const on=!tone.enabled();tone.set(on);$("tone-toggle").setAttribute("aria-checked",String(on));if(on)tone.arm();});
 function drawLamps(){const c=$("lamp-canvas").getContext("2d");c.fillStyle="#111827";c.fillRect(0,0,320,150);c.globalAlpha=Number($("light-bright").value)/100;c.fillStyle=$("light-color").value;for(const [x,y,w,h] of [[35,22,115,7],[170,22,115,7],[24,54,8,36],[288,54,8,36],[24,103,8,35],[288,103,8,35]])c.fillRect(x,y,w,h);c.globalAlpha=1;c.fillStyle="#9ca3af";c.font="13px sans-serif";c.fillText("网页模拟 · 六分区",100,80);}
 ["light-color","light-bright"].forEach(id=>$(id).addEventListener("input",drawLamps));
 ["left-action","help-open"].forEach(id=>$(id).addEventListener("click",()=>$("sheet").showModal()));$("sheet-done").addEventListener("click",()=>$("sheet").close());
 window.addEventListener("pagehide",()=>gauge.reset());show("status");
})();
