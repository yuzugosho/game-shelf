/* ========== データ定義 ========== */
const WIN=480,MAXW=5,MAXP=5,MAXL=5,KEY="akari-mamori-save-v1";
const WEP={
 spark:{name:"灯火弾",ic:"✦",col:"#ffb84d",d:l=>"近くの敵へ光の弾を撃つ。弾数"+(1+Math.floor(l/2))+(l>=4?"・貫通":"")},
 sickle:{name:"鎖鎌",ic:"〆",col:"#e8e2d4",d:l=>"向いている方を薙ぎ払う"+(l>=3?"（左右両方）":"")},
 orbit:{name:"守り星",ic:"✧",col:"#9fe0ff",d:l=>"まわりを回る星 "+(1+l)+"個"},
 aura:{name:"聖域",ic:"◎",col:"#8cff9f",d:l=>"足もとの光で近くの敵を削り続ける"},
 bolt:{name:"落雷",ic:"ϟ",col:"#d9b3ff",d:l=>"画面内の敵 "+l+"体に雷を落とす"},
 ice:{name:"氷の欠片",ic:"❄",col:"#bfeeff",d:l=>"扇状に "+(3+l)+"枚撃ち、当たった敵を遅くする"},
 fire:{name:"炎壺",ic:"♨",col:"#ff7a3d",d:l=>"壺を投げ、燃える炎を残す。"+(1+Math.floor(l/3))+"個"},
 needle:{name:"影縫いの針",ic:"↟",col:"#f0c8ff",d:l=>"敵を追いかける針を "+(1+l)+"本放つ"},
 bell:{name:"鐘",ic:"♁",col:"#ffd9a0",d:l=>"鐘を鳴らし、衝撃波で敵を押し返す"},
 boomer:{name:"影の刃",ic:"✢",col:"#9fb4ff",d:l=>"投げた刃が往復し、通り道の敵をすべて斬る"},
 beam:{name:"光の柱",ic:"┃",col:"#fff7c2",d:l=>"一直線に光を放ち、並んだ敵をまとめて貫く"},
 mine:{name:"地雷灯",ic:"◉",col:"#ff9ab0",d:l=>"足もとに灯を置き、敵が触れると爆発する。最大"+(4+l)+"個"},
 familiar:{name:"守り火の子",ic:"❀",col:"#ffb0e0",d:l=>"小さな火の精が敵に飛びかかる。"+(1+(l>=3?1:0)+(l>=5?1:0))+"体"}};
const PAS={
 speed:{name:"俊足",ic:"»",d:"移動速度＋10%"},hp:{name:"頑丈",ic:"♥",d:"最大HP＋20、少し回復"},magnet:{name:"磁石",ic:"∩",d:"かけらを引き寄せる範囲＋35%"},
 cd:{name:"集中",ic:"◷",d:"武器の間隔−8%"},area:{name:"拡がり",ic:"◇",d:"攻撃範囲＋12%"},regen:{name:"再生",ic:"+",d:"毎秒0.4回復"},
 might:{name:"剛力",ic:"▲",d:"与えるダメージ＋12%"},luck:{name:"幸運",ic:"☘",d:"会心率＋5%、金貨が出やすくなる"},dur:{name:"持続",ic:"∞",d:"炎や氷などの効果時間＋15%"},
 amount:{name:"弾数",ic:"⁂",d:"弾や刃などを撃つ数＋1"},growth:{name:"経験",ic:"✎",d:"手に入る経験値＋8%"}};
