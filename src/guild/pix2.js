/* 冒険者のドット絵（32×32）。部品を重ねて描き、あとから輪郭と陰影をつける */
const P32=32;
function gshade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}
/* 主要キャラクターの設定（髪型・服・武器・色） */
const PRESET={
 allen:{hair:"spiky",hc:"#7a4a26",skin:"#f6d2b0",eye:"#3a6ad0",body:"armor",c:"#3a5ab0",c2:"#2a3a5a",k:"#d84a3a",scarf:1,wpn:"sword",a:"#d84a3a"},
 mira:{hair:"long",hc:"#f0c860",skin:"#f8dcc0",eye:"#4a9a5a",body:"robe",c:"#f4f0e6",c2:"#e0d6c0",k:"#d9a53a",trim:"#d9a53a",wpn:"staff",a:"#7ad0f0",band:"#7ad0f0"},
 noel:{hair:"bob",hc:"#e8e8f0",skin:"#f0d0b4",eye:"#5a8ad0",body:"tunic",c:"#3a8a4a",c2:"#5a4a3a",k:"#2f6a3a",hood:1,wpn:"bow",a:"#f0d070",ahoge:1},
 kai:{hair:"messy",hc:"#d0442a",skin:"#e8b48a",eye:"#c08a2a",body:"tunic",c:"#3a3a4a",c2:"#5a4a3a",k:"#f0902a",scarf:1,band:"#f0902a",wpn:"dagger",a:"#c8d0d8"},
 sera:{hair:"straight",hc:"#3a6ad8",skin:"#f8dcc0",eye:"#8a5ae0",body:"robe",c:"#5a3aa0",c2:"#4a2e86",k:"#5a3aa0",trim:"#f0c860",hat:"witch",wpn:"staff",a:"#ff8ad8",glasses:1},
 gald:{hair:"short",hc:"#3a2a22",skin:"#d8a07a",eye:"#3a2a22",body:"armor",c:"#7a5a3a",c2:"#4a3a2a",k:"#8a3a2a",beard:"#4a3a2e",wpn:"axe",a:"#c8d0d8",big:1},
 yuna:{hair:"twin",hc:"#2a2238",skin:"#f4dcd0",eye:"#b04ad8",body:"robe",c:"#2e2a40",c2:"#221e30",k:"#5a2a6a",trim:"#b04ad8",wpn:"orb",a:"#b04ad8",ribbon:"#b04ad8"},
 borg:{hair:"helm",hc:"#c0602a",skin:"#e0a07a",eye:"#2a2a2a",body:"robe",c:"#7a5a3a",c2:"#5a4028",k:"#d9a53a",trim:"#d9a53a",beard:"#d07a3a",wpn:"hammer",a:"#d9a53a",dwarf:1}};
const GEN_CLS={war:{body:"armor",c:"#b0503a",c2:"#4a3a3a",wpn:"sword",k:"#b0503a"},mag:{body:"robe",c:"#5a4ab0",c2:"#3a2e80",wpn:"staff",hat:"witch",trim:"#f0c860",k:"#5a4ab0"},cle:{body:"robe",c:"#f0ece0",c2:"#d8ceb8",wpn:"staff",trim:"#d9a53a",k:"#d9a53a"},
 thf:{body:"tunic",c:"#3a6a4a",c2:"#4a3e30",wpn:"dagger",scarf:1,k:"#3a6a4a"},arc:{body:"tunic",c:"#3a7ab0",c2:"#5a4a3a",wpn:"bow",k:"#2f6a3a"}};
const SKINS=["#f6d2b0","#e8b48a","#c98a5e","#f0c8a0"],HAIRS=["#5a3a20","#e0b040","#c04a2a","#2a2a3a","#e8e0d0","#6a8ad0","#d070a0","#3a6a3a"],EYES=["#3a6ad0","#4a9a5a","#7a4a2a","#8a5ae0"];
const HSTY=["spiky","bob","long","messy","short","straight"];
function advSpec(a){const L=a.look||{};let p;
 if(L.p&&PRESET[L.p])p=Object.assign({},PRESET[L.p]);
 else{const G=GEN_CLS[a.cls]||GEN_CLS.war;p=Object.assign({hair:HSTY[(L.h||0)%HSTY.length],hc:HAIRS[(L.h||0)%HAIRS.length],skin:SKINS[(L.s||0)%SKINS.length],eye:EYES[((L.h||0)+(L.s||0))%EYES.length],a:"#d9a53a"},G);if(a.cls==="mag"&&(L.h||0)%2)p.hat=null}
 if(a.promo){p.promo=1;p.cape=p.k||"#d9a53a"}return p}
