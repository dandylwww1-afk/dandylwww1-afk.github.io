[Countdown.to.2027.html](https://github.com/user-attachments/files/37039205/Countdown.to.2027.html)

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Countdown to 2027</title>
<meta name="claude:search" content="A New Year countdown to 2027 with a live timer in days, hours, minutes and seconds. Click or tap the night sky to launch fireworks, and press a button for a random King James Bible verse.">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=EB+Garamond:ital@0;1&display=swap" rel="stylesheet">
<style>
:root{color-scheme:dark;--sky:#0c1445;--low:#3a1f5c;--gold:#ffcf66;--text:#f6f1ff;--soft:#b9b3e0;box-sizing:border-box;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
*{box-sizing:inherit;margin:0;padding:0}
html,body{height:100%}
body{background:radial-gradient(ellipse at 50% 115%,#ff6f91aa,transparent 55%),linear-gradient(#050826,var(--sky) 45%,var(--low));background-color:var(--sky);color:var(--text);font-family:"EB Garamond",Georgia,serif;text-align:center;user-select:none;cursor:crosshair}
canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
main{position:relative;min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:1.6rem;padding:1.5rem 1rem}
h1{font-size:clamp(1.9rem,6vw,3.4rem);font-weight:400;text-shadow:0 0 24px #b48cff}
#clock{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(.3rem,1.5vw,1rem);width:min(100%,54rem)}
#clock div{background:#0a0d3599;border:1px solid #ffcf6655;border-radius:1rem;padding:.8rem 0;box-shadow:none}
#clock b{display:block;font:800 clamp(3.2rem,13vw,9rem)/1 "Big Shoulders Display",Impact,sans-serif;color:var(--gold);font-variant-numeric:tabular-nums;text-shadow:none}
#clock span{color:var(--soft);font-size:1.1rem}
#bar{width:min(100%,32rem);height:4px;background:#ffffff22}
#fill{height:100%;width:0;background:var(--gold)}
small{color:var(--soft);font-size:1rem}
blockquote{max-width:36rem;font-size:clamp(1.2rem,3.6vw,1.6rem);font-style:italic;line-height:1.5;min-height:7.5em;display:flex;flex-direction:column;justify-content:center}
cite{font-size:1rem;color:var(--gold);font-style:normal;margin-top:.5rem}
button{font:1.15rem "EB Garamond",Georgia,serif;background:var(--gold);color:#1b1240;border:0;border-radius:99px;padding:.75rem 1.8rem;cursor:pointer}
button{box-shadow:0 0 22px #ffcf6699}
button:hover{filter:brightness(1.12)}
button:focus-visible{outline:3px solid #fff;outline-offset:3px}
#party{position:fixed;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.5rem;padding:1rem;pointer-events:none;overflow:hidden}
#party[hidden]{display:none}
.on main{visibility:hidden}
#party h2{font:800 clamp(3.5rem,14vw,11rem)/.95 "Big Shoulders Display",Impact,sans-serif;background:linear-gradient(90deg,#ffcf66,#ff6fb5,#8ee7ff,#ffcf66) 0/200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:pop 1s cubic-bezier(.2,1.6,.4,1)}
#year{position:relative;font:800 clamp(6rem,30vw,20rem)/1 "Big Shoulders Display",Impact,sans-serif;color:#fff;text-shadow:0 0 12px #ffcf66,0 0 50px #ffb330;animation:pop 1.4s cubic-bezier(.2,1.6,.4,1)}
#year::before{content:"";position:absolute;left:50%;top:50%;width:160vmax;height:160vmax;margin:-80vmax;z-index:-1;border-radius:50%;background:repeating-conic-gradient(#ffcf6622 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(#000,transparent 55%);mask:radial-gradient(#000,transparent 55%)}
#party p{font-size:clamp(1.1rem,3.5vw,1.6rem);font-style:italic;max-width:34rem;text-shadow:0 0 10px #000}
#party button{pointer-events:auto;margin-top:1rem}
.bit{position:absolute;top:-5vh;width:9px;height:15px;animation:fall linear infinite}
@keyframes shine{to{background-position:200%}}
@keyframes pop{from{transform:scale(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fall{to{transform:translateY(112vh) rotate(720deg)}}
@media (prefers-reduced-motion:reduce){#party *,#year::before{animation:none!important}.bit{display:none}}
</style>
</head>
<body>
<canvas id="sky"></canvas>
<div id="party" hidden>
  <h2>Happy New Year</h2>
  <div id="year">2027</div>
  <p>“Behold, I make all things new.” Revelation 21:5 (KJV)</p>
  <button id="back">Back to the page</button>
</div>
<main>
  <h1 id="title">Counting down to 2027</h1>
  <div id="clock">
    <div><b id="d">0</b><span>days</span></div>
    <div><b id="h">00</b><span>hours</span></div>
    <div><b id="m">00</b><span>minutes</span></div>
    <div><b id="s">00</b><span>seconds</span></div>
  </div>
  <div id="bar"><div id="fill"></div></div>
  <small id="info"></small>
  <blockquote aria-live="polite"><p id="verse"></p><cite id="ref"></cite></blockquote>
  <button id="btn">Show another verse</button>
  <small>Click or tap the sky to launch fireworks</small>
</main>
<script>
const $=id=>document.getElementById(id);
const start=new Date(2026,0,1).getTime(), target=new Date(2027,0,1).getTime();
const pad=n=>String(n).padStart(2,'0');
let celebrating=false;

function tick(){
  const now=Date.now(), left=Math.max(0,target-now), t=Math.ceil(left/1000);
  $('d').textContent=Math.floor(t/86400);
  $('h').textContent=pad(Math.floor(t/3600)%24);
  $('m').textContent=pad(Math.floor(t/60)%60);
  $('s').textContent=pad(t%60);
  const done=Math.min(100,Math.max(0,(now-start)/(target-start)*100));
  $('fill').style.width=done+'%';
  $('info').textContent=left?`2026 is ${done.toFixed(4)}% complete. Midnight is in your local time.`:'2026 is complete.';
  if(!left&&!celebrating){
    celebrating=true;
    $('title').textContent='Happy New Year 2027!';
    celebrate();
  }
  setTimeout(tick, 1000-(Date.now()%1000)+5);
}

let show=0;
function celebrate(){
  if(show) return;
  $('party').hidden=false; document.body.classList.add('on');
  for(let i=0;i<30;i++){
    const e=document.createElement('i'); e.className='bit';
    e.style.cssText=`left:${Math.random()*100}%;background:hsl(${Math.random()*360},95%,65%);animation-duration:${3+Math.random()*4}s;animation-delay:${-Math.random()*7}s`;
    $('party').append(e);
  }
  const volley=n=>{ for(let i=0;i<n;i++) launch(Math.random()*innerWidth, innerHeight*(.08+Math.random()*.5)); };
  volley(8);
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  show=setInterval(()=>{ if(!document.hidden) volley(calm?1:2); }, calm?2000:600);
}
function stop(){
  clearInterval(show); show=0;
  $('party').hidden=true; document.body.classList.remove('on');
  document.querySelectorAll('.bit').forEach(e=>e.remove());
}
$('back').onclick=stop;

const verses=[
["For I know the thoughts that I think toward you, saith the Lord, thoughts of peace, and not of evil, to give you an expected end.","Jeremiah 29:11"],
["Behold, I will do a new thing; now it shall spring forth; shall ye not know it? I will even make a way in the wilderness, and rivers in the desert.","Isaiah 43:19"],
["Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.","2 Corinthians 5:17"],
["It is of the Lord's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.","Lamentations 3:22–23"],
["Trust in the Lord with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.","Proverbs 3:5–6"],
["I can do all things through Christ which strengtheneth me.","Philippians 4:13"],
["So teach us to number our days, that we may apply our hearts unto wisdom.","Psalm 90:12"],
["This is the day which the Lord hath made; we will rejoice and be glad in it.","Psalm 118:24"],
["Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the Lord thy God is with thee whithersoever thou goest.","Joshua 1:9"],
["For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.","John 3:16"],
["Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.","Romans 15:13"],
["The Lord bless thee, and keep thee.","Numbers 6:24"]
];
let last=-1;
function pick(){
  let i;
  do i=Math.floor(Math.random()*verses.length); while(i===last);
  last=i;
  $('verse').textContent='“'+verses[i][0]+'”';
  $('ref').textContent=verses[i][1]+' (KJV)';
}
$('btn').onclick=pick;

const c=$('sky'), x=c.getContext('2d');
let rockets=[], sparks=[], stars=[];
let town=[];
const back=document.createElement('canvas');
back.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';
c.before(back);
function size(){
  c.width=innerWidth; c.height=innerHeight;
  stars=Array.from({length:80},()=>[Math.random()*innerWidth,Math.random()*innerHeight,Math.random()*1.4,Math.random()*6]);
  town=[];
  for(let bx=0;bx<innerWidth;){
    const w=28+Math.random()*48, h=30+Math.random()*innerHeight*.13, lit=[];
    for(let wy=8;wy<h-6;wy+=12) for(let wx=6;wx<w-8;wx+=11) if(Math.random()<.25) lit.push([wx,wy]);
    town.push({x:bx,w,h,lit}); bx+=w+2;
  }
  paintScenery();
}
function paintScenery(){
  back.width=innerWidth; back.height=innerHeight;
  const g=back.getContext('2d');
  g.fillStyle='#fff9';
  for(const s of stars) g.fillRect(s[0],s[1],s[2],s[2]);
  for(const t of town){
    g.fillStyle='#070920'; g.fillRect(t.x,innerHeight-t.h,t.w,t.h);
    g.fillStyle='#a98a4c';
    for(const [wx,wy] of t.lit) g.fillRect(t.x+wx,innerHeight-t.h+wy,4,5);
  }
}
addEventListener('resize',size); size();

function auto(){
  if(!document.hidden) launch(innerWidth*(.08+Math.random()*.84), innerHeight*(.08+Math.random()*.42));
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(auto, calm?5000:1100+Math.random()*1200);
}
function launch(tx,ty){
  if(rockets.length>8) return;
  const sx=tx+(Math.random()-.5)*120;
  rockets.push({x:sx,y:innerHeight,sx,sy:innerHeight,tx,ty,p:0,hue:Math.random()*360});
}
function explode(r){
  if(sparks.length>500) return;
  const type=Math.floor(Math.random()*4), n=type===2?36:60;
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2;
    let vx,vy,hue=r.hue+Math.random()*30, fade=.013, g=.06;
    if(type===1){ vx=16*Math.sin(a)**3*.28; vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*.28; g=.025; }
    else if(type===2){ vx=Math.cos(a)*5; vy=Math.sin(a)*5; if(i%2){vx*=.5;vy*=.5;hue+=150;} }
    else{
      const q=Math.random()*Math.PI*2, v=Math.sqrt(Math.random())*7;
      vx=Math.cos(q)*v; vy=Math.sin(q)*v;
      if(type===3){ hue=42; fade=.007; g=.045; }
    }
    sparks.push({x:r.tx,y:r.ty,vx,vy,hue,fade,g,life:1});
  }
}
addEventListener('pointerdown',e=>{
  if(e.button===0&&!e.target.closest('button')) launch(e.clientX,e.clientY);
});

let prev=performance.now();
function frame(now){
  const k=Math.min(3,(now-prev)/16.67); prev=now;
  x.globalAlpha=1; x.globalCompositeOperation='destination-out';
  x.fillStyle=`rgba(0,0,0,${Math.min(1,.28*k)})`; x.fillRect(0,0,innerWidth,innerHeight);
  x.globalCompositeOperation='source-over';
  x.lineCap='round';
  rockets=rockets.filter(r=>{
    const ox=r.x, oy=r.y;
    r.p=Math.min(1,r.p+.022*k);
    const q=1-(1-r.p)**2;
    r.x=r.sx+(r.tx-r.sx)*q; r.y=r.sy+(r.ty-r.sy)*q;
    x.globalAlpha=1; x.strokeStyle=`hsl(${r.hue},100%,80%)`; x.lineWidth=3;
    x.beginPath(); x.moveTo(ox,oy+8); x.lineTo(r.x,r.y); x.stroke();
    if(r.p<1) return true;
    explode(r); return false;
  });
  sparks=sparks.filter(p=>{
    p.vx*=.97**k; p.vy=p.vy*.97**k+p.g*k; p.x+=p.vx*k; p.y+=p.vy*k; p.life-=p.fade*k;
    if(p.life<=0) return false;
    x.globalAlpha=p.life; x.strokeStyle=`hsl(${p.hue},100%,68%)`; x.lineWidth=2.5;
    x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(p.x-p.vx*3,p.y-p.vy*3); x.stroke();
    return true;
  });
  requestAnimationFrame(frame);
}
pick(); tick(); auto(); requestAnimationFrame(frame);
</script>
</body>
</html>
