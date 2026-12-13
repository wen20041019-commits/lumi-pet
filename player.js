"use strict";
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const statusLine = document.querySelector("#status");
const pause = document.querySelector("#pause");
const sprite = new Image();
const names = ["待机","向右跑","向左跑","挥手","跳跃","沮丧","等待","思考","检查","环视","跟随"];
const captions = [
  "微笑着眨眨眼，安静地陪你写代码。",
  "笑着迈开步子，卷发一路飘向左边。",
  "转身向左跑，小翅膀跟着步子轻轻晃动。",
  "张嘴一笑，举起小手跟你打招呼。",
  "先蹲下，再张开双臂跳起来，庆祝测试通过。",
  "遇到报错时低下头、闭上眼，再慢慢抬起头。",
  "把双手合在胸前，歪着头等你拿主意。",
  "手指抵着下巴，垂眼沉思，像在琢磨下一行代码。",
  "侧着头眯起眼，像在仔细核对刚改过的代码。",
  "从正上方开始，顺时针看向 16 个方向。",
  "移动鼠标或轻触四周，看看她的视线跟到哪里。"
];
const rhythm = (n, ms, last) => [...Array(n-1).fill(ms), last];
const run = rhythm(8,120,220);
const durations = [[280,110,110,140,140,320],run,run,rhythm(4,140,280),
  rhythm(5,140,280),rhythm(8,140,240),rhythm(6,150,260),rhythm(6,120,220),
  rhythm(6,150,280),Array(16).fill(160)];
let mode=0, frame=0, timer, paused=false, once=false;
function paint(){
  const row = mode<9 ? mode : 9+Math.floor(frame/8);
  ctx.clearRect(0,0,192,208);
  ctx.drawImage(sprite,192*(frame%8),208*row,192,208,0,0,192,208);
}
function play(){
  clearTimeout(timer);
  paint();
  if(paused || mode===10) return;
  const times=durations[mode];
  timer=setTimeout(()=>{
    frame=(frame+1)%times.length;
    if(once && frame===0) choose(0);
    else play();
  }, times[frame]);
}
function choose(index, single=false){
  mode=index; frame=0; once=single; paused=false;
  pause.textContent="暂停";
  statusLine.textContent=names[index]+" · "+captions[index];
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===mode)));
  play();
}
const buttons=names.map((name,i)=>{
  const button=document.createElement("button");
  button.textContent=name;
  button.disabled=true;
  button.onclick=()=>choose(i);
  document.querySelector("nav").append(button);
  return button;
});
pause.disabled=true;
sprite.onload=()=>{
  buttons.forEach(b=>b.disabled=false);
  pause.disabled=false;
  pause.onclick=()=>{
    paused=!paused;
    pause.textContent=paused?"继续":"暂停";
    play();
  };
  canvas.onclick=()=>{if(mode!==10) choose(4,true)};
  function follow(e){
    if(mode!==10 || paused) return;
    const box=canvas.getBoundingClientRect();
    const dx=e.clientX-box.left-box.width/2, dy=e.clientY-box.top-box.height/2;
    if(Math.hypot(dx,dy)<6) return;
    frame=(Math.round(Math.atan2(dx,-dy)*8/Math.PI)+16)%16;
    paint();
  }
  window.addEventListener("pointermove",follow);
  window.addEventListener("pointerdown",follow);
  choose(0);
};
sprite.onerror=()=>statusLine.textContent="请先完整解压，并确认 assets/Lumi.png 存在。";
sprite.src="assets/Lumi.png";
