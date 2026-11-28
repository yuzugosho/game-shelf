/* イラスト風の顔グラ（胸から上）と、二頭身の立ち絵。
   200×200 の座標で線と面を描き、小さく縮めて色を整え、ドット絵に落としこむ */
const IL={
 allen:{hair:"spiky",hc:"#8a5430",skin:"#fbe0c8",eye:"#3a74e0",out:"armor",c:"#3a5ab0",k:"#e04a3a",scarf:1,wpn:"sword"},
 mira:{hair:"long",hc:"#f4cf6a",skin:"#fde6d2",eye:"#3aa46a",out:"robe",c:"#f6f2ea",trim:"#d9a53a",band:"#6ac8f0",wpn:"staff",a:"#7ad8f8"},
 noel:{hair:"bob",hc:"#e6e8f4",skin:"#f8dcc6",eye:"#5a8ae8",out:"tunic",c:"#3a9050",k:"#2c6a3c",hood:1,wpn:"bow",ahoge:1},
 kai:{hair:"messy",hc:"#e0482c",skin:"#f2c49c",eye:"#d0902a",out:"tunic",c:"#34343e",k:"#f4962a",scarf:1,band:"#f4962a",wpn:"dagger"},
 sera:{hair:"straight",hc:"#3a6ae0",skin:"#fde4d2",eye:"#9a5af0",out:"robe",c:"#5a3aa8",trim:"#f2c860",hat:1,glasses:1,wpn:"staff",a:"#ff8ad8"},
 gald:{hair:"short",hc:"#3a2a22",skin:"#e0a87e",eye:"#4a3020",out:"armor",c:"#7a5a3a",k:"#8a3a2a",beard:"#4a3a2e",adult:1,wpn:"axe",big:1},
 yuna:{hair:"twin",hc:"#2c2440",skin:"#f8e2dc",eye:"#b44ae0",out:"robe",c:"#2e2a42",trim:"#b44ae0",ribbon:"#c05ae8",wpn:"orb",a:"#c05ae8"},
 borg:{hair:"helm",hc:"#c8682e",skin:"#e8ac86",eye:"#3a2a2a",out:"robe",c:"#7a5a3a",trim:"#d9a53a",beard:"#d8803e",adult:1,wpn:"hammer",dwarf:1}};
function ilShade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}
function ilGrad(x,y0,y1,c0,c1){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);return g}
/* 髪の房（根元から毛先へ、細くなる曲線） */
function strand(x,bx,by,tx,ty,w,bend,ol){x.beginPath();x.moveTo(bx-w,by);x.quadraticCurveTo((bx+tx)/2-w*.4+bend,(by+ty)/2,tx,ty);x.quadraticCurveTo((bx+tx)/2+w*.4+bend,(by+ty)/2,bx+w,by);x.closePath();if(ol){x.save();x.strokeStyle=ol;x.lineWidth=3;x.stroke();x.restore()}x.fill()}
/* 目 */
var EYE_K=(typeof EYE_K!=="undefined")?EYE_K:.7;
function ilEye(x,cx,cy,s,p,dir){const k=EYE_K,w=13*k*s,h=(p.adult?9.5:13.5)*k*s,dk=ilShade(p.eye,-.55);
 x.save();x.beginPath();x.ellipse(cx,cy,w,h,0,0,7);x.fillStyle="#fbf8f4";x.fill();x.clip();
 x.fillStyle=ilGrad(x,cy-h,cy+h,dk,ilShade(p.eye,.25));x.beginPath();x.ellipse(cx+dir*.6*s,cy+1*s,w*.82,h*.96,0,0,7);x.fill();
 x.fillStyle=ilShade(p.eye,-.72);x.beginPath();x.ellipse(cx+dir*.6*s,cy+1.4*s,w*.36,h*.42,0,0,7);x.fill();x.restore();
 /* まつげ（上）：細め */
 x.strokeStyle="#3a2228";x.lineCap="round";x.lineWidth=(p.adult?2.6:3)*s;x.beginPath();x.moveTo(cx-dir*w*1.1,cy-h*.25);x.quadraticCurveTo(cx,cy-h*1.3,cx+dir*w*1.15,cy-h*.4);x.stroke();
 /* 光 */
 x.fillStyle="#fff";x.beginPath();x.arc(cx+dir*w*.32,cy-h*.32,Math.max(1.6,w*.26),0,7);x.fill()}