function advGrid32(a){const p=advSpec(a);const M=[];for(let y=0;y<P32;y++)M.push(Array(P32).fill(null));
 const put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<P32&&y<P32)M[y][x]=c};
 const rect=(x1,y1,x2,y2,c)=>{for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)put(x,y,c)};
 const ell=(cx,cy,rx,ry,c,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1&&(!f||f(x,y)))put(x,y,c)}};
 const dy=p.dwarf?3:0,big=p.big?1:0;
 /* マント（体の後ろ） */
 if(p.cape)for(let y=19+dy;y<=29;y++){const w=6+Math.floor((y-19-dy)/2)+big;rect(16-w,y,16+w-1,y,"K")}
 /* 弓・杖などの後ろに来る物 */
 if(p.hood&&!p.cape)for(let y=18;y<=27;y++)rect(10-(y>22?1:0),y,22+(y>22?1:0),y,"K");
 /* 足 */
 if(p.body!=="robe"){rect(12-big,26,15,28,"Q");rect(17,26,20+big,28,"Q");rect(11-big,29,15,30,"B");rect(17,29,21+big,30,"B")}
 else{rect(12,30,15,30,"B");rect(17,30,20,30,"B")}
 /* 体 */
 const tw=p.dwarf?6:4+big;const top=19+dy;
 if(p.body==="robe"){for(let y=top;y<=29;y++){const w=tw+Math.floor((y-top)/3);rect(16-w-1,y,16+w,y,"C")}rect(16-tw-1+1,top+6,16+tw-1,top+6,"T");for(let y=top;y<=29;y++)put(16,y,"T");if(p.trim)for(let x=16-tw-1-3;x<=16+tw+3;x++)if(M[29][x]==="C")M[29][x]="T"}
 else{rect(16-tw-1,top,16+tw,25,"C");rect(16-tw-1,24,16+tw,24,"L");put(16,24,"G");
  if(p.body==="armor"){rect(16-tw,top+1,16+tw-1,top+4,"M");rect(16-tw+1,top+5,16+tw-2,top+5,"M")}}
 /* 腕と手 */
 const ax1=16-tw-3,ax2=16+tw+1;rect(ax1,top,ax1+1,top+5,p.body==="armor"?"M":"C");rect(ax2,top,ax2+1,top+5,p.body==="armor"?"M":"C");rect(ax1,top+6,ax1+1,top+6,"S");rect(ax2,top+6,ax2+1,top+6,"S");
 if(p.body==="armor"){rect(ax1-1,top,ax1+1,top+1,"M");rect(ax2,top,ax2+2,top+1,"M")}
 /* 首・頭 */
 rect(12,18+dy,20,18+dy,p.scarf?"K":"C");
 const hy=11+dy;ell(16,hy,7.4,7,"S");
 /* 顔 */
 const ey=Math.round(hy);/* 大きめの目：まつげ・ハイライト・ひとみ */
 rect(11,ey,13,ey,"E");put(11,ey+1,"W");put(12,ey+1,"I");put(13,ey+1,"E");put(11,ey+2,"I");put(12,ey+2,"I");put(13,ey+2,"E");put(12,ey+3,"E");
 rect(19,ey,21,ey,"E");put(19,ey+1,"E");put(20,ey+1,"W");put(21,ey+1,"I");put(19,ey+2,"E");put(20,ey+2,"I");put(21,ey+2,"I");put(20,ey+3,"E");
 put(10,ey+3,"R");put(22,ey+3,"R");put(16,ey+4,"N");if(!p.beard)put(15,ey+4,"N");
 if(p.glasses){rect(10,ey-1,14,ey-1,"G");rect(18,ey-1,22,ey-1,"G");put(10,ey,"G");put(14,ey,"G");put(18,ey,"G");put(22,ey,"G");put(15,ey,"G");put(16,ey,"G");put(17,ey,"G")}
 /* ひげ */
 if(p.beard){const by=ey+3;for(let y=by;y<=by+(p.dwarf?8:5);y++){const w=(p.dwarf?7:6)-Math.max(0,y-by-(p.dwarf?5:3));rect(16-w,y,16+w-1+1,y,"D")}put(15,ey+4,"N");put(16,ey+4,"N");put(17,ey+4,"N")}
 /* 髪 */
 const H="H";const cap=(ry)=>ell(16,hy-1,8.4,ry,H,(x,y)=>y<=hy-3);
 const st=p.hair;
 if(st==="helm"){ell(16,hy-1,8.4,6.6,"M",(x,y)=>y<=hy-1);rect(8,Math.round(hy-1),24,Math.round(hy-1),"G");rect(5,hy-6,7,hy-5,"W");rect(4,hy-8,5,hy-6,"W");rect(25,hy-6,27,hy-5,"W");rect(27,hy-8,28,hy-6,"W")}
 else{cap(6.8);
  /* 前髪 */
  const by=Math.round(hy-3);
  if(st==="spiky"){rect(9,by,23,by,H);[[11,by+1],[12,by+1],[15,by+1],[18,by+1],[19,by+1],[22,by+1]].forEach(([x,y])=>put(x,y,H));[[10,hy-8],[14,hy-9],[18,hy-9],[22,hy-8],[13,hy-8],[19,hy-8]].forEach(([x,y])=>put(x,y,H));rect(8,by,9,by+4,H);rect(23,by,24,by+4,H)}
  if(st==="long"||st==="straight"){rect(9,by,23,by+1,H);put(12,by+2,H);put(16,by+2,H);put(20,by+2,H);rect(7,by,9,by+(st==="long"?12:13),H);rect(23,by,25,by+(st==="long"?12:13),H);if(st==="long"){rect(6,by+6,7,by+11,H);rect(25,by+6,26,by+11,H)}}
  if(st==="bob"){rect(9,by,23,by+1,H);rect(8,by,10,by+6,H);rect(22,by,24,by+6,H);put(9,by+7,H);put(23,by+7,H);for(let x=10;x<=22;x+=3)put(x,by+2,H)}
  if(st==="messy"){rect(9,by,23,by,H);[[10,by+1],[13,by+1],[14,by+2],[17,by+1],[21,by+1],[22,by+2]].forEach(([x,y])=>put(x,y,H));rect(7,by-1,9,by+3,H);rect(23,by-1,25,by+3,H);put(6,by,H);put(26,by+1,H);put(8,hy-7,H);put(24,hy-7,H)}
  if(st==="short"){rect(9,by,23,by,H);rect(8,by,9,by+2,H);rect(23,by,24,by+2,H)}
  if(st==="twin"){rect(9,by,23,by+1,H);put(11,by+2,H);put(15,by+2,H);put(17,by+2,H);put(21,by+2,H);rect(8,by,9,by+5,H);rect(23,by,24,by+5,H);
   for(let y=by-1;y<=by+12;y++){const w=y<by+3?1:y<by+9?2:1;rect(5-w+1,y,5+w,y,H);rect(27-w,y,27+w-1,y,H)}if(p.ribbon){rect(4,by-3,7,by-2,"A");rect(25,by-3,28,by-2,"A")}}
  if(p.band)rect(9,Math.round(hy-4),23,Math.round(hy-4),"Z");
  if(p.ahoge){put(17,Math.round(hy-8),H);put(18,Math.round(hy-9),H);put(19,Math.round(hy-9),H)}}
 if(p.hat==="witch"){const hb=Math.round(hy-5);rect(4,hb,28,hb,"C");rect(6,hb+1,26,hb+1,"C");rect(9,hb-1,23,hb-1,"T");for(let y=hb-2;y>=0;y--){const w=Math.max(1,Math.round((y-(hb-2-7))*0.75));const off=Math.round((hb-2-y)*0.6);rect(16-w+off,y,16+w-1+off,y,"C")}}
 if(p.hood&&p.hair!=="helm"){/* フードは肩に落ちている */rect(11,18,21,19,"K")}
 /* スカーフ */
 if(p.scarf){rect(12,17+dy,20,19+dy,"K");rect(19,20+dy,21,23+dy,"K")}
 /* 武器 */
 const w=p.wpn;
 if(w==="sword"){rect(26,9,26,23,"M");rect(27,9,27,23,"W");put(26,8,"W");rect(24,24,29,24,"G");rect(26,25,27,27,"L");put(26,28,"G")}
 if(w==="staff"){rect(5,8,5,30,"L");rect(6,8,6,30,"L");ell(5.5,6,2.2,2.2,"A");put(5,5,"W")}
 if(w==="orb"){ell(26.5,22,2.6,2.6,"A");put(26,21,"W");put(25,20,"W")}
 if(w==="bow"){for(let y=12;y<=28;y++){const x=Math.round(4+Math.abs(y-20)*Math.abs(y-20)/26);put(x,y,"L");put(x+1,y,y%5===0?"G":"L")}for(let y=13;y<=27;y++)put(7,y,"W")}
 if(w==="dagger"){rect(26,20,26,24,"M");put(27,20,"W");rect(25,25,27,25,"G");rect(26,26,26,27,"L")}
 if(w==="axe"){rect(27,8,27,28,"L");rect(28,8,28,28,"L");for(let y=8;y<=15;y++){const ww=y<10||y>13?2:4;rect(29,y,28+ww,y,"M")}put(29,9,"W");put(29,10,"W")}
 if(w==="hammer"){rect(27,13,27,30,"L");rect(24,9,30,13,"M");rect(24,9,30,9,"W");put(27,11,"G")}
 if(p.promo){rect(16-tw-2,top,16-tw-1,top+1,"G");rect(16+tw,top,16+tw+1,top+1,"G")}
 return{M,p}}
