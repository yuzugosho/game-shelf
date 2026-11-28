/* 見直し案：RPG風の体型（32×32）と、顔を大きく描いた絵（48×48）。頭は大きさを変えても同じ形になるよう、頭の半径を基準に描く */
function g3shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}
const PRE3={
 allen:{cls:"war",hair:"spiky",hc:"#7a4a26",skin:"#f6d2b0",eye:"#3a6ad0",body:"armor",c:"#3a5ab0",c2:"#2a3a5a",k:"#d84a3a",scarf:1,wpn:"sword"},
 mira:{cls:"cle",hair:"long",hc:"#f0c860",skin:"#f8dcc0",eye:"#3a9a5a",body:"robe",c:"#f4f0e6",c2:"#e0d6c0",k:"#d9a53a",trim:"#d9a53a",wpn:"staff",a:"#7ad0f0",band:"#7ad0f0"},
 noel:{cls:"arc",hair:"bob",hc:"#e4e6f0",skin:"#f0d0b4",eye:"#4a7ad0",body:"tunic",c:"#3a8a4a",c2:"#5a4a3a",k:"#2f6a3a",hood:1,wpn:"bow",a:"#f0d070",ahoge:1},
 kai:{cls:"thf",hair:"messy",hc:"#d0442a",skin:"#e8b48a",eye:"#c0822a",body:"tunic",c:"#3a3a4a",c2:"#5a4a3a",k:"#f0902a",scarf:1,band:"#f0902a",wpn:"dagger",a:"#c8d0d8"},
 sera:{cls:"mag",hair:"straight",hc:"#3a6ad8",skin:"#f8dcc0",eye:"#8a5ae0",body:"robe",c:"#5a3aa0",c2:"#4a2e86",k:"#5a3aa0",trim:"#f0c860",hat:1,wpn:"staff",a:"#ff8ad8",glasses:1},
 gald:{cls:"war",hair:"short",hc:"#3a2a22",skin:"#d8a07a",eye:"#3a2a22",body:"armor",c:"#7a5a3a",c2:"#4a3a2a",k:"#8a3a2a",beard:"#4a3a2e",wpn:"axe",big:1,brow:1},
 yuna:{cls:"mag",hair:"twin",hc:"#2a2238",skin:"#f4dcd0",eye:"#b04ad8",body:"robe",c:"#2e2a40",c2:"#221e30",k:"#5a2a6a",trim:"#b04ad8",wpn:"orb",a:"#b04ad8",ribbon:"#b04ad8"},
 borg:{cls:"cle",hair:"helm",hc:"#c0602a",skin:"#e0a07a",eye:"#2a2a2a",body:"robe",c:"#7a5a3a",c2:"#5a4028",k:"#d9a53a",trim:"#d9a53a",beard:"#d07a3a",wpn:"hammer",a:"#d9a53a",dwarf:1}};
function mkGrid(n){const M=[];for(let y=0;y<n;y++)M.push(Array(n).fill(null));return M}
function drawer(M){const N=M.length;const put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)M[y][x]=c};
 return{M,put,rect:(x1,y1,x2,y2,c)=>{for(let y=Math.round(y1);y<=Math.round(y2);y++)for(let x=Math.round(x1);x<=Math.round(x2);x++)put(x,y,c)},
  ell:(cx,cy,rx,ry,c,f)=>{for(let y=Math.floor(cy-ry-1);y<=Math.ceil(cy+ry+1);y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1&&(!f||f(x,y)))put(x,y,c)}}}}
