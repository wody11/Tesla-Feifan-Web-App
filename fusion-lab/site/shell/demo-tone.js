"use strict";
(() => {
  // Synthetic, local demonstration audio. Never subscribed to module/vehicle data.
  const key="tsl.fusion.demo.blind-chime";
  let enabled=true, audio=null, generation=0;
  try{enabled=localStorage.getItem(key)!=="off";}catch(_){}
  const active=new Set();
  function stop(){
    generation++;
    for(const n of active){try{n.stop();}catch(_){}try{n.disconnect();}catch(_){}}
    active.clear();
    const ctx=audio;
    audio=null;
    if(ctx&&ctx.state!=="closed"){try{void ctx.close().catch(()=>{});}catch(_){}}
  }
  function set(value){
    enabled=!!value;
    try{localStorage.setItem(key,enabled?"on":"off");}catch(_){}
    if(!enabled)stop();
  }
  function arm(){
    if(!enabled||window.TSLFusionMode!=="demo"||document.hidden)return;
    const C=window.AudioContext||window.webkitAudioContext;
    if(!C)return;
    try{
      if(!audio||audio.state==="closed")audio=new C();
      if(audio.state!=="running")void audio.resume().catch(()=>{});
    }catch(_){}
  }
  function cue(){
    if(!enabled||window.TSLFusionMode!=="demo"||document.hidden||!audio||audio.state!=="running")return;
    const ctx=audio, stamp=generation;
    for(const delay of [0.008,0.118]){
      if(stamp!==generation)break;
      try{
        const o=ctx.createOscillator(), amp=ctx.createGain(), t=ctx.currentTime+delay;
        o.type="triangle";o.frequency.value=1160;
        // Two short, softly rounded pulses generated locally; no audio files or calls.
        amp.gain.setValueAtTime(0,t);
        amp.gain.linearRampToValueAtTime(.16,t+.009);
        amp.gain.linearRampToValueAtTime(0,t+.082);
        o.connect(amp);amp.connect(ctx.destination);active.add(o);
        o.addEventListener("ended",()=>{active.delete(o);o.disconnect();amp.disconnect();},{once:true});
        o.start(t);o.stop(t+.09);
      }catch(_){}
    }
  }
  window.addEventListener("pagehide",stop);
  window.TSLFusionDemoTone=Object.freeze({enabled:()=>enabled,set,arm,cue,stop});
})();

