/* ========== 効果音とBGM ========== */
let gemChain=0,gemT=0;
const SE={
 shot(){if(!AU.ok()||!AU.can("shot",80))return;AU.tone(900,AU.now(),.07,{type:"square",v:.04,to:420,lp:2500})},
 needle(){if(!AU.ok()||!AU.can("needle",90))return;AU.tone(2400,AU.now(),.05,{type:"triangle",v:.04,to:3200})},
 hit(){if(!AU.ok()||!AU.can("hit",45))return;AU.noise(AU.now(),.05,{v:.07,f:1800,q:2})},
 crit(){if(!AU.ok()||!AU.can("crit",90))return;const t=AU.now();AU.noise(t,.07,{v:.1,f:3500,q:3});AU.tone(1400,t,.08,{type:"square",v:.03,lp:4000})},
 kill(){if(!AU.ok()||!AU.can("kill",55))return;AU.tone(320,AU.now(),.08,{type:"triangle",v:.07,to:110})},
 gem(){if(!AU.ok()||!AU.can("gem",35))return;const n=performance.now();gemChain=n-gemT<450?Math.min(gemChain+1,18):0;gemT=n;AU.tone(mtof(76+gemChain),AU.now(),.09,{type:"sine",v:.06})},
 gold(){if(!AU.ok()||!AU.can("gold",60))return;const t=AU.now();AU.tone(1568,t,.08,{type:"square",v:.05,lp:4000});AU.tone(2093,t+.06,.18,{type:"square",v:.05,lp:4000})},
 heal(){if(!AU.ok())return;const t=AU.now();[72,76,79].forEach((m,i)=>AU.tone(mtof(m),t+i*.06,.25,{v:.07,type:"triangle"}))},
 lvup(){if(!AU.ok())return;const t=AU.now();[69,73,76,81,85].forEach((m,i)=>AU.tone(mtof(m),t+i*.055,.35,{v:.08,type:"triangle"}));AU.noise(t,.4,{v:.05,f:6000,to:2000,type:"highpass"})},
 hurt(){if(!AU.ok()||!AU.can("hurt",220))return;const t=AU.now();AU.tone(180,t,.2,{type:"sawtooth",v:.14,to:55,lp:700});AU.noise(t,.12,{v:.12,f:500,type:"lowpass"})},
 slash(){if(!AU.ok()||!AU.can("slash",110))return;AU.noise(AU.now(),.16,{v:.12,f:3200,to:700,q:1.5})},
 bolt(){if(!AU.ok()||!AU.can("bolt",130))return;const t=AU.now();AU.noise(t,.12,{v:.16,f:5000,type:"highpass"});AU.tone(70,t,.35,{type:"sawtooth",v:.1,to:40,lp:300})},
 ice(){if(!AU.ok()||!AU.can("ice",100))return;AU.tone(1800,AU.now(),.09,{v:.05,to:2600})},
 fire(){if(!AU.ok()||!AU.can("fire",160))return;AU.noise(AU.now(),.3,{v:.1,f:400,to:1500,type:"lowpass"})},
 bell(){if(!AU.ok()||!AU.can("bell",300))return;const t=AU.now();[[220,.16],[440*1.19,.06],[660*1.5,.04],[110,.12]].forEach(([f,v])=>AU.tone(f,t,1.6,{v,type:"sine",a:.003}));AU.noise(t,.08,{v:.08,f:2500,q:1})},
 lantern(){if(!AU.ok()||!AU.can("lantern",80))return;const t=AU.now();AU.noise(t,.18,{v:.12,f:4500,q:2});[2093,2637].forEach((f,i)=>AU.tone(f,t+i*.04,.25,{v:.04,type:"triangle"}))},
 vacuum(){if(!AU.ok())return;AU.noise(AU.now(),.7,{v:.12,f:300,to:4000,q:2})},
 holy(){if(!AU.ok())return;const t=AU.now();AU.tone(90,t,1.2,{type:"sawtooth",v:.16,to:40,lp:600});AU.noise(t,1,{v:.2,f:2000,to:200,type:"lowpass"});[72,79,84].forEach(m=>AU.tone(mtof(m),t+.1,1.2,{v:.05,type:"triangle"}))},
 freeze(){if(!AU.ok())return;const t=AU.now();[96,91,88,84].forEach((m,i)=>AU.tone(mtof(m),t+i*.05,.5,{v:.05,type:"sine"}))},
 chest(){if(!AU.ok())return;const t=AU.now();[84,88,91,96,100].forEach((m,i)=>AU.tone(mtof(m),t+i*.07,.4,{v:.06,type:"sine"}))},
 evolve(){if(!AU.ok())return;const t=AU.now();[60,64,67,72,76,79,84].forEach((m,i)=>AU.tone(mtof(m+12),t+i*.08,.6,{v:.08,type:"triangle"}));AU.tone(mtof(48),t,1.4,{v:.12,type:"triangle"})},
 horn(){if(!AU.ok())return;const t=AU.now();AU.tone(mtof(45),t,.9,{type:"sawtooth",v:.1,lp:600,a:.08});AU.tone(mtof(52),t+.25,.9,{type:"sawtooth",v:.08,lp:600,a:.08})},
 boss(){if(!AU.ok())return;const t=AU.now();for(let i=0;i<3;i++)AU.tone(mtof(33),t+i*.45,.5,{type:"sawtooth",v:.16,lp:400,a:.02});AU.noise(t,1.4,{v:.08,f:200,type:"lowpass"})},
 enemyShot(){if(!AU.ok()||!AU.can("eshot",120))return;AU.tone(500,AU.now(),.12,{type:"sine",v:.04,to:300})},
 revive(){if(!AU.ok())return;AU.tone(200,AU.now(),.8,{v:.12,to:1200,type:"triangle"})},
 die(){if(!AU.ok())return;const t=AU.now();[64,60,57,52].forEach((m,i)=>AU.tone(mtof(m),t+i*.22,.5,{v:.09,type:"triangle"}))},
 win(){if(!AU.ok())return;const t=AU.now();[67,72,76,79,84].forEach((m,i)=>AU.tone(mtof(m),t+i*.12,.6,{v:.09,type:"triangle"}));[72,76,79].forEach(m=>AU.tone(mtof(m),t+.7,1.4,{v:.06,type:"sine"}))},
 ach(){if(!AU.ok())return;const t=AU.now();[79,84,88].forEach((m,i)=>AU.tone(mtof(m),t+i*.09,.5,{v:.07,type:"square",lp:3000}))},
 boomer(){if(!AU.ok()||!AU.can("boomer",150))return;AU.noise(AU.now(),.25,{v:.08,f:900,to:2400,q:4})},
 beam(){if(!AU.ok()||!AU.can("beam",150))return;const t=AU.now();AU.tone(1200,t,.3,{type:"sawtooth",v:.06,to:300,lp:3000});AU.tone(2400,t,.2,{type:"sine",v:.04,to:600})},
 minePut(){if(!AU.ok()||!AU.can("mput",200))return;AU.tone(1500,AU.now(),.05,{type:"square",v:.03,lp:3000})},
 boom(){if(!AU.ok()||!AU.can("boom",80))return;const t=AU.now();AU.tone(110,t,.35,{type:"sawtooth",v:.12,to:40,lp:500});AU.noise(t,.3,{v:.14,f:900,to:200,type:"lowpass"})},
 bite(){if(!AU.ok()||!AU.can("bite",70))return;AU.tone(1800,AU.now(),.05,{type:"triangle",v:.04,to:900})},
 click(){if(!AU.ok())return;AU.tone(700,AU.now(),.05,{v:.05,type:"triangle"})}};