/* 頭まわり（顔・髪・帽子）。顔の中心 (100,95) を基準に描く */
function ilHead(x,p){const H=p.hc,Hd=ilShade(H,-.34),Hl=ilShade(H,.2),HO=ilShade(H,-.6),S=p.skin,Sd=ilShade(S,-.14);
 const hairFill=()=>ilGrad(x,30,190,Hl,Hd);
 /* 後ろ髪 */
 x.fillStyle=hairFill();
 if(p.hair==="long"){x.beginPath();x.moveTo(46,90);x.bezierCurveTo(40,150,44,190,40,205);x.lineTo(160,205);x.bezierCurveTo(156,190,160,150,154,90);x.closePath();x.fill()}
 if(p.hair==="straight"){x.fillRect(46,80,108,125)}
 if(p.hair==="bob"){x.beginPath();x.moveTo(44,96);x.bezierCurveTo(40,140,58,160,72,160);x.lineTo(128,160);x.bezierCurveTo(142,160,160,140,156,96);x.closePath();x.fill()}
 if(p.hair==="twin"){[[-1,34],[1,166]].forEach(([s,tx])=>{x.beginPath();x.moveTo(100+s*42,70);x.bezierCurveTo(tx+s*14,100,tx+s*18,160,tx,205);x.lineTo(tx-s*22,205);x.bezierCurveTo(tx-s*10,150,100+s*36,110,100+s*30,80);x.closePath();x.fill()})}
 if(p.hair==="spiky"){[[54,40,40,18],[76,30,72,4],[100,28,104,0],[124,30,136,6],[146,40,162,20]].forEach(([bx,by,tx,ty])=>strand(x,bx,by+10,tx,ty,13,0))}
 /* 首と耳 */
 x.fillStyle=Sd;x.fillRect(88,140,24,40);x.fillStyle=S;x.beginPath();x.ellipse(52,104,7,10,0,0,7);x.ellipse(148,104,7,10,0,0,7);x.fill();
 /* 顔 */
 x.fillStyle=S;x.beginPath();x.moveTo(54,86);x.bezierCurveTo(54,130,74,156,100,164);x.bezierCurveTo(126,156,146,130,146,86);x.bezierCurveTo(146,52,126,38,100,38);x.bezierCurveTo(74,38,54,52,54,86);x.fill();
 x.fillStyle="rgba(150,80,60,.16)";x.beginPath();x.moveTo(146,86);x.bezierCurveTo(146,130,126,156,100,164);x.bezierCurveTo(118,150,134,128,136,92);x.closePath();x.fill();
 /* ひげ */
 if(p.beard){x.fillStyle=ilGrad(x,110,190,ilShade(p.beard,.15),ilShade(p.beard,-.25));x.beginPath();x.moveTo(56,108);x.bezierCurveTo(56,150,74,p.dwarf?196:178,100,p.dwarf?200:182);x.bezierCurveTo(126,p.dwarf?196:178,144,150,144,108);x.bezierCurveTo(132,132,118,128,100,132);x.bezierCurveTo(82,128,68,132,56,108);x.fill()}
 /* ほお */
 x.fillStyle="rgba(255,120,130,.32)";x.beginPath();x.ellipse(72,128,10,5,0,0,7);x.ellipse(128,128,10,5,0,0,7);x.fill();
 x.strokeStyle="rgba(230,90,110,.5)";x.lineWidth=1.6;[66,71,76].forEach(v=>{x.beginPath();x.moveTo(v,131);x.lineTo(v+3,126);x.stroke()});[124,129,134].forEach(v=>{x.beginPath();x.moveTo(v,131);x.lineTo(v+3,126);x.stroke()});
 /* 目・まゆ・鼻・口 */
 const ey=p.adult?110:108;ilEye(x,77,ey,1,p,-1);ilEye(x,123,ey,1,p,1);
 x.strokeStyle=Hd;x.lineCap="round";x.lineWidth=p.adult?4:2.4;x.beginPath();x.moveTo(64,p.adult?88:86);x.quadraticCurveTo(76,p.adult?83:81,88,p.adult?87:85);x.moveTo(112,p.adult?87:85);x.quadraticCurveTo(124,p.adult?83:81,136,p.adult?88:86);x.stroke();
 x.strokeStyle="rgba(160,90,70,.6)";x.lineWidth=2;x.beginPath();x.moveTo(101,128);x.lineTo(99,133);x.stroke();
 if(!p.beard){x.strokeStyle="#9a4a42";x.lineWidth=2.4;x.beginPath();x.moveTo(93,143);x.quadraticCurveTo(100,148,107,143);x.stroke()}else{x.strokeStyle="#5a2a22";x.lineWidth=3;x.beginPath();x.moveTo(92,144);x.lineTo(108,144);x.stroke()}
 if(p.glasses){x.strokeStyle="#e0b030";x.lineWidth=3;x.beginPath();x.roundRect(60,94,34,30,8);x.roundRect(106,94,34,30,8);x.moveTo(94,106);x.lineTo(106,106);x.stroke()}
 /* 前髪 */
 if(p.hair==="helm"){x.fillStyle=ilGrad(x,20,90,"#eef2f6","#8a96a4");x.beginPath();x.moveTo(46,86);x.bezierCurveTo(46,30,154,30,154,86);x.closePath();x.fill();x.fillStyle="#e8b830";x.fillRect(44,78,112,10);
  x.fillStyle="#f4f0e6";[[-1],[1]].forEach(([s])=>{x.beginPath();x.moveTo(100+s*50,60);x.quadraticCurveTo(100+s*80,50,100+s*76,12);x.quadraticCurveTo(100+s*66,40,100+s*44,52);x.closePath();x.fill()});return}
 x.fillStyle=hairFill();
 x.beginPath();x.moveTo(48,96);x.bezierCurveTo(40,40,80,22,100,22);x.bezierCurveTo(120,22,160,40,152,96);x.bezierCurveTo(140,60,120,52,100,52);x.bezierCurveTo(80,52,60,60,48,96);x.strokeStyle=HO;x.lineWidth=3;x.stroke();x.fill();
 const B={spiky:[[62,50,58,92,10,-4],[80,46,82,86,11,0],[100,46,96,92,11,0],[118,46,122,86,11,0],[138,50,146,90,10,4]],
  long:[[66,50,60,98,12,-4],[86,46,84,90,12,0],[104,46,106,94,12,0],[124,48,132,92,12,2],[140,54,150,100,9,4]],
  bob:[[64,50,62,94,13,0],[84,48,84,92,13,0],[104,48,104,94,13,0],[124,48,126,92,13,0],[142,54,144,94,10,0]],
  messy:[[60,52,52,92,11,-8],[78,46,84,88,11,4],[96,44,92,94,11,-4],[114,46,122,90,11,6],[134,48,142,86,10,8],[148,58,160,92,8,8]],
  straight:[[66,50,64,96,13,0],[86,48,86,96,13,0],[106,48,106,96,13,0],[126,50,128,96,13,0]],
  short:[[66,48,68,70,12,0],[88,44,90,66,12,0],[110,44,112,66,12,0],[132,48,134,70,12,0]],
  twin:[[64,50,62,96,12,-2],[84,48,86,90,12,0],[104,48,102,96,12,0],[124,48,128,90,12,2],[142,54,146,96,9,2]]}[p.hair]||[];
 B.forEach(([bx,by,tx,ty,w,bd])=>strand(x,bx,by,tx,ty,w,bd,HO));
 /* 横の髪 */
 if(["long","straight","twin","bob"].includes(p.hair)){const L=p.hair==="bob"?150:p.hair==="twin"?120:170;[[50,46],[150,154]].forEach(([bx,tx])=>{x.beginPath();x.moveTo(bx-6,70);x.quadraticCurveTo(tx-8,L*.6,tx-2,L);x.quadraticCurveTo(tx+4,L*.6,bx+8,72);x.closePath();x.fill()})}
 if(p.hair==="spiky"||p.hair==="messy"){[[50,44],[150,156]].forEach(([bx,tx])=>{x.beginPath();x.moveTo(bx-6,72);x.quadraticCurveTo(tx-4,100,tx,118);x.quadraticCurveTo(tx+4,96,bx+8,74);x.closePath();x.fill()})}
 /* つやの光 */
 x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=4;x.beginPath();x.arc(100,78,40,Math.PI*1.18,Math.PI*1.42);x.stroke();x.beginPath();x.arc(100,78,40,Math.PI*1.55,Math.PI*1.75);x.stroke();
 /* 毛すじ */
 x.strokeStyle=ilShade(H,-.42);x.lineWidth=1.6;B.forEach(([bx,by,tx,ty])=>{x.beginPath();x.moveTo(bx,by+8);x.quadraticCurveTo((bx+tx)/2,(by+ty)/2+6,tx,ty-4);x.stroke()});
 if(p.ahoge){x.strokeStyle=H;x.lineWidth=5;x.beginPath();x.moveTo(104,26);x.bezierCurveTo(108,6,128,4,122,18);x.stroke()}
 if(p.band){x.fillStyle=p.band;x.beginPath();x.moveTo(50,70);x.quadraticCurveTo(100,44,150,70);x.lineTo(150,78);x.quadraticCurveTo(100,52,50,78);x.closePath();x.fill();if(p.hair==="messy"){x.beginPath();x.ellipse(152,76,9,6,.6,0,7);x.fill();x.fillRect(152,78,6,22)}}
 if(p.ribbon){x.fillStyle=p.ribbon;[[-1],[1]].forEach(([s])=>{const cx=100+s*52,cy=56;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx-14,cy-12);x.lineTo(cx-14,cy+12);x.closePath();x.moveTo(cx,cy);x.lineTo(cx+14,cy-12);x.lineTo(cx+14,cy+12);x.closePath();x.fill();x.fillStyle=ilShade(p.ribbon,-.3);x.beginPath();x.arc(cx,cy,4,0,7);x.fill();x.fillStyle=p.ribbon})}
 if(p.hat){const C=p.c,T=p.trim;x.fillStyle=ilGrad(x,-10,60,ilShade(C,.15),ilShade(C,-.25));x.beginPath();x.moveTo(52,50);x.bezierCurveTo(70,10,110,-6,150,-6);x.bezierCurveTo(130,6,128,30,150,50);x.closePath();x.fill();
  x.fillStyle=T;x.fillRect(54,40,96,9);x.fillStyle=ilGrad(x,44,64,ilShade(C,.1),ilShade(C,-.3));x.beginPath();x.ellipse(100,54,74,11,0,0,7);x.fill()}}