const EVO={spark:{p:"cd",name:"流星群",d:"大きな光弾を絶え間なく、何体も貫いて撃つ"},sickle:{p:"might",name:"死神の大鎌",d:"全方位を大きく薙ぎ払う"},
 orbit:{p:"area",name:"星環",d:"8つの星が広く速く回る"},aura:{p:"regen",name:"聖なる泉",d:"広い聖域。敵を削るたびに少し回復"},
 bolt:{p:"speed",name:"雷雲",d:"休みなく6本の雷を落とす"},ice:{p:"hp",name:"吹雪",d:"全方位に氷を放ち、敵を凍らせて止める"},
 fire:{p:"magnet",name:"火山",d:"大きな炎を3か所に長く残す"},needle:{p:"luck",name:"千本針",d:"12本の針が何体も貫いて追いかける"},
 bell:{p:"dur",name:"夜明けの鐘",d:"巨大な衝撃波で敵を吹き飛ばし、しばらく動けなくする"},
 boomer:{p:"amount",name:"双月",d:"巨大な刃が2つ、何度も往復して斬り続ける"},beam:{p:"growth",name:"天の光",d:"十字に4本の太い光の柱を放つ"},
 mine:{p:"dur",name:"連鎖地雷",d:"大爆発のあとに炎が残り、置ける数も倍になる"},familiar:{p:"might",name:"守護天使",d:"3体の天使が素早く敵を倒し、当てるたびに少し回復"}};
const CHARS={keeper:{name:"灯守り",w:"spark",hp:100,sp:160,col:"#3d4a7a",d:"灯火弾から始める。バランス型",un:"最初から使える"},
 reaper:{name:"鎌使い",w:"sickle",hp:130,sp:145,col:"#6a3a3a",d:"鎖鎌から始める。HPが高いが少し遅い",cost:300,un:"金貨300で解放"},
 star:{name:"星読み",w:"orbit",hp:80,sp:172,col:"#2f5a6a",ps:{area:1},d:"守り星と拡がりLv1から。速いがHPが低い",un:"5分以上生き延びると解放"},
 bellman:{name:"鐘つき",w:"bell",hp:115,sp:152,col:"#5a4a2a",ps:{dur:1},d:"鐘と持続Lv1から。押し返して戦う",un:"霧の森をクリアすると解放"}};
const STAGES={
 grave:{name:"夜の墓地",d:"影の群れがさまよう古い墓地。まずはここから。",hpM:1,goldM:1,dark:.42,light:285,boss:"batlord",
  pal:{base:"#0f1a13",b2:"#132017",tuft:"#1e3322",deco:"#26323a",acc:"#3a4a3e"},
  pool:[[0,"bat",3],[40,"slime",2],[100,"archer",1],[140,"ghost",2],[180,"splitter",2],[230,"golem",1],[260,"charger",2],[330,"wisp",2]]},
 forest:{name:"霧の森",d:"霧で先が見えにくい。素早い霧狼と鬼火に注意。",hpM:1.35,goldM:1.4,dark:.5,light:240,boss:"spirit",fog:true,un:"夜の墓地をクリアすると解放",
  pal:{base:"#0d1612",b2:"#101d16",tuft:"#1b2f22",deco:"#2c2218",acc:"#3d5a3a"},
  pool:[[0,"bat",3],[20,"wisp",1],[90,"wolf",1],[100,"ghost",2],[150,"archer",2],[200,"splitter",1],[250,"wolf",2],[300,"golem",1],[340,"charger",2]]},
 lake:{name:"凍った湖",d:"足もとが滑る氷の上。勢いのつけすぎに気をつけて。",hpM:1.7,goldM:1.8,dark:.32,light:300,boss:"queen",ice:true,un:"霧の森をクリアすると解放",
  pal:{base:"#16222e",b2:"#1a2836",tuft:"#2a3c4e",deco:"#3a5068",acc:"#9cc4e0"},
  pool:[[0,"bat",2],[30,"icegolem",1],[60,"wisp",2],[100,"archer",2],[150,"wolf",2],[200,"icegolem",2],[260,"charger",2],[320,"golem",2]]}};
