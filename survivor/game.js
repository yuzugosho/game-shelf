/* ========== 本体 ========== */
const cv=document.getElementById("cv"),ctx=cv.getContext("2d"),scr=document.getElementById("scr");
const LC=document.createElement("canvas"),lctx=LC.getContext("2d");
const $=id=>document.getElementById(id);
let VW=800,VH=600,dpr=1;
function resize(){const k=(scr.getBoundingClientRect().width/(scr.clientWidth||1))||1;dpr=Math.min(2,(window.devicePixelRatio||1)*k);VW=scr.clientWidth;VH=scr.clientHeight;cv.width=VW*dpr;cv.height=VH*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);LC.width=Math.ceil(VW/2);LC.height=Math.ceil(VH/2);ctx.imageSmoothingEnabled=false}
const ro=new ResizeObserver(resize);ro.observe(scr);addEventListener("resize",resize);resize();
ETYPE.lantern={n:"灯籠",hp:1,sp:0,dmg:0,r:13,xp:0,col:"#c9a060",shape:"lantern",prop:true};
/* ---------- 保存 ---------- */
let SAVE={gold:0,up:{},evo:{},unlock:{},best:0,seen:{},vol:{bgm:.5,se:.7,on:true},clear:{},ach:{},stats:{kills:0,gold:0,lanterns:0,maxLv:0}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s){for(const k in s)SAVE[k]=s[k];SAVE.clear=SAVE.clear||{};SAVE.ach=SAVE.ach||{};SAVE.stats=Object.assign({kills:0,gold:0,lanterns:0,maxLv:0},SAVE.stats||{})}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(SAVE))}catch(e){}}
AU.vol.bgm=SAVE.vol.bgm;AU.vol.se=SAVE.vol.se;AU.on=SAVE.vol.on!==false;
const upLv=k=>SAVE.up[k]||0;
const unlocked={char:k=>k==="keeper"||!!SAVE.unlock[k],stage:k=>k==="grave"||(k==="forest"&&SAVE.clear.grave)||(k==="lake"&&SAVE.clear.forest)};
/* ---------- 状態 ---------- */
let G=null,keys={},joy=null,charSel="keeper",stageSel="grave",tab="start";
function newGame(stage){const C=CHARS[charSel];const max=C.hp+10*upLv("hp");stage=stage||stageSel;
 G={stage,t:0,p:{x:0,y:0,vx:0,vy:0,hp:max,max,sp:C.sp*(1+.04*upLv("spd")),lv:1,xp:0,next:5,face:1,inv:0,moving:false,col:C.col},
  w:{[C.w]:1},ev:{},ps:Object.assign({},C.ps||{}),cdT:{},en:[],bul:[],eb:[],pools:[],haz:[],gems:[],fx:[],nums:[],parts:[],amb:[],
  kills:0,gold:0,spawnT:0,eliteN:1,boss:false,state:"play",won:false,orbA:0,auraT:0,poolT:0,hitCD:new Map(),rev:upLv("rev"),rr:2+upLv("rr"),
  dmgBy:{},chestQ:[],mines:[],fam:[],shake:0,hitstop:0,freeze:0,cam:{x:0,y:0},flags:{},goldGhost:[70+Math.random()*60,250+Math.random()*80],propT:0,lanterns:0,bossDown:false,dawnMsg:false}}
const pv=k=>G.ps[k]||0;
const cdMul=()=>Math.pow(.92,pv("cd")),areaMul=()=>1+.12*pv("area"),mightMul=()=>(1+.12*pv("might"))*(1+.05*upLv("atk")),durMul=()=>1+.15*pv("dur");
const am=()=>pv("amount");
const critCh=()=>.05+.05*pv("luck")+.02*upLv("luck");
const ST=()=>STAGES[G.stage];
function scale(){return(1+G.t/150)*ST().hpM}
/* ---------- 出現 ---------- */
function spawn(type,o={}){const p=G.p,T=ETYPE[type];const R=o.R??Math.hypot(VW,VH)/2+40;const a=o.ang??Math.random()*Math.PI*2;const sc=T.boss?ST().hpM:T.prop?1:scale();
 const e={type,T,x:o.x??p.x+Math.cos(a)*R,y:o.y??p.y+Math.sin(a)*R,hp:T.hp*sc,max:T.hp*sc,sp:T.sp*(T.boss?1:1+G.t/1200),dmg:T.dmg*(1+G.t/400),r:T.r,xp:T.xp,
  kb:0,kx:0,ky:0,ph:Math.random()*6,flash:0,slow:0,slowF:1,stun:0,st:0,stT:2,dx:0,dy:0,shT:2+Math.random()*2,sq:0,face:1,life:o.life||0,pt:{a:4,b:8,c:6}};
 G.en.push(e);if(!T.prop)SAVE.seen[type]=true;return e}
function poolPick(){const list=ST().pool.filter(([t])=>G.t>=t);let sum=0;list.forEach(l=>sum+=l[2]);let r=Math.random()*sum;for(const l of list){r-=l[2];if(r<=0)return l[1]}return"bat"}
function spawnLogic(dt){const t=G.t;G.spawnT-=dt;
 const rate=Math.min(11,.8+t/40+(t>240?(t-240)/45:0));
 while(G.spawnT<=0){G.spawnT+=1/rate;if(G.en.length<320)spawn(poolPick())}
 if(t>=G.eliteN*60&&G.eliteN<=7){spawn(ELITES[(G.eliteN-1)%3]);G.eliteN++;SE.horn();banner("強い影が近づいてくる…")}
 if(t>=420&&!G.boss){G.boss=true;const b=spawn(ST().boss);G.bossE=b;SE.boss();setMode("boss");G.shake=1;banner(ETYPE[ST().boss].n+"が現れた！",true)}
 if(t>=150&&!G.flags.r1||t>=330&&!G.flags.r2){G.flags[t>=330?"r2":"r1"]=true;const ty=G.stage==="forest"?"wolf":G.stage==="lake"?"bat":"slime";const n=t>=330?36:26;for(let i=0;i<n;i++)spawn(ty,{ang:i/n*Math.PI*2,R:380});banner("囲まれた！")}
 for(let i=0;i<G.goldGhost.length;i++)if(G.goldGhost[i]&&t>=G.goldGhost[i]){G.goldGhost[i]=0;spawn("goldghost",{life:18});banner("金の影が現れた！捕まえよう")}
 if(Math.random()<dt/25&&t>90){const a=Math.random()*Math.PI*2;for(let i=0;i<18;i++)spawn("bat",{ang:a+(i-9)*.06})}
 if(t>=455&&!G.dawnMsg){G.dawnMsg=true;banner("東の空が白んできた…")}
 if(t>=WIN&&G.state==="play"){G.won=true;end()}}
function props(dt){G.propT-=dt;const p=G.p;const ls=G.en.filter(e=>e.T.prop);
 for(const l of ls)if(Math.hypot(l.x-p.x,l.y-p.y)>1500)l.hp=-999;
 if(G.propT<=0&&ls.length<7){G.propT=2.5;const a=Math.random()*Math.PI*2,R=500+Math.random()*450;spawn("lantern",{x:p.x+Math.cos(a)*R,y:p.y+Math.sin(a)*R})}}
function banner(s,big){G.fx.push({k:"msg",s,t:2.6,big})}
function nearest(n){const p=G.p;const L=(VW*VW+VH*VH)/3;const a=[];for(const e of G.en){if(e.T.prop)continue;const d=(e.x-p.x)**2+(e.y-p.y)**2;if(d<L)a.push([e,d])}a.sort((x,y)=>x[1]-y[1]);return a.slice(0,n).map(v=>v[0])}
/* ---------- 粒子 ---------- */
function burst(x,y,col,n,spd,size,glow){for(let i=0;i<n&&G.parts.length<700;i++){const a=Math.random()*Math.PI*2,s=spd*(.3+Math.random()*.7);G.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.35+Math.random()*.35,max:.7,col,s:size*(.6+Math.random()*.6),glow})}}
/* ---------- ダメージ ---------- */
function hurt(e,d,kx,ky,src,kbPow){if(e.hp<=0)return;const crit=!e.T.prop&&Math.random()<critCh();d*=mightMul()*(crit?2:1);e.hp-=d;e.flash=.08;e.sq=.12;
 if(!e.T.boss&&!e.T.elite&&!e.T.prop&&e.st!==2){e.kb=.12*(kbPow||1);e.kx=(kx||0)*(kbPow||1);e.ky=(ky||0)*(kbPow||1)}
 if(G.ev.aura&&G.w.aura&&src==="aura")G.p.hp=Math.min(G.p.max,G.p.hp+.05);
 if(src)G.dmgBy[src]=(G.dmgBy[src]||0)+d;
 crit?SE.crit():SE.hit();if(Math.random()<.35)burst(e.x,e.y,crit?"#ffe680":"#ffffff",2,120,2,true);
 if(G.nums.length<90)G.nums.push({x:e.x+(Math.random()-.5)*10,y:e.y-e.r,v:Math.round(d),t:.7,crit})}