/* 頭（髪・顔）。cx,cy が顔の中心、R が顔の半径 */
function drawHead(D,p,cx,cy,R,det){const{put,rect,ell}=D;const M=D.M;const H="H";
 /* 後ろ髪 */
 if(p.hair==="long"||p.hair==="straight")rect(cx-1.15*R,cy-.3*R,cx+1.15*R,cy+(p.hair==="long"?1.5:1.7)*R,H);
 if(p.hair==="bob")ell(cx,cy+.1*R,1.18*R,1.05*R,H,(x,y)=>y<=cy+.75*R);
 if(p.hair==="twin"){[-1,1].forEach(s=>{ell(cx+s*1.45*R,cy+.55*R,.38*R,1.05*R,H)});}
 /* 顔 */
 ell(cx,cy,.95*R,R,"S");
 if(det)rect(cx-.3*R,cy+.9*R,cx+.3*R,cy+1.25*R,"S");
 if(det)ell(cx,cy,.95*R,R,"O",(x,y)=>x>cx+.62*R&&y>cy-.2*R);
 /* ひげ */
 if(p.beard)ell(cx,cy+.62*R,.86*R,.62*R,"D",(x,y)=>y>=cy+.28*R);
 /* 目 */
 const ew=det?4:1,eh=det?5:2,ex=.42*R,ey=Math.round(cy+(det?.12:.1)*R);
 [-1,1].forEach(s=>{const x0=Math.round(cx+s*ex-ew/2);
  if(!det){rect(x0,ey,x0,ey+1,"E");return}
  rect(x0,ey,x0+ew-1,ey+eh-1,"I");rect(x0,ey+eh-1,x0+ew-1,ey+eh-1,"J");rect(x0+1,ey+1,x0+2,ey+3,"E");
  rect(x0-(s<0?1:0),ey-1,x0+ew-1+(s>0?1:0),ey-1,"E");put(x0+2,ey+1,"W");put(x0+2,ey+2,"W");put(x0+1,ey+3,"I");
  rect(x0-(s<0?1:0)+(s<0?0:1),ey-4,x0+ew-1-(s>0?0:1)+(s>0?1:0),ey-4,p.brow?"D":"F");
  if(p.glasses){const g="G";rect(x0-1,ey-2,x0+ew,ey-2,g);rect(x0-1,ey+eh,x0+ew,ey+eh,g);rect(x0-1,ey-2,x0-1,ey+eh,g);rect(x0+ew,ey-2,x0+ew,ey+eh,g)}});
 if(p.glasses&&det)rect(Math.round(cx-ex+ew/2)+1,ey,Math.round(cx+ex-ew/2)-1,ey,"G");
 if(p.glasses&&!det)put(cx,ey,"G");
 /* ほお・鼻・口 */
 if(det){rect(cx-ex-3,ey+eh+1,cx-ex-1,ey+eh+1,"R");rect(cx+ex+1,ey+eh+1,cx+ex+3,ey+eh+1,"R")}
 if(det)put(cx,cy+.42*R,"O");
 const my=Math.round(cy+.6*R);if(p.beard){rect(cx-.2*R,my,cx+.2*R,my,"N")}else if(det){rect(cx-1,my,cx+1,my,"N")}else put(cx,my,"N");
 /* 前髪と頭頂 */
 if(p.hair==="helm"){ell(cx,cy-.15*R,1.08*R,1.02*R,"M",(x,y)=>y<=cy-.32*R);rect(cx-1.08*R,cy-.32*R,cx+1.08*R,cy-.25*R,"G");[-1,1].forEach(s=>{ell(cx+s*1.3*R,cy-.95*R,.18*R,.45*R,"W")});return}
 ell(cx,cy-.12*R,1.12*R,1.05*R,H,(x,y)=>y<=cy-.28*R);
 const yb=cy-.36*R,bl=det?.16*R:.22*R;
 const teeth=(n,deep)=>{for(let i=0;i<n;i++){const x=cx-R+i*(2*R/(n-1));rect(x-.18*R,yb,x+.18*R,yb+bl+(i%2?deep*R:0),H)}};
 if(p.hair==="spiky"){teeth(7,.18);[-.7,-.3,.1,.5].forEach(o=>{for(let k=0;k<.35*R;k++)put(cx+o*R+k*.3,cy-1.05*R-k,H)});rect(cx-1.12*R,yb,cx-.9*R,yb+.5*R,H);rect(cx+.9*R,yb,cx+1.12*R,yb+.5*R,H)}
 if(p.hair==="messy"){teeth(6,.1);ell(cx-1.15*R,cy-.2*R,.25*R,.4*R,H);ell(cx+1.15*R,cy-.1*R,.25*R,.45*R,H);rect(cx-1.12*R,yb,cx-.88*R,yb+.6*R,H);rect(cx+.88*R,yb,cx+1.12*R,yb+.6*R,H)}
 if(p.hair==="short"){rect(cx-R,yb,cx+R,yb+.1*R,H);rect(cx-1.08*R,yb,cx-.9*R,yb+.35*R,H);rect(cx+.9*R,yb,cx+1.08*R,yb+.35*R,H)}
 if(p.hair==="bob"){rect(cx-R,yb,cx+R,yb+bl,H);for(let i=0;i<5;i++){const x=cx-.8*R+i*.4*R;rect(x-.1*R,yb+bl,x+.1*R,yb+bl+.12*R,H)}rect(cx-1.18*R,yb,cx-.82*R,cy+.75*R,H);rect(cx+.82*R,yb,cx+1.18*R,cy+.75*R,H)}
 if(p.hair==="long"||p.hair==="straight"||p.hair==="twin"){rect(cx-R,yb,cx+R,yb+bl,H);for(let i=0;i<4;i++){const x=cx-.6*R+i*.4*R;rect(x-.1*R,yb+bl,x+.1*R,yb+bl+.15*R,H)}rect(cx-1.15*R,yb,cx-.85*R,cy+(p.hair==="twin"?.4:1)*R,H);rect(cx+.85*R,yb,cx+1.15*R,cy+(p.hair==="twin"?.4:1)*R,H)}
 if(det){for(let i=1;i<6;i++){const x=Math.round(cx-R+i*(2*R/6));for(let y=Math.round(yb+bl*.3);y<=Math.round(yb+bl+.12*R);y++)if(M[y]&&M[y][x]==="H")put(x,y,"F")}
  for(let a=-.55;a<=.1;a+=.04){const x=cx+Math.sin(a)*.8*R,y=cy-.12*R-Math.cos(a)*.85*R;if(M[Math.round(y)]&&M[Math.round(y)][Math.round(x)]==="H")put(x,y,"X")}}
 if(p.ribbon)[-1,1].forEach(s=>{ell(cx+s*1.3*R,cy-.75*R,.22*R,.16*R,"A")});
 if(p.band)rect(cx-1.08*R,cy-.62*R,cx+1.08*R,cy-.62*R+Math.max(1,.08*R),"Z");
 if(p.ahoge){for(let k=0;k<.45*R;k++)put(cx+.1*R+k*.4,cy-1.12*R-k,H)}
 if(p.hat){ell(cx,cy-.62*R,1.75*R,.2*R,"C");rect(cx-1*R,cy-.78*R,cx+1*R,cy-.68*R,"T");for(let y=0;y<1.6*R;y++){const w=Math.max(.5,(1-(y/(1.6*R)))*1*R);const o=y*y/(1.6*R)*.5;rect(cx-w+o,cy-.8*R-y,cx+w+o,cy-.8*R-y,"C")}}}
