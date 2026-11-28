/* ========== 絵（あらかじめ小さなキャンバスに描いておく） ========== */
const SPR={};
function rngFrom(a,b,c){let h=(a*374761393+b*668265263+(c||0)*2147483647)>>>0;return()=>{h^=h<<13;h>>>=0;h^=h>>17;h^=h<<5;h>>>=0;return h/4294967296}}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}
const OUT="#0a0910";
function body(c,r,col,path){const g=c.createRadialGradient(-r*.35,-r*.45,r*.1,0,0,r*1.3);g.addColorStop(0,shade(col,.35));g.addColorStop(.55,col);g.addColorStop(1,shade(col,-.45));
 c.lineJoin="round";c.lineWidth=Math.max(2.5,r*.16);c.strokeStyle=OUT;path();c.stroke();c.fillStyle=g;path();c.fill()}
function eyes(c,r,y,col,gap){c.save();c.shadowColor=col;c.shadowBlur=r*.5;c.fillStyle=col;const s=Math.max(1.8,r*.13);c.beginPath();c.ellipse(-r*(gap||.32),y,s,s*1.2,0,0,7);c.ellipse(r*(gap||.32),y,s,s*1.2,0,0,7);c.fill();c.restore()}
function drawShape(c,T,r,f){const col=T.col,boss=T.boss,elite=T.elite,ec=boss||elite?"#ff3048":T.shape==="ghost"?"#1d2140":"#ffe36b";
 switch(T.shape){
 case"bat":{const w=f?-.25:.55;body(c,r,col,()=>{c.beginPath();c.moveTo(0,-r*.2);c.quadraticCurveTo(-r*1.3,-r*(1+w),-r*2,r*(.1-w*.2));c.quadraticCurveTo(-r*1.6,r*.15,-r*1.35,r*.45);c.quadraticCurveTo(-r*1.05,r*.2,-r*.8,r*.55);c.quadraticCurveTo(-r*.5,r*.25,0,r*.55);
  c.quadraticCurveTo(r*.5,r*.25,r*.8,r*.55);c.quadraticCurveTo(r*1.05,r*.2,r*1.35,r*.45);c.quadraticCurveTo(r*1.6,r*.15,r*2,r*(.1-w*.2));c.quadraticCurveTo(r*1.3,-r*(1+w),0,-r*.2);c.closePath()});
  body(c,r*.7,shade(col,-.1),()=>{c.beginPath();c.moveTo(-r*.45,-r*.35);c.lineTo(-r*.55,-r*1.05);c.lineTo(-r*.15,-r*.6);c.lineTo(r*.15,-r*.6);c.lineTo(r*.55,-r*1.05);c.lineTo(r*.45,-r*.35);c.arc(0,-r*.05,r*.62,-.2,Math.PI+.2);c.closePath()});
  eyes(c,r,-r*.15,ec,.25);if(boss){c.fillStyle="#ffd36b";c.beginPath();c.moveTo(-r*.4,-r*.95);c.lineTo(-r*.25,-r*1.35);c.lineTo(0,-r*1.05);c.lineTo(r*.25,-r*1.35);c.lineTo(r*.4,-r*.95);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke()}break}
 case"slime":{const sq=f?1.06:.95;body(c,r,col,()=>{c.beginPath();c.moveTo(-r*sq,r*.6);c.bezierCurveTo(-r*1.15*sq,-r*.2,-r*.55,-r*1.05/sq,0,-r*1.05/sq);c.bezierCurveTo(r*.55,-r*1.05/sq,r*1.15*sq,-r*.2,r*sq,r*.6);c.quadraticCurveTo(0,r*.85,-r*sq,r*.6);c.closePath()});
  c.fillStyle="#ffffff55";c.beginPath();c.ellipse(-r*.38,-r*.5,r*.22,r*.13,-.6,0,7);c.fill();eyes(c,r,0,ec==="#ffe36b"?"#10240f":ec,.3);
  if(T.n.includes("苔")){c.fillStyle=shade(col,-.35);for(let i=0;i<4;i++){c.beginPath();c.arc(-r*.5+i*r*.33,-r*.75+((i%2)*r*.12),r*.12,0,7);c.fill()}}break}
 case"ghost":{const k=f?1:-1;c.globalAlpha=T.n.includes("金")?1:.92;body(c,r,col,()=>{c.beginPath();c.arc(0,-r*.15,r,Math.PI,0);c.lineTo(r,r*.7);for(let i=0;i<4;i++){const x=r-(i+1)*r/2;c.quadraticCurveTo(x+r/4,r*(i%2?.55:1.05)+k*r*.1,x,r*.75)}c.closePath()});
  c.globalAlpha=1;c.fillStyle=boss?"#1f4a36":"#1d2140";c.beginPath();c.ellipse(-r*.33,-r*.2,r*.17,r*.24,0,0,7);c.ellipse(r*.33,-r*.2,r*.17,r*.24,0,0,7);c.fill();
  c.beginPath();c.ellipse(0,r*.2,r*.14,r*(f?.18:.1),0,0,7);c.fill();if(boss){eyes(c,r,-r*.2,"#7dffb2",.33)}break}
 case"archer":{body(c,r,col,()=>{c.beginPath();c.moveTo(0,-r*1.25);c.quadraticCurveTo(r*.75,-r*.6,r*.95,r*.9);c.quadraticCurveTo(0,r*1.1,-r*.95,r*.9);c.quadraticCurveTo(-r*.75,-r*.6,0,-r*1.25);c.closePath()});
  c.fillStyle=shade(col,-.6);c.beginPath();c.ellipse(0,-r*.3,r*.45,r*.4,0,0,7);c.fill();eyes(c,r*.8,-r*.32,boss?"#e8fbff":"#f0d0ff",.32);
  if(!boss){c.strokeStyle="#efe3ff";c.lineWidth=2;c.beginPath();c.arc(r*.75,0,r*.85,-1.2,1.2);c.stroke();c.strokeStyle="#ffffff77";c.lineWidth=1;c.beginPath();c.moveTo(r*.75+Math.cos(-1.2)*r*.85,Math.sin(-1.2)*r*.85);c.lineTo(r*.75+Math.cos(1.2)*r*.85,Math.sin(1.2)*r*.85);c.stroke()}
  else{c.fillStyle="#e8fbff";for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.2-r*.1,-r*1.05);c.lineTo(i*r*.2,-r*(1.45-Math.abs(i)*.12));c.lineTo(i*r*.2+r*.1,-r*1.05);c.fill()}}break}
 case"beast":{const lg=f?r*.18:-r*.18;c.strokeStyle=OUT;c.lineWidth=r*.28;c.lineCap="round";c.beginPath();c.moveTo(-r*.6,r*.4);c.lineTo(-r*.6+lg,r*1);c.moveTo(r*.6,r*.4);c.lineTo(r*.6-lg,r*1);c.stroke();
  c.strokeStyle=shade(col,-.3);c.lineWidth=r*.16;c.stroke();
  body(c,r,col,()=>{c.beginPath();c.ellipse(0,0,r*1.2,r*.8,0,0,7)});body(c,r*.65,shade(col,.05),()=>{c.beginPath();c.ellipse(r*.75,-r*.35,r*.55,r*.45,0,0,7)});
  c.fillStyle="#f2e6d0";c.strokeStyle=OUT;c.lineWidth=1.5;c.beginPath();c.moveTo(r*.55,-r*.7);c.lineTo(r*.45,-r*1.2);c.lineTo(r*.8,-r*.75);c.closePath();c.fill();c.stroke();
  c.save();c.translate(r*.82,-r*.38);eyes(c,r*.7,0,ec,.22);c.restore();break}
 case"golem":{body(c,r,col,()=>{c.beginPath();c.roundRect(-r,-r*1.05,r*2,r*2,[r*.6,r*.6,r*.25,r*.25])});
  c.strokeStyle=shade(col,-.45);c.lineWidth=2;c.beginPath();c.moveTo(-r*.5,-r*.6);c.lineTo(-r*.2,-r*.2);c.lineTo(-r*.35,r*.3);c.moveTo(r*.55,r*.1);c.lineTo(r*.25,r*.5);c.stroke();
  c.fillStyle=T.n.includes("氷")?"#e8f8ff":"#4d7a3e";c.beginPath();c.ellipse(-r*.3,-r*.95,r*.45,r*.18,0,0,7);c.ellipse(r*.35,-r*.98,r*.3,r*.14,0,0,7);c.fill();
  c.fillStyle="#0007";c.fillRect(-r*.55,-r*.35,r*1.1,r*.32);eyes(c,r,-r*.2,T.n.includes("氷")?"#bff6ff":"#ffb347",.3);break}
 case"wisp":{c.save();c.shadowColor=col;c.shadowBlur=r*1.2;const g=c.createRadialGradient(0,r*.2,r*.1,0,0,r*1.2);g.addColorStop(0,"#ffffff");g.addColorStop(.4,col);g.addColorStop(1,shade(col,-.5));c.fillStyle=g;
  c.beginPath();c.moveTo(0,-r*(f?1.5:1.25));c.quadraticCurveTo(r*1.05,-r*.1,r*.75,r*.55);c.quadraticCurveTo(0,r*1.15,-r*.75,r*.55);c.quadraticCurveTo(-r*1.05,-r*.1,0,-r*(f?1.5:1.25));c.fill();c.restore();
  c.fillStyle="#0b2a35";c.beginPath();c.arc(-r*.25,r*.15,r*.13,0,7);c.arc(r*.25,r*.15,r*.13,0,7);c.fill();break}}}
