/* まもののドット絵（16×16）。系統ごとの体に、種ごとの色と飾りを重ねる */
const MBASE={
 slime:["................","................","................","................",
  "......oooo......","....oorrppoo....","...orrppppppo...","..orpppppppppo..","..oppewppewppo..","..oppeeppeeppo..",
  ".oppppppppppppo.",".oqppppppppppqo.",".oqqqqqqqqqqqqo.","..oooooooooooo..","................","................"],
 beast:["................","................","..oo........oo..",".oqpo......opqo.","..oppppppppppo..",".oppppppppppppo.",
  ".oppewppppewppo.",".oppeeppppeeppo.",".opprrqqqqrrppo.",".oppprrqqrrpppo.","..opppprrppppo..","..oqppppppppqo..",
  "..oqqoqqqqoqqo..","..oooo.oo.oooo..","................","................"],
 bird:["................","................","......o..o......","......oaao......",".....oppppo.....","....oprrrppo....",
  "...oppppppppo...","..oppewppewppo..","..oppeeyyeeppo..","..oqpppyypppqo..",".oqppppppppppqo.",".oqqpprrrrppqqo.",
  "..oqpprrrrppqo..","...oooppppooo...",".....yo..oy.....","................"],
 plant:["................","....ooo..ooo....","...olllo.olllo..","....oollllloo...","......olo.......","....oooloooo....",
  "...orrppppppo...","..orppppppppqo..","..oppewppewpqo..","..oppeeppeeppo..","..opppaappppqo..","..oqpppppppqqo..",
  "...oqqqqqqqqo...","....oooooooo....","................","................"],
 dragon:["................","...o........o...","...oho....oho...","....ohooooho....","...oppppppppo...",".o.opewppewpo.o.",
  "oaoopeeppeepooao","oaaoppprrpppoaao","oaaopppqqpppoaao",".oaoprrrrrrpoao.","..ooprrrrrrpoo..","...oprrrrrrpo...",
  "...oqppppppqo...","...oqqo..oqqo...","...ooo....ooo...","................"],
 spirit:["................","................",".......oo.......","......oppo......",".....opprpo.....","....opprrppo....",
  "....oprrrrpo....","...oprrrrrrpo...","...opewrrewpo...","...opeerreepo...","...oprrrrrrpo...","....opprrppo....",
  ".....oppppo.....","......oppo......",".......oo.......","................"]};
/* 飾り：over＝上から描く、under＝透明なところだけに描く */
const MACC={
 crown:{mode:"top",g:[".....c.cc.c.....",".....cccccc.....",".....cjccjc....."]},
 horns:{mode:"over",g:["...h........h...","..hh........hh..","..h..........h.."],row:0},
 bighorns:{mode:"over",g:["..h..........h..","..hh........hh..","...hh......hh..."],row:0},
 wings:{mode:"under",g:["a..............a","aa............aa","aaa..........aaa",".aaa........aaa.","..a..........a.."],row:5},
 flower:{mode:"over",g:["......f..f......",".....ffyyff.....","......ffff......"],row:0},
 drip:{mode:"under",g:["...s........s...","...s........s...","...ss.......s..."],row:13},
 moss:{mode:"over",g:["....l.l..ll.....",".....l....l....."],row:5},
 seed:{mode:"over",g:[".......ll.......","......l..l......"],row:1},
 crest:{mode:"over",g:[".....a..a.a.....","......aaaa......","......oaao......"],row:1},
 bubbles:{mode:"under",g:["b..............b",".b............b.","..............b.","b..............."],row:4},
 ears:{mode:"over",g:["..op........po..","..orp......pro..","..orp......pro.."],row:0},
 sparkle:{mode:"under",g:["..c..........c..","...............c",".c..............","..............c."],row:3},
 star:{mode:"under",g:[".c............c.","ccc..........c..",".c..............","...............c"],row:0},
 halo:{mode:"over",g:[".....cccccc.....","....c......c....",".....cccccc....."],row:0},
 fins:{mode:"under",g:["a..............a","aa............aa",".a............a."],row:9},
 bigleaf:{mode:"over",g:["..lll......lll..",".llll..oo..llll.","..llloollloll...","....olllllllo..."],row:0}};