function shoot(x,y,a,o){G.bul.push(Object.assign({x,y,vx:Math.cos(a)*o.sp,vy:Math.sin(a)*o.sp,hit:new Set(),t:1.6},o))}
function areaHit(x,y,R,dmg,src,kbPow,extra){for(const e of G.en){const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy)||1;if(d<R+e.r){hurt(e,dmg,dx/d,dy/d,src,kbPow);if(extra)extra(e)}}}
/* ---------- 武器 ---------- */
function weapons(dt){const p=G.p;
 for(const k in G.w){if(NEWW.has(k))continue;const l=G.w[k],E=G.ev[k];G.cdT[k]=(G.cdT[k]||0)-dt;if(G.cdT[k]>0)continue;
  if(k==="spark"){const n=(E?5:1+Math.floor(l/2))+am();const ts=nearest(n);if(!ts.length)continue;G.cdT[k]=(E?.35:.75)*cdMul();SE.shot();
   ts.forEach(e=>shoot(p.x,p.y,Math.atan2(e.y-p.y,e.x-p.x),{k,sp:E?520:420,r:(E?9:6)*areaMul(),dmg:E?30:9+5*l,pierce:E?5:l>=4?2:0,col:E?"#fff0b8":"#ffb84d",glow:1}))}
  if(k==="sickle"){G.cdT[k]=(E?1.1:1.35)*cdMul();SE.slash();
   if(E){const R=170*areaMul();G.fx.push({k:"ring",x:p.x,y:p.y,r:R,t:.25,T:.25,col:"#f3eee2",w:14});areaHit(p.x,p.y,R,60,k)}
   else{const dirs=l>=3?[1,-1]:[p.face];const w=130*areaMul()+l*10,h=46*areaMul();
    dirs.forEach(d=>{G.fx.push({k:"slash",x:p.x,y:p.y,d,w,h,t:.2});for(const e of G.en){const dx=(e.x-p.x)*d;if(dx>-10&&dx<w&&Math.abs(e.y-p.y)<h/2+e.r)hurt(e,14+6*l,d,0,k)}})}}
  if(k==="bolt"){const vis=G.en.filter(e=>!e.T.prop&&Math.abs(e.x-p.x)<VW/2&&Math.abs(e.y-p.y)<VH/2);if(!vis.length)continue;G.cdT[k]=(E?.8:2.1)*cdMul();SE.bolt();
   for(let i=0;i<(E?6:l);i++){const tg=vis[Math.floor(Math.random()*vis.length)];const R=(E?60:44)*areaMul();G.fx.push({k:"bolt",x:tg.x,y:tg.y,r:R,t:.25,seed:Math.random()});burst(tg.x,tg.y,"#e6ccff",6,200,2.5,true);areaHit(tg.x,tg.y,R,E?60:22+11*l,k)}G.shake=Math.max(G.shake,.12)}
  if(k==="ice"){const ts=nearest(1);if(!ts.length&&!E)continue;G.cdT[k]=1.3*cdMul();SE.ice();const n=(E?12:3+l)+am()*2;const base=ts.length?Math.atan2(ts[0].y-p.y,ts[0].x-p.x):0;
   for(let i=0;i<n;i++){const a=E?i*Math.PI*2/n:base+(i-(n-1)/2)*.16;shoot(p.x,p.y,a,{k,sp:360,r:5*areaMul(),dmg:E?20:6+3*l,pierce:E?2:0,t:.9,col:"#bfeeff",freeze:E})}}
  if(k==="fire"){G.cdT[k]=(E?1.6:2.0)*cdMul();SE.fire();const n=(E?3:1+Math.floor(l/3))+am();const ts=nearest(n);
   for(let i=0;i<n;i++){let tx,ty;if(ts[i]){tx=ts[i].x;ty=ts[i].y}else{const a=Math.random()*Math.PI*2;tx=p.x+Math.cos(a)*120;ty=p.y+Math.sin(a)*120}
    G.fx.push({k:"throw",x0:p.x,y0:p.y,x:tx,y:ty,t:.35,T:.35});G.pools.push({x:tx,y:ty,r:(E?80:40+6*l)*areaMul(),t:((E?4:2.5)*durMul())+.35,delay:.35,dmg:E?18:5+3*l,ph:Math.random()*6})}}
  if(k==="needle"){const ts=nearest(1);if(!ts.length)continue;G.cdT[k]=(E?.7:1.1)*cdMul();SE.needle();const n=(E?12:1+l)+am();
   for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2;shoot(p.x,p.y,a,{k,sp:330,r:4,dmg:E?18:7+3*l,pierce:E?2:0,t:2.2,col:"#f0c8ff",home:true})}}
  if(k==="bell"){G.cdT[k]=(E?2.5:3.5)*cdMul();SE.bell();const R=(E?260:120+15*l)*areaMul();G.fx.push({k:"ring",x:p.x,y:p.y,r:R,t:.45,T:.45,col:"#ffd9a0",w:E?10:6});
   areaHit(p.x,p.y,R,E?40:10+5*l,k,2.2,E?e=>{e.stun=1*durMul()}:null);G.shake=Math.max(G.shake,E?.35:.15)}}
 newWeapons(dt);
 if(G.w.orbit){const l=G.w.orbit,E=G.ev.orbit,n=E?8:1+l,R=(E?110:72)*areaMul();G.orbA+=dt*(E?4.5:2.6+l*.2);
  for(let i=0;i<n;i++){const a=G.orbA+i*Math.PI*2/n,ox=p.x+Math.cos(a)*R,oy=p.y+Math.sin(a)*R;
   for(const e of G.en){if((e.x-ox)**2+(e.y-oy)**2<(e.r+11)**2){const last=G.hitCD.get(e)||0;if(G.t-last>.45){G.hitCD.set(e,G.t);hurt(e,E?25:7+3*l,Math.cos(a),Math.sin(a),"orbit")}}}}}
 if(G.w.aura){G.auraT-=dt;if(G.auraT<=0){G.auraT=.45;const l=G.w.aura,E=G.ev.aura,R=(E?150:52+11*l)*areaMul();for(const e of G.en)if((e.x-p.x)**2+(e.y-p.y)**2<(R+e.r)**2)hurt(e,E?14:3+2*l,(e.x-p.x)/R*.5,(e.y-p.y)/R*.5,"aura")}}
 G.poolT-=dt;const tick=G.poolT<=0;if(tick)G.poolT=.4;
 for(const q of G.pools){q.t-=dt;if(q.delay>0){q.delay-=dt;if(q.delay<=0){burst(q.x,q.y,"#ff8a3d",10,180,3,true)}continue}if(tick)for(const e of G.en)if((e.x-q.x)**2+(e.y-q.y)**2<(q.r+e.r)**2)hurt(e,q.dmg,0,0,"fire");if(Math.random()<dt*14)G.parts.push({x:q.x+(Math.random()-.5)*q.r*1.4,y:q.y+(Math.random()-.5)*q.r*.8,vx:0,vy:-40-Math.random()*40,life:.5,max:.5,col:"#ffae4a",s:2.5,glow:true})}
 G.pools=G.pools.filter(q=>q.t>0)}
/* ---------- 追加の武器 ---------- */
const NEWW=new Set(["boomer","beam","mine","familiar"]);
function newWeapons(dt){const p=G.p;
 if(G.w.boomer){const k="boomer",l=G.w[k],E=G.ev[k];G.cdT[k]=(G.cdT[k]||0)-dt;if(G.cdT[k]<=0){const ts=nearest(1);if(ts.length){G.cdT[k]=(E?1.2:1.7)*cdMul();SE.boomer();const n=(E?2:1)+am();const base=Math.atan2(ts[0].y-p.y,ts[0].x-p.x);
  for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.5;G.bul.push({k,x:p.x,y:p.y,dx:Math.cos(a),dy:Math.sin(a),vx:0,vy:0,sp:E?460:380,r:(E?16:10)*areaMul(),dmg:E?30:12+5*l,pierce:999,t:4,hit:new Set(),boom:true,age:0,out:.75,col:"#9fb4ff"})}}}}
 if(G.w.beam){const k="beam",l=G.w[k],E=G.ev[k];G.cdT[k]=(G.cdT[k]||0)-dt;if(G.cdT[k]<=0){const ts=nearest(1);if(ts.length||E){G.cdT[k]=(E?1.4:2.3)*cdMul();SE.beam();const base=ts.length?Math.atan2(ts[0].y-p.y,ts[0].x-p.x):0;const angs=E?[0,1,2,3].map(i=>base+i*Math.PI/2):[base];const len=520*areaMul(),w=(E?30:12+l*2)*areaMul();
  for(const a of angs){const c=Math.cos(a),s=Math.sin(a);G.fx.push({k:"beam",x:p.x,y:p.y,a,len,w,t:.3});for(const e of G.en){const dx=e.x-p.x,dy=e.y-p.y,al=dx*c+dy*s;if(al<0||al>len)continue;if(Math.abs(-dx*s+dy*c)<w/2+e.r)hurt(e,E?50:18+8*l,c,s,k)}}G.shake=Math.max(G.shake,.1)}}}
 if(G.w.mine){const k="mine",l=G.w[k],E=G.ev[k];G.cdT[k]=(G.cdT[k]||0)-dt;const max=(4+l)*(E?2:1);if(G.cdT[k]<=0&&G.mines.length<max){G.cdT[k]=(E?.5:.9)*cdMul();G.mines.push({x:p.x,y:p.y,arm:.5,t:14*durMul(),ph:Math.random()*6});SE.minePut()}
  for(const m of G.mines){m.t-=dt;if(m.arm>0){m.arm-=dt;continue}for(const e of G.en){if(e.T.prop)continue;if((e.x-m.x)**2+(e.y-m.y)**2<(e.r+20)**2){m.t=0;const R=(E?120:70+6*l)*areaMul();areaHit(m.x,m.y,R,E?48:20+8*l,k,1.6);SE.boom();G.fx.push({k:"ring",x:m.x,y:m.y,r:R,t:.3,T:.3,col:"#ff9ab0",w:10});burst(m.x,m.y,"#ffb0c0",14,260,3,true);G.shake=Math.max(G.shake,.18);
   if(E)G.pools.push({x:m.x,y:m.y,r:R*.6,t:2*durMul(),delay:0,dmg:10,ph:0});break}}}
  G.mines=G.mines.filter(m=>m.t>0)}else G.mines.length=0;
 if(G.w.familiar){const k="familiar",l=G.w[k],E=G.ev[k];const n=E?3:1+(l>=3?1:0)+(l>=5?1:0);while(G.fam.length<n)G.fam.push({x:p.x,y:p.y,cd:0,tg:null,ph:Math.random()*6});G.fam.length=n;
  G.fam.forEach((f,i)=>{f.cd-=dt;f.ph+=dt*3;if(!f.tg||f.tg.hp<=0||Math.hypot(f.tg.x-p.x,f.tg.y-p.y)>360){const c=nearest(4);f.tg=c[i%Math.max(1,c.length)]||null}
   let tx,ty;if(f.tg&&f.cd<=0){tx=f.tg.x;ty=f.tg.y}else{const a=f.ph+i*Math.PI*2/n;tx=p.x+Math.cos(a)*40;ty=p.y+Math.sin(a)*30-10}
   const dx=tx-f.x,dy=ty-f.y,dd=Math.hypot(dx,dy)||1,sp=(E?560:430)*dt;if(dd>sp){f.x+=dx/dd*sp;f.y+=dy/dd*sp}else{f.x=tx;f.y=ty}
   if(f.tg&&f.cd<=0&&Math.hypot(f.tg.x-f.x,f.tg.y-f.y)<f.tg.r+10){hurt(f.tg,E?30:10+4*l,dx/dd,dy/dd,k);SE.bite();f.cd=E?.35:.65;if(E)p.hp=Math.min(p.max,p.hp+.3);burst(f.x,f.y,"#ffb0e0",3,100,2,true)}})}else G.fam.length=0}
/* ---------- 敵の動き ---------- */
function bossAI(e,dt,d,vx,vy){const p=G.p;e.pt.a-=dt;e.pt.b-=dt;e.pt.c-=dt;const ring=(n,spd,off,col)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(off||0);G.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,dmg:e.dmg*.5,t:5,r:7,col})}SE.enemyShot()};
 if(e.type==="batlord"){if(e.pt.a<=0){e.pt.a=5;ring(16,170,0,"#ff6a7a")}if(e.pt.b<=0){e.pt.b=9;for(let i=0;i<8;i++)spawn("bat",{x:e.x+Math.cos(i)*60,y:e.y+Math.sin(i)*60})}return 1}
 if(e.type==="spirit"){if(e.pt.a<=0){e.pt.a=6;const a=Math.random()*Math.PI*2;burst(e.x,e.y,"#bfe8d0",16,200,3,true);e.x=p.x+Math.cos(a)*240;e.y=p.y+Math.sin(a)*240;burst(e.x,e.y,"#bfe8d0",16,200,3,true)}
  if(e.pt.b<=0){e.pt.b=7;e.spiral=2}if(e.spiral>0){e.spiral-=dt;e.pt.c-=dt*6;if(e.pt.c<=0){e.pt.c=.6;const a=G.t*5;for(let k=0;k<3;k++){const aa=a+k*Math.PI*2/3;G.eb.push({x:e.x,y:e.y,vx:Math.cos(aa)*150,vy:Math.sin(aa)*150,dmg:e.dmg*.4,t:5,r:6,col:"#9fffd0"})}SE.enemyShot()}}return .8}
 if(e.type==="queen"){if(e.pt.a<=0){e.pt.a=4;ring(20,140,G.t,"#bfeeff")}if(e.pt.b<=0){e.pt.b=8;G.haz.push({x:p.x,y:p.y,r:110,t:5,arm:1})}return .7}
 return 1}