/* RPG風の全身（32×32） */
function gridRPG(p,promo){const M=mkGrid(32),D=drawer(M),{put,rect,ell}=D;const cx=16,big=p.big?1:0,dw=p.dwarf?2:0;
 const top=14+dw;
 if(promo||p.hood)for(let y=top;y<=29;y++){const w=4+Math.floor((y-top)/3)+big;rect(cx-w,y,cx+w,y,"K")}
 /* 足 */
 if(p.body!=="robe"){rect(13-big,23,15,28,"Q");rect(17,23,19+big,28,"Q");rect(12-big,29,15,30,"B");rect(17,29,20+big,30,"B")}else{rect(13,30,15,30,"B");rect(17,30,19,30,"B")}
 /* 胴 */
 const tw=4+big+(p.dwarf?1:0);
 if(p.body==="robe"){for(let y=top;y<=29;y++){const w=tw+Math.floor((y-top)/4);rect(cx-w,y,cx+w,y,"C")}for(let y=top;y<=29;y++)put(cx,y,"T");rect(cx-tw,top+5,cx+tw,top+5,"T")}
 else{rect(cx-tw,top,cx+tw,22,"C");rect(cx-tw,21,cx+tw,21,"L");put(cx,21,"G");if(p.body==="armor"){rect(cx-tw+1,top+1,cx+tw-1,top+4,"M")}}
 /* 腕 */
 const arm=p.body==="armor"?"M":"C";rect(cx-tw-2,top,cx-tw-1,top+6,arm);rect(cx+tw+1,top,cx+tw+2,top+6,arm);rect(cx-tw-2,top+7,cx-tw-1,top+7,"S");rect(cx+tw+1,top+7,cx+tw+2,top+7,"S");
 if(p.body==="armor"){rect(cx-tw-3,top,cx-tw-1,top+1,"M");rect(cx+tw+1,top,cx+tw+3,top+1,"M")}
 if(p.scarf){rect(cx-3,top-1,cx+3,top,"K");rect(cx+2,top+1,cx+3,top+4,"K")}
 if(promo){rect(cx-tw-3,top,cx-tw-1,top,"G");rect(cx+tw+1,top,cx+tw+3,top,"G")}
 drawHead(D,p,cx,8+dw,5.4,false);
 /* 武器 */
 const w=p.wpn;
 if(w==="sword"){rect(25,9,25,22,"M");rect(26,9,26,22,"W");rect(23,23,28,23,"G");rect(25,24,26,26,"L")}
 if(w==="staff"){rect(6,6,7,30,"L");ell(6.5,4.5,1.8,1.8,"A");put(6,3,"W")}
 if(w==="orb"){ell(25,21,2.2,2.2,"A");put(24,20,"W")}
 if(w==="bow"){for(let y=11;y<=27;y++){const x=Math.round(5+((y-19)**2)/24);put(x,y,"L");put(x+1,y,"L")}for(let y=12;y<=26;y++)put(8,y,"W")}
 if(w==="dagger"){rect(25,18,25,22,"M");put(26,18,"W");rect(24,23,26,23,"G");rect(25,24,25,25,"L")}
 if(w==="axe"){rect(26,8,27,28,"L");for(let y=8;y<=15;y++){const ww=y<10||y>13?2:4;rect(28,y,27+ww,y,"M")}}
 if(w==="hammer"){rect(26,12,26,30,"L");rect(23,8,29,12,"M");rect(23,8,29,8,"W")}
 return M}