function advPal32(p){const metal=p.metal||"#c8d0d8";return{S:p.skin,H:p.hc,E:"#2a1a2a",W:"#ffffff",I:p.eye,R:"#f4a0a8",N:"#b05a4a",C:p.c,T:p.trim||gshade(p.c,-.3),Q:p.c2,B:"#4a3226",L:"#8a5a2a",G:"#e8b830",M:metal,K:p.k||p.c,A:p.a||"#d9a53a",Z:p.band||p.a||"#d9a53a",D:p.beard||p.hc}}
const SHADE_DARK={Z:1,H:1,C:1,Q:1,M:1,K:1,S:1,D:1,L:1,T:1,A:1},SHADE_LIGHT={H:1,M:1,A:1,C:1};
const GCACHE={};
function advURL(a,k){k=2;const L=a.look||{};const key=[a.cls,a.promo?1:0,L.p||"",L.s||0,L.h||0,k].join("|");if(GCACHE[key])return GCACHE[key];
 const{M,p}=advGrid32(a),P=advPal32(p);const cv=document.createElement("canvas");cv.width=cv.height=P32*k;const c=cv.getContext("2d");
 const at=(x,y)=>x<0||y<0||x>=P32||y>=P32?null:M[y][x];
 for(let y=0;y<P32;y++)for(let x=0;x<P32;x++){const m=M[y][x];
  if(!m){if(at(x+1,y)||at(x-1,y)||at(x,y+1)||at(x,y-1)){c.fillStyle="#24161a";c.fillRect(x*k,y*k,k,k)}continue}
  let col=P[m];if(!col)continue;
  if(SHADE_DARK[m]&&(at(x+1,y)!==m&&at(x+1,y)!==null&&x>16||at(x,y+1)!==m))col=gshade(col,-.22);
  else if(SHADE_LIGHT[m]&&(at(x-1,y)!==m&&x<16||at(x,y-1)!==m))col=gshade(col,.22);
  c.fillStyle=col;c.fillRect(x*k,y*k,k,k)}
 return GCACHE[key]=cv.toDataURL()}