/* 肩まわり（顔グラ用） */
function ilBust(x,p,promo){const C=p.c,Cd=ilShade(C,-.28);
 if(promo||p.hood){x.fillStyle=p.k||ilShade(C,-.2);x.beginPath();x.moveTo(20,200);x.bezierCurveTo(26,170,60,158,100,158);x.bezierCurveTo(140,158,174,170,180,200);x.closePath();x.fill()}
 x.fillStyle=ilGrad(x,160,200,C,Cd);x.beginPath();x.moveTo(30,200);x.bezierCurveTo(34,176,62,166,90,164);x.lineTo(110,164);x.bezierCurveTo(138,166,166,176,170,200);x.closePath();x.fill();
 if(p.out==="armor"){x.fillStyle=ilGrad(x,160,196,"#f2f6fa","#8a96a6");[[50],[150]].forEach(([cx])=>{x.beginPath();x.ellipse(cx,182,22,15,0,0,7);x.fill()});x.fillRect(80,172,40,28);x.fillStyle="#e8b830";x.fillRect(80,172,40,3)}
 if(p.out==="robe"){x.strokeStyle=p.trim||"#d9a53a";x.lineWidth=4;x.beginPath();x.moveTo(84,164);x.lineTo(100,194);x.lineTo(116,164);x.stroke();x.beginPath();x.moveTo(100,194);x.lineTo(100,200);x.stroke()}
 if(p.out==="tunic"){x.fillStyle=ilShade(C,.2);x.beginPath();x.moveTo(86,164);x.lineTo(100,182);x.lineTo(114,164);x.closePath();x.fill()}
 if(promo){x.fillStyle="#e8b830";x.beginPath();x.ellipse(50,174,14,5,0,0,7);x.ellipse(150,174,14,5,0,0,7);x.fill()}
 if(p.scarf){x.fillStyle=p.k;x.beginPath();x.moveTo(80,156);x.quadraticCurveTo(100,170,120,156);x.lineTo(124,172);x.quadraticCurveTo(100,184,76,172);x.closePath();x.fill();x.fillRect(110,170,14,30)}}