function enemyAI(e,dt){const p=G.p;let dx=p.x-e.x,dy=p.y-e.y;const d=Math.hypot(dx,dy)||1;
 if(e.T.prop)return d;
 if(e.stun>0){e.stun-=dt;return d}
 if(G.freeze>0&&!e.T.boss)return d;
 let sp=e.sp*(e.slow>0?e.slowF:1);if(e.slow>0)e.slow-=dt;
 if(e.kb>0){e.kb-=dt;e.x+=e.kx*260*dt;e.y+=e.ky*260*dt;return d}
 let vx=dx/d,vy=dy/d;
 if(e.T.boss)sp*=bossAI(e,dt,d,vx,vy);
 const ty=e.type;
 if(ty==="ghost"||ty==="spirit"){e.ph+=dt*3;const s=Math.sin(e.ph)*.6;const nx=vx-vy*s,ny=vy+vx*s;vx=nx;vy=ny}
 if(ty==="wisp"){e.ph+=dt*5;const s=Math.sin(e.ph)*1.1;const nx=vx-vy*s,ny=vy+vx*s;vx=nx;vy=ny}
 if(ty==="wolf"){const s=Math.sin(e.ph)*.5;const nx=vx-vy*s,ny=vy+vx*s;vx=nx;vy=ny}
 if(ty==="goldghost"){vx=-vx;vy=-vy;e.ph+=dt*2;const s=Math.sin(e.ph)*.8;const nx=vx-vy*s,ny=vy+vx*s;vx=nx;vy=ny;e.life-=dt;if(e.life<=0){e.hp=-999;e.escaped=true}}
 if(ty==="archer"||ty==="queen"){if(ty==="archer"){if(d<200){vx=-vx*.6;vy=-vy*.6}else if(d<260){vx*=.1;vy*=.1}}e.shT-=dt;if(ty==="archer"&&e.shT<=0&&d<420){e.shT=2.6;const a=Math.atan2(dy,dx);G.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,dmg:8*(1+G.t/400),t:4,r:5,col:"#d9a0ff"});SE.enemyShot()}}
 if(ty==="charger"||ty==="eliteBeast"){e.stT-=dt;if(e.st===0&&e.stT<=0&&d<340){e.st=1;e.stT=.95;e.dx=vx;e.dy=vy}else if(e.st===1){sp=0;if(e.stT<=0){e.st=2;e.stT=.45}}else if(e.st===2){vx=e.dx;vy=e.dy;sp=ty==="eliteBeast"?400:330;if(Math.random()<.5)G.parts.push({x:e.x,y:e.y,vx:0,vy:0,life:.3,max:.3,col:e.T.col,s:e.r*.5});if(e.stT<=0){e.st=0;e.stT=2.8}}}
 if(Math.abs(vx)>.1)e.face=vx>0?1:-1;
 e.x+=vx*sp*dt;e.y+=vy*sp*dt;return d}
/* ---------- 更新 ---------- */
function update(dt){const p=G.p;G.t+=dt;if(G.freeze>0)G.freeze-=dt;
 let mx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),my=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);
 if(joy&&joy.on){const dx=joy.x-joy.ox,dy=joy.y-joy.oy,d=Math.hypot(dx,dy);if(d>8){mx=dx/Math.max(d,40);my=dy/Math.max(d,40)}}
 const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
 let sp=p.sp*(1+.1*pv("speed"));let inHaz=false;for(const h of G.haz)if(h.arm<=0&&(h.x-p.x)**2+(h.y-p.y)**2<h.r*h.r)inHaz=true;if(inHaz)sp*=.45;
 if(ST().ice){p.vx+=mx*sp*3.2*dt;p.vy+=my*sp*3.2*dt;const f=Math.pow(.18,dt);p.vx*=f;p.vy*=f;const v=Math.hypot(p.vx,p.vy);if(v>sp*1.15){p.vx*=sp*1.15/v;p.vy*=sp*1.15/v}}else{p.vx=mx*sp;p.vy=my*sp}
 p.x+=p.vx*dt;p.y+=p.vy*dt;p.moving=Math.hypot(p.vx,p.vy)>20;if(Math.abs(mx)>.1)p.face=mx>0?1:-1;
 if(pv("regen"))p.hp=Math.min(p.max,p.hp+.4*pv("regen")*dt);
 spawnLogic(dt);if(G.state!=="play")return;props(dt);weapons(dt);
 for(const b of G.bul){if(b.boom){b.age+=dt;if(!b.back&&b.age>=b.out){b.back=true;b.hit.clear()}if(b.back){const dx=p.x-b.x,dy=p.y-b.y,dd=Math.hypot(dx,dy)||1;b.vx=dx/dd*b.sp*1.1;b.vy=dy/dd*b.sp*1.1;if(dd<22)b.t=0}else{const kk=Math.max(.12,1-b.age/b.out);b.vx=b.dx*b.sp*kk;b.vy=b.dy*b.sp*kk}}
  if(b.home){const ts=b.tg&&b.tg.hp>0?b.tg:(b.tg=nearest(1)[0]);if(ts){const a=Math.atan2(b.vy,b.vx),ta=Math.atan2(ts.y-b.y,ts.x-b.x);let da=ta-a;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;const na=a+Math.max(-7*dt,Math.min(7*dt,da));b.vx=Math.cos(na)*b.sp;b.vy=Math.sin(na)*b.sp}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;for(const e of G.en){if(b.t<=0)break;if(b.hit.has(e))continue;if((e.x-b.x)**2+(e.y-b.y)**2<(e.r+b.r)**2){b.hit.add(e);
  hurt(e,b.dmg,b.vx/b.sp,b.vy/b.sp,b.k);if(b.k==="ice"){e.slow=(b.freeze?1.6:1.2)*durMul();e.slowF=b.freeze?0:.5}if(b.home)b.tg=null;if(b.pierce--<=0){b.t=0;burst(b.x,b.y,b.col,3,90,2,true)}}}}
 G.bul=G.bul.filter(b=>b.t>0);
 if(p.inv>0)p.inv-=dt;
 const hit=dmg=>{if(p.inv>0||dmg<=0)return;p.hp-=dmg;p.inv=.6;SE.hurt();G.shake=Math.max(G.shake,.35);G.fx.push({k:"hit",t:.18});burst(p.x,p.y,"#ff6070",8,160,2.5);
  if(p.hp<=0){if(G.rev>0){G.rev--;p.hp=p.max*.5;p.inv=2;SE.revive();banner("灯がふたたびともった！",true);G.fx.push({k:"ring",x:p.x,y:p.y,r:300,t:.6,T:.6,col:"#ffd36b",w:16});for(const e of G.en){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<300&&!e.T.boss)e.hp=-1}}else{p.hp=0;end()}}};
 for(const b of G.eb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;if((b.x-p.x)**2+(b.y-p.y)**2<(12+b.r)**2){b.t=0;hit(b.dmg)}}
 G.eb=G.eb.filter(b=>b.t>0);
 for(const h of G.haz){h.t-=dt;if(h.arm>0)h.arm-=dt}G.haz=G.haz.filter(h=>h.t>0);
 const far=Math.hypot(VW,VH)*.9;
 for(const e of G.en){e.flash=Math.max(0,e.flash-dt);e.sq=Math.max(0,e.sq-dt);const d=enemyAI(e,dt);
  if(!e.T.prop&&d>far&&!e.T.boss&&!e.T.elite&&e.type!=="goldghost"){const a=Math.atan2(p.vy||Math.random()-.5,p.vx||Math.random()-.5)+(Math.random()-.5);const R=Math.hypot(VW,VH)/2+30;e.x=p.x+Math.cos(a)*R;e.y=p.y+Math.sin(a)*R}
  if(!e.T.prop&&d<e.r+12&&e.stun<=0)hit(e.dmg);if(G.state!=="play")return}
 for(let i=0;i<G.en.length;i+=2){const a=G.en[i],b=G.en[(i+7)%G.en.length];if(a===b||a.T.prop||b.T.prop)continue;const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||1,mn=a.r+b.r;if(d<mn){const k=(mn-d)/2/d;a.x+=dx*k;a.y+=dy*k;b.x-=dx*k;b.y-=dy*k}}
 const born=[];
 G.en=G.en.filter(e=>{if(e.hp>0)return true;G.hitCD.delete(e);if(e.hp<=-999&&e.T.prop)return false;if(e.escaped){banner("金の影は逃げてしまった…");return false}
  const T=e.T;
  if(T.prop){G.lanterns++;SE.lantern();burst(e.x,e.y,"#ffcf6a",14,200,2.5,true);const r=Math.random();
   G.gems.push(r<.45?{x:e.x,y:e.y,gold:5}:r<.7?{x:e.x,y:e.y,heal:30}:r<.82?{x:e.x,y:e.y,item:"magnet"}:r<.93?{x:e.x,y:e.y,item:"holy"}:{x:e.x,y:e.y,item:"clock"});return false}
  G.kills++;SE.kill();burst(e.x,e.y,T.col,T.boss?60:T.elite?30:7,T.boss?380:T.elite?260:150,T.boss?5:3);
  if(T.boss){for(let i=0;i<30;i++)G.gems.push({x:e.x+Math.random()*80-40,y:e.y+Math.random()*80-40,v:5});G.gems.push({x:e.x,y:e.y,chest:3});G.gems.push({x:e.x+30,y:e.y,gold:60});banner(T.n+"を倒した！",true);G.shake=1.2;G.hitstop=.25;G.bossDown=true;setMode("play")}
  else if(T.elite){G.gems.push({x:e.x,y:e.y,chest:Math.random()<.1+.05*pv("luck")?3:1});G.gems.push({x:e.x+24,y:e.y,gold:10});G.shake=Math.max(G.shake,.5);G.hitstop=.08;if(e.type==="eliteSlime")for(let i=0;i<6;i++)born.push(["slime",e.x+Math.cos(i)*30,e.y+Math.sin(i)*30])}
  else if(e.type==="goldghost"){for(let i=0;i<12;i++)G.gems.push({x:e.x+Math.random()*60-30,y:e.y+Math.random()*60-30,gold:3});G.hitstop=.06;banner("金の影をつかまえた！")}
  else{if(Math.random()<.9)G.gems.push({x:e.x,y:e.y,v:e.xp});if(Math.random()<(.025+.01*pv("luck"))*ST().goldM)G.gems.push({x:e.x+8,y:e.y,gold:1});if(Math.random()<.003)G.gems.push({x:e.x,y:e.y,heal:20})}
  if(e.type==="splitter"){born.push(["mini",e.x-10,e.y],["mini",e.x+10,e.y])}return false});
 born.forEach(([ty,x,y])=>spawn(ty,{x,y}));
 const mag=60*(1+.35*pv("magnet"));
 for(const g of G.gems){const dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy)||1;if(d<mag||g.pull){g.pull=true;const s=Math.max(300,d*6);g.x+=dx/d*s*dt;g.y+=dy/d*s*dt}
  if(d<18){g.got=true;
   if(g.heal){p.hp=Math.min(p.max,p.hp+g.heal);SE.heal();burst(p.x,p.y,"#ff8a9a",8,120,2.5,true)}
   else if(g.gold){G.gold+=g.gold;SE.gold()}
   else if(g.chest){G.chestQ.push(g.chest===true?1:g.chest)}
   else if(g.item==="magnet"){SE.vacuum();G.gems.forEach(x=>{if(x.v)x.pull=true});banner("光のかけらを引き寄せた！")}
   else if(g.item==="holy"){SE.holy();G.shake=.9;G.fx.push({k:"flash",t:.4,col:"255,240,200"});for(const e of G.en)if(!e.T.boss&&!e.T.prop&&Math.abs(e.x-p.x)<VW/2+40&&Math.abs(e.y-p.y)<VH/2+40)hurt(e,9999,0,0,null);banner("聖なる火が影を焼きはらった！")}
   else if(g.item==="clock"){SE.freeze();G.freeze=6;banner("時が止まった！")}
   else{SE.gem();p.xp+=g.v*(1+.06*upLv("xp"))*(1+.08*pv("growth"))}}}
 G.gems=G.gems.filter(g=>!g.got);if(G.gems.length>500){const keep=G.gems.filter(g=>!g.v);G.gems=keep.concat(G.gems.filter(g=>g.v).slice(-400))}
 if(G.chestQ.length){openChest(G.chestQ.shift());return}
 if(p.xp>=p.next){p.xp-=p.next;p.lv++;p.next=Math.round(4+p.lv*3+Math.pow(Math.max(0,p.lv-15),1.6));levelUp()}}
function updateFx(dt){for(const f of G.fx)f.t-=dt;G.fx=G.fx.filter(f=>f.t>0);for(const n of G.nums){n.t-=dt;n.y-=36*dt}G.nums=G.nums.filter(n=>n.t>0);
 for(const q of G.parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.92;q.vy*=.92}G.parts=G.parts.filter(q=>q.life>0);
 G.shake=Math.max(0,G.shake-dt*2.2);
 const st=G.stage,c=G.cam;while(G.amb.length<40){G.amb.push({x:c.x+(Math.random()-.5)*VW*1.4,y:c.y+(Math.random()-.5)*VH*1.4,ph:Math.random()*6,s:Math.random()})}
 for(const a of G.amb){a.ph+=dt;if(st==="lake"){a.y+=(20+a.s*25)*dt;a.x+=Math.sin(a.ph)*12*dt}else if(st==="forest"){a.y-=(6+a.s*8)*dt;a.x+=Math.sin(a.ph*.7)*10*dt}else{a.x+=Math.cos(a.ph*.8)*16*dt;a.y+=Math.sin(a.ph*1.1)*12*dt}
  if(Math.abs(a.x-c.x)>VW*.8||Math.abs(a.y-c.y)>VH*.8){a.x=c.x+(Math.random()-.5)*VW*1.4;a.y=c.y+(Math.random()-.5)*VH*1.4}}}