function makeSprite(type){const T=ETYPE[type],r=T.r,pad=Math.ceil(r*2.4+8),sz=pad*2,frames=[],whites=[];
 for(let f=0;f<2;f++){const cv=document.createElement("canvas");cv.width=cv.height=sz;const c=cv.getContext("2d");c.translate(pad,pad);drawShape(c,T,r,f);frames.push(cv);
  const w=document.createElement("canvas");w.width=w.height=sz;const wc=w.getContext("2d");wc.drawImage(cv,0,0);wc.globalCompositeOperation="source-in";wc.fillStyle="#fff";wc.fillRect(0,0,sz,sz);whites.push(w)}
 SPR[type]={frames,whites,pad}}
function sprite(type){if(!SPR[type])makeSprite(type);return SPR[type]}
/* ---------- 地面 ---------- */
const CH=256,chunkCache=new Map();
function genChunk(stage,cx,cy){const key=stage+":"+cx+","+cy;let cv=chunkCache.get(key);if(cv)return cv;
 if(chunkCache.size>90){const k=chunkCache.keys().next().value;chunkCache.delete(k)}
 cv=document.createElement("canvas");cv.width=cv.height=CH/2;const c=cv.getContext("2d");c.scale(.5,.5);const P=STAGES[stage].pal,R=rngFrom(cx,cy,stage.length);
 c.fillStyle=P.base;c.fillRect(0,0,CH,CH);
 for(let i=0;i<70;i++){c.fillStyle=R()<.5?P.b2:shade(P.base,-.15);c.globalAlpha=.6;const s=8+R()*30;c.beginPath();c.ellipse(R()*CH,R()*CH,s,s*.6,R()*3,0,7);c.fill()}c.globalAlpha=1;
 if(stage==="lake"){c.strokeStyle="#b9dcf033";c.lineWidth=1;for(let i=0;i<5;i++){let x=R()*CH,y=R()*CH;c.beginPath();c.moveTo(x,y);for(let k=0;k<5;k++){x+=(R()-.5)*60;y+=(R()-.5)*60;c.lineTo(x,y)}c.stroke()}
  for(let i=0;i<4;i++){c.fillStyle="#dceefa22";c.beginPath();c.ellipse(R()*CH,R()*CH,20+R()*40,8+R()*14,R()*3,0,7);c.fill()}
  for(let i=0;i<12;i++){c.fillStyle="#cfe8ff33";c.beginPath();c.arc(R()*CH,R()*CH,1+R()*2,0,7);c.fill()}}
 else{for(let i=0;i<46;i++){const x=R()*CH,y=R()*CH;c.strokeStyle=R()<.5?P.tuft:shade(P.tuft,.15);c.lineWidth=1.5;c.beginPath();for(let k=-1;k<=1;k++){c.moveTo(x+k*2,y);c.lineTo(x+k*3+(R()-.5)*2,y-4-R()*5)}c.stroke()}}
 for(let i=0;i<10;i++){c.fillStyle=shade(P.deco,-.2);const x=R()*CH,y=R()*CH,s=2+R()*4;c.beginPath();c.ellipse(x,y,s*1.3,s,0,0,7);c.fill();c.fillStyle=shade(P.deco,.15);c.beginPath();c.ellipse(x-s*.3,y-s*.3,s*.5,s*.35,0,0,7);c.fill()}
 if(stage==="grave"){for(let i=0;i<14;i++){c.fillStyle=["#8fb0ff","#e4d8ff","#ffe7a8"][i%3];c.globalAlpha=.55;c.beginPath();c.arc(R()*CH,R()*CH,1.5,0,7);c.fill()}c.globalAlpha=1;
  const n=R()<.6?1+Math.floor(R()*2):0;for(let i=0;i<n;i++){const x=30+R()*(CH-60),y=40+R()*(CH-60);
   c.fillStyle="#0006";c.beginPath();c.ellipse(x+4,y+15,15,5,0,0,7);c.fill();
   const g=c.createLinearGradient(x-12,0,x+12,0);g.addColorStop(0,"#4a5560");g.addColorStop(1,"#28313a");c.fillStyle=g;c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();
   if(R()<.5){c.roundRect(x-11,y-18,22,32,[11,11,2,2])}else{c.rect(x-3,y-20,6,34);c.rect(x-11,y-12,22,6)}c.fill();c.stroke();c.fillStyle="#ffffff14";c.fillRect(x-8,y-12,3,20);
   c.fillStyle="#2f4a30";c.beginPath();c.ellipse(x,y+14,13,3,0,0,7);c.fill()}}
 if(stage==="forest"){for(let i=0;i<8;i++){c.fillStyle=["#5a3a1a","#7a5a2a","#3a4a2a"][i%3];c.globalAlpha=.7;c.beginPath();c.ellipse(R()*CH,R()*CH,4,2,R()*3,0,7);c.fill()}c.globalAlpha=1;
  for(let i=0;i<2;i++){c.strokeStyle="#2a1d12";c.lineWidth=5;c.lineCap="round";let x=R()*CH,y=R()*CH;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){x+=(R()-.5)*50;y+=(R()-.5)*30;c.lineTo(x,y)}c.stroke()}
  if(R()<.5){const x=20+R()*(CH-40),y=20+R()*(CH-40);for(let k=0;k<3;k++){const mx=x+k*7,my=y+(k%2)*5;c.fillStyle="#e8e0cc";c.fillRect(mx-1.5,my,3,6);c.fillStyle=k%2?"#c9533a":"#e8b04a";c.beginPath();c.ellipse(mx,my,5,3.5,0,Math.PI,0);c.fill()}}}
 chunkCache.set(key,cv);return cv}