/* ---------- BGM（ステージごとに調を変える） ---------- */
let MODE="title",duck=false;
const SONG={
 grave:{prog:[[45,48,52],[41,45,48],[43,47,50],[40,43,47]],timbre:"square",oct:12},
 forest:{prog:[[50,53,57],[52,55,59],[48,52,55],[50,53,57]],timbre:"triangle",oct:12},
 lake:{prog:[[52,55,59],[48,52,55],[50,54,57],[47,50,54]],timbre:"sine",oct:24}};
const BPROG=[[45,48,52],[38,41,45],[40,44,47],[45,48,52]];
function setDuck(v){if(duck===v||!AU.ctx)return;duck=v;AU.bgmG.gain.setTargetAtTime(AU.on?AU.vol.bgm*.32*(v?.35:1):0,AU.now(),.1)}
SEQ.play=(st,t)=>{if(MODE==="off")return;const D=AU.bgmG,pos=st%16,bar=Math.floor(st/16)%4;const song=SONG[(typeof G!=="undefined"&&G&&G.stage)||"grave"];
 if(MODE==="title"){SEQ.bpm=76;const c=song.prog[bar];if(pos===0)c.forEach(n=>AU.tone(mtof(n+12),t,3.1,{type:"triangle",v:.05,a:.5,dest:D,lp:1200}));if(pos%4===0)AU.tone(mtof(c[(pos/4)%3]+24),t,1,{type:"sine",v:.035,dest:D});if(pos===10&&bar%2)AU.tone(mtof(c[2]+36),t,1.4,{type:"sine",v:.02,dest:D});return}
 const boss=MODE==="boss",c=(boss?BPROG:song.prog)[bar];const tt=G?G.t:0,lvl=boss?3:tt<120?0:tt<300?1:2;SEQ.bpm=boss?142:lvl===2?134:128;
 if(boss||lvl>=1){if(pos%2===0||boss)AU.tone(mtof(c[0]-12),t,.12,{type:"square",v:.06,lp:600,dest:D})}else if(pos%4===0||pos%4===3)AU.tone(mtof(c[0]-12),t,.18,{type:"square",v:.06,lp:500,dest:D});
 if(pos%4===0)AU.tone(130,t,.16,{v:.22,to:40,dest:D});
 if(lvl>=1&&pos%2===1)AU.noise(t,.03,{v:.035,f:9000,type:"highpass",dest:D});
 if(lvl>=2&&(pos===4||pos===12))AU.noise(t,.14,{v:.1,f:1800,q:.7,dest:D});
 if(lvl>=1){const ar=[0,1,2,1];const n=c[ar[pos%4]]+song.oct+(lvl>=2?12:0)+(pos>=8&&boss?12:0);AU.tone(mtof(n),t,song.timbre==="sine"?.4:.1,{type:boss?"square":song.timbre,v:song.timbre==="sine"?.04:.025,lp:3000,dest:D})}
 else if(pos%4===2){AU.tone(mtof(c[(st>>2)%3]+song.oct+12),t,.5,{type:"sine",v:.03,dest:D})}
 if(pos===0)c.forEach(n=>AU.tone(mtof(n+12),t,1.6,{type:"triangle",v:.025,a:.2,dest:D,lp:1500}));
 if(boss&&pos%8===6)AU.tone(mtof(c[2]+24),t,.25,{type:"sawtooth",v:.03,lp:2000,dest:D})};
function setMode(m){MODE=m;if(m!=="off"&&AU.ok())SEQ.start()}
function audioStart(){AU.init();setTimeout(()=>{if(MODE!=="off")SEQ.start();AU.apply()},50)}
addEventListener("pointerdown",audioStart);addEventListener("keydown",audioStart);