/* ---------- 宝箱・レベルアップ ---------- */
function canEvo(){return Object.keys(G.w).filter(k=>!G.ev[k]&&G.w[k]>=MAXL&&pv(EVO[k].p)>0)}
function showModal(html){$("box").innerHTML=html;$("modal").classList.add("on");$("box").classList.remove("anim");void $("box").offsetWidth;$("box").classList.add("anim")}
/* 宝箱の演出：落ちてくる→揺れる→はじけて開く→光の柱と金貨→中身が浮かび上がる */
const CH_LID=[".oooooooooooooo.",".obbbbbbbbbbbbo.",".ogbbbbbbbbbbgo.",".oddddddddddddo."];
const CH_BODY=[".oggggoyyoggggo.",".obbbbboobbbbbo.",".obbbbbbbbbbbbo.",".ogbbbbbbbbbbgo.",".oddddddddddddo.",".oooooooooooooo."];
function drawGrid(c,grid,x,y,k,pal){for(let r=0;r<grid.length;r++)for(let i=0;i<16;i++){const ch=grid[r][i];if(ch==="."||!pal[ch])continue;c.fillStyle=pal[ch];c.fillRect(Math.round(x+i*k),Math.round(y+r*k),k,k)}}
let chestAnim=null;
function rollReward(){const ce=canEvo();if(ce.length){const k=ce[0];G.ev[k]=true;const first=!SAVE.evo[k];SAVE.evo[k]=true;save();return{t:"evo",k,first}}
 const c=[];for(const k in G.w)if(G.w[k]<MAXL)c.push(["w",k]);for(const k in G.ps)if(G.ps[k]<MAXL)c.push(["p",k]);
 if(c.length){const [t,k]=c[Math.floor(Math.random()*c.length)];if(t==="w")G.w[k]++;else{G.ps[k]++;if(k==="hp"){G.p.max+=20;G.p.hp+=20}}return{t,k,lv:t==="w"?G.w[k]:G.ps[k]}}
 G.p.hp=G.p.max;G.gold+=20;return{t:"heal"}}
function openChest(n){n=n||1;const rewards=[];for(let i=0;i<n;i++)rewards.push(rollReward());const evo=rewards.some(r=>r.t==="evo");
 if(rewards.every(r=>r.t==="heal")){SE.chest();burst(G.p.x,G.p.y,"#ffd36b",20,220,3,true);banner("宝箱：HP全回復・金貨＋"+20*n);return}
 G.state="chest";setDuck(true);
 showModal(`<canvas id="chestCv" class="chestCv" width="360" height="250" aria-label="宝箱"></canvas><div id="chestRes" class="chestRes" aria-live="polite"></div><div class="row c"><button class="go" id="closeChest" disabled>つづける</button></div><p class="c sm skipHint">画面を押すと早送りできます</p>`);
 chestAnim={t:0,evo,rewards,coins:[],sparks:[],burst:false,ticks:0,shown:0,done:false,last:performance.now()};
 $("chestCv").addEventListener("click",()=>{const A=chestAnim;if(!A)return;if(A.t<1.5)A.t=1.5;else A.t=Math.max(A.t,1.7+A.rewards.length*.3+.3)});
 requestAnimationFrame(chestLoop)}
function rewardIcon(r){return r.t==="evo"?WEP[r.k].ic:r.t==="w"?WEP[r.k].ic:r.t==="p"?PAS[r.k].ic:"♥"}
function rewardText(r){if(r.t==="evo")return `<div class="evo"><span>${WEP[r.k].name}</span><b>→</b><span class="g">${EVO[r.k].name}</span></div><p class="c sm">${EVO[r.k].d}${r.first?"<br><span class='g'>図鑑に新しく登録されました</span>":""}</p>`;
 if(r.t==="heal")return `<p class="c">HPが全回復し、金貨を20枚手に入れました</p>`;
 const n=r.t==="w"?WEP[r.k].name:PAS[r.k].name;return `<p class="c"><b style="color:${r.t==="w"?WEP[r.k].col:"#fff"}">${rewardIcon(r)} ${n}</b> が Lv${r.lv} になりました</p>`}