/* ---------- 主人公 ---------- */
function drawPlayer(c,x,y,face,t,moving,col,hurt){c.save();c.translate(x,y);
 const bob=moving?Math.abs(Math.sin(t*12))*2.5:Math.sin(t*2)*.8;
 c.fillStyle="#0008";c.beginPath();c.ellipse(0,15,12,4,0,0,7);c.fill();c.scale(face,1);c.translate(0,-bob);
 const step=moving?Math.sin(t*12)*3:0;c.fillStyle="#1a1a24";c.fillRect(-6+step,9,4,6);c.fillRect(2-step,9,4,6);
 const g=c.createLinearGradient(-10,-16,10,14);g.addColorStop(0,shade(col,.3));g.addColorStop(1,shade(col,-.45));
 c.lineJoin="round";c.lineWidth=2.5;c.strokeStyle=OUT;const sway=moving?Math.sin(t*12)*1.5:0;
 const cloak=()=>{c.beginPath();c.moveTo(-11-sway,12);c.quadraticCurveTo(-10,-4,-6,-9);c.quadraticCurveTo(0,-22,7,-9);c.quadraticCurveTo(10,-4,11-sway,12);c.quadraticCurveTo(0,15,-11-sway,12);c.closePath()};
 cloak();c.stroke();c.fillStyle=hurt?"#fff":g;cloak();c.fill();
 c.fillStyle="#f1d7b8";c.beginPath();c.arc(1.5,-6,4.6,0,7);c.fill();c.fillStyle="#0a0a14";c.fillRect(2.5,-7,1.6,2.2);
 c.fillStyle=shade(col,-.55);c.beginPath();c.moveTo(-7,-6);c.quadraticCurveTo(-2,-19,7,-10);c.quadraticCurveTo(3,-11,-1,-9);c.quadraticCurveTo(-4,-7,-7,-6);c.fill();
 const sw=Math.sin(t*(moving?9:3))*.35;c.save();c.translate(9,-1);c.rotate(sw);c.strokeStyle="#c9b18a";c.lineWidth=1.6;c.beginPath();c.moveTo(0,0);c.lineTo(0,8);c.stroke();
 c.shadowColor="#ffb84d";c.shadowBlur=16;c.fillStyle="#3a2a18";c.fillRect(-4,7,8,2);c.fillStyle="#ffcf6a";c.fillRect(-3,9,6,7);c.fillStyle="#fff3c8";c.fillRect(-1.2,10.5,2.4,4);c.shadowBlur=0;c.fillStyle="#3a2a18";c.fillRect(-4,16,8,2);c.restore();
 c.restore()}
