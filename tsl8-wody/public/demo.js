"use strict";
// Standalone and deterministic UI model; no browser hardware/API/network access.
const state={connected:false,appearance:"system"};
const $=s=>document.querySelector(s);
const byId=s=>document.getElementById(s);
function selectTab(tab){
  if(!["status","ble","settings","me"].includes(tab))return false;
  document.querySelectorAll("[data-panel]").forEach(el=>el.hidden=el.dataset.panel!==tab);
  document.querySelectorAll("[data-tab]").forEach(el=>el.setAttribute("aria-selected",String(el.dataset.tab===tab)));
  return true;
}
function render(){
  byId("connection-label").textContent=state.connected?"已连接模拟模块 · 仅模拟数据":"未连接 · 仅模拟数据";
  byId("demo-model").textContent=state.connected?"TSL8（样例）":"—";
  byId("demo-version").textContent=state.connected?"DEMO 1.0":"—";
  byId("demo-state").textContent=state.connected?"模拟在线":"离线";
  byId("ble-result").textContent=state.connected?"模拟连接成功，不是实物模块。":"等待模拟连接。";
  byId("simulate-connect").disabled=state.connected;
  byId("simulate-disconnect").disabled=!state.connected;
}
function appearance(value){
  if(!["system","light","dark"].includes(value))value="system";
  state.appearance=value;
  document.documentElement.dataset.appearance=value;
  byId("appearance").value=value;
  try{localStorage.setItem("tsl8-dev-demo-appearance",value);}catch{}
}
document.querySelectorAll("[data-tab]").forEach(el=>el.addEventListener("click",()=>selectTab(el.dataset.tab)));
byId("simulate-connect").addEventListener("click",()=>{state.connected=true;render();});
byId("simulate-disconnect").addEventListener("click",()=>{state.connected=false;render();});
byId("show-gauge").addEventListener("click",()=>{byId("gauge").hidden=!byId("gauge").hidden;});
byId("appearance").addEventListener("change",e=>appearance(e.target.value));
byId("reset-view").addEventListener("click",()=>appearance("system"));
try{appearance(localStorage.getItem("tsl8-dev-demo-appearance"));}catch{appearance("system");}
render();