function chestLoop(now){const A=chestAnim;const cv2=$("chestCv");if(!A||G.state!=="chest"||!cv2){chestAnim=null;return}
 const dt=Math.min(.05,(now-A.last)/1000);A.last=now;A.t+=dt;const t=A.t,c=cv2.getContext("2d"),W=360,H=250,cx=180,k=6,y0=128;
 c.clearRect(0,0,W,H);c.imageSmoothingEnabled=false;
 const tickAt=[.55,.85,1.1,1.3,1.43];while(A.ticks<tickAt.length&&t>=tickAt[A.ticks]){if(AU.ok())AU.tone(mtof(64+A.ticks*3),AU.now(),.08,{type:"square",v:.06,lp:2500});A.ticks++}
 if(t>=1.5&&!A.burst){A.burst=true;A.evo?SE.evolve():SE.chest();if(AU.ok()){AU.noise(AU.now(),.4,{v:.18,f:3000,to:300,type:"lowpass"})}
  for(let i=0;i<(A.evo?46:28);i++){const a=-Math.PI/2+(Math.random()-.5)*1.9,s=260+Math.random()*260;A.coins.push({x:cx,y:y0+20,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*6})}}
 const gold=A.evo?"255,211,107":"255,190,110";
 /* 光の放射 */
 if(t>=1.5){const a=Math.min(1,(t-1.5)*3);c.save();c.translate(cx,y0+18);c.rotate(t*.5);for(let i=0;i<14;i++){c.rotate(Math.PI*2/14);c.fillStyle=`rgba(${gold},${(i%2?.10:.2)*a})`;c.beginPath();c.moveTo(0,0);c.lineTo(-16,-260);c.lineTo(16,-260);c.closePath();c.fill()}c.restore();
  const g=c.createRadialGradient(cx,y0+18,0,cx,y0+18,120);g.addColorStop(0,`rgba(${gold},${.55*a})`);g.addColorStop(1,`rgba(${gold},0)`);c.fillStyle=g;c.fillRect(0,0,W,H);
  const bm=c.createLinearGradient(0,0,0,y0+24);bm.addColorStop(0,`rgba(255,250,220,0)`);bm.addColorStop(1,`rgba(255,250,220,${.5*a})`);c.fillStyle=bm;c.fillRect(cx-36,0,72,y0+24)}
 else{const g=c.createRadialGradient(cx,y0+18,0,cx,y0+18,90);g.addColorStop(0,`rgba(${gold},${.15+.25*(t/1.5)})`);g.addColorStop(1,`rgba(${gold},0)`);c.fillStyle=g;c.fillRect(0,0,W,H)}
 /* 宝箱 */
 const pal={o:"#0a0910",b:A.evo?"#b07a2a":"#8a5530",g:"#ffd36b",d:A.evo?"#7a4e14":"#5a3418",y:"#fff2b0"};
 let dy=0,dx=0;if(t<.35){const p=t/.35;dy=-150*(1-p)*(1-p)+(p>.8?Math.sin((p-.8)*15)*6:0)}else if(t<1.5){const amp=(t-.35)*5;dx=Math.sin(t*55)*amp;dy=-Math.abs(Math.sin(t*27))*amp*.6}
 const bx=cx-8*k+dx,by=y0+dy;
 c.fillStyle="#0007";c.beginPath();c.ellipse(cx,y0+10*k+4,7*k,k*1.4,0,0,7);c.fill();
 const body=t>=1.5?[".oyyyyyyyyyyyyo."].concat(CH_BODY.slice(1)):CH_BODY;drawGrid(c,body,bx,by+4*k,k,pal);
 if(t<1.5)drawGrid(c,CH_LID,bx,by,k,pal);else{const p=t-1.5;c.save();c.globalAlpha=Math.max(0,1-p*1.4);c.translate(cx-60*p,y0-260*p+420*p*p);c.rotate(-p*3);drawGrid(c,CH_LID,-8*k,-2*k,k,pal);c.restore()}
 if(t<1.5&&Math.random()<t*.5)A.sparks.push({x:cx+(Math.random()-.5)*80,y:y0+20,vx:(Math.random()-.5)*40,vy:-60-Math.random()*80,l:.6});
 if(t>=1.5&&Math.random()<.6)A.sparks.push({x:cx+(Math.random()-.5)*60,y:y0+10,vx:(Math.random()-.5)*60,vy:-80-Math.random()*120,l:.9});
 for(const s of A.sparks){s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;c.fillStyle=`rgba(255,240,190,${Math.max(0,s.l)})`;c.fillRect(Math.round(s.x)-1,Math.round(s.y)-3,2,6);c.fillRect(Math.round(s.x)-3,Math.round(s.y)-1,6,2)}A.sparks=A.sparks.filter(s=>s.l>0);
 /* 金貨 */
 for(const q of A.coins){q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=dt*10;if(q.y>H-12){q.y=H-12;q.vy*=-.35;q.vx*=.7}const w=Math.max(1,Math.round(Math.abs(Math.cos(q.r))*5));c.fillStyle="#8a6a1a";c.fillRect(Math.round(q.x)-w-1,Math.round(q.y)-5,w*2+2,10);c.fillStyle="#ffd36b";c.fillRect(Math.round(q.x)-w,Math.round(q.y)-4,w*2,8)}
 /* 中身 */
 const n=A.rewards.length;A.rewards.forEach((r,i)=>{const st=1.7+i*.3;if(t<st)return;if(A.shown<=i){A.shown=i+1;if(AU.ok())AU.tone(mtof(r.t==="evo"?84:76+i*4),AU.now(),.3,{v:.08,type:"triangle"})}
  const p=Math.min(1,(t-st)/.35),e=1-Math.pow(1-p,3),tx=cx+(i-(n-1)/2)*92,ty=58;const x=cx+(tx-cx)*e,y=(y0+10)+(ty-y0-10)*e;const sc=.4+e*.6+(p<1?0:Math.sin((t-st)*4)*.04);
  c.save();c.translate(x,y);c.scale(sc,sc);c.shadowColor=r.t==="evo"?"#ffd36b":"#ffffff";c.shadowBlur=24;c.fillStyle="#141618";c.strokeStyle=r.t==="evo"?"#ffd36b":"#ffffffaa";c.lineWidth=3;c.beginPath();c.roundRect(-30,-30,60,60,10);c.fill();c.stroke();c.shadowBlur=0;
  c.font="34px DotGothic16, sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle=r.t==="evo"?"#ffd36b":r.t==="w"?WEP[r.k].col:r.t==="heal"?"#ff8a9a":"#fff";c.fillText(rewardIcon(r),0,2);c.restore()});
 if(A.evo&&t>=1.7){c.font="22px DotGothic16, sans-serif";c.textAlign="center";c.lineWidth=5;c.strokeStyle="#000c";const a=Math.min(1,(t-1.7)*3);c.globalAlpha=a;c.strokeText("武器が進化した！",cx,H-18);c.fillStyle="#ffd36b";c.fillText("武器が進化した！",cx,H-18);c.globalAlpha=1}
 if(!A.done&&t>=1.7+n*.3+.3){A.done=true;$("chestRes").innerHTML=A.rewards.map(rewardText).join("")+(()=>{const hint=Object.keys(G.w).filter(k=>!G.ev[k]).map(k=>`${WEP[k].name}Lv5＋${PAS[EVO[k].p].name}${G.w[k]>=5?"（Lv5）":""}${pv(EVO[k].p)?"（強化あり）":""}`).join("、");return hint&&!A.evo?`<p class="c sm">進化の条件：${hint}</p>`:""})();
  $("chestRes").classList.add("on");$("closeChest").disabled=false;$("closeChest").focus();const sk=$("box").querySelector(".skipHint");if(sk)sk.remove()}
 requestAnimationFrame(chestLoop)}
function choices(){const c=[];const ownW=Object.keys(G.w);
 for(const k in WEP){if(G.w[k]){if(G.w[k]<MAXL)c.push({t:"w",k})}else if(ownW.length<MAXW)c.push({t:"w",k})}
 const ownP=Object.keys(G.ps);for(const k in PAS){if(G.ps[k]){if(G.ps[k]<MAXL)c.push({t:"p",k})}else if(ownP.length<MAXP)c.push({t:"p",k})}
 for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}
 const r=c.slice(0,3);if(!r.length)r.push({t:"heal"});return r}
let curOpts=[];
function pipsHTML(l,max){return `<span class="pips">${Array.from({length:max},(_,i)=>`<i class="${i<l?"on":""}"></i>`).join("")}</span>`}
function optHTML(o,i){const key=`<span class="key">${i+1}</span>`;const dl=`style="animation-delay:${i*.06}s"`;
 if(o.t==="heal")return `<button class="opt" data-i="${i}" ${dl}>${key}<span class="ic">♥</span><span><b>ひと休み</b><small>HPを全回復する</small></span></button>`;
 if(o.t==="w"){const W=WEP[o.k],cur=G.w[o.k]||0,l=cur+1;const evoHint=l===MAXL?`<small class="g">進化：${PAS[EVO[o.k].p].name}を持って宝箱を開ける</small>`:"";
  return `<button class="opt${cur?"":" new"}" data-i="${i}" ${dl}>${key}<span class="ic" style="color:${W.col}">${W.ic}</span><span><b>${W.name}</b><em>${cur?"Lv"+cur+" → "+l:"新しい武器"}</em>${pipsHTML(l,MAXL)}<small>${W.d(l)}</small>${evoHint}</span></button>`}
 const P=PAS[o.k],cur=G.ps[o.k]||0,l=cur+1;const pair=Object.keys(EVO).find(k=>EVO[k].p===o.k);const own=pair&&G.w[pair];
 return `<button class="opt${cur?"":" new"}" data-i="${i}" ${dl}>${key}<span class="ic">${P.ic}</span><span><b>${P.name}</b><em>${cur?"Lv"+cur+" → "+l:"新しい強化"}</em>${pipsHTML(l,MAXL)}<small>${P.d}</small>${pair?`<small class="${own?"g":""}">${WEP[pair].name}の進化に必要${own?"（持っています）":""}</small>`:""}</span></button>`}
function levelUp(){const opts=choices();const p=G.p;if(opts.length===1&&opts[0].t==="heal"){p.hp=p.max;SE.lvup();G.fx.push({k:"ring",x:p.x,y:p.y,r:160,t:.4,T:.4,col:"#7ef0ff",w:6});banner("Lv"+p.lv+"！強化できるものがないので、HPが回復した");return}
 G.state="lv";setDuck(true);SE.lvup();G.fx.push({k:"ring",x:p.x,y:p.y,r:200,t:.4,T:.4,col:"#7ef0ff",w:8});burst(p.x,p.y,"#7ef0ff",24,260,3,true);
 for(const e of G.en){const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;if(d<200&&!e.T.boss&&!e.T.prop){e.kb=.2;e.kx=dx/d*1.5;e.ky=dy/d*1.5}}
 curOpts=opts;showLv()}
function showLv(){showModal(`<h2 class="c">レベル ${G.p.lv}！</h2><p class="c sm">ひとつ選んでください（1・2・3キーでも選べます）</p><div class="opts cards">${curOpts.map(optHTML).join("")}</div>
 <div class="row c"><button class="sub" id="reroll" ${G.rr?"":"disabled"}>引き直す（残り${G.rr}回）</button><button class="sub" id="skip">今回は選ばない</button></div>`);const f=$("box").querySelector(".opt");if(f)f.focus()}
function pickOpt(i){const o=curOpts[i];if(!o||G.state!=="lv")return;
 if(o.t==="w")G.w[o.k]=(G.w[o.k]||0)+1;else if(o.t==="p"){G.ps[o.k]=(G.ps[o.k]||0)+1;if(o.k==="hp"){G.p.max+=20;G.p.hp=Math.min(G.p.max,G.p.hp+30)}}else G.p.hp=G.p.max;
 SE.click();resume()}
function resume(){G.state="play";setDuck(false);$("modal").classList.remove("on");hud()}
/* ---------- 終了・タイトル ---------- */
function end(){G.state="end";setDuck(false);setMode("off");SEQ.stop();G.won?SE.win():SE.die();
 const m=Math.floor(G.t/60),s=Math.floor(G.t%60);const bonus=G.won?Math.round(100*ST().goldM):0;const earned=G.gold+bonus;
 SAVE.gold+=earned;SAVE.best=Math.max(SAVE.best,G.t);SAVE.stats.kills+=G.kills;SAVE.stats.gold+=earned;SAVE.stats.lanterns+=G.lanterns;SAVE.stats.maxLv=Math.max(SAVE.stats.maxLv,G.p.lv);
 const news=[];if(G.won){if(!SAVE.clear[G.stage]){SAVE.clear[G.stage]=true;if(G.stage==="grave")news.push("新しいステージ「霧の森」が解放されました");if(G.stage==="forest"){news.push("新しいステージ「凍った湖」が解放されました");if(!SAVE.unlock.bellman){SAVE.unlock.bellman=true;news.push("新しいキャラクター「鐘つき」が解放されました")}}}}
 if(SAVE.best>=300&&!SAVE.unlock.star){SAVE.unlock.star=true;news.push("新しいキャラクター「星読み」が解放されました")}
 const achNew=[];for(const a of ACH)if(!SAVE.ach[a.id]&&a.ok(SAVE)){SAVE.ach[a.id]=true;SAVE.gold+=a.g;achNew.push(a)}if(achNew.length)setTimeout(()=>SE.ach(),900);
 save();
 const dm=Object.entries(G.dmgBy).filter(([k])=>WEP[k]).sort((a,b)=>b[1]-a[1]);const top=dm.length?dm[0][1]:1;
 showModal(`<h2 class="c ${G.won?"":"red"}">${G.won?"夜が明けました！":"灯が消えてしまった…"}</h2><p class="c sm">${ST().name}　${G.won?"最後まで灯を守りきりました。":"組み合わせを変えて、もう一度挑戦してみましょう。"}</p>
 ${news.map(n=>`<p class="c g">${n}</p>`).join("")}
 <div class="res"><div><small>生き延びた時間</small><b>${m}:${String(s).padStart(2,"0")}</b></div><div><small>レベル</small><b>${G.p.lv}</b></div><div><small>倒した影</small><b>${G.kills}</b></div><div><small>金貨</small><b class="g">${earned}</b></div></div>
 <h3>武器ごとのダメージ</h3><div class="dmg">${dm.map(([k,v])=>`<div><span style="color:${G.ev[k]?"var(--gold)":WEP[k].col}">${WEP[k].ic} ${G.ev[k]?EVO[k].name:WEP[k].name}</span><span class="b"><i style="width:${v/top*100}%;background:${WEP[k].col}"></i></span><span>${Math.round(v).toLocaleString()}</span></div>`).join("")}</div>
 ${achNew.length?`<h3>実績を達成</h3>${achNew.map(a=>`<div class="achRow got"><b>${a.n}</b><small>${a.d}</small><span class="g">＋${a.g}</span></div>`).join("")}`:""}
 <div class="row c"><button class="go" id="retry">もう一度</button><button class="sub" id="toTitle">タイトルへ</button></div>`);$("retry").focus()}
function title(){if(MODE!=="title")setMode("title");if(!G||G.state!=="title"){newGame(stageSel);G.state="title"}let body="";
 if(tab==="start"){body=`<h3>ステージ</h3><div class="stages">${Object.entries(STAGES).map(([k,s])=>{const un=unlocked.stage(k);
   return `<button class="stg${stageSel===k?" sel":""} st-${k}" data-stg="${k}" ${un?"":"disabled"}><b>${s.name}${SAVE.clear[k]?" <span class='g'>✓</span>":""}</b><small>${un?s.d:s.un}</small></button>`}).join("")}</div>
  <h3>キャラクター</h3><div class="chars">${Object.entries(CHARS).map(([k,c])=>{const un=unlocked.char(k);
   return `<button class="opt${charSel===k?" sel":""}" data-ch="${k}" ${un?"":"disabled"}><span class="ic" style="color:${WEP[c.w].col}">${WEP[c.w].ic}</span><span><b>${c.name}</b><small>${un?c.d+"・HP"+c.hp:c.un}</small></span></button>`}).join("")}</div>
  <div class="row c"><button class="go big" id="startBtn">出発する</button></div>`}
 if(tab==="shop"){body=`<p class="goldline">金貨 ${SAVE.gold.toLocaleString()}枚</p><div class="opts">${Object.entries(SHOP).map(([k,s])=>{const l=upLv(k),max=l>=s.max,c=s.c(l);
  return `<button class="opt" data-shop="${k}" ${max||SAVE.gold<c?"disabled":""}><span class="ic">▲</span><span><b>${s.name}</b>${pipsHTML(l,s.max)}</span><span class="pr">${max?"最大":c+"枚"}</span></button>`}).join("")}
  ${SAVE.unlock.reaper?"":`<button class="opt" data-unlock="reaper" ${SAVE.gold<300?"disabled":""}><span class="ic">〆</span><span><b>鎌使いを解放</b><small>鎖鎌から始めるキャラクター</small></span><span class="pr">300枚</span></button>`}</div>`}
 if(tab==="dex"){const EK=Object.keys(EVO),ET=Object.keys(ETYPE).filter(k=>!ETYPE[k].prop);const ev=EK.filter(k=>SAVE.evo[k]).length,en=ET.filter(k=>SAVE.seen[k]).length,ac=ACH.filter(a=>SAVE.ach[a.id]).length;
  const bar=(a,b)=>`<span class="pbar"><i style="width:${a/b*100}%"></i></span><span class="pnum">${a} / ${b}</span>`;const only=dexOnlyMissing;
  body=`<div class="dexsum"><div><small>進化</small>${bar(ev,EK.length)}</div><div><small>影の図鑑</small>${bar(en,ET.length)}</div><div><small>実績</small>${bar(ac,ACH.length)}</div></div>
  <div class="row c" style="margin-top:6px"><button class="sub${only?" on":""}" id="dexFilter">${only?"すべて表示する":"未発見だけ表示する"}</button></div>
  <h3>進化</h3><div class="dex">${EK.filter(k=>!only||!SAVE.evo[k]).map(k=>{const e=EVO[k],got=SAVE.evo[k];return `<div class="${got?"got":"miss"}"><span class="tag">${got?"発見済み":"未発見"}</span><b>${got?`<span class="g">${WEP[k].ic}</span> `+e.name:`<span class="dim">${WEP[k].ic}</span> ？？？`}</b><small>${WEP[k].name} Lv5 ＋ ${PAS[e.p].name} で宝箱を開ける</small>${got?`<small>${e.d}</small>`:""}</div>`}).join("")||"<p class='c sm'>すべて発見しました！</p>"}</div>
  <h3>実績</h3>${ACH.filter(a=>!only||!SAVE.ach[a.id]).map(a=>`<div class="achRow${SAVE.ach[a.id]?" got":" miss"}"><b>${a.n}</b><small>${a.d}</small><span class="${SAVE.ach[a.id]?"g":"dim"}">${SAVE.ach[a.id]?"達成":"＋"+a.g}</span></div>`).join("")||"<p class='c sm'>すべて達成しました！</p>"}
  <h3>出会った影</h3><div class="dex en">${ET.filter(k=>!only||!SAVE.seen[k]).map(k=>{const e=ETYPE[k],got=SAVE.seen[k];return `<div class="${got?"got":"miss"}"><canvas data-spr="${k}" data-sil="${got?0:1}" width="56" height="56"></canvas><b style="color:${got?e.col:"#8d8576"}">${got?e.n:"？？？"}</b><small>${got?"":enemyWhere(k)}</small></div>`}).join("")||"<p class='c sm'>すべて出会いました！</p>"}</div>`}
 if(tab==="set")body=`<p>音量を調整できます。設定はこのブラウザに保存されます。</p>${volHTML()}<h3>遊び方</h3><p class="sm">移動は WASD か矢印キー。スマートフォンは画面をなぞった方向へ進みます。攻撃は自動です。灯籠を壊すと、回復や便利な道具が出てきます。</p>`;
 showModal(`<div class="logo">夜明けまでの<span>灯守り</span></div><div class="tabs">${[["start","出発"],["shop","強化"],["dex","図鑑"],["set","設定"]].map(([k,n])=>`<button data-tab="${k}" class="${tab===k?"on":""}">${n}</button>`).join("")}</div>${body}`);
 document.querySelectorAll("[data-spr]").forEach(c=>{const S=sprite(c.dataset.spr),x=c.getContext("2d"),sil=c.dataset.sil==="1",f=sil?S.whites[0]:S.frames[0],sc=Math.min(1,52/f.width);x.imageSmoothingEnabled=false;x.drawImage(f,28-f.width*sc/2,28-f.height*sc/2,f.width*sc,f.height*sc);if(sil){x.globalCompositeOperation="source-in";x.fillStyle="#2a2d33";x.fillRect(0,0,56,56);x.globalCompositeOperation="source-over"}})}
let dexOnlyMissing=false;
function enemyWhere(k){const T=ETYPE[k];if(T.boss){const s=Object.values(STAGES).find(s=>s.boss===k);return s?s.name+"の7分に現れる":""}if(T.elite)return"1分ごとに現れる強敵";if(k==="goldghost")return"どのステージでも、まれに現れる";if(k==="mini")return"分かれ苔を倒すと出てくる";
 const at=Object.values(STAGES).map(s=>{const e=s.pool.find(q=>q[1]===k);return e?s.name+"（"+(e[0]<60?e[0]+"秒":Math.floor(e[0]/60)+"分"+(e[0]%60?e[0]%60+"秒":""))+"〜）":null}).filter(Boolean);return at.length?at.join("・"):""}
function volHTML(){return `<div class="vol"><label>BGM<input type="range" data-vol="bgm" min="0" max="100" value="${Math.round(AU.vol.bgm*100)}"><span>${Math.round(AU.vol.bgm*100)}</span></label><label>効果音<input type="range" data-vol="se" min="0" max="100" value="${Math.round(AU.vol.se*100)}"><span>${Math.round(AU.vol.se*100)}</span></label></div><button class="sub" id="muteToggle">${AU.on?"音をすべて消す":"音を出す"}</button>`}
function saveVol(){SAVE.vol={bgm:AU.vol.bgm,se:AU.vol.se,on:AU.on};save()}
function buildHTML(){const w=Object.entries(G.w).map(([k,l])=>`<div><b style="color:${G.ev[k]?"var(--gold)":WEP[k].col}">${WEP[k].ic} ${G.ev[k]?EVO[k].name:WEP[k].name}</b> ${G.ev[k]?"★":pipsHTML(l,MAXL)}<small>${G.ev[k]?EVO[k].d:"進化："+WEP[k].name+"Lv5＋"+PAS[EVO[k].p].name+(pv(EVO[k].p)?"（持っています）":"")}</small></div>`).join("");
 const p=Object.entries(G.ps).map(([k,l])=>`<div><b>${PAS[k].ic} ${PAS[k].name}</b> ${pipsHTML(l,MAXL)}<small>${PAS[k].d}</small></div>`).join("");return `<div class="build">${w}${p}</div>`}
function pause(){if(G.state==="play"){G.state="pause";setDuck(true);showModal(`<h2 class="c">一時停止中</h2>${buildHTML()}${volHTML()}<div class="row c"><button class="go" id="resume">再開する</button><button class="sub" id="quit">あきらめて終える</button></div>`);$("resume").focus()}
 else if(G.state==="pause")resume()}
function startRun(){newGame(stageSel);setMode("play");setDuck(false);$("modal").classList.remove("on");hud();G.fx.push({k:"msg",s:ST().name,t:2.4,big:true})}
$("box").addEventListener("input",e=>{const r=e.target.closest("[data-vol]");if(!r)return;AU.vol[r.dataset.vol]=r.value/100;r.nextElementSibling.textContent=r.value;AU.apply();if(duck){duck=false;setDuck(true)}saveVol();if(r.dataset.vol==="se")SE.click()});
$("box").addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;if(t.dataset.i===undefined)SE.click();
 if(t.id==="muteToggle"){AU.on=!AU.on;AU.apply();saveVol();t.textContent=AU.on?"音をすべて消す":"音を出す";$("muteBtn").classList.toggle("off",!AU.on);
addEventListener("gm-memo-open",()=>{if(G&&G.state==="play")pause()});return}
 if(t.dataset.i!==undefined){pickOpt(+t.dataset.i);return}
 if(t.dataset.tab){tab=t.dataset.tab;title();return}
 if(t.id==="dexFilter"){dexOnlyMissing=!dexOnlyMissing;title();return}
 if(t.dataset.ch){charSel=t.dataset.ch;title();return}
 if(t.dataset.stg){stageSel=t.dataset.stg;G.stage=stageSel;chunkCache.clear();G.amb=[];title();return}
 if(t.dataset.shop){const k=t.dataset.shop,s=SHOP[k],c=s.c(upLv(k));if(SAVE.gold>=c&&upLv(k)<s.max){SAVE.gold-=c;SAVE.up[k]=upLv(k)+1;save()}title();return}
 if(t.dataset.unlock){if(SAVE.gold>=300){SAVE.gold-=300;SAVE.unlock.reaper=true;save()}title();return}
 switch(t.id){case"startBtn":case"retry":startRun();break;
  case"reroll":if(G.rr>0){G.rr--;curOpts=choices();showLv()}break;case"skip":resume();break;
  case"closeChest":resume();break;case"resume":pause();break;case"quit":end();break;case"toTitle":tab="start";newGame(stageSel);G.state="title";title();break}});