/* 二頭身の体（立ち絵用）。頭は ilHead を縮めて上にのせる */
function ilSDBody(x,p,promo){const C=p.c,Cd=ilShade(C,-.3),W=p.big?1.15:1,top=p.dwarf?136:128;
 if(promo||p.hood||p.k&&p.out==="armor"){x.fillStyle=p.k||Cd;x.beginPath();x.moveTo(100-30*W,top);x.lineTo(100+30*W,top);x.lineTo(100+40*W,192);x.lineTo(100-40*W,192);x.closePath();x.fill()}
 /* 足 */
 x.fillStyle="#3a2a24";x.beginPath();x.roundRect(78,182,18,12,5);x.roundRect(104,182,18,12,5);x.fill();
 if(p.out!=="robe"){x.fillStyle=ilShade(C,-.45);x.fillRect(80,168,16,16);x.fillRect(104,168,16,16)}
 /* 胴 */
 x.fillStyle=ilGrad(x,top,190,C,Cd);x.beginPath();if(p.out==="robe"){x.moveTo(100-22*W,top);x.lineTo(100+22*W,top);x.lineTo(100+32*W,186);x.lineTo(100-32*W,186);}else{x.roundRect(100-24*W,top,48*W,44,10)}x.closePath();x.fill();
 if(p.out==="armor"){x.fillStyle=ilGrad(x,top,top+30,"#f2f6fa","#8a96a6");x.beginPath();x.roundRect(100-18*W,top+2,36*W,26,8);x.fill();x.beginPath();x.ellipse(100-26*W,top+6,11,9,0,0,7);x.ellipse(100+26*W,top+6,11,9,0,0,7);x.fill()}
 if(p.out==="robe"){x.strokeStyle=p.trim||"#d9a53a";x.lineWidth=4;x.beginPath();x.moveTo(100,top);x.lineTo(100,186);x.moveTo(100-30*W,180);x.lineTo(100+30*W,180);x.stroke()}
 if(p.out==="tunic"){x.fillStyle="#6a4a2a";x.fillRect(100-24*W,top+30,48*W,6)}
 /* 腕 */
 x.fillStyle=p.out==="armor"?"#c8d0d8":C;x.beginPath();x.roundRect(100-36*W,top+4,12,30,6);x.roundRect(100+24*W,top+4,12,30,6);x.fill();
 x.fillStyle=p.skin;x.beginPath();x.arc(100-30*W,top+36,7,0,7);x.arc(100+30*W,top+36,7,0,7);x.fill();
 if(p.scarf){x.fillStyle=p.k;x.beginPath();x.roundRect(76,top-6,48,14,7);x.fill();x.fillRect(108,top+4,12,26)}
 if(promo){x.fillStyle="#e8b830";x.beginPath();x.ellipse(100-28*W,top+2,12,5,0,0,7);x.ellipse(100+28*W,top+2,12,5,0,0,7);x.fill()}
 /* 武器 */
 const w=p.wpn,a=p.a||"#d9a53a";
 if(w==="sword"){x.fillStyle="#e8eef4";x.fillRect(146,96,9,74);x.fillStyle="#b8c4d0";x.fillRect(151,96,4,74);x.fillStyle="#e8b830";x.fillRect(136,166,28,7);x.fillStyle="#7a4a2a";x.fillRect(146,173,9,16)}
 if(w==="staff"){x.fillStyle="#8a5a2a";x.fillRect(36,80,8,116);x.fillStyle=a;x.beginPath();x.arc(40,74,12,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(36,70,4,0,7);x.fill()}
 if(w==="orb"){x.fillStyle=a;x.beginPath();x.arc(150,166,13,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(145,161,4,0,7);x.fill()}
 if(w==="bow"){x.strokeStyle="#8a5a2a";x.lineWidth=7;x.beginPath();x.arc(66,150,40,Math.PI*.62,Math.PI*1.38);x.stroke();x.strokeStyle="#f4f0e6";x.lineWidth=2;x.beginPath();x.moveTo(48,114);x.lineTo(48,186);x.stroke()}
 if(w==="dagger"){x.fillStyle="#e8eef4";x.fillRect(146,150,7,26);x.fillStyle="#e8b830";x.fillRect(140,174,19,5);x.fillStyle="#7a4a2a";x.fillRect(146,179,7,10)}
 if(w==="axe"){x.fillStyle="#7a4a2a";x.fillRect(150,90,9,104);x.fillStyle=ilGrad(x,86,130,"#eef2f6","#8a96a4");x.beginPath();x.moveTo(158,92);x.quadraticCurveTo(196,100,190,130);x.quadraticCurveTo(176,120,158,122);x.closePath();x.fill()}
 if(w==="hammer"){x.fillStyle="#7a4a2a";x.fillRect(150,110,9,86);x.fillStyle=ilGrad(x,92,124,"#eef2f6","#8a96a4");x.beginPath();x.roundRect(132,92,44,30,6);x.fill()}}
/* 大きく描いてから縮め、透明の境目をくっきりさせ、外側に輪郭をつける */
function ilPixelize(draw,px,outline){const big=document.createElement("canvas");big.width=big.height=px*6;const b=big.getContext("2d");b.scale(px*6/200,px*6/200);draw(b);
 const mid=document.createElement("canvas");mid.width=mid.height=px*2;const m=mid.getContext("2d");m.imageSmoothingEnabled=true;m.imageSmoothingQuality="high";m.drawImage(big,0,0,px*2,px*2);
 const sm=document.createElement("canvas");sm.width=sm.height=px;const s=sm.getContext("2d");s.imageSmoothingEnabled=true;s.imageSmoothingQuality="high";s.drawImage(mid,0,0,px,px);
 const im=s.getImageData(0,0,px,px),d=im.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<110){d[i+3]=0}else{const a=d[i+3]/255;d[i]=Math.round(d[i]/a);d[i+1]=Math.round(d[i+1]/a);d[i+2]=Math.round(d[i+2]/a);d[i+3]=255;
  /* 色数をしぼって、ドット絵らしく */for(let k=0;k<3;k++)d[i+k]=Math.min(255,Math.round(d[i+k]/12)*12)}}
 if(outline){const o=new Uint8ClampedArray(d);const A=(x,y)=>x<0||y<0||x>=px||y>=px?0:o[(y*px+x)*4+3];
  for(let y=0;y<px;y++)for(let x=0;x<px;x++){const i=(y*px+x)*4;if(o[i+3])continue;let nb=-1;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{if(nb<0&&A(x+dx,y+dy))nb=((y+dy)*px+x+dx)*4});
   if(nb>=0){d[i]=o[nb]*.35;d[i+1]=o[nb+1]*.3;d[i+2]=o[nb+2]*.35;d[i+3]=255}}}
 s.putImageData(im,0,0);return sm.toDataURL()}
const ILC={};
function ilBustURL(key,promo,px){px=px||80;const id="B"+key+(promo?1:0)+px;if(ILC[id])return ILC[id];const p=IL[key];
 return ILC[id]=ilPixelize(x=>{x.save();x.translate(0,4);ilBust(x,p,promo);ilHead(x,p);x.restore()},px,false)}
function ilSDURL(key,promo,px){px=px||48;const id="D"+key+(promo?1:0)+px;if(ILC[id])return ILC[id];const p=IL[key];
 return ILC[id]=ilPixelize(x=>{x.save();x.translate(0,62);x.scale(1,.7);ilSDBody(x,p,promo);x.restore();x.save();const s=p.dwarf?.74:.8;x.translate(100-100*s,(p.dwarf?14:4)+(p.hat?12:0));x.scale(s,s);ilHead(x,p);x.restore()},px,true)}
