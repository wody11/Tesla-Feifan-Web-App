"use strict";
(() => {
  const host=document.getElementById("gauge-block"), dash=document.getElementById("gauge-face");
  const extras=document.getElementById("gauge-side"), empty="--";
  const el=(tag,text,css)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(css)n.className=css;return n;};
  const add=(n,...a)=>{n.append(...a);return n;};
  const control=(text,fn,cls="chip")=>{const b=el("button",text,cls);b.type="button";if(fn)b.onclick=fn;return b;};
  const ui=(title,value)=>add(el("div",null,"dash-stat"),el("small",title),el("strong",value??empty));
  const grouped=(cls,...nodes)=>add(el("div",null,cls),...nodes);
  const num=(v)=>{const z=parseFloat(v);return Number.isFinite(z)?z:null;};
  const signed=(v)=>v==null?empty:(v>0?"+":"")+v.toFixed(1)+" kW";
  const fmt=(v,fmt)=>v==null?empty:String(v)+fmt;
  const units=["psi","bar","kPa"];
  const tone=window.TSLFusionDemoTone, replay=window.TSLFusionGaugeTrace;
  let epoch=null, demoStyle="advanced", demoExit=null, lastAlert="";

  let tire=0, group=0, selected="advanced", current=null, isDemo=false, onHudExit=null, mock=null, history=null;
  const resetHistory=()=>({min:0,max:0,front:0,rear:0,highestSpeed:null,distance:null,charge:null,start:Date.now(),minimumTire:null,highestBrake:null});
  function collect(x){
    if(!history)history=resetHistory();
    if(x.distance!=null&&history.distance==null)history.distance=num(x.distance);
    if(x.percent!=null&&history.charge==null)history.charge=num(x.percent);
    if(x.speed!=null&&x.unit)history.highestSpeed=Math.max(history.highestSpeed??0,x.speed);
    if(x.power!=null){history.powerAvailable=true;history.max=Math.max(history.max,x.power);history.min=Math.min(history.min,x.power);history.front=Math.max(history.front,x.front);history.rear=Math.max(history.rear,x.rear);}
    const brakes=(x.brakes||[]).filter(Number.isFinite);
    if(brakes.length)history.highestBrake=Math.max(history.highestBrake??-Infinity,...brakes);
  }
  function vLook(){
    const t=new Date();
    return String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0");
  }
  function applyState(x,style,demo,exit){
    current=x||null;selected=["classic","hud"].includes(style)?style:"advanced";isDemo=!!demo;onHudExit=exit||null;render();
  }
  function settingsBar(x){
    const mode=el("b",selected==="classic"?"经典":"进阶","dash-pill");
    const keep=x.keep===true?el("b","常亮","dash-pill dash-keep"):null;
    const lampPaths=[
      "M9 7c-2 0-4 2-4 5s2 5 4 5V7ZM15 7c2 0 4 2 4 5s-2 5-4 5V7ZM2 8h1M2 12h1M2 16h1m18-8h1m-1 4h1m-1 4h1",
      "M13 5c-3 0-5 3-5 7s2 7 5 7h4V5h-4ZM2 9l4-2m-4 6 4-2m-4 6 4-2",
      "M13 5c-3 0-5 3-5 7s2 7 5 7h4V5h-4ZM1 8h5m-5 4h5m-5 4h5",
      "M13 5c-3 0-5 3-5 7s2 7 5 7h4V5h-4ZM1 8h5m-5 4h5m-5 4h5M3 6c3 3-2 5 0 9l1 3",
      "M11 5c3 0 5 3 5 7s-2 7-5 7H7V5h4Zm12 3h-5m5 4h-5m5 4h-5m3-10c-3 3 2 5 0 9l-1 3"
    ];
    const icons=lampPaths.map((d,i)=>{
      const n=el("span",null,"dash-light"),ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");
      svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");path.setAttribute("d",d);svg.append(path);n.append(svg);
      n.dataset.on=String(x.light!=null&&(x.light&(1<<i))!==0);return n;
    });
    const badges=grouped("dash-badges",...icons);if(x.ap)badges.append(el("b","AP","dash-pill dash-ap"));
    return grouped("dash-top",badges,grouped("dash-badges",...(keep?[keep]:[]),mode,el("span",x.clock||vLook())));
  }
  function bar(value,span,angle){
    const ns="http://www.w3.org/2000/svg";
    const svg=document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 320 10");svg.setAttribute("class",span?"dash-kpi-line":"dash-power-fill");
    svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");
    function box(start,width,cls){const item=document.createElementNS(ns,"rect");item.setAttribute("x",start);item.setAttribute("y",0);item.setAttribute("width",width);item.setAttribute("height",10);item.setAttribute("rx",5);item.setAttribute("class",cls);svg.append(item);}
    box(0,320,"dash-track");
    if(value==null)return svg;
    if(span){box(0,Math.max(0,Math.min(320,3.2*value)),angle?"dash-lime":"dash-output");return svg;}
    const w=Math.min(160,Math.abs(value)*160/(value>0?160:65));
    box(value>=0?160:160-w,w,value>=0?"dash-output":"dash-lime");return svg;
  }
  function render(){
    if(!current){
      delete host.dataset.mode;document.body.classList.remove("dash-hud-active");
      dash.className="dash-face dash-waiting";dash.replaceChildren(el("p","正在等待仪表盘即时数据…"));
      extras.hidden=true;return;
    }
    const x=current,hud=selected==="hud";host.dataset.mode=hud?"hud":"active";
    document.body.classList.toggle("dash-hud-active",hud&&!(host.closest("[hidden]")));
    const gear=grouped("dash-gear",...["P","R","N","D"].map(k=>{const n=el("span",k);n.dataset.active=String(k===x.gear);return n;}));
    const limit=x.limit?el("span",x.limit,"dash-limit"):null;
    const speed=grouped("dash-speed",el("strong",x.speed??empty),el("small",x.unit??""));
    const arrow=(left)=>{
      const on=left?x.left:x.right;
      return el("span",left?"←":"→",on?"lit":"");
    };
    const arrows=grouped("dash-arrows",arrow(true),arrow(false));
    const edges=()=>{
      const e=[];
      if(isDemo){
        for(const [which,on,danger] of [["left",x.left,x.alertLeft],["right",x.right,x.alertRight]]){
          if(!on&&!danger)continue;
          const n=el("i",null,"dash-edge "+which+(danger&&selected!=="classic"?" danger":""));
          n.setAttribute("aria-hidden","true");e.push(n);
        }
      }
      return e;
    };
    dash.className="dash-face"+(hud?" dash-hud":selected==="classic"?" dash-classic":"");
    delete dash.dataset.alert;
    if(hud){
      const badges=grouped("dash-hud-badges");if(x.ap)badges.append(el("b","AP","dash-pill dash-ap"));if(limit)badges.append(limit);
      const quit=control("轻点界面退出 HUD",()=>onHudExit?.(),"dash-hud-exit");
      const pane=grouped("dash-hud-flip",badges,speed,gear,quit);
      dash.replaceChildren(arrows,pane,...edges());dash.onclick=e=>{if(e.target!==quit)onHudExit?.();};extras.hidden=true;return;
    }
    dash.onclick=null;
    const telemetry=grouped("dash-reading",arrows,speed);
    if(limit)telemetry.append(limit);
    if(isDemo?x.over:(x.limit&&x.speed>x.limit&&!x.miles))telemetry.dataset.over="true";
    const pwr=x.power;
    const motor=x.front==null?empty:x.front+" / "+x.rear+" kW";
    const temp=x.outside==null?empty:x.outside.replace(/℃/,"")+" / "+(x.inside??"");
    const meters=grouped("dash-kpis",add(ui("剩余 电量 / 续航",[x.percent,x.range].filter(Boolean).join(" · ")||empty),bar(num(x.percent),true,true)),add(ui("电门踏板",fmt(x.pedal,"%")),bar(x.pedal,true,false)),ui("电机功率 前 / 后",motor),ui("车外 / 车内温度",temp));
    const meter=bar(pwr,false,false);
    const hasPower=pwr!=null||isDemo;
    const power=grouped("dash-power",...(selected==="classic"?[]:[grouped("dash-power-caption",el("span","-65"),el("b",pwr==null?empty:(pwr>=0?"净输出 ":"动能回收 ")+signed(pwr),pwr<0?"regen":null),el("span","+160"))]),...(hasPower?[meter]:[]));
    dash.replaceChildren(settingsBar(x),telemetry,grouped("dash-bottom",gear,power,meters),...edges());renderSide(x);
  }
  function pressure(v,index=tire){
    if(v==null)return empty;
    return index===0?(v*14.5037738).toFixed(1):index===1?v.toFixed(2):(v*100).toFixed(0);
  }
  function renderSide(x){
    extras.hidden=false;
    const bar=grouped("dash-side-top",grouped("dash-badges",el("span","四轮胎压 ·"),el("b",units[tire],"dash-blue")),control("点击切单位",()=>{tire=(tire+1)%3;renderSide(x);},"dash-side-btn"));
    const tires=grouped("dash-tire-grid",...["左前","右前","左后","右后"].map((v,i)=>add(ui(v,pressure(x.pressure?.[i])),el("small",(x.brakes?.[i]==null?"":fmt(x.brakes[i],"℃"))?"刹车 "+fmt(x.brakes[i],"℃"):""))));
    const tabs=grouped("dash-side-tabs",...["车辆","行程","峰值"].map((v,i)=>{const b=control(v,()=>{group=i;renderSide(x);},"chip");b.setAttribute("aria-pressed",String(group===i));return b;}));
    const hist=history||resetHistory();const elapsed=Math.max(0,Math.floor((Date.now()-hist.start)/1000));const odo=num(x.distance),soc=num(x.percent);
    if(group>0){
      if(group===2)tabs.append(control("0–100",null,"chip"));
      tabs.append(control("清零",()=>{history=resetHistory();collect(x);renderSide(x);},"chip"));
    }
    const psi=(x.pressure??[]).filter(Number.isFinite);
    const split=psi.length===4?pressure(Math.max(...psi)-Math.min(...psi),tire)+" "+units[tire]:empty;
    const values=group===0?[["电池温度",x.batTemp],["电芯均压",x.cell],["海拔高度",x.alt],["鼓风机",fmt(x.blower," RPM")],["空调功率",fmt(x.ac,"W")],["总里程",x.distance]]:
      group===1?[["本次里程",odo!=null&&hist.distance!=null?Math.max(0,odo-hist.distance).toFixed(1)+" km":empty],["行驶时间",String(Math.floor(elapsed/60)).padStart(2,"0")+":"+String(elapsed%60).padStart(2,"0")],["平均车速",empty],["最高车速",fmt(hist.highestSpeed,x.unit?" "+x.unit:"")],["估算电耗",isDemo?"144 Wh/km":empty],["电量变化",soc!=null&&hist.charge!=null?fmt(soc-hist.charge,"%"):empty]]:
      [["最大输出",hist.powerAvailable?hist.max.toFixed(1)+" kW":empty],["最大回充",hist.powerAvailable?Math.abs(hist.min).toFixed(1)+" kW":empty],["前 / 后峰值",hist.powerAvailable?hist.front+" / "+hist.rear+" kW":empty],["0–100 成绩",empty],["最高刹车温",fmt(hist.highestBrake,"℃")],["四轮压差",split]];
    extras.replaceChildren(add(el("article",null,"card"),bar,tires),add(el("article",null,"card"),tabs,grouped("dash-data-grid",...values.map(v=>ui(...v)))));
  }
  function demoFrame(row){
    const [,speed,front,rear,pedal,lt,rt,al,ar,over,power]=row;
    const distance=row[0]<2500?123457:row[0]<8000?123458:row[0]<12000?123459:123460;
    return {speed,front,rear,pedal,distance:distance+" km",clock:vLook(),power,
      unit:"km/h",gear:"D",percent:"76%",limit:60,ap:true,left:!!lt,right:!!rt,alertLeft:!!al,alertRight:!!ar,over:!!over,range:"419 km",light:3,
      outside:"23℃",inside:"22 ℃",keep:true,pressure:[2.90,2.9251,2.875,2.90],brakes:[35,35,35,35],
      batTemp:"28.0℃",cell:"3.780V",alt:"45m",blower:300,ac:1500};
  }
  const cycle=replay.at(-1)[0]+650;
  function step(){
    const elapsed=(performance.now()-epoch)%cycle;
    const next=replay.findIndex(x=>x[0]>elapsed);
    const point=next===0?null:replay[next<0?replay.length-1:next-1];
    const x=point?demoFrame(point):null;
    if(x)collect(x);
    applyState(x,demoStyle,true,demoExit);
    const alert=!x||demoStyle==="classic"?"":(x.left&&x.alertLeft?"L":"")+(x.right&&x.alertRight?"R":"");
    if(alert&&alert!==lastAlert)tone.cue();
    lastAlert=alert;
    const wake=next<0?cycle:replay[next][0];
    mock=setTimeout(step,Math.max(20,wake-elapsed+8));
  }
  function startDemo(style,exit){
    stopDemo();
    if(epoch==null){epoch=performance.now();history=resetHistory();group=0;}
    demoStyle=style;demoExit=exit;
    if(style!=="classic")tone.arm();
    step();
  }
  function setDemoStyle(style){
    demoStyle=style;
    if(current)applyState(current,style,true,demoExit);
  }
  function stopDemo(){
    if(mock!=null)clearTimeout(mock);mock=null;lastAlert="";tone.stop();
    document.body.classList.remove("dash-hud-active");
  }
  window.TSLFusionGauge=Object.freeze({startDemo,setDemoStyle,stopDemo,selectPressureUnit:x=>{tire=Number(x)||0;},reset:()=>{epoch=null;history=null;group=0;stopDemo();}});
})();