$("muteBtn").classList.toggle("off",!AU.on);
$("muteBtn").addEventListener("click",()=>{AU.init();AU.on=!AU.on;AU.apply();if(duck){duck=false;setDuck(true)}saveVol();$("muteBtn").classList.toggle("off",!AU.on)});
$("pauseBtn").addEventListener("click",()=>{if(G&&(G.state==="play"||G.state==="pause"))pause()});
addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&G&&G.state==="play")e.preventDefault();keys[e.code]=true;
 if((e.code==="KeyP"||e.code==="Escape")&&G&&(G.state==="play"||G.state==="pause"))pause();if(G&&G.state==="lv"&&["Digit1","Digit2","Digit3"].includes(e.code))pickOpt(+e.code.slice(-1)-1)});
addEventListener("keyup",e=>{keys[e.code]=false});addEventListener("blur",()=>{keys={};if(G&&G.state==="play")pause()});
scr.addEventListener("pointerdown",e=>{if(e.target.closest("button,.modal"))return;const r=scr.getBoundingClientRect();const px=(e.clientX-r.left)*VW/r.width,py=(e.clientY-r.top)*VH/r.height;joy={on:true,ox:px,oy:py,x:px,y:py};try{scr.setPointerCapture(e.pointerId)}catch(err){}});
scr.addEventListener("pointermove",e=>{if(!joy||!joy.on)return;const r=scr.getBoundingClientRect();joy.x=(e.clientX-r.left)*VW/r.width;joy.y=(e.clientY-r.top)*VH/r.height});
const pup=()=>{if(joy)joy.on=false};scr.addEventListener("pointerup",pup);scr.addEventListener("pointercancel",pup);
/* ---------- HUD ---------- */
let slotSig="";
function hud(){const p=G.p;$("hpBar").style.width=Math.max(0,p.hp/p.max*100)+"%";$("hpN").textContent=Math.ceil(Math.max(0,p.hp))+" / "+p.max;$("xpBar").style.width=Math.min(100,p.xp/p.next*100)+"%";
 const left=Math.max(0,WIN-G.t);$("time").textContent=Math.floor(left/60)+":"+String(Math.floor(left%60)).padStart(2,"0");$("time").classList.toggle("dawn",left<30);$("stageN").textContent=ST().name;$("lv").textContent="Lv "+p.lv;$("kills").textContent=G.kills.toLocaleString();$("goldH").textContent=G.gold;
 const sig=JSON.stringify([G.w,G.ev,G.ps]);if(sig!==slotSig){slotSig=sig;const pp=l=>`<span class="pp">${[1,2,3,4,5].map(i=>`<i class="${i<=l?"on":""}"></i>`).join("")}</span>`;
  const ws=Object.entries(G.w);$("wslots").innerHTML=ws.map(([k,l])=>`<span class="slot${G.ev[k]?" ev":""}" style="color:${G.ev[k]?"var(--gold)":WEP[k].col}" title="${G.ev[k]?EVO[k].name:WEP[k].name}">${WEP[k].ic}${G.ev[k]?"":pp(l)}</span>`).join("")+`<span class="slot empty"></span>`.repeat(MAXW-ws.length);
  const ps=Object.entries(G.ps);$("pslots").innerHTML=ps.map(([k,l])=>`<span class="slot sm" title="${PAS[k].name}">${PAS[k].ic}${pp(l)}</span>`).join("")+`<span class="slot sm empty"></span>`.repeat(MAXP-ps.length)}
 let big=null;for(const e of G.en)if((e.T.boss||e.T.elite)&&(!big||e.max>big.max))big=e;
 $("bossbar").classList.toggle("on",!!big);if(big){$("bossN").textContent=big.T.n;$("bossHp").style.width=Math.max(0,big.hp/big.max*100)+"%"}
 $("hud").classList.toggle("hide",G.state==="title")}
/* ---------- 描画 ---------- */
function drawLantern(e,x,y){const t=G.t+e.ph;ctx.save();ctx.translate(x,y);ctx.fillStyle="#0007";ctx.beginPath();ctx.ellipse(0,16,12,4,0,0,7);ctx.fill();
 ctx.fillStyle="#3a3f46";ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.rect(-4,2,8,14);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(-12,-6);ctx.lineTo(12,-6);ctx.lineTo(8,-12);ctx.lineTo(-8,-12);ctx.closePath();ctx.fillStyle="#4a4f58";ctx.fill();ctx.stroke();
 ctx.fillStyle="#555b64";ctx.beginPath();ctx.rect(-9,-6,18,10);ctx.fill();ctx.stroke();
 ctx.shadowColor="#ffb84d";ctx.shadowBlur=14+Math.sin(t*7)*3;ctx.fillStyle="#ffd27a";ctx.fillRect(-6,-4,12,6);ctx.shadowBlur=0;ctx.restore()}