/* 顔を大きく描いた絵（48×48・胸から上） */
function gridBust(p,promo){const M=mkGrid(48),D=drawer(M),{put,rect,ell}=D;const cx=24,cy=p.hat?24:21,R=13;
 /* 肩と服 */
 const sy=cy+R-2;
 if(promo||p.hood)ell(cx,47,22,12,"K");
 ell(cx,48,18,11,"C");
 if(p.body==="armor"){ell(cx-13,sy+6,6,4.5,"M");ell(cx+13,sy+6,6,4.5,"M");rect(cx-8,sy+5,cx+8,47,"M");rect(cx-8,sy+5,cx+8,sy+5,"W")}
 if(p.body==="robe"){for(let k=0;k<9;k++){put(cx-k,sy+3+k,"T");put(cx+k,sy+3+k,"T")}rect(cx,sy+4,cx,47,"T")}
 if(p.body==="tunic"){rect(cx-6,sy+3,cx+6,sy+4,"Q");rect(cx-1,sy+5,cx+1,47,"L")}
 if(promo){ell(cx-15,sy+5,3,2,"G");ell(cx+15,sy+5,3,2,"G")}
 rect(cx-4,cy+R-3,cx+4,sy+3,"S");
 if(p.scarf){rect(cx-8,sy+1,cx+8,sy+5,"K");rect(cx+4,sy+6,cx+7,sy+12,"K")}
 drawHead(D,p,cx,cy,R,true);
 return M}
function pal3(p){return{S:p.skin,H:p.hc,E:"#2a1a2a",W:"#ffffff",I:p.eye,J:g3shade(p.eye,.45),F:g3shade(p.hc,-.35),O:g3shade(p.skin,-.18),R:"#f2a0a6",N:"#b0564a",C:p.c,T:p.trim||g3shade(p.c,-.3),Q:p.c2,B:"#4a3226",L:"#8a5a2a",G:"#e8b830",M:"#c8d0d8",K:p.k||p.c,A:p.a||"#d9a53a",Z:p.band||p.a||"#d9a53a",D:p.beard||g3shade(p.hc,-.3),X:g3shade(p.hc,.35)}}
const SD3={Z:1,H:1,C:1,Q:1,M:1,K:1,S:1,D:1,L:1,T:1,A:1},SL3={H:1,M:1,A:1,C:1,K:1};
function render3(M,P,k){const N=M.length,cv=document.createElement("canvas");cv.width=cv.height=N*k;const c=cv.getContext("2d");const at=(x,y)=>x<0||y<0||x>=N||y>=N?null:M[y][x];const mid=N/2;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const m=M[y][x];
  if(!m){const nb=at(x,y+1)||at(x,y-1)||at(x+1,y)||at(x-1,y);if(nb){c.fillStyle=g3shade(P[nb]||"#333",-.6);c.fillRect(x*k,y*k,k,k)}continue}
  let col=P[m];if(!col)continue;
  if(SD3[m]&&((at(x+1,y)!==m&&x>mid)||at(x,y+1)!==m))col=g3shade(col,-.2);else if(SL3[m]&&((at(x-1,y)!==m&&x<mid)||at(x,y-1)!==m))col=g3shade(col,.2);
  c.fillStyle=col;c.fillRect(x*k,y*k,k,k)}
 return cv.toDataURL()}
const C3={};
function rpgURL(key,promo){const id="r"+key+(promo?1:0);if(C3[id])return C3[id];const p=PRE3[key];return C3[id]=render3(gridRPG(p,promo),pal3(p),2)}
function bustURL(key,promo){const id="b"+key+(promo?1:0);if(C3[id])return C3[id];const p=PRE3[key];return C3[id]=render3(gridBust(p,promo),pal3(p),2)}
