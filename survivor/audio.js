/* ---------- 音（Web Audioで合成。外部ファイルなし） ---------- */
const AU={ctx:null,master:null,bgmG:null,seG:null,nb:null,vol:{bgm:.5,se:.7},on:true,last:{},
 init(){if(this.ctx){if(this.ctx.state==="suspended")this.ctx.resume();return}
  try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();const c=this.ctx;
   this.master=c.createGain();this.master.gain.value=2.4;const lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.knee.value=6;lim.ratio.value=12;lim.attack.value=.003;lim.release.value=.2;this.master.connect(lim);lim.connect(c.destination);this.bgmG=c.createGain();this.seG=c.createGain();this.bgmG.connect(this.master);this.seG.connect(this.master);
   const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b;this.apply()}catch(e){this.ctx=null}},
 apply(){if(!this.ctx)return;const t=this.ctx.currentTime;this.bgmG.gain.setTargetAtTime(this.on?this.vol.bgm*.32:0,t,.05);this.seG.gain.setTargetAtTime(this.on?this.vol.se*.55:0,t,.05)},
 ok(){return this.ctx&&this.ctx.state==="running"},
 now(){return this.ctx.currentTime},
 tone(f,t0,d,o={}){const c=this.ctx;const os=c.createOscillator(),g=c.createGain();os.type=o.type||"sine";os.frequency.setValueAtTime(f,t0);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t0+d);
  const v=o.v??.3,a=o.a??.005;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+a);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
  let node=os;if(o.lp){const f2=c.createBiquadFilter();f2.type="lowpass";f2.frequency.value=o.lp;os.connect(f2);node=f2}node.connect(g);g.connect(o.dest||this.seG);os.start(t0);os.stop(t0+d+.05)},
 noise(t0,d,o={}){const c=this.ctx;const s=c.createBufferSource();s.buffer=this.nb;const bf=c.createBiquadFilter();bf.type=o.type||"bandpass";bf.frequency.setValueAtTime(o.f||1000,t0);
  if(o.to)bf.frequency.exponentialRampToValueAtTime(o.to,t0+d);bf.Q.value=o.q||1;const g=c.createGain();g.gain.setValueAtTime(o.v??.3,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
  s.connect(bf);bf.connect(g);g.connect(o.dest||this.seG);s.start(t0,Math.random()*.5);s.stop(t0+d+.05)},
 can(k,ms){const n=performance.now();if(this.last[k]&&n-this.last[k]<ms)return false;this.last[k]=n;return true}};
const SEQ={bpm:90,step:0,next:0,timer:null,play:null,
 start(){if(!AU.ok()||this.timer)return;this.next=AU.now()+.08;this.timer=setInterval(()=>this.sched(),25)},
 stop(){clearInterval(this.timer);this.timer=null},
 sched(){if(!AU.ok())return;while(this.next<AU.now()+.15){if(this.play)this.play(this.step,this.next);this.next+=60/this.bpm/4;this.step++}}};
const mtof=m=>440*Math.pow(2,(m-69)/12);