function drawEnemy(e,x,y){x=Math.round(x);y=Math.round(y);const S=sprite(e.type);const fr=Math.floor((G.t*(e.type==="bat"||e.type.includes("Bat")||e.type==="batlord"?9:4))+e.ph)%2;
 const img=e.flash>0?S.whites[fr]:S.frames[fr];const sq=e.sq>0?1+e.sq*1.5:1;
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle="#0007";ctx.beginPath();ctx.ellipse(0,e.r*.95,e.r*.95,e.r*.3,0,0,7);ctx.fill();
 if(e.type==="charger"&&e.st===1||e.type==="eliteBeast"&&e.st===1){ctx.strokeStyle="#ff5b2b";ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(e.dx*150,e.dy*150);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#ff5b2b";ctx.font="bold 18px DotGothic16, sans-serif";ctx.textAlign="center";ctx.fillText("!",0,-e.r-8)}
 if(e.type==="spirit"&&e.pt.a<.5){ctx.globalAlpha=Math.max(.15,e.pt.a*2)}
 const bob=e.T.shape==="ghost"||e.T.shape==="wisp"?Math.sin(G.t*3+e.ph)*3:0;
 ctx.scale(e.face*sq,1/sq);ctx.imageSmoothingEnabled=false;ctx.drawImage(img,-S.pad,-S.pad+Math.round(bob));
 if(e.type==="archer"){const k=S.k;ctx.strokeStyle="#efe3ff";ctx.lineWidth=k;ctx.beginPath();ctx.arc(3*k,1*k,6*k,-1.1,1.1);ctx.stroke();ctx.strokeStyle="#ffffff66";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(3*k+Math.cos(-1.1)*6*k,k+Math.sin(-1.1)*6*k);ctx.lineTo(3*k+Math.cos(1.1)*6*k,k+Math.sin(1.1)*6*k);ctx.stroke()}
 ctx.restore();
 if(e.T.prop){ctx.globalCompositeOperation="lighter";const gl=ctx.createRadialGradient(x,y-2,0,x,y-2,26+Math.sin(G.t*7+e.ph)*3);gl.addColorStop(0,"rgba(255,200,100,.5)");gl.addColorStop(1,"rgba(255,200,100,0)");ctx.fillStyle=gl;ctx.fillRect(x-30,y-32,60,60);ctx.globalCompositeOperation="source-over"}
 if(e.slow>0||e.stun>0||G.freeze>0&&!e.T.boss){ctx.strokeStyle=e.stun>0?"#ffd9a0":e.slowF===0||G.freeze>0?"#e6f8ff":"#9fdcff";ctx.lineWidth=2;ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(x,y,e.r+4,0,7);ctx.stroke();ctx.globalAlpha=1}
 if(e.T.elite){ctx.fillStyle="#0009";ctx.fillRect(x-e.r,y-e.r-14,e.r*2,5);ctx.fillStyle="#ff4d5a";ctx.fillRect(x-e.r,y-e.r-14,e.r*2*Math.max(0,e.hp/e.max),5)}}

function drawPickups(ox,oy){
 const GL=glowSprite();ctx.globalCompositeOperation="lighter";for(const g of G.gems){const x=g.x+ox,y=g.y+oy;if(x<-30||y<-30||x>VW+30||y>VH+30)continue;const s=g.chest?2.2:g.item?1.6:g.gold?.9:g.heal?1.1:g.v>=5?.9:.7;ctx.drawImage(GL,x-32*s,y-32*s,64*s,64*s)}ctx.globalCompositeOperation="source-over";
 for(const g of G.gems){const x=g.x+ox,y=g.y+oy;if(x<-20||y<-20||x>VW+20||y>VH+20)continue;
  if(g.heal){ctx.fillStyle="#f6e7d0";ctx.strokeStyle=OUT;ctx.lineWidth=1.5;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(x,y-7+k*6,4.5,0,7);ctx.fillStyle=["#ffb3c6","#fff4e0","#a8d8a0"][k];ctx.fill();ctx.stroke()}ctx.strokeStyle="#8a6a40";ctx.beginPath();ctx.moveTo(x,y-13);ctx.lineTo(x,y+10);ctx.stroke();continue}
  if(g.gold){const s=g.gold>1?7:5,w=Math.abs(Math.cos(G.t*4+g.x));ctx.fillStyle="#b8862a";ctx.beginPath();ctx.ellipse(x,y,s*w+1,s,0,0,7);ctx.fill();ctx.fillStyle="#ffd36b";ctx.beginPath();ctx.ellipse(x,y,s*w,s-1,0,0,7);ctx.fill();continue}
  if(g.chest){const b=Math.sin(G.t*4)*2;ctx.save();ctx.translate(x,y+b);ctx.shadowColor="#ffd36b";ctx.shadowBlur=18;ctx.fillStyle="#7a4a22";ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-13,-8,26,17,3);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle="#9a6232";ctx.beginPath();ctx.roundRect(-13,-12,26,8,[5,5,0,0]);ctx.fill();ctx.stroke();ctx.fillStyle="#ffd36b";ctx.fillRect(-13,-4,26,3);ctx.fillRect(-2.5,-6,5,8);ctx.restore();continue}
  if(g.item){ctx.save();ctx.translate(x,y+Math.sin(G.t*3)*2);ctx.shadowColor="#fff";ctx.shadowBlur=12;ctx.font="18px DotGothic16, sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=g.item==="magnet"?"#7ef0ff":g.item==="holy"?"#ffcf6a":"#e6f8ff";ctx.fillText(g.item==="magnet"?"∩":g.item==="holy"?"✹":"⧗",0,0);ctx.restore();continue}
  const s=g.v>=5?6:g.v>=2?5:4;ctx.fillStyle=g.v>=5?"#b18cff":g.v>=2?"#7ef0ff":"#59d7ff";ctx.strokeStyle="#0b2a40";ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.7,y);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.7,y);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle="#ffffffaa";ctx.fillRect(x-1,y-s*.5,1.5,s*.5)}}