const MSPR={purun:["slime","#3fa0d8"],purulinga:["slime","#2a72c8",["crown"]],koromofu:["beast","#c8945a"],garumofu:["beast","#8a5a3a",["horns"]],
 piyot:["bird","#f2c84a",[],"#e8783a"],hayabusan:["bird","#6a8ab0",["crest"],"#2a3a6a"],mebuki:["plant","#7ac85a"],hanagoro:["plant","#5aa84a",["flower"]],
 nebaurufu:["beast","#4ab8a8",["drip"]],awadori:["bird","#8ad0f0",["bubbles"],"#4a9ad0"],kokepuru:["slime","#6aa84a",["moss"]],tanetsubame:["bird","#6ab86a",["seed"],"#3a7a3a"],
 grifor:["beast","#d8a83a",["wings"],"#f6e6b0"],morigon:["plant","#3a7a3a",["bigleaf"]],ryunoko:["dragon","#e05a4a",[],"#f0a08a"],doragun:["dragon","#b02a3a",["bighorns"],"#e05a6a"],
 hikaridama:["spirit","#f2e28a"],seireiou:["spirit","#b08ae0",["crown"]],akatsuki:["dragon","#f0903a",["crown"],"#ffd36b"],
 ougonpuru:["slime","#e8b830",["crown","sparkle"]],tsukiusa:["beast","#e6dcf2",["ears"],"#f0a0c0"],nijibane:["bird","#e86ab0",["wings","crest"],"#6ad0f0"],
 sekaiju:["plant","#2f7a4a",["bigleaf","flower"]],hoshikujira:["slime","#3a4a9a",["fins","star"],"#8ab0ff"],kuroganeryu:["dragon","#4a5060",["bighorns"],"#9aa6b8"],
 yumenokami:["spirit","#f0b0e0",["wings","halo"],"#a8e0ff"]};
function mshade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}
function hueRot(hex,deg){const n=parseInt(hex.slice(1),16);let r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}h=(h+deg/360)%1;
 const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,t=x=>{x=(x+1)%1;return x<1/6?p+(q-p)*6*x:x<1/2?q:x<2/3?p+(q-p)*(2/3-x)*6:p};return"#"+[t(h+1/3),t(h),t(h-1/3)].map(v=>Math.round(v*255).toString(16).padStart(2,"0")).join("")}
function monGrid(sp){const [base,,acc]=MSPR[sp];const g=MBASE[base].map(r=>r.split(""));(acc||[]).forEach(a=>{const A=MACC[a];let row=A.row;
  if(A.mode==="top"){row=16;for(let r=0;r<16;r++){if(g[r].slice(5,11).some(c=>c!=="."&&c!==undefined)){row=r;break}}row=Math.max(0,row-3)}
  A.g.forEach((line,i)=>{const r=row+i;if(r<0||r>15)return;for(let x=0;x<16;x++){const ch=line[x];if(!ch||ch===".")continue;if(A.mode==="under"&&g[r][x]!==".")continue;g[r][x]=ch}})});return g}
function monPal(sp,shiny){const [base,col0,,acc0]=MSPR[sp];const col=shiny?hueRot(col0,150):col0;const acc=acc0?(shiny?hueRot(acc0,150):acc0):mshade(col,.35);
 return{o:"#14121c",p:col,q:mshade(col,-.35),r:mshade(col,.45),e:"#14121c",w:"#ffffff",a:acc,y:"#f09a2a",h:"#f2ead6",c:"#ffd36b",j:"#ff3a5a",f:"#ff8ab8",l:"#4aa83a",s:mshade(col,.2),b:"#bfe8ff"}}
const MCACHE={};
function monURL(sp,shiny,k){k=k||4;const key=sp+(shiny?"*":"")+k;if(MCACHE[key])return MCACHE[key];const g=monGrid(sp),P=monPal(sp,shiny);const cv=document.createElement("canvas");cv.width=cv.height=16*k;const c=cv.getContext("2d");
 g.forEach((row,y)=>row.forEach((ch,x)=>{if(ch==="."||!P[ch])return;c.fillStyle=P[ch];c.fillRect(x*k,y*k,k,k)}));return MCACHE[key]=cv.toDataURL()}
if(typeof module!=="undefined")module.exports={MBASE,MACC,MSPR,monGrid,monPal};
