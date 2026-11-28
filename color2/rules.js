/* 色ぬりパズルのルールとステージ（HTMLにも同じものを埋め込む） */
const COL={r:{n:"赤",m:"炎・熱",c:"#e0483a"},b:{n:"青",m:"水・冷たさ",c:"#3a7ee0"},n:{n:"茶",m:"木・土",c:"#9a6a3a"},y:{n:"黄",m:"雷・光",c:"#e8c23a"},p:{n:"桃",m:"心・やさしさ",c:"#f08ab0"}};
const PAINTRULE={I:{r:"."},V:{r:"."},C:{r:"."},F:{b:"."},L:{b:"."},W:{b:"_",n:"="},H:{n:"="},M:{y:"m"},E:{p:".",r:"F",b:"I"}};
const WALK=new Set([".","S","G","_","="]);
const LEVELS=[
 {n:"赤い絵の具",t:"赤は炎の色。氷の壁を溶かせます。",p:{r:1},m:["#########","#S..I..G#","#########"]},
 {n:"燃えるもの",t:"赤で、つるや木箱も燃やせます。",p:{r:2},m:["##########","#S.V..C.G#","##########"]},
 {n:"水と火",t:"青は水の色。火を消し、溶岩を冷やして固めます。",p:{b:2},m:["#########","#S.F....#","#####L###","#G......#","#########"]},
 {n:"橋をかける",t:"茶は木の色。穴や水に橋をかけられます。",p:{n:2},m:["##########","#S.H.....#","#######W##","#G.......#","##########"]},
 {n:"氷の上を",t:"水は青で凍らせても渡れます。でも、絵の具は限られています。",p:{b:1,n:1},m:["###########","#S.W...L.G#","###########"]},
 {n:"からくり",t:"黄は雷の色。からくりを動かすと、扉が開きます。",p:{y:1,r:1},m:["##########","#S...#I.G#","#.M..D.I.#","##########"]},
 {n:"やさしい色",t:"桃は心の色。影の魔物と仲よくなれます。",p:{p:1},m:["#########","#S..E..G#","#########"]},
 {n:"えらびかた",t:"魔物に赤を塗ると燃えだし、青を塗ると凍ってしまいます。",p:{r:1,p:1},m:["###########","#S.E...I.G#","###########"]},
 {n:"回り道",t:"上の道と下の道。絵の具が足りるのはどちらでしょう。",p:{r:1,b:1},m:["###########","#S..W..I.G#","#.#######.#","#..E...L..#","###########"]},
 {n:"総仕上げ",t:"これまでの色をすべて使いましょう。",p:{r:1,b:1,n:1,y:1,p:1},m:["############","#S.V..#..#G#","####.##..#D#","#..M.E.L.H.#","############"]}];
function solve(L){const g0=L.m.map(r=>r.split(""));let sx,sy;g0.forEach((r,y)=>r.forEach((c,x)=>{if(c==="S"){sx=x;sy=y}}));
 const key=(x,y,g,p)=>x+","+y+"|"+g.map(r=>r.join("")).join("/")+"|"+JSON.stringify(p);
 const q=[[sx,sy,g0,Object.assign({},L.p),0]];const seen=new Set([key(sx,sy,g0,L.p)]);
 while(q.length){const [x,y,g,p,d]=q.shift();if(g[y][x]==="G")return d;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;const t=g[ny][nx];
   if(WALK.has(t)){const k=key(nx,ny,g,p);if(!seen.has(k)){seen.add(k);q.push([nx,ny,g,p,d+1])}}
   const R=PAINTRULE[t];if(R)for(const c in R){if(!(p[c]>0))continue;const g2=g.map(r=>r.slice());g2[ny][nx]=R[c];if(t==="M"&&c==="y")g2.forEach(r=>r.forEach((v,i)=>{if(v==="D")r[i]="."}));const p2=Object.assign({},p);p2[c]--;const k=key(x,y,g2,p2);if(!seen.has(k)){seen.add(k);q.push([x,y,g2,p2,d+1])}}}}
 return -1}
if(typeof module!=="undefined")module.exports={LEVELS,solve,PAINTRULE};