let _gl=null;function glowSprite(){if(_gl)return _gl;_gl=document.createElement("canvas");_gl.width=_gl.height=64;const c=_gl.getContext("2d");const gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba(150,230,255,.55)");gr.addColorStop(.35,"rgba(120,210,255,.2)");gr.addColorStop(1,"rgba(120,210,255,0)");c.fillStyle=gr;c.fillRect(0,0,64,64);return _gl}
function render(dt){const p=G.p,c=G.cam;const sh=G.shake*G.shake*14;const sx=(Math.random()-.5)*sh,sy=(Math.random()-.5)*sh;
 const ox=Math.round(VW/2-c.x+sx),oy=Math.round(VH/2-c.y+sy);
 const st=G.stage,P=ST().pal;
 /* 地面 */
 const c0x=Math.floor((c.x-VW/2)/CH)-1,c0y=Math.floor((c.y-VH/2)/CH)-1;
 ctx.imageSmoothingEnabled=false;for(let i=c0x;i<=c0x+Math.ceil(VW/CH)+2;i++)for(let j=c0y;j<=c0y+Math.ceil(VH/CH)+2;j++)ctx.drawImage(genChunk(st,i,j),i*CH+ox,j*CH+oy,CH,CH);
 /* 危険地帯・炎 */
 for(const h of G.haz){const x=h.x+ox,y=h.y+oy;ctx.globalAlpha=h.arm>0?.35:.6;ctx.fillStyle="#bfeeff33";ctx.strokeStyle="#bfeeff";ctx.lineWidth=2;ctx.setLineDash(h.arm>0?[6,6]:[]);ctx.beginPath();ctx.arc(x,y,h.r,0,7);ctx.fill();ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
 ctx.globalCompositeOperation="lighter";
 for(const q of G.pools){if(q.delay>0)continue;const x=q.x+ox,y=q.y+oy,fl=1+Math.sin(G.t*14+q.ph)*.06;const g=ctx.createRadialGradient(x,y,0,x,y,q.r*fl);g.addColorStop(0,"rgba(255,200,90,.55)");g.addColorStop(.6,"rgba(255,90,30,.35)");g.addColorStop(1,"rgba(255,40,10,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,q.r*fl,0,7);ctx.fill()}
 if(G.w.aura&&G.state!=="title"){const R=(G.ev.aura?150:52+11*G.w.aura)*areaMul(),x=p.x+ox,y=p.y+oy;const g=ctx.createRadialGradient(x,y,R*.2,x,y,R);g.addColorStop(0,G.ev.aura?"rgba(255,246,176,.05)":"rgba(140,255,159,.03)");g.addColorStop(.85,G.ev.aura?"rgba(255,246,176,.16)":"rgba(140,255,159,.12)");g.addColorStop(1,"rgba(140,255,159,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill()}
 ctx.globalCompositeOperation="source-over";
  /* 敵（y順） */
 const vis=G.en.filter(e=>{const x=e.x+ox,y=e.y+oy;return x>-80&&y>-80&&x<VW+80&&y<VH+80});vis.sort((a,b)=>a.y-b.y);
 for(const e of vis)drawEnemy(e,e.x+ox,e.y+oy);
 /* 主人公 */
 if(G.state!=="title"){const blink=p.inv>0&&Math.floor(p.inv*20)%2===0;drawPlayer(ctx,p.x+ox,p.y+oy,p.face,G.t,p.moving,p.col,blink);
  ctx.fillStyle="#000a";ctx.fillRect(p.x+ox-16,p.y+oy+22,32,5);ctx.fillStyle=p.hp/p.max<.3?"#ff4d5a":"#ff7a7a";ctx.fillRect(p.x+ox-16,p.y+oy+22,32*Math.max(0,p.hp/p.max),5)}
 /* 地雷 */
 for(const m of G.mines){const x=Math.round(m.x+ox),y=Math.round(m.y+oy);const on=m.arm<=0&&Math.floor(G.t*4+m.ph)%2;ctx.fillStyle="#0a0910";ctx.fillRect(x-6,y-6,12,12);ctx.fillStyle="#6a3a4a";ctx.fillRect(x-4,y-4,8,8);ctx.fillStyle=on?"#ff6a8a":"#a04a5a";ctx.fillRect(x-2,y-2,4,4)}
 /* 弾 */
 ctx.globalCompositeOperation="lighter";
 for(const b of G.bul){const x=b.x+ox,y=b.y+oy;if(b.boom){ctx.save();ctx.translate(x,y);ctx.rotate(G.t*18);ctx.fillStyle=b.col;const r=b.r;for(let q=0;q<4;q++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r*.35,-r*.35);ctx.lineTo(0,-r*1.3);ctx.lineTo(-r*.2,-r*.3);ctx.fill()}ctx.restore();continue}if(b.k==="ice"||b.k==="needle"){const a=Math.atan2(b.vy,b.vx);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=b.col;ctx.beginPath();if(b.k==="ice"){ctx.moveTo(9,0);ctx.lineTo(-5,-4);ctx.lineTo(-7,0);ctx.lineTo(-5,4)}else{ctx.moveTo(10,0);ctx.lineTo(-8,-1.5);ctx.lineTo(-8,1.5)}ctx.fill();ctx.restore()}
  else{const g=ctx.createRadialGradient(x,y,0,x,y,b.r*2.6);g.addColorStop(0,"#ffffff");g.addColorStop(.3,b.col);g.addColorStop(1,"rgba(255,160,60,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,b.r*2.6,0,7);ctx.fill();
   ctx.strokeStyle=b.col;ctx.globalAlpha=.4;ctx.lineWidth=b.r;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-b.vx*.03,y-b.vy*.03);ctx.stroke();ctx.globalAlpha=1}}
 for(const f of G.fam){const x=Math.round(f.x+ox),y=Math.round(f.y+oy+Math.sin(f.ph*2)*2);const E=G.ev.familiar;const gr=ctx.createRadialGradient(x,y,0,x,y,16);gr.addColorStop(0,E?"rgba(255,240,200,.9)":"rgba(255,176,224,.9)");gr.addColorStop(1,"rgba(255,176,224,0)");ctx.fillStyle=gr;ctx.fillRect(x-16,y-16,32,32);ctx.fillStyle="#fff";ctx.fillRect(x-4,y-4,8,8);ctx.fillStyle="#1a0a14";ctx.fillRect(x-3,y-1,2,2);ctx.fillRect(x+1,y-1,2,2)}
 if(G.w.orbit&&G.state!=="title"){const l=G.w.orbit,E=G.ev.orbit,n=E?8:1+l,R=(E?110:72)*areaMul();for(let i=0;i<n;i++){const a=G.orbA+i*Math.PI*2/n,x=p.x+ox+Math.cos(a)*R,y=p.y+oy+Math.sin(a)*R;
  const g=ctx.createRadialGradient(x,y,0,x,y,18);g.addColorStop(0,E?"rgba(255,243,176,.9)":"rgba(159,224,255,.9)");g.addColorStop(1,"rgba(159,224,255,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.fill();
  ctx.fillStyle="#fff";ctx.beginPath();for(let k=0;k<10;k++){const rr=k%2?3.5:9,aa=k*Math.PI/5+G.t*4;ctx.lineTo(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr)}ctx.fill()}}
 ctx.globalCompositeOperation="source-over";
 for(const b of G.eb){const x=b.x+ox,y=b.y+oy;ctx.fillStyle=b.col||"#d9a0ff";ctx.strokeStyle="#20102a";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,b.r||5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(x-1,y-1,(b.r||5)*.35,0,7);ctx.fill()}
 /* 効果 */
 for(const f of G.fx){
  if(f.k==="slash"){const k=f.t/.2,x0=f.x+ox,y0=f.y+oy;ctx.save();ctx.translate(x0,y0);ctx.scale(f.d,1);ctx.globalAlpha=k;const g=ctx.createLinearGradient(0,0,f.w,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.6,"rgba(240,235,225,.9)");g.addColorStop(1,"rgba(255,255,255,.2)");ctx.fillStyle=g;
   ctx.beginPath();ctx.moveTo(0,-f.h/2);ctx.quadraticCurveTo(f.w*1.1,-f.h*.6,f.w,0);ctx.quadraticCurveTo(f.w*.5,f.h*.25,0,f.h/2*.3);ctx.closePath();ctx.fill();ctx.restore();ctx.globalAlpha=1}
  if(f.k==="beam"){const a=f.t/.3;ctx.save();ctx.translate(f.x+ox,f.y+oy);ctx.rotate(f.a);ctx.globalCompositeOperation="lighter";const gr=ctx.createLinearGradient(0,-f.w,0,f.w);gr.addColorStop(0,"rgba(255,247,194,0)");gr.addColorStop(.5,`rgba(255,247,194,${.9*a})`);gr.addColorStop(1,"rgba(255,247,194,0)");ctx.fillStyle=gr;ctx.fillRect(0,-f.w,f.len,f.w*2);ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.fillRect(0,-f.w*.15,f.len,f.w*.3);ctx.restore()}
  if(f.k==="ring"){const k=1-f.t/f.T;ctx.globalAlpha=f.t/f.T;ctx.strokeStyle=f.col;ctx.lineWidth=f.w*(1-k*.5);ctx.beginPath();ctx.arc(f.x+ox,f.y+oy,f.r*(.3+k*.7),0,7);ctx.stroke();ctx.globalAlpha=1}
  if(f.k==="throw"){const k=1-f.t/f.T,x=f.x0+(f.x-f.x0)*k+ox,y=f.y0+(f.y-f.y0)*k+oy-Math.sin(k*Math.PI)*60;ctx.fillStyle="#8a4a2a";ctx.strokeStyle=OUT;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill();ctx.stroke();ctx.fillStyle="#ff9a4a";ctx.fillRect(x-2,y-8,4,3)}
  if(f.k==="bolt"){const x=f.x+ox,y=f.y+oy;ctx.globalAlpha=f.t/.25;ctx.strokeStyle="#f3e6ff";ctx.lineWidth=3;ctx.shadowColor="#c9a0ff";ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(x,y-VH);const r=rngFrom(Math.floor(f.seed*1e6),1,1);for(let k=1;k<7;k++)ctx.lineTo(x+(r()-.5)*36,y-VH+VH*k/7);ctx.lineTo(x,y);ctx.stroke();ctx.shadowBlur=0;
   ctx.fillStyle="rgba(217,179,255,.35)";ctx.beginPath();ctx.arc(x,y,f.r,0,7);ctx.fill();ctx.globalAlpha=1}}
 /* 粒子 */
 for(const q of G.parts){const a=q.life/q.max;ctx.globalAlpha=Math.min(1,a*1.4);if(q.glow)ctx.globalCompositeOperation="lighter";ctx.fillStyle=q.col;ctx.beginPath();ctx.arc(q.x+ox,q.y+oy,q.s*(.4+a*.6),0,7);ctx.fill();ctx.globalCompositeOperation="source-over"}ctx.globalAlpha=1;
 /* 環境の粒（蛍・胞子・雪） */
 ctx.globalCompositeOperation=st==="lake"?"source-over":"lighter";
 for(const a of G.amb){const x=a.x+ox*.0+ox,y=a.y+oy;const k=.5+.5*Math.sin(a.ph*3);if(st==="lake"){ctx.fillStyle="rgba(235,245,255,.7)";ctx.beginPath();ctx.arc(x,y,1+a.s*1.6,0,7);ctx.fill()}
  else{ctx.fillStyle=st==="forest"?`rgba(190,255,200,${.25*k})`:`rgba(220,255,140,${.55*k})`;ctx.beginPath();ctx.arc(x,y,st==="forest"?1.5:2,0,7);ctx.fill();if(st==="grave"){ctx.fillStyle=`rgba(220,255,140,${.12*k})`;ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill()}}}
 ctx.globalCompositeOperation="source-over";
 /* 光と闇 */
 const dawn=Math.max(0,Math.min(1,(G.t-(WIN-70))/70));const dark=ST().dark*(1-dawn*.85)*(G.state==="title"?.85:1);
 if(dark>.01){const s=.5;lctx.globalCompositeOperation="source-over";lctx.clearRect(0,0,LC.width,LC.height);lctx.fillStyle=`rgba(4,6,16,${dark})`;lctx.fillRect(0,0,LC.width,LC.height);lctx.globalCompositeOperation="destination-out";
  const L=(x,y,r,a)=>{x*=s;y*=s;r*=s;if(x<-r||y<-r||x>LC.width+r||y>LC.height+r)return;const g=lctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,"rgba(0,0,0,0)");lctx.fillStyle=g;lctx.beginPath();lctx.arc(x,y,r,0,7);lctx.fill()};
  const pl=ST().light*(ST().fog?.9:1);if(G.state!=="title")L(p.x+ox,p.y+oy,pl*(1+.04*Math.sin(G.t*9)),1);else L(VW/2,VH/2,VW*.6,.8);
  for(const q of G.pools)if(q.delay<=0)L(q.x+ox,q.y+oy,q.r*2,.9);
  for(const f of G.fx){if(f.k==="bolt")L(f.x+ox,f.y+oy,220,f.t/.25);if(f.k==="ring")L(f.x+ox,f.y+oy,f.r*1.1,.4*f.t/f.T)}
  let nb=0;for(const b of G.bul){if(nb++>60)break;L(b.x+ox,b.y+oy,b.k==="spark"?60:30,.6)}
  for(const f of G.fam)L(f.x+ox,f.y+oy,70,.8);for(const m of G.mines)L(m.x+ox,m.y+oy,30,.5);for(const f of G.fx)if(f.k==="beam")L(f.x+ox+Math.cos(f.a)*f.len/2,f.y+oy+Math.sin(f.a)*f.len/2,f.len*.6,.6*f.t/.3);
  for(const e of G.en){if(e.T.prop||e.type==="wisp"||e.type==="goldghost")L(e.x+ox,e.y+oy,e.T.prop?110:70,.8)}
  for(const g of G.gems)if(g.chest||g.item)L(g.x+ox,g.y+oy,60,.7);
  ctx.drawImage(LC,0,0,VW,VH)}
 if(dawn>0){ctx.fillStyle=`rgba(255,170,110,${dawn*.14})`;ctx.fillRect(0,0,VW,VH)}
 drawPickups(ox,oy);
 if(ST().fog){for(let i=0;i<6;i++){const fx=((i*397+G.t*(12+i*3))%(VW+600))-300,fy=(i*151)%VH;const g=ctx.createRadialGradient(fx,fy,0,fx,fy,260);g.addColorStop(0,"rgba(190,210,200,.10)");g.addColorStop(1,"rgba(190,210,200,0)");ctx.fillStyle=g;ctx.fillRect(fx-260,fy-260,520,520)}}
 if(G.freeze>0){ctx.fillStyle=`rgba(180,220,255,${Math.min(.18,G.freeze*.05)})`;ctx.fillRect(0,0,VW,VH)}
 /* 数字 */
 ctx.textAlign="center";for(const n of G.nums){const k=n.t/.7,pop=k>.8?1+(k-.8)*3:1;ctx.globalAlpha=Math.min(1,k*2);ctx.font=`${Math.round((n.crit?17:12)*pop)}px DotGothic16, sans-serif`;ctx.lineWidth=3;ctx.strokeStyle="#000";ctx.strokeText(n.v,n.x+ox,n.y+oy);ctx.fillStyle=n.crit?"#ffe066":"#fff";ctx.fillText(n.v,n.x+ox,n.y+oy)}ctx.globalAlpha=1;
 /* 画面外の宝箱 */
 for(const g of G.gems){if(!g.chest)continue;const dx=g.x-p.x,dy=g.y-p.y;if(Math.abs(dx)<VW/2-20&&Math.abs(dy)<VH/2-20)continue;const a=Math.atan2(dy,dx),R=Math.min(VW/2-26,VH/2-26);
  ctx.save();ctx.translate(VW/2+Math.cos(a)*R,VH/2+Math.sin(a)*R);ctx.rotate(a);ctx.fillStyle="#ffd36b";ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-7,-9);ctx.lineTo(-7,9);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
 /* 周辺減光・HP危険 */
 const v=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.4,VW/2,VH/2,Math.max(VW,VH)*.75);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.55)");ctx.fillStyle=v;ctx.fillRect(0,0,VW,VH);
 if(G.state!=="title"&&p.hp/p.max<.3){const a=.25+.15*Math.sin(G.t*6);const rv=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.3,VW/2,VH/2,Math.max(VW,VH)*.7);rv.addColorStop(0,"rgba(255,0,30,0)");rv.addColorStop(1,`rgba(255,0,30,${a})`);ctx.fillStyle=rv;ctx.fillRect(0,0,VW,VH)}
 for(const f of G.fx){if(f.k==="hit"){ctx.fillStyle=`rgba(255,40,60,${f.t*.9})`;ctx.fillRect(0,0,VW,VH)}if(f.k==="flash"){ctx.fillStyle=`rgba(${f.col},${f.t*1.4})`;ctx.fillRect(0,0,VW,VH)}}
 for(const f of G.fx){if(f.k!=="msg")continue;const k=f.t/2.6;ctx.globalAlpha=Math.min(1,f.t*1.5,(1-k)*6);ctx.font=`${f.big?32:22}px DotGothic16, sans-serif`;ctx.textAlign="center";ctx.lineWidth=5;ctx.strokeStyle="#000c";const y=VH*.3+(f.big?0:30);ctx.strokeText(f.s,VW/2,y);ctx.fillStyle=f.big?"#ffd36b":"#ffcf8a";ctx.fillText(f.s,VW/2,y);ctx.globalAlpha=1}
 if(joy&&joy.on&&G.state==="play"){ctx.strokeStyle="#ffffff44";ctx.lineWidth=2;ctx.beginPath();ctx.arc(joy.ox,joy.oy,40,0,7);ctx.stroke();ctx.fillStyle="#ffffff55";const dx=joy.x-joy.ox,dy=joy.y-joy.oy,d=Math.min(40,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);ctx.beginPath();ctx.arc(joy.ox+Math.cos(a)*d,joy.oy+Math.sin(a)*d,14,0,7);ctx.fill()}}
let last=performance.now(),hudT=0;
function loop(now){let dt=Math.min(.05,(now-last)/1000);last=now;
 if(G.state==="play"){if(G.hitstop>0){G.hitstop-=dt}else{update(dt)}hudT-=dt;if(hudT<=0){hud();hudT=.1}}
 if(G.state==="title"){G.t+=dt;G.p.x+=22*dt;G.p.y+=Math.sin(G.t*.2)*8*dt}
 const k=1-Math.pow(.0005,dt);G.cam.x+=(G.p.x-G.cam.x)*k;G.cam.y+=(G.p.y-G.cam.y)*k;if(G.state==="title"){G.cam.x=G.p.x;G.cam.y=G.p.y}
 if(G.state!=="pause"&&G.state!=="lv"&&G.state!=="chest")updateFx(dt);
 render(dt);requestAnimationFrame(loop)}
newGame(stageSel);G.state="title";title();hud();requestAnimationFrame(loop);