const ETYPE={
 bat:{n:"影こうもり",hp:7,sp:88,dmg:4,r:10,xp:1,col:"#7b5cff",shape:"bat"},
 slime:{n:"影スライム",hp:28,sp:48,dmg:8,r:14,xp:2,col:"#4fbf6a",shape:"slime"},
 ghost:{n:"さまよう影",hp:18,sp:118,dmg:7,r:12,xp:2,col:"#cfd8ff",shape:"ghost"},
 archer:{n:"影の射手",hp:22,sp:70,dmg:6,r:12,xp:3,col:"#c9a0ff",shape:"archer"},
 splitter:{n:"分かれ苔",hp:40,sp:52,dmg:8,r:16,xp:2,col:"#8fd16a",shape:"slime"},
 mini:{n:"小さな苔",hp:10,sp:82,dmg:5,r:9,xp:1,col:"#a6e07e",shape:"slime"},
 charger:{n:"影獣",hp:55,sp:50,dmg:9,r:15,xp:4,col:"#ff9a4d",shape:"beast"},
 golem:{n:"墓石の番人",hp:110,sp:40,dmg:14,r:22,xp:6,col:"#8a7b6c",shape:"golem"},
 wolf:{n:"霧狼",hp:24,sp:122,dmg:6,r:13,xp:2,col:"#a9b8c8",shape:"beast"},
 wisp:{n:"鬼火",hp:12,sp:105,dmg:6,r:10,xp:2,col:"#6fe3ff",shape:"wisp"},
 icegolem:{n:"氷の番人",hp:140,sp:36,dmg:15,r:22,xp:7,col:"#9fd6f0",shape:"golem"},
 goldghost:{n:"金の影",hp:60,sp:150,dmg:0,r:13,xp:0,col:"#ffd36b",shape:"ghost"},
 eliteBat:{n:"赤目の大こうもり",hp:420,sp:72,dmg:16,r:26,xp:25,col:"#ff5d7a",shape:"bat",elite:true},
 eliteSlime:{n:"影の大スライム",hp:520,sp:46,dmg:18,r:30,xp:25,col:"#2f9a52",shape:"slime",elite:true},
 eliteBeast:{n:"影獣の長",hp:460,sp:60,dmg:20,r:26,xp:25,col:"#ff6a2a",shape:"beast",elite:true},
 batlord:{n:"夜の主",hp:6000,sp:62,dmg:28,r:46,xp:0,col:"#ff3348",shape:"bat",boss:true},
 spirit:{n:"森の古霊",hp:7500,sp:55,dmg:30,r:48,xp:0,col:"#bfe8d0",shape:"ghost",boss:true},
 queen:{n:"氷の女王",hp:9000,sp:50,dmg:32,r:44,xp:0,col:"#bfeeff",shape:"archer",boss:true}};
const ELITES=["eliteBat","eliteSlime","eliteBeast"];
const SHOP={hp:{name:"最大HP＋10",max:5,c:l=>60+l*60},atk:{name:"攻撃力＋5%",max:5,c:l=>80+l*80},spd:{name:"移動速度＋4%",max:5,c:l=>60+l*60},
 xp:{name:"経験値＋6%",max:5,c:l=>70+l*70},luck:{name:"会心率＋2%",max:5,c:l=>90+l*90},rr:{name:"リロール＋1",max:3,c:l=>100+l*100},rev:{name:"復活（1回）",max:1,c:()=>400}};
const ACH=[
 {id:"k1",n:"影はらい",d:"通算1,000体の影を倒す",g:100,ok:S=>S.stats.kills>=1000},
 {id:"k2",n:"夜の掃除人",d:"通算10,000体の影を倒す",g:300,ok:S=>S.stats.kills>=10000},
 {id:"e1",n:"はじめての進化",d:"武器を1つ進化させる",g:50,ok:S=>Object.keys(S.evo).length>=1},
 {id:"e2",n:"進化の探究者",d:"すべての進化を見つける",g:500,ok:S=>Object.keys(S.evo).length>=Object.keys(EVO).length},
 {id:"c1",n:"墓地の夜明け",d:"夜の墓地をクリア",g:100,ok:S=>S.clear.grave},
 {id:"c2",n:"霧を抜けて",d:"霧の森をクリア",g:150,ok:S=>S.clear.forest},
 {id:"c3",n:"氷解",d:"凍った湖をクリア",g:250,ok:S=>S.clear.lake},
 {id:"l1",n:"灯の熟練",d:"1回のプレイでLv30に到達",g:100,ok:S=>S.stats.maxLv>=30},
 {id:"g1",n:"金貨の山",d:"通算2,000枚の金貨を集める",g:150,ok:S=>S.stats.gold>=2000},
 {id:"h1",n:"灯籠めぐり",d:"通算100個の灯籠を壊す",g:80,ok:S=>S.stats.lanterns>=100}];