/* 依頼の種類の小さなアイコン（8×8） */
const QICON={hunt:["......w.",".....w..","....w...","o..w....",".ow.....","..o.....",".o.o....","o......."],
 escort:["..mmmm..",".mwwwwm.",".mwaawm.",".mwaawm.",".mwwwwm.","..mwwm..","...mm...","........"],
 gather:["...ll...","..llll..",".lllll..","..llll..","...b....","...b....","..bb....","........"],
 explore:["bbbbbbb.","bwwwwwb.","bwaawwb.","bwwawwb.","bwwwaab.","bwwwwwb.","bbbbbbb.","........"],
 study:["..mmm...",".m...m..",".m.w.m..",".m...m..","..mmm...","....mm..",".....mm.","......m."]};
function qiconURL(t,col){const key="q"+t+col;if(GCACHE[key])return GCACHE[key];const P={w:"#f4f0e6",o:"#2a1f18",m:"#2a1f18",a:col,l:"#4aa83a",b:"#8a5a2a"};const k=3,cv=document.createElement("canvas");cv.width=cv.height=8*k;const c=cv.getContext("2d");
 QICON[t].forEach((row,y)=>row.split("").forEach((ch,x)=>{if(ch==="."||!P[ch])return;c.fillStyle=P[ch];c.fillRect(x*k,y*k,k,k)}));return GCACHE[key]=cv.toDataURL()}
if(typeof module!=="undefined")module.exports={};
