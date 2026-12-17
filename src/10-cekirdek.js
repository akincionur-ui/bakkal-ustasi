let x;const cv=document.getElementById("c");x=cv.getContext("2d");let KAL="normal";try{KAL=localStorage.getItem("tezgah-kalite")||"normal"}catch(e){}const DPR=Math.min(KAL==="yuksek"?2:1.25,devicePixelRatio||1);let sonDok=0;addEventListener("pointerdown",()=>{sonDok=performance.now()},true);addEventListener("keydown",()=>{sonDok=performance.now()},true);cv.width=360*DPR;cv.height=640*DPR;x.scale(DPR,DPR);
// tür: ad, fiyat, ağır mı, kırılır mı, en, boy
const K={ekmek:["Ekmek",15,0,1,66,36],yumurta:["Yumurta",90,0,1,66,34],sut:["Süt",45,1,0,32,62],su:["Su",25,1,0,30,70],deterjan:["Deterjan",130,1,0,50,62],cay:["Çay",110,0,0,44,54],biskuvi:["Bisküvi",20,0,0,62,28],peynir:["Peynir",0,0,0,46,30],zeytin:["Zeytin",0,0,0,46,34],
 pirinc:["Pirinç",95,1,0,46,54,"cuval","#efe6cf"],un:["Un",70,1,0,46,56,"cuval","#e8d6b0"],seker:["Şeker",75,1,0,44,50,"cuval","#dfeaf5"],
 makarna:["Makarna",30,0,0,34,58,"paket","#d9a21b"],yag:["Sıvı yağ",160,1,0,32,68,"sise","#e3c23a"],salca:["Salça",80,1,0,40,44,"teneke","#b32d1e"],
 cikolata:["Çikolata",35,0,0,60,24,"paket","#5a2f1c"],ayran:["Ayran",20,0,0,30,46,"paket","#2a86c8"],gazoz:["Gazoz",35,1,0,28,66,"sise","#4aa564"],
 meyve:["Meyve suyu",50,1,0,32,58,"paket","#e2702a"],sabun:["Sabun",40,0,0,46,28,"paket","#3f9a86"],domates:["Domates",55,0,1,62,34,"sebze","#d23b2a"],elma:["Elma",60,0,0,62,34,"sebze","#8fb83a"]};
const CAT=[["Buzdolabı",["sut","yumurta","ayran"]],["Kuru gıda",["ekmek","pirinc","un","seker","makarna","yag","salca","cay","biskuvi","cikolata"]],["İçecek",["su","gazoz","meyve"]],["Temizlik",["deterjan","sabun"]],["Manav",["domates","elma"]]];
const DELI={peynir:{g:2000,cost:560},zeytin:{g:2000,cost:420}};
const catOf=k=>DELI[k]?0:CAT.findIndex(c=>c[1].includes(k)),koli=k=>DELI[k]?DELI[k].cost:Math.round(K[k][1]*KOLI*(S.depo===1?.5:.55)),pack1=k=>DELI[k]?DELI[k].g:KOLI;
const DEN=[200,100,50,20,10,5,1],COL={200:"#c98bb0",100:"#7fa8d8",50:"#e0a15a",20:"#8fbf7a",10:"#d98373",5:"#b59ac9",1:"#c9b46a"};
const SCAN={a:232,b:222,w:112,h:84},BAG={a:214,b:318,w:134,h:122},HAND={a:22,b:300,w:168,h:128},CUST={a:0,b:40,w:230,h:180};
const DEBT=1500,DAYS=5,KEY="tezgah-3",KOLI=5,CAPITAL=1200;
const UP=[["poset","Büyük poşet",200,"Daha çok ürün sığar"],["terazi","Rahat terazi",300,"Gramda hata payı artar"],["zeytin","Zeytin reyonu",400,"Kepçeyle zeytin satarsın"],["cirak","Çırak",900,"Sen okut, o poşetlesin"],["market","Markete büyü",3000,"Daha çok müşteri, yeni dükkân"]];
let S={day:1,money:CAPITAL,debt:DEBT,up:{},book:[],stock:{}};
for(const kk of[KEY,KEY+"-yedek"]){try{const k=JSON.parse(localStorage.getItem(kk));if(k&&k.stock){S=k;break}}catch{}}
S.rep??=70;
// bozulan ürünler: kaç tur dayanır; her alım ayrı parti olarak tutulur
const LIFE={ekmek:1,sut:2,ayran:2,domates:2,yumurta:3,elma:3};
const lastDay=(k,l)=>LIFE[k]>1&&S.day-l[1]>=LIFE[k]-1;
const oldCount=k=>((S.lots||{})[k]||[]).reduce((n,l)=>n+(lastDay(k,l)?l[0]:0),0);
function fixLots(){S.lots??={};S.expired??={};for(const k in LIFE)if(!S.lots[k]&&S.stock[k]>0)S.lots[k]=[[S.stock[k],S.day]]}
fixLots();
S.stock.peynir??=2000;
function expire(){fixLots();for(const k in LIFE){const L=S.lots[k]||[];let n=0;S.lots[k]=L.filter(l=>{if(S.day-l[1]>=LIFE[k]){n+=l[0];return false}return l[0]>0});n=Math.min(n,S.stock[k]||0);if(n){S.stock[k]-=n;S.expired[k]=(S.expired[k]||0)+n}}}
let yedekT=0;const save=()=>{try{const eski=localStorage.getItem(KEY),n=Date.now();if(eski&&n-yedekT>60000){try{if(JSON.parse(eski).stock){localStorage.setItem(KEY+"-yedek",eski);yedekT=n}}catch{}}localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const label=n=>`Hafta ${n}`;
let Q=[],spawn=0,busy=false,refunded=false,timeLeft=0,order={},night0=0,spent=0,daySales=0,extra=0,inDay=0,night=null,C,served=(S.day-1)*4,drag=null,msg="",msgT=0,cut=null,t=0,M=null,pour=false,ink=null;
const dayTime=()=>60,FAST=18,rent=()=>S.up.market?300:150;
const rnd=n=>Math.floor(Math.random()*n),inr=(p,r)=>p.x>=r.a&&p.x<=r.a+r.w&&p.y>=r.b&&p.y<=r.b+r.h,tl=n=>{n=Math.round(+n||0);return n.toLocaleString("tr-TR")+" TL"};
let audio;
function play(f,d,type){const o=audio.createOscillator(),g=audio.createGain(),n=audio.currentTime+.02,len=Math.max(.14,d);
 o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.18,n+.01);g.gain.setValueAtTime(.18,n+len-.04);g.gain.exponentialRampToValueAtTime(.0001,n+len);
 o.connect(g).connect(audio.destination);o.start(n);o.stop(n+len+.02)}
function beep(f,d=.08,type="square"){if(C?.phase==="city"||C?.phase==="name")return;/* haritada ses yok */try{wake();if(audio.state=="running")play(f,d,type);else audio.resume().then(()=>play(f,d,type))}catch{}}
/* harita müziği: yumuşak akorlar ve seyrek tınılar; yalnız haritada, oyun durunca susar */
let muzikAcik=true,mz=null,mzSira=0,mzAdim=0;
try{muzikAcik=localStorage.getItem("bakkal-muzik")!=="0"}catch{}
const AKOR=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,329.6]];
function nota(f,n,sure,ses,tip,giris){const o=audio.createOscillator(),g=audio.createGain();o.type=tip;o.frequency.value=f;
 g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(ses,n+giris);g.gain.exponentialRampToValueAtTime(.0001,n+sure);o.connect(g).connect(mz);o.start(n);o.stop(n+sure+.05)}
function muzikCal(){try{if(!audio||audio.state!=="running")return;
 if(!mz||mz.context!==audio){mz=audio.createGain();mz.gain.value=0;mz.connect(audio.destination);mzSira=0}
 const cal=muzikAcik&&C?.phase==="city"&&!durdu&&!document.hidden,now=audio.currentTime;
 mz.gain.setTargetAtTime(cal?1:0,now,cal?.6:.08);if(!cal)return;
 if(mzSira<now)mzSira=now+.1;
 while(mzSira<now+.6){const A=AKOR[Math.floor(mzAdim/8)%4],v=mzAdim%8;
  if(v===0){for(const f of A.slice(0,3))nota(f,mzSira,4.6,.022,"sine",1.2);nota(A[0]/2,mzSira,4.2,.035,"sine",.5)}
  if(v%2===0||Math.random()<.3)nota(A[[0,2,1,3,2,1,3,0][v]]*2,mzSira,1.1,.028,"triangle",.02);
  mzSira+=.5;mzAdim++}}catch{}}
setInterval(muzikCal,200);
function muzikDegis(){muzikAcik=!muzikAcik;try{localStorage.setItem("bakkal-muzik",muzikAcik?"1":"0")}catch{}muzikCal()}
// telefon sesi ancak dokunuşla açar; arka plandan dönünce de yeniden başlatır
function wake(){try{
 if(navigator.audioSession)navigator.audioSession.type="playback";
 if(audio?.state=="interrupted"){audio.close();audio=null}
 if(!audio||audio.state=="closed"){audio=new(window.AudioContext||window.webkitAudioContext)();
  // duyulmayan sürekli bir ses: hoparlör bipler arasında uykuya geçmesin
  const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=30;g.gain.value=.001;o.connect(g).connect(audio.destination);o.start()}
 if(audio.state!="running")audio.resume()}catch{}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&audio)wake()});
for(const ev of["pointerdown","pointerup","touchstart","touchend","click"])addEventListener(ev,wake,true);
function soundTest(){wake();beep(523,.25);setTimeout(()=>beep(659,.25),280);setTimeout(()=>beep(784,.4),560);
 setTimeout(()=>say(audio?.state=="running"?"Ses çalışıyor. Duydun mu?":"Tarayıcı sesi açmadı."),300)}
function say(s){msg=s;msgT=2.4}
const PRODUCTS=["ekmek","yumurta","sut","su","deterjan","cay","biskuvi"];
let avail=[...PRODUCTS];
const gain=(v,why)=>{extra+=v;if(why)say(why)};
const PRODUCTS2=CAT.flatMap(c=>c[1]);
const orderTotal=()=>Object.entries(order).reduce((t,[k,n])=>t+n*koli(k),0);
const TABS=["Şarküteri",...CAT.map(c=>c[0])];let tab=0;
const tabItems=()=>tab==0?["peynir",...(S.up.zeytin?["zeytin"]:[])]:CAT[tab-1][1];
const tabBox=i=>({a:6+(i%3)*117,b:46+Math.floor(i/3)*36,w:114,h:32}),row=i=>({a:6,b:122+i*42,w:348,h:40});
const have=k=>DELI[k]?`${((S.stock[k]||0)/1000).toLocaleString("tr-TR",{maximumFractionDigits:1})} kg`:`${S.stock[k]||0} adet`;
/* sabah: önce toptancıdan seç, sonra gelen malı rafa diz */
function morning(){sadeceSiparis=false;daySales=0;extra=0;inDay=0;night=null;timeLeft=dayTime();refunded=false;Q=[];spawn=0;busy=false;order={};spent=0;M=null;C={phase:"order",mood:100,in:1};expire();save();say(Object.keys(S.expired).length?"Raftaki bazı malın tarihi geçmiş!":"Toptancıdan ne alacaksın?")}
function placeOrder(){spent=orderTotal();const kinds=Object.keys(order).filter(k=>order[k]);
 const old=Object.keys(S.expired);
 if(sadeceSiparis){S.money-=spent;S.gun.mal+=spent;kinds.forEach(k=>{S.stock[k]=(S.stock[k]||0)+order[k]*pack1(k);if(LIFE[k])(S.lots[k]??=[]).push([order[k]*KOLI,S.day])});order={};spent=0;sadeceSiparis=false;save();city();if(kinds.length)say("Mal geldi, eleman rafa dizdi.");return}
 if(!kinds.length&&!old.length){if(!PRODUCTS2.some(k=>S.stock[k]>0)){say("Raf boş! Önce mal al.");return}avail=PRODUCTS2.slice();serve();return}
 S.money-=spent;kinds.forEach(k=>{S.stock[k]=(S.stock[k]||0)+order[k]*pack1(k);if(LIFE[k])(S.lots[k]??=[]).push([order[k]*KOLI,S.day])});order={};
 const list=[...old.map(k=>({k,old:true,n:S.expired[k]})),...kinds.map(k=>({k}))].sort(()=>Math.random()-.5);
 let yeni=0,eski=0;M={items:list.map(o=>{if(o.old)return{...o,a:30+38*eski++,b:272};const i=yeni++;return{...o,a:30+(i%7)*50,b:340+Math.floor(i/7)*50}})};C={phase:"stock",mood:100,in:1};save();if(auto||S.otoDiz){M.items.forEach(i=>i.done=true);openShop();return}say(old.length?"Tarihi geçeni çöpe at, yenileri diz.":"Sevkiyat geldi. Ürünleri rafa yerleştir.")}
const shelfSlot=i=>({a:12+(i%3)*114,b:70+Math.floor(i/3)*92,w:108,h:80}),TRASH={a:240,b:162,w:114,h:118};
function openShop(){const missing=M.items.filter(i=>!i.old&&!i.done).map(i=>i.k);avail=PRODUCTS2.filter(k=>!missing.includes(k));
 const left=M.items.filter(i=>i.old&&!i.done).length;S.rep=Math.max(0,S.rep-5*left);S.expired={};save();
 M=null;serve();if(left)say("Rafta tarihi geçmiş mal kaldı, itibar düştü!");else if(missing.length)say("Dizmediğin ürün bu sefer satılmıyor.")}
function customer(){const left={};avail.forEach(k=>left[k]=S.stock[k]||0);const items=[];
 const n=2+rnd(Math.min(S.up.market?4:3,2+Math.floor(served/3)));
 for(let i=0;i<n;i++){const have=Object.keys(left).filter(k=>left[k]>0);if(!have.length)break;const k=have[rnd(have.length)];if(Math.random()>istek(k))continue;left[k]--;items.push({k,price:Math.round(fiyat(k)*(S.sale?.9:1)),a:40+(i%3)*68,b:240+Math.floor(i/3)*70,scan:false,bag:false})}
 const oldLeft={},freshLeft={};for(const it of items){const k=it.k;oldLeft[k]??=Math.min(oldCount(k),S.stock[k]);freshLeft[k]??=S.stock[k]-oldLeft[k];
  const old=oldLeft[k]>0&&(freshLeft[k]<=0||Math.random()<.6);if(old)oldLeft[k]--;else freshLeft[k]--;it.old=old}
 if(!items.length&&!avail.some(k=>S.stock[k]>0)){timeLeft=0;say("Raflar boşaldı, erken kapattın.");S.rep=Math.max(0,S.rep-5);evening();return}
 C={start:t,items,phase:"scan",total:0,bag:[],notes:[],hand:[],hair:["#3b2a1e","#8a8a8a","#1e1a18","#9a5a2a"][rnd(4)],shirt:["#2f5d8a","#8a3b3b","#3f6b4a","#6a4a7a"][rnd(4)],in:0,mood:100,auto:0};
 if(!items.length){const k=avail.filter(k=>S.stock[k]>0).sort((a,b)=>fiyat(a)/refF(a)-fiyat(b)/refF(b))[0];items.push({k,price:Math.round(fiyat(k)*(S.sale?.9:1)),a:40,b:240,scan:false,bag:false})}
 const due=S.book.findIndex(b=>b.day<S.day),x=Math.random();
 if(due>-1&&x<.5){const b=S.book.splice(due,1)[0];C.items=[];C.total=b.amt;C.collect=true;payNotes();say(`Veresiyemi ödeyeyim: ${tl(b.amt)}.`);return}
 C.rush=x>.75&&x<=.9;C.careful=!C.rush&&Math.random()<.35;
 const want=[200,250,300,400,500][rnd(5)],deli=["peynir",...(S.up.zeytin?["zeytin"]:[])].filter(k=>S.stock[k]>=want);
 const kind=deli.length&&Math.random()<.6?deli[rnd(deli.length)]:null;
 if(kind){C.weigh={kind,want};C.phase="cheese";C.weighed=0}
 say(C.careful?"Son kullanma tarihine dikkat ederim.":C.rush?"Acelem var.":kind?`${C.weigh.want} gram da ${kind} ver.`:"Şunları alacağım.")}
/* kapanışa doğru sıra oluşur; bekleyenin yüzüne dokununca ona dönersin */
function enqueue(){const cur=C,m=msg,mt=msgT;customer();const nw=C;C=cur;msg=m;msgT=mt;nw.in=1;Q.push(nw);beep(880,.1);setTimeout(()=>beep(880,.1),140)}
const face=i=>({a:262+i*62,b:112});
function crowd(d){if(timeLeft>dayTime()*.75||timeLeft<=4||C.phase=="bye"||C.phase=="night"){}else{if(!busy){busy=true;say("Dükkân kalabalıklaştı!")}
  spawn-=d;if(spawn<=0&&Q.length<2&&avail.some(k=>S.stock[k]>0)){spawn=250/share();enqueue()}}
 for(const q of [...Q]){q.mood-=d*2.2;if(q.mood<=0){Q.splice(Q.indexOf(q),1);S.rep=Math.max(0,S.rep-5);say("Sıradaki beklemekten sıkılıp gitti!");beep(140,.4,"sawtooth")}}}
function payNotes(){const pay=[50,100,200,400,500,600,800,1000].find(v=>v>=C.total+1)||Math.ceil(C.total/200)*200+200;C.paid=pay;C.phase="pay";C.notes=[];let r=pay,i=0;
 for(const v of DEN)while(r>=v&&v>=50){C.notes.push({v,a:40+(i%3)*62,b:356+Math.floor(i/3)*34,fake:false});r-=v;i++}
 if(S.day>2&&Math.random()<.1)C.notes[0].fake=true}
function checkout(){if(Math.random()<.18){C.phase="haggle";C.off=10+rnd(3)*5;say(`${C.off} TL indirim olur mu?`);return}askPay()}
function askPay(){if(Math.random()<.14){C.phase="ask";say("Bugünlük deftere yazar mısın?")}else{payNotes();say(`Buyur, ${tl(C.paid)}.`)}}
function evening(){if(!auto){S.elle=(S.elle||0)+1;const w={ok:0,sales:0},n=Math.round(share()*.75*carpan());for(let i=0;i<n;i++)sellOne(w);night0=w.sales;daySales+=w.sales}const flow=daySales+extra;S.money+=flow;tezgahPrimi(VARDIYA);const G=vardiyaEkle(daySales,extra,spent,VARDIYA);night={net:flow-spent+(G?G.biz-G.g:0),G,ayak:night0};night0=0;C={phase:"night",in:1,mood:100};save();beep(520,.2,"sine")}
function nightButtons(){const L=[];if(S.debt>0){const part=Math.min(S.debt,500);
 L.push({label:`Borcun tamamını öde`,sub:S.day<DAYS?`Son ödeme: ${label(DAYS)}`:"Gecikti, her seferinde +100 TL",price:S.debt,fn:()=>{S.debt=0;say("Borç kapandı!")}});
 if(part<S.debt)L.push({label:`Bir kısmını öde`,sub:`Kalır: ${tl(S.debt-part)}`,price:part,fn:()=>{S.debt-=part}})}
 else UP.filter(u=>!S.up[u[0]]&&u[0]!="market").forEach(u=>L.push({label:u[1],sub:u[3],price:u[2],fn:()=>{S.up[u[0]]=1}}));return L.map((b,i)=>({...b,a:24,b:262+i*56,w:312,h:50}))}
function newDay(){city()}
/* çizim */
const ZEMIN={"#fffaf0":"#222b35","#fffaf0ee":"#222b35ee","#fdfaf0":"#222b35","#f7efe0":"#222b35","#ffe9a8":"#34414f","#fff3cf":"#34414f","#f6c9c4":"#4a2a2c","#fffd":"#222b35ee",
 "#cbbfa8":"#3a424d","#6b533a":"#2c3641","#3b2c1d":"#141a21","#c9b083":"#161c24","#a8773f":"#27303b","#6d4a30":"#303b47","#4d301b":"#1b222b","#6f93a8":"#33536a","#ffd36b":"#d6ab5c","#1f7a5a":"#24705a","#8a3b3b":"#7c3a3d"};
const YAZI={"#2b1d12":"#e9edf1","#5a4a3a":"#a3afbb","#6b5d50":"#a3afbb","#7a6a55":"#8f9ba7","#1c6b40":"#62c996","#b3261e":"#f0857a","#8a1c14":"#f0a097","#8a2b10":"#f0a097","#8a3b12":"#f0b27a","#ffe9bd":"#e9edf1","#ffe9ad":"#e9edf1","#f2dfb8":"#c4ced8","#d9c7a3":"#8f9ba7","#ffd98a":"#e0bd75"};
function rr(a,b,w,h,c,r=4){x.fillStyle=ZEMIN[c]||c;r=Math.min(r,8);x.beginPath();x.roundRect(a,b,w,h,r);x.fill()}
function tx(s,a,b,size=13,c="#2b1d12",al="center"){x.fillStyle=YAZI[c]||c;x.font=`bold ${size}px system-ui,sans-serif`;x.textAlign=al;x.textBaseline="middle";x.fillText(s,a,b)}
function el(a,b,w,h,c){x.fillStyle=c;x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()}
function item(it,a=it.a,b=it.b){const[k,,,,w,h]=K[it.k],L=a-w/2,T=b-h/2;el(a,T+h,w/2+2,5,"#0003");
 if(it.k=="ekmek"){el(a,b,w/2,h/2,"#b9732f");el(a,b-4,w/2-6,h/2-8,"#d8974c");for(let i=-1;i<2;i++){x.strokeStyle="#f2cf94";x.lineWidth=3;x.beginPath();x.moveTo(a+i*17-4,b+4);x.lineTo(a+i*17+5,b-9);x.stroke()}}
 else if(it.k=="yumurta"){rr(L,b,w,h/2,"#a9946f");for(let i=0;i<4;i++)el(L+10+i*15.5,b-2,7,11,it.broken?"#e8b52c":"#f6e7d2")}
 else if(it.k=="sut"){rr(L,T+10,w,h-10,"#f4f6f8");x.fillStyle="#dde3e8";x.beginPath();x.moveTo(L,T+10);x.lineTo(a,T);x.lineTo(L+w,T+10);x.fill();rr(L,b,w,18,"#2e6fb5",0);tx("SÜT",a,b+9,11,"#fff")}
 else if(it.k=="su"){rr(L,T+14,w,h-14,"#9fd3ee",10);rr(a-6,T+3,12,14,"#9fd3ee");rr(a-7,T,14,6,"#1f5f9a",2);rr(L,b,w,15,"#1f5f9a",0);tx("SU",a,b+8,11,"#fff")}
 else if(it.k=="deterjan"){rr(L,T,w,h,"#e8622c",5);el(a,b-4,19,15,"#ffd23e");tx("TEMİZ",a,b-4,10,"#8a2b10");rr(L+6,T+h-16,w-12,9,"#fff8",2)}
 else if(it.k=="cay"){rr(L,T,w,h,"#8c1f22",3);rr(L,T,w,12,"#c9a13a",2);tx("ÇAY",a,b+4,15,"#f5e0a0")}
 else if(it.k=="biskuvi"){rr(L,T,w,h,"#5a3a86",8);el(a-12,b,10,10,"#e3b56b");tx("Bisküvi",a+12,b,9,"#fff")}
 else if(it.k=="zeytin"){rr(L,T+6,w,h-6,"#e9eef0",8);for(let i=0;i<8;i++)el(L+9+(i%4)*9.5,T+14+Math.floor(i/4)*10,5,5,"#3b4a22");rr(L-2,T+2,w+4,7,"#3f7a4a",3)}
 else if(K[it.k][6]){const[n,,,,,,sh,c]=K[it.k];
  if(sh=="sebze"){rr(L,b,w,h/2,"#a9773f",4);for(let i=0;i<4;i++)el(L+9+i*15,b-2,9,9,c)}
  else{if(sh=="sise"){rr(L,T+16,w,h-16,c,9);rr(a-6,T+4,12,15,c);rr(a-7,T,14,6,"#333",2)}else if(sh=="cuval"){rr(L,T+6,w,h-6,c,12);rr(a-12,T,24,10,c,3)}else if(sh=="teneke"){rr(L,T,w,h,c,6);el(a,T+3,w/2,4,"#ddd")}else rr(L,T,w,h,c,5);
   rr(L+2,b-7,w-4,14,"#fffc",2);tx(n.split(" ")[0],a,b,w<34?8:10)}}
 else{x.fillStyle="#f3df8f";x.beginPath();x.moveTo(L,T+h);x.lineTo(L+w,T+h);x.lineTo(L+w,T+6);x.lineTo(L+10,T);x.lineTo(L,T+8);x.fill();el(a-8,b+3,4,3,"#dcc062");el(a+10,b-2,3,3,"#dcc062")}
 if(!it.bag&&it.old){rr(a-27,b+h/2-4,54,13,"#d9480f",3);tx("SON GÜN",a,b+h/2+3,9,"#fff")}
 else if(!it.bag&&it.old===false&&LIFE[it.k]>1&&oldCount(it.k)>0){rr(a-18,b+h/2-4,36,13,"#1f7a5a",3);tx("TAZE",a,b+h/2+3,9,"#fff")}
 if(it.scan&&!it.bag){el(L+w,T,8,8,"#1f8a4c");tx("✓",L+w,T,11,"#fff")}}
function note(v,a,b,fake){el(a,b+13,26,3,"#0003");
 if(fake){rr(a-28,b-14,56,28,"#d8d4cc",3);x.strokeStyle="#777";x.lineWidth=1;x.setLineDash([3,3]);x.strokeRect(a-25,b-11,50,22);x.setLineDash([]);tx(v,a,b,14,"#777");return}if(v<5){el(a,b,15,15,"#a8903c");el(a,b,12,12,COL[v]);tx(v,a,b,12,"#15191e")}else{rr(a-28,b-14,56,28,COL[v],3);x.strokeStyle="#fff9";x.lineWidth=1;x.strokeRect(a-24,b-10,48,20);tx(v,a,b,14,"#15191e")}}
const handSum=()=>C.hand.reduce((a,b)=>a+b,0);
function bundle(a,b){C.hand.forEach((v,i)=>note(v,a-24+i*7,b+10-i*4))}
const slot=i=>({a:14+(i%4)*84,b:490+Math.floor(i/4)*68,w:80,h:62});
function drawNight(){
 x.fillStyle="#141a33";x.fillRect(0,0,360,640);
 tx(night.G?`Gün ${night.G.gun} bitti`:`${saatYazi(S.saat)} · vardiya bitti`,180,34,22,"#fff");tx(`${inDay} müşteri`,180,56,13,"#ffd98a");
 rr(24,66,312,150,"#fffaf0",16);[["Satış",daySales-(night.ayak||0)],...(night.ayak?[["Ayaküstü satış",night.ayak]]:[]),["Toptancıya ödenen",-spent],["Bahşiş ve zarar",extra],...(night.G?[["Haftalık kira, maaş, bakım",-night.G.g],["Diğer işlerin",night.G.biz]]:[]),["Kalan",night.net]].forEach((l,i)=>{tx(l[0],44,81+i*20,13,"#2b1d12","left");tx(tl(l[1]),316,81+i*20,14,l[1]<0?"#b3261e":"#1c6b40","right")});
 tx(`Kasa: ${tl(S.money)} · İtibar ${S.rep}`,180,240,16,"#ffd98a");
 nightButtons().forEach(b=>{const ok=S.money>=b.price;x.globalAlpha=ok?1:.45;rr(b.a,b.b,b.w,b.h,"#fffaf0",12);tx(b.label,b.a+14,b.b+18,14,"#2b1d12","left");tx(b.sub,b.a+14,b.b+36,11,"#6b5d50","left");tx(tl(b.price),b.a+b.w-14,b.b+25,15,"#1c6b40","right");x.globalAlpha=1});
 if(S.book.length)tx(`Defterde ${tl(S.book.reduce((a,b)=>a+b.amt,0))} alacak`,180,558,12,"#cbd");
 rr(50,576,260,48,"#1f7a5a",16);tx("Mahalleye dön",180,600,16,"#fff")}
function drawOrder(){x.fillStyle="#141a21";x.fillRect(0,0,360,640);tx(`${label(S.day)} · Toptancı siparişi`,180,24,17,"#ffe9bd");
 TABS.forEach((n,i)=>{const b=tabBox(i),has=(i==0?["peynir","zeytin"]:CAT[i-1][1]).some(k=>order[k]);rr(b.a,b.b,b.w,b.h,i==tab?"#ffd36b":"#6b533a",9);tx(n+(has?" ●":""),b.a+57,b.b+16,13,i==tab?"#15191e":"#fff")});
 tabItems().forEach((k,i)=>{const c=row(i),n=order[k]||0,bad=S.expired?.[k];rr(c.a,c.b,c.w,c.h,n?"#ffe9a8":"#f7efe0",9);
  x.save();x.translate(c.a+28,c.b+20);x.scale(.48,.48);item({k},0,0);x.restore();
  tx(K[k][0],c.a+56,c.b+13,14,"#2b1d12","left");tx(`Elinde ${have(k)}`,c.a+56,c.b+30,12,S.stock[k]?"#1c6b40":"#b3261e","left");
  tx(tl(koli(k)),c.a+218,c.b+13,14,"#2b1d12","right");tx(DELI[k]?"2 kg":"5 adet",c.a+218,c.b+30,10,"#7a6a55","right");
  rr(c.a+228,c.b+5,32,30,n?"#8a3b3b":"#cbbfa8",7);tx("−",c.a+244,c.b+20,20,"#fff");tx(n,c.a+282,c.b+20,18);rr(c.a+306,c.b+5,36,30,"#1f7a5a",7);tx("+",c.a+324,c.b+20,20,"#fff");
  if(bad)tx(`${bad} bozuk`,c.a+150,c.b+30,11,"#b3261e")});
 if(tab==0&&!S.up.zeytin)tx("Zeytin, zeytin reyonunu alınca açılır.",180,188,12,"#d9c7a3");
 const life=tabItems().filter(k=>LIFE[k]).map(k=>`${K[k][0]} ${LIFE[k]} tur`);
 if(life.length){tx("Satılmazsa bozulur:",180,row(tabItems().length).b+12,11,"#d9c7a3");tx(life.join(" · "),180,row(tabItems().length).b+28,11,"#d9c7a3")}
 const t2=orderTotal();tx(`Sipariş ${tl(t2)} · Kasa ${tl(S.money)}`,180,556,14,"#fff");
 rr(50,576,260,48,"#1f7a5a",16);tx(t2?"Siparişi ver":sadeceSiparis?"Vazgeç":"Mal almadan aç",180,600,17,"#fff");if(msgT>0){rr(14,524,332,20,"#e9edf1",8);tx(msg,180,534,11,"#15191e")}
 if(broke()){rr(40,250,280,130,"#fffaf0",16);tx("Para da mal da bitti",180,288,18,"#b3261e");rr(70,320,220,44,"#1f7a5a",12);tx("Baştan başla",180,342,16,"#fff")}}
const broke=()=>!orderTotal()&&!PRODUCTS2.some(k=>S.stock[k]>0)&&!PRODUCTS2.some(k=>koli(k)<=S.money);
function drawStock(){x.fillStyle="#161c24";x.fillRect(0,0,360,640);tx("Gelen yeni malı rafa diz",180,30,15);tx("Her ürünü kendi reyonuna bırak",180,50,11);
 CAT.forEach((c,i)=>{const sl=shelfSlot(i),on=M.items.filter(o=>o.done===true&&catOf(o.k)==i);rr(sl.a,sl.b,sl.w,sl.h,i==0?"#6f93a8":"#6d4a30",8);rr(sl.a,sl.b+sl.h-10,sl.w,10,"#4d301b",0);tx(c[0],sl.a+54,sl.b+12,12,"#ffe9bd");
  on.slice(0,6).forEach((o,j)=>{x.save();x.translate(sl.a+18+(j%3)*36,sl.b+36+Math.floor(j/3)*24);x.scale(.45,.45);item({k:o.k},0,0);x.restore()})});
 rr(TRASH.a,TRASH.b,TRASH.w,TRASH.h,"#4a5058",8);tx("ÇÖP",TRASH.a+57,TRASH.b+48,20,"#fff");tx("tarihi geçen buraya",TRASH.a+57,TRASH.b+80,10,"#fff");
 rr(6,292,348,226,"#a8773f",10);tx("KAMYONDAN YENİ GELEN MAL",180,306,11,"#fff");
 if(M.items.some(o=>o.old&&!o.done)){rr(6,242,228,49,"#f6c9c4",8);tx("Raftan kalan bozuk mal → ÇÖPE",120,248,9,"#8a1c14")}
 M.items.filter(o=>!o.done&&o!==drag?.stock).forEach(o=>stockItem(o,o.a,o.b));
 rr(50,556,128,52,"#b07a1f",16);tx("Hepsini diz",114,573,14,"#fff");tx("ve kepengi aç",114,592,10,"#ffe9bd");rr(186,556,124,52,"#1f7a5a",16);tx("Kepengi aç",248,582,15,"#fff");rr(236,8,118,26,S.otoDiz?"#1f7a5a":"#3a424d",8);tx(S.otoDiz?"Hep otomatik: AÇIK":"Hep otomatik: KAPALI",295,21,9,"#fff");tx("(dokun: tek dokunuşla diz)",180,516,9,"#9fb0c0");if(drag?.stock)stockItem(drag.stock,drag.p.x,drag.p.y-30);
 if(msgT>0){rr(20,524,320,26,"#e9edf1",8);tx(msg,180,537,12,"#15191e")}}
function stockItem(o,a,b){x.save();x.translate(a,b);x.scale(.62,.62);item({k:o.k},0,0);x.restore();if(o.old){rr(a-15,b+10,30,13,"#c0261c",3);tx(`×${o.n}`,a,b+17,9,"#fff")}}
function book(){rr(30,210,300,220,"#fdfaf0",8);x.strokeStyle="#9bb8d8";x.lineWidth=1;for(let y=260;y<420;y+=28){x.beginPath();x.moveTo(44,y);x.lineTo(316,y);x.stroke()}
 tx("VERESİYE DEFTERİ",180,230,15,"#8a2b10");tx(`${label(S.day)} · ${tl(C.total)}`,180,250,13);tx("Parmağınla imza at",180,416,11,"#777");
 if(ink){x.strokeStyle="#1a2a6c";x.lineWidth=3;x.lineCap="round";x.beginPath();ink.pts.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y));x.stroke()}}
function choice(a,b){rr(30,380,140,54,"#1f7a5a",14);tx(a,100,407,16,"#fff");rr(190,380,140,54,"#8a3b3b",14);tx(b,260,407,16,"#fff")}
function drawQueue(){Q.forEach((q,i)=>{const f=face(i);el(f.a,f.b,27,27,q.mood<35?"#8d3b36":"#222b35");x.save();x.beginPath();x.arc(f.a,f.b,24,0,7);x.clip();person(f.a,f.b-2,.55,q.shirt,q.hair);x.restore();
  rr(f.a-24,f.b+30,48,6,"#0004",3);rr(f.a-24,f.b+30,48*Math.max(0,q.mood)/100,6,q.mood<35?"#e33":"#2a8a4a",3);
  tx(q.refund?"iade":q.collect?"borç":q.weigh?q.weigh.kind:`${q.items.length} ürün`,f.a,f.b+46,11,"#2b1d12")});
 if(Q.length){rr(248,64,104,18,"#222b35",9);tx("Sırada: dokun",300,73,11,"#2b1d12")}}
function person(a,b,k,shirt,hair){const P=(px,py)=>[a+px*k,b+py*k],path=(c,f)=>{x.fillStyle=c;x.beginPath();f();x.fill()},M=(p,q)=>x.moveTo(...P(p,q)),L=(p,q)=>x.lineTo(...P(p,q)),Q=(p,q,u,v)=>x.quadraticCurveTo(...P(p,q),...P(u,v));
 path(shirt,()=>{M(-48,106);Q(-48,38,-18,34);L(18,34);Q(48,38,48,106)});path("#0003",()=>{M(-48,106);Q(-48,38,-18,34);L(-4,34);Q(-30,50,-28,106)});
 path("#b98a68",()=>{M(-9,16);L(9,16);L(9,36);Q(0,44,-9,36)});path("#c99a76",()=>{M(-21,-8);Q(-21,-32,0,-32);Q(21,-32,21,-8);Q(19,22,0,27);Q(-19,22,-21,-8)});
 path(hair,()=>{M(-23,-2);Q(-30,-40,2,-38);Q(30,-37,23,-2);Q(19,-20,10,-22);Q(-6,-15,-19,-20)});path("#0002",()=>{M(4,-30);Q(21,-22,21,-8);Q(19,22,0,27);Q(14,8,12,-6)})}
const GERI={a:8,b:10,w:58,h:28};
const geriTus=()=>["order","stock"].includes(C.phase)?GERI:!["city","name","night","truck"].includes(C.phase)?{a:6,b:74,w:42,h:28}:null;
function geriCiz(){const g=geriTus();if(!g)return;rr(g.a,g.b,g.w,g.h,"#000b",8);tx("‹ Geri",g.a+g.w/2,g.b+g.h/2,11,"#fff")}
function geri(){drag=null;cut=null;pour=false;ink=null;
 if(C.phase==="order")order={};
 else if(C.phase==="stock"){M=null;S.expired={}}
 else{const f=1-clamp(timeLeft/dayTime(),0,1);S.money+=daySales+extra;tezgahPrimi(Math.round(f*VARDIYA/10)*10);vardiyaEkle(daySales,extra,spent,Math.round(f*VARDIYA/10)*10);daySales=0;extra=0;spent=0;Q=[]}
 save();city()}
function draw(){
 if(C.phase=="city"||C.phase=="name"||C.phase=="truck"){drawCity();return}
 if(C.phase=="night"){drawNight();return}
 if(C.phase=="order"){drawOrder();geriCiz();return}
 if(C.phase=="stock"){drawStock();geriCiz();return}
 const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,S.up.market?"#2f4a48":"#333c46");g.addColorStop(1,S.up.market?"#243a39":"#252c35");x.fillStyle=g;x.fillRect(0,0,360,200);
 for(const y of[52,100]){rr(0,y,360,5,"#59616b",0);for(let i=0;i<14;i++){const h=24+(i*7%3)*5;rr(8+i*26,y-h,18,h,["#7d4a42","#4a6458","#8d7446","#4b5975"][(i+y)%4],3);rr(8+i*26,y-h/2-4,18,7,"#c9c4b8",0)}}
 const cx=-60+Math.min(1,C.in)*160;person(cx,104,1,C.shirt,C.hair);
 if(C.careful){x.strokeStyle="#1b1b1b";x.lineWidth=1.8;x.beginPath();x.arc(cx-9,101,6,0,7);x.moveTo(cx+15,101);x.arc(cx+9,101,6,0,7);x.moveTo(cx-3,101);x.lineTo(cx+3,101);x.stroke();rr(140,142,104,22,"#222b35",8);tx("Tarihe dikkat eder",192,153,11,"#f0b27a")}
 rr(150,126,62,7,"#0003");rr(150,126,62*C.mood/100,7,C.mood<35?"#c33":"#2a8a4a");
 const wood=x.createLinearGradient(0,196,0,450);wood.addColorStop(0,"#5b4a3d");wood.addColorStop(1,"#3b3029");x.fillStyle=wood;x.fillRect(0,196,360,254);for(let y=232;y<450;y+=44){x.fillStyle="#0002";x.fillRect(0,y,360,2)}rr(0,194,360,10,"#4d301b",0);
 if(C.phase=="cheese"){C.weigh.kind=="peynir"?cheese():olives()}
 else if(C.phase=="book")book();
 else if(!C.refund&&!C.collect){rr(SCAN.a,SCAN.b,SCAN.w,SCAN.h,"#2a2c30",10);rr(SCAN.a+10,SCAN.b+10,SCAN.w-20,SCAN.h-32,"#0d1a12",6);x.fillStyle="#e33";x.fillRect(SCAN.a+16,SCAN.b+34+Math.sin(t*5)*14,SCAN.w-32,2);tx("BARKOD",SCAN.a+56,SCAN.b+72,11,"#ccc");
  rr(BAG.a,BAG.b,BAG.w,BAG.h,"#e9e2d2",14);x.strokeStyle="#b9ad92";x.lineWidth=5;x.beginPath();x.arc(BAG.a+40,BAG.b+4,16,Math.PI,0);x.arc(BAG.a+94,BAG.b+4,16,Math.PI,0);x.stroke();if(!C.bag.length)tx("POŞET",BAG.a+67,BAG.b+61,14,"#8a7f68");
  C.bag.forEach(it=>item(it));if(C.bags)tx(`${C.bags}. poşet`,BAG.a+67,BAG.b+BAG.h+4,11,"#fff");C.items.filter(i=>!i.bag&&i!==drag?.it).forEach(i=>item(i))}
 if((C.refund||C.collect)&&(C.phase=="pay"||C.phase=="change")){rr(198,212,152,212,"#fffaf0",14);
  if(C.refund){tx("İADE",274,238,20,"#b3261e");item({k:C.back},274,300);tx(K[C.back][0]+" bozuk çıktı",274,354,13);tx("(beklemiş maldı)",274,371,10,"#7a6a55");tx(tl(C.paid)+" geri ver",274,394,17,"#b3261e")}
  else{tx("VERESİYE",274,240,17,"#1c6b40");tx("ÖDEMESİ",274,262,17,"#1c6b40");tx("Borcu "+tl(C.total),274,354,15);tx(C.phase=="change"?"Üstü "+tl(C.paid-C.total):"Parasını al",274,392,15)}}
 if(C.phase=="change"){rr(HAND.a,HAND.b,HAND.w,HAND.h,"#d9a47a",40);el(HAND.a+4,HAND.b+74,16,30,"#d9a47a");tx("ELİN",HAND.a+84,HAND.b+14,11);
  if(drag?.bundle)bundle(drag.p.x,drag.p.y-30);else{bundle(HAND.a+84,HAND.b+60);tx(tl(handSum()),HAND.a+84,HAND.b+110,22)}}
 if(C.phase=="pay")C.notes.forEach(n=>{if(n!==drag?.n)note(n.v,n.a,n.b,n.fake)});
 if(C.phase=="haggle")choice("İndirim yap","Reddet");if(C.phase=="ask")choice("Veresiye ver","Reddet");
 rr(0,450,360,190,"#34302b",0);
 {const cell=(a,w,top,val,c="#fff")=>{rr(a,453,w,33,"#0d1a12",6);tx(top,a+w/2,461,9,"#b9ad98");fit(val,a+w/2,475,w-8,14,c)},pay=C.phase=="pay"||C.phase=="change";
  cell(8,112,pay?`Tutar · Aldı ${tl(C.paid)}`:"Toplam",tl(C.total),"#8ef0a8");cell(124,52,"Saat",saatYazi(anlik()),timeLeft<10?"#ff8a7a":"#fff");
  cell(180,52,"İtibar",String(S.rep));cell(236,116,S.debt?"Borç":"Kasa",tl(S.debt||S.money),"#ffd98a")}
 DEN.forEach((v,i)=>{const s=slot(i);rr(s.a,s.b,s.w,s.h,"#1d1a17",8);note(v,s.a+40,s.b+31)});
 if(drag&&!drag.bundle){if(drag.n)note(drag.n.v,drag.p.x,drag.p.y-24,drag.n.fake);else if(drag.it)item(drag.it,drag.p.x,drag.p.y-30)}
 const hint={cheese:C.weigh?.kind=="zeytin"?"Fıçıya basılı tut, fazlaysa kaseye dokun":"Bıçağı kalıbın üstünde sürükle, bırakınca keser",scan:C.items?.some(i=>i.old&&!i.scan)?"SON GÜN malı: dokun, tazesiyle değiştir":S.up.cirak?"Barkoddan geçir, çırak poşetler":"Nizami koy: ağırlar alta, yumurta ekmek üste",pay:"Paraya dokun. Soluk (sahte) olanı geri it",haggle:"Pazarlık: ne diyeceksin?",ask:"Veresiye: ne diyeceksin?",book:"Deftere imzanı at",change:"Paralara dokun, desteyi müşteriye uzat"}[C.phase]||(C.angry?"Müşteri kızıp gidiyor. İtibarın düştü.":"Sıradaki müşteri…");
 rr(6,4,348,22,"#000a",11);tx(hint,180,15,11,"#fff");
 drawQueue();
 el(26,49,17,17,"#000a");tx("SES",26,50,10,"#fff");geriCiz();
 if(msgT>0){rr(100,32,252,34,"#e9edf1",8);tx(msg,226,49,msg.length>36?11:12,"#15191e")}}
/* peynir */
const BL={a:30,b:250,w:200,h:80},GR=800;
function cheese(){el(130,336,112,9,"#0004");rr(BL.a,BL.b,BL.w,BL.h,"#f3df8f",8);rr(BL.a,BL.b,BL.w,14,"#fbeeb0",8);for(let i=0;i<9;i++)el(BL.a+18+i*21,BL.b+30+(i*29%40),5,4,"#dcc062");
 if(cut){const g=Math.round((cut-BL.a)/BL.w*GR);x.fillStyle="#fff5";x.fillRect(BL.a,BL.b,cut-BL.a,BL.h);rr(cut-3,BL.b-52,7,66,"#cfd6da",2);rr(cut-6,BL.b-92,13,42,"#3a2a1e",5)}
 else{rr(250,246,7,62,"#cfd6da",2);rr(247,206,13,42,"#3a2a1e",5)}
 rr(96,370,150,52,"#c9ced2",8);rr(116,384,110,28,"#0d1a12",4);tx((cut?Math.round((cut-BL.a)/BL.w*GR):C.weighed||0)+" g",171,398,18,"#8ef0a8");
 // cetvel
 rr(BL.a-6,BL.b+BL.h+6,BL.w+12,24,"#f7f0dc",4);for(let g=0;g<=GR;g+=50){const px=BL.a+g/GR*BL.w;x.fillStyle="#3a2a1e";x.fillRect(px-.5,BL.b+BL.h+6,1,g%100?5:9);if(g%100==0)tx(g,px,BL.b+BL.h+23,9)}tx(`İstenen: ${C.weigh.want} g`,296,396,13,"#fff")}
function olives(){el(130,330,82,14,"#0004");rr(58,232,144,98,"#8a5a2e",18);el(130,236,70,20,"#5a3718");for(let i=0;i<26;i++)el(78+(i*37)%104,230+(i*13)%16,7,6,i%3?"#3b4a22":"#6c7a2c");tx("ZEYTİN",130,292,16,"#ffe9bd");rr(246,262,84,44,"#d8d2c4",20);for(let i=0;i<Math.min(24,C.weighed/25);i++)el(262+(i%7)*9,276+Math.floor(i/7)*7,4,4,"#3b4a22");tx("KASE",288,320,11,"#fff");
 rr(96,370,150,52,"#c9ced2",8);rr(116,384,110,28,"#0d1a12",4);tx(Math.round(C.weighed)+" g",171,398,18,"#8ef0a8");tx(`İstenen: ${C.weigh.want} g`,296,396,13,"#fff");rr(96,430,150,18,"#1f7a5a",8);tx("Kaseyi ver",171,439,12,"#fff")}
const slack=()=>S.up.terazi?45:25;
function weighed(g){const w=C.weigh,off=Math.round(g-w.want);
 if(Math.abs(off)<=slack()){beep(900,.12,"sine");say(Math.abs(off)<=8?"Tam tartım. +10 TL":"Tartım kabul edildi.");if(Math.abs(off)<=8)gain(10);S.stock[w.kind]=Math.max(0,S.stock[w.kind]-g);
  C.items.push({k:w.kind,price:Math.round(w.want*fiyat(w.kind)/1000),a:176,b:380,scan:false,bag:false});C.phase="scan"}
 else{beep(160,.2,"sawtooth");C.mood-=12;say(off>0?`${off} gram fazla oldu.`:`${-off} gram eksik.`)}}
function finishCut(){const g=Math.round((cut-BL.a)/BL.w*GR);cut=null;if(g<20)return;C.weighed=g;weighed(g)}
/* akış */
function pack(it){const n=C.bag.length%6;it.a=BAG.a+28+(n%3)*39;it.b=BAG.b+BAG.h-34-Math.floor(n/3)*42;it.bag=true;C.bag.push(it);
 C.bag.sort((a,b)=>K[b.k][2]-K[a.k][2]);beep(260,.06,"triangle");if(C.items.every(i=>i.bag))checkout()}
function place(it,p){if(!it.scan){say("Önce barkoddan geçir.");return}
 const w=K[it.k][4],h=K[it.k][5];it.a=Math.max(BAG.a+w/2,Math.min(BAG.a+BAG.w-w/2,p.x));
 // yerçekimi: altındaki ürünün üstüne oturur
 let floor=BAG.b+BAG.h-4,under=null;for(const o of C.bag){if(Math.abs(o.a-it.a)<(w+K[o.k][4])/2-6){const top=o.b-K[o.k][5]/2;if(top<floor){floor=top;under=o}}}
 if(floor-h<BAG.b-(S.up.poset?100:30)){C.bag=[];C.bags=(C.bags||1)+1;floor=BAG.b+BAG.h-4;under=null;say("Poşet doldu, yenisini açtım.")}
 it.b=floor-h/2+3;it.bag=true;C.bag.push(it);beep(220,.06,"triangle");
 if(under&&K[it.k][2]&&K[under.k][3]&&!under.broken){under.broken=true;C.mood=5;C.angry=true;S.rep=Math.max(0,S.rep-12);gain(-Math.round(under.price*.7));beep(110,.5,"sawtooth");say(under.k=="yumurta"?"Yumurta kırıldı. Almıyorum.":"Ekmek ezildi. Almıyorum.");save();leave(2200);return}
 if(C.items.every(i=>i.bag))checkout()}
function give(){const sum=C.hand.reduce((a,b)=>a+b,0),r=C.paid-C.total;
 if(sum<r){C.mood-=15;say("Para üstü eksik.");beep(160,.2,"sawtooth");return}
 if(sum>r){gain(r-sum);say(`${sum-r} TL fazla verdin, gitti!`);beep(160,.3,"sawtooth")}else{say("Teşekkürler.");beep(660);setTimeout(()=>beep(990,.15),90);if(C.mood>70&&!C.refund)gain(C.rush?25:10)}
 next()}
function next(){if(C.collect)extra+=C.total;else daySales+=C.total;served++;if(!C.refund){if(!C.collect&&t-C.start<FAST){extra+=15;say("Hızlı servis primi: +15 TL");beep(1300,.15)}S.rep=Math.min(100,S.rep+2);if(S.rep>=85)gain(5)}leave()}
function leave(ms=700){inDay++;C.phase="bye";const ben=C;setTimeout(function gec(){if(durdu){setTimeout(gec,200);return}if(C!==ben)return;if(Q.length){C=Q.shift();C.in=0;say("Sıradaki!")}else timeLeft<=0?evening():customer()},(S.rep<40?Math.max(ms,2200):ms)+(100-share())*8)}
function collect(){const bad=C.notes.find(n=>n.fake);C.notes=[];beep(500,.06);setTimeout(()=>beep(750,.08),70);if(bad){gain(-bad.v);beep(130,.4,"sawtooth")}
 if(C.paid==C.total){say(bad?"Sahte para aldın!":"Tam para, sağ ol!");next()}else{C.phase="change";say(bad?"Sahte para aldın! Üstü?":"Üstünü alayım.")}}
/* dokunma */
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*360/r.width,y:(e.clientY-r.top)*640/r.height}};
const near=(p,o,w,h)=>Math.abs(p.x-o.a)<w&&Math.abs(p.y-o.b)<h;
cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const p=pos(e),ph=C.phase;
 if(ph=="name")return;
 if(durdu){if(inr(p,DEVAM)){durdu=false;beep(600,.08)}return}
 {const g=!card&&durTus();if(g&&inr(p,g)){durdu=true;drag=null;pour=false;pan=null;beep(400,.06);return}}
 if(ph=="city"||ph=="truck"){cityTap(p);return}
 {const g=geriTus();if(g&&inr(p,g)){beep(400,.06);geri();return}}
 if(ph=="night"){const b=nightButtons().find(b=>inr(p,b));if(b){if(S.money>=b.price){S.money-=b.price;b.fn();save();beep(880,.2)}else beep(150,.2)}else if(inr(p,{a:50,b:576,w:260,h:48}))newDay();return}
 if(ph=="order"){if(broke()){if(inr(p,{a:70,b:320,w:220,h:44})){S={day:1,money:CAPITAL,debt:DEBT,up:{},book:[],name:S.name,rep:70,stock:{peynir:2000},lots:{},expired:{},risky:[]};served=0;city()}return}
  if(inr(p,{a:50,b:576,w:260,h:48})){placeOrder();return}
  const tb=TABS.findIndex((n,i)=>inr(p,tabBox(i)));if(tb>-1){tab=tb;beep(700,.05);return}
  const i=tabItems().findIndex((k,i)=>inr(p,row(i)));if(i<0)return;const k=tabItems()[i],c=row(i);
  if(p.x>c.a+300){if(orderTotal()+koli(k)<=S.money){order[k]=(order[k]||0)+1;beep(600,.05)}else say("Paran yetmiyor.")}
  else if(p.x>c.a+222&&p.x<c.a+266&&order[k]){order[k]--;beep(300,.05)}return}
 if(ph=="stock"){if(inr(p,{a:50,b:556,w:128,h:52})){M.items.forEach(i=>{if(!i.done)i.done=i.old?"trash":true});beep(600,.1);openShop();return}if(inr(p,{a:186,b:556,w:124,h:52})){openShop();return}if(inr(p,{a:236,b:8,w:118,h:26})){S.otoDiz=!S.otoDiz;save();say(S.otoDiz?"Bundan sonra mallar otomatik dizilir.":"Raf dizme elle.");return}const o=M.items.find(o=>!o.done&&near(p,o,25,26));if(o)drag={stock:o,p,from:{x:p.x,y:p.y}};return}
 if(Math.hypot(p.x-26,p.y-49)<24){soundTest();return}
 const qi=Q.findIndex((q,i)=>Math.hypot(p.x-face(i).a,p.y-face(i).b)<31);
 if(qi>-1&&ph!="bye"){const nw=Q[qi];Q[qi]=C;C=nw;drag=null;cut=null;pour=false;ink=null;beep(600,.08);say("Ona bakıyorsun.");return}
 if(ph=="cheese"){if(C.weigh.kind=="peynir"){if(p.y>190&&p.y<350)cut=Math.max(BL.a,Math.min(BL.a+BL.w,p.x))}
  else if(inr(p,{a:96,b:426,w:150,h:30})){if(C.weighed)weighed(C.weighed)}else if(inr(p,{a:58,b:210,w:144,h:120})){pour=true;beep(300,.05)}else if(inr(p,{a:236,b:246,w:104,h:84})){C.weighed=Math.max(0,C.weighed-20);beep(250,.05)}}
 else if(ph=="scan"){const it=[...C.items].reverse().find(i=>!i.bag&&near(p,i,K[i.k][4]/2+8,K[i.k][5]/2+8));if(it){it.home={a:it.a,b:it.b};drag={it,p,from:p}}}
 else if(ph=="haggle"){if(inr(p,{a:30,b:380,w:140,h:54})){C.total-=C.off;C.mood=100;askPay()}else if(inr(p,{a:190,b:380,w:140,h:54})){C.mood-=25;askPay()}}
 else if(ph=="ask"){if(inr(p,{a:30,b:380,w:140,h:54})){C.phase="book";ink=null}else if(inr(p,{a:190,b:380,w:140,h:54})){C.mood-=30;payNotes();say(`Peki, buyur ${tl(C.paid)}.`)}}
 else if(ph=="book"){ink={pts:[p],len:0,on:true}}
 else if(ph=="pay"){const n=C.notes.find(n=>near(p,n,36,26));if(n)drag={n,p,from:p,home:{a:n.a,b:n.b}}}
 else if(ph=="change"){if(inr(p,HAND)){if(C.hand.length)drag={bundle:true,p,from:p};return}const i=DEN.findIndex((v,i)=>inr(p,slot(i)));if(i>=0&&C.hand.length<14){C.hand.push(DEN[i]);beep(420+C.hand.length*30,.05)}}};
cv.onpointermove=e=>{const p=pos(e);if(cut!=null)cut=Math.max(BL.a,Math.min(BL.a+BL.w,p.x));
 if(ink?.on){const q=ink.pts[ink.pts.length-1];ink.len+=Math.hypot(p.x-q.x,p.y-q.y);ink.pts.push(p)}
 if(!drag)return;drag.p=p;const it=drag.it;if(it&&!it.scan&&inr({x:p.x,y:p.y-30},SCAN))scan(it)};
function swap(it){const same=C.items.filter(o=>o!==it&&!o.scan&&o.k==it.k),o=oldCount(it.k),f=(S.stock[it.k]||0)-o;
 if(it.old){if(f-same.filter(s=>!s.old).length>0){it.old=false;say("Tazesini aldın.");beep(700,.05);return true}}
 else if(o-same.filter(s=>s.old).length>0){it.old=true;say("Son günlük olanı aldın.");beep(500,.05);return true}
 return false}
function scan(it){if(it.old&&C.careful){C.mood-=15;S.rep=Math.max(0,S.rep-4);beep(150,.3,"sawtooth");const ok=swap(it);drag=null;say(ok?"Bunun son günü! Tazesi verildi.":"Son haftalık mal istemem!");
  if(!ok){C.items.splice(C.items.indexOf(it),1);drag=null;if(!C.items.length)leave();else if(C.items.every(i=>i.bag))checkout()}return}
 if(it.old)gain(5);it.scan=true;C.total+=it.price;if(S.stock[it.k]>0)S.stock[it.k]--;const L=S.lots[it.k]||[],lot=L.find(l=>l[0]>0&&lastDay(it.k,l)==!!it.old)||L.find(l=>l[0]>0);if(lot)lot[0]--;beep(1500,.09);say(`${K[it.k][0]}: ${tl(it.price)}`)}
cv.onpointerup=e=>{const p=pos(e);pour=false;if(cut!=null){finishCut();return}
 if(ink?.on){ink.on=false;if(ink.len>100){S.book.push({amt:C.total,day:S.day});served++;save();say("Yazdım. Hayırlı işler!");leave();ink=null}return}
 if(!drag)return;const d=drag;drag=null;const q={x:p.x,y:p.y-30};
 if(d.stock){const o=d.stock;if(d.from&&Math.hypot(p.x-d.from.x,p.y-d.from.y)<10){o.done=o.old?"trash":true;if(o.old)o.a=-99;beep(520,.06);return}if(inr(q,TRASH)||inr(p,TRASH)){o.done="trash";o.a=-99;if(!o.old){gain(-20,"Sağlam malı attın!")}else beep(600)}
  else{const i=CAT.findIndex((c,i)=>inr(q,shelfSlot(i)));if(i>=0){if(catOf(o.k)!=i)say("Yanlış reyon.");else if(o.old){say("Tarihi geçmiş! Rafa olmaz, çöpe at.");beep(150,.3)}else{o.done=true;beep(500,.08)}}}}
 else if(d.it&&Math.hypot(p.x-d.from.x,p.y-d.from.y)<10){if(!d.it.scan&&!swap(d.it)&&LIFE[d.it.k]>1)say("Rafta başka tarihlisi yok.")}
 else if(d.it){if(S.up.cirak&&d.it.scan)pack(d.it);else if(!inr(p,SCAN)&&inr(q,{a:BAG.a-10,b:BAG.b-45,w:BAG.w+20,h:BAG.h+55}))place(d.it,q);else if(!inr(q,SCAN)&&q.y>215&&q.y<430){d.it.a=Math.max(30,Math.min(200,q.x));d.it.b=q.y}}
 else if(d.n){if(p.y<215){if(d.n.fake){d.n.fake=false;gain(10);say("Yakaladın! Yenisini verdi.");beep(900,.2)}else say("O para sağlam.")}
  else if(Math.hypot(p.x-d.from.x,p.y-d.from.y)<12)collect()}
 else if(d.bundle){if(inr(q,CUST)||inr(p,CUST))give();else if(Math.hypot(p.x-d.from.x,p.y-d.from.y)<10){C.hand.pop();beep(300,.04);say("Bir parayı kasaya geri koydun.")}}};
cv.onpointercancel=()=>{drag=null;cut=null;pour=false;ink=null};
/* durdurma: süre, müşteri, nakliye ve dükkân saati bekler */
let durdu=false;
const durTus=()=>["city","truck"].includes(C.phase)?{a:12,b:12,w:52,h:21}:!["night","stock","order","name"].includes(C.phase)?{a:6,b:108,w:42,h:28}:null;
const DEVAM={a:90,b:330,w:180,h:52};
function durCiz(){if(durdu){x.fillStyle="#0b0f15d9";x.fillRect(0,0,360,640);tx("Oyun durdu",180,286,24,"#ffe9bd");rr(DEVAM.a,DEVAM.b,DEVAM.w,DEVAM.h,"#24705a",12);tx("Devam et",180,DEVAM.b+DEVAM.h/2,17,"#fff");return}
 const g=!card&&durTus();if(!g)return;rr(g.a,g.b,g.w,g.h,"#000b",7);tx(g.w>44?"Durdur":"Dur",g.a+g.w/2,g.b+g.h/2,11,"#fff")}
/* seviye + gün/seviye patlamaları */
/* yeni oyun (S.rk2): orta seviyeler daha sık gelir */
const XPYENI=[0,0,60,200,450,800,1250,1750,2100,2500,3300,4300,5500,7000,8300,9700];
const XPGEREK=l=>S.rk2&&XPYENI[l]!=null?XPYENI[l]:Math.round(60*Math.pow(l-1,1.9));
const xpPuan=()=>{const P=Object.values(S.plots||{});return (S.rehber||0)*70+Math.min(benimSayi(),60)*30+((S.day||1)-1)*25+Math.floor(120*Math.log10(1+Math.max(0,S.money||0)/10000))+P.reduce((t,p)=>t+p.lv*12+(p.tab||0)*15,0)+calisan()*8+Object.keys(S.yapi||{}).length*150+(S.port?(S.port.lv||1)*250:0)+(S.yapi?.merkez?(S.merkezLv||1)*300:0)+Object.values(S.sehir||{}).reduce((t,o)=>t+Object.keys(o).length*100,0)+Object.keys(S.alinan||{}).length*100+Object.keys(S.avm||{}).length*200+(S.kazandi?300:0)};
/* yeni oyunda her seviye ayrıca en az bu kadar dakika oyun ister: parayla bir anda zıplanmaz */
const SVDK=[0,0,2,5,11,20,30,42,58,75,95,120,150,180,220,260];
const svDk=l=>SVDK[l]??260+(l-15)*45,dkKalan=l=>S.rk2?Math.max(0,svDk(l)-(S.lvSn||0)/60):0;
const hamSev=()=>{const p=xpPuan();let l=1;while(p>=XPGEREK(l+1)&&!dkKalan(l+1))l++;return l};
const seviye=()=>Math.max(hamSev(),S.lvl||1);
const RKAD=["Akın Ticaret","Boran Grup","Yıldız Market","Güneş Zinciri","Atlas Perakende","Marmara Holding","Ege Dağıtım","Kuzey Gıda","Doruk AŞ","Mavi Ticaret"];
function yeniRakip(l){const b=bosArsa();if(b.length<3)return;S.rk??=[];const ad=RKAD.find(a=>!S.rk.includes(a));if(!ad)return;S.rk.push(ad);const n=Math.min(7,2+Math.floor(l/2)),k0=b[rnd(b.length)],yak=b.slice().sort((p,q)=>Math.abs(ARSALAR[p][0]-ARSALAR[k0][0])+Math.abs(ARSALAR[p][1]-ARSALAR[k0][1])-Math.abs(ARSALAR[q][0]-ARSALAR[k0][0])-Math.abs(ARSALAR[q][1]-ARSALAR[k0][1])).slice(0,n);for(const k of yak)S.taken[k]=ad;S.yeniR={ad,n:yak.length,k:k0}}
const SEVADI=["Çırak","Esnaf","Tüccar","Girişimci","İş insanı","Patron","Sanayici","Holding başkanı","Mogul","Efsane"];
let fx=null,gunG;
/* seviye müziği: haritada da duyulur (müzik kapalıysa susar) */
function fanfar(){if(!muzikAcik)return;try{wake();const cal=()=>{const n=audio.currentTime+.05;
 const nota=(f,z,d,tip,g)=>{const o=audio.createOscillator(),v=audio.createGain();o.type=tip;o.frequency.value=f;v.gain.setValueAtTime(.0001,n+z);v.gain.exponentialRampToValueAtTime(g,n+z+.02);v.gain.exponentialRampToValueAtTime(.0001,n+z+d);o.connect(v).connect(audio.destination);o.start(n+z);o.stop(n+z+d+.02)};
 [[523,0],[659,.09],[784,.18],[1047,.27],[880,.45],[1047,.54]].forEach(([f,z])=>nota(f,z,.16,"square",.09));[523,659,784,1047].forEach(f=>nota(f,.68,.9,"triangle",.11));
 for(let i=0;i<14;i++)nota(1600+Math.random()*1800,.8+i*.07,.09,"sine",.05);
 const uz=Math.floor(audio.sampleRate*.35),bf=audio.createBuffer(1,uz,audio.sampleRate),V=bf.getChannelData(0);for(let i=0;i<uz;i++)V[i]=(Math.random()*2-1)*Math.pow(1-i/uz,3);
 for(const z of[0,.68,1.25,1.9]){const s=audio.createBufferSource(),fl=audio.createBiquadFilter(),v=audio.createGain();s.buffer=bf;fl.type="lowpass";fl.frequency.value=900;v.gain.value=.35;s.connect(fl).connect(v).connect(audio.destination);s.start(n+z)}};
 if(audio.state==="running")cal();else audio.resume().then(cal)}catch(e){}}
/* havai fişek: merkezden dışarı saçılan kıvılcımlar */
function patlat(a,b){const c=["#ffdf6b","#ff5fa8","#4fe3ff","#8dff6a","#ff8a3d"][rnd(5)];for(let i=0;i<34;i++){const y=i/34*6.283,h=90+Math.random()*150;fx.s.push({a,b,vx:Math.cos(y)*h,vy:Math.sin(y)*h,o:1.1,c})}fx.s.push({a,b,halka:0,o:.45,c})}
function fxBaslat(o){const c=["#e0bd75","#7fe0b4","#ff9a8a","#9cc4ff","#fff"];fx={t:0,dur:o.blok?5:2.2,s:[],n:0,...o,p:Array.from({length:o.blok?90:0},()=>({a:180+(Math.random()-.5)*120,b:230,vx:(Math.random()-.5)*340,vy:-120-Math.random()*320,w:4+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*12,c:c[rnd(c.length)]}))}}
function fxTick(d){
 if(S.port){S.port.lv??=1;for(const m in KARGO)S.port.depo[m]??=0}
 if(rotT>0){const was=rotT;rotT-=d;if(was>.17&&rotT<=.17)donderUygula();if(rotT<0)rotT=0}
 if(fx){fx.t+=d;for(const q of fx.p){q.vy+=520*d;q.a+=q.vx*d;q.b+=q.vy*d;q.r+=q.vr*d}if(fx.blok&&fx.n<8&&fx.t>fx.n*.42){fx.n++;patlat(fx.n===1?180:50+Math.random()*260,fx.n===1?250:90+Math.random()*380)}
  for(const q of fx.s){q.o-=d;if(q.halka!=null)q.halka+=d*420;else{q.vx*=1-1.8*d;q.vy=q.vy*(1-1.8*d)+150*d;q.a+=q.vx*d;q.b+=q.vy*d}}fx.s=fx.s.filter(q=>q.o>0);if(fx.t>fx.dur)fx=null}
 if(C.phase!=="city"||!S.name||S.bankrupt)return;
 const l=seviye();
 if(S.lvl==null||S.lvlV!==3){S.lvlV=3;S.lvl=hamSev();return}
 else if(l>S.lvl){const yeni=acilanlar(S.lvl,l),odul=(S.rk2?2000:10000)*l;S.lvl=l;if(l%2===0&&!S.rk2)yeniRakip(l);S.money+=odul;fxBaslat({blok:true,ust:"SEVİYE ATLADIN",baslik:`SEVİYE ${l}`,alt:SEVADI[Math.min(SEVADI.length-1,l-1)].toUpperCase(),alt2:`+${tl(odul)} ödül · ${benimSayi()} işletme`,yeni});fanfar();save()}
 if(S.yeniR&&!fx&&!card&&!PNL){const y=S.yeniR;S.yeniR=null;card={t:"Yeni rakip",lines:[`${y.ad} piyasaya girdi.`,`${y.n} arsayı birden aldı.`,"Şehir büyüdükçe rekabet de büyüyor."],btns:[{t:"Göster",fn:()=>{bolgeGit(ARSALAR[y.k])}},{t:"Tamam",fn:()=>{}}]};beep(300,.3)}
 if(gunG==null||S.day<gunG){gunG=S.day;return}
 if(S.day>gunG&&!card&&!PNL){gunG=S.day;if(fx?.blok)return;const h=Math.floor((S.day-1)/4);
  if(S.day>1&&(S.day-1)%4===0)fxBaslat({blok:true,ust:"AY TAMAM",baslik:`${h}. AY`,alt:`${S.day-1} hafta ayakta kaldın`,alt2:`${benimSayi()} işletme · Sv ${l}`});
  else fxBaslat({ust:"YENİ HAFTA",baslik:`HAFTA ${S.day}`,alt:`${S.day-1} haftadır ayaktasın`})}}
function fxCiz(){if(rotT>0){x.fillStyle=`rgba(10,14,20,${Math.sin(rotT/.34*Math.PI)*.85})`;x.fillRect(0,0,360,640)}if(!fx)return;const k=fx.t,son=Math.max(0,Math.min(1,(fx.dur-k)/.5)),a=Math.min(1,k/.25)*son,L=fx.blok;
 x.fillStyle=`rgba(8,12,20,${L?son:.4*a})`;/* seviye patlamasında harita tamamen gizlenir */x.fillRect(0,L?0:150,360,L?640:200);
 if(L){x.save();x.translate(180,250);x.rotate(k*.4);for(let i=0;i<12;i++){x.fillStyle=`rgba(224,189,117,${.13*a})`;x.beginPath();x.moveTo(0,0);x.arc(0,0,420,i*Math.PI/6,i*Math.PI/6+.2);x.closePath();x.fill()}x.restore()}
 const sc=k<.35?.3+k/.35*.95:k<.5?1.25-(k-.35)/.15*.25:1;
 x.save();x.globalCompositeOperation="lighter";for(const q of fx.s){x.globalAlpha=Math.min(1,q.o*1.5)*son;if(q.halka!=null){x.strokeStyle=q.c;x.lineWidth=4;x.beginPath();x.arc(q.a,q.b,q.halka,0,7);x.stroke()}else{x.strokeStyle=q.c;x.lineWidth=3;x.beginPath();x.moveTo(q.a,q.b);x.lineTo(q.a-q.vx*.05,q.b-q.vy*.05);x.stroke()}}x.restore();
 if(L&&k<.25){x.fillStyle=`rgba(255,255,255,${.8*(1-k/.25)})`;x.fillRect(0,0,360,640)}
 x.save();x.translate(180+(L&&k<.6?Math.sin(k*90)*7*(.6-k):0),250);x.scale(sc,sc);x.globalAlpha=a;tx(fx.ust,0,-62,15,"#e0bd75");tx(fx.baslik,0,-6,L?50:42,"#fff");if(fx.alt)tx(fx.alt,0,44,18,"#7fe0b4");if(fx.alt2)tx(fx.alt2,0,72,13,"#c9d2dc");if(fx.yeni?.length){rr(-166,100,332,50,"#e0bd75",8);tx("YENİ AÇILDI",0,113,11,"#4a3a1c");fit(fx.yeni.join(" · "),0,133,316,15,"#1a222b")}x.restore();
 x.globalAlpha=1;for(const q of fx.p){x.save();x.translate(q.a,q.b);x.rotate(q.r);x.globalAlpha=Math.min(1,son*2);x.fillStyle=q.c;x.fillRect(-q.w/2,-q.w/4,q.w,q.w/2);x.restore()}
 x.globalAlpha=1;if(L&&k>.9)tx("dokun, devam et",180,fx.yeni?.length?425:345,11,"#8f9ba7")}

let last,hataN=0;window.__hata=[];function loop(now){if(now-(loop.t||0)<(S&&S.fps===60?12:S&&S.fps===30?29:(now-sonDok>45000?80:45))){requestAnimationFrame(loop);return}loop.t=now;try{loop_(now);hataN=Math.max(0,hataN-.02)}catch(e){window.__hata.push(String(e&&e.stack||e).slice(0,300));if(window.__hata.length>5)window.__hata.shift();if(++hataN>3){card=null;fx=null;rotT=0;drag=null;hataN=0}try{x.save();x.fillStyle="rgba(120,0,0,.85)";x.fillRect(0,600,360,40);x.fillStyle="#fff";x.font="9px sans-serif";x.textAlign="left";const m=String(window.__hata.slice(-1)[0]).split("\n");x.fillText("HATA: "+m[0].slice(0,70),4,613);x.fillText((m[1]||"").trim().slice(0,70),4,626);x.restore()}catch(_){}}requestAnimationFrame(loop)}
let OYS=0,OYK=0,MC=null,MCbek=null;const sureYaz=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h} sa ${m} dk`:`${m} dk`};
function loop_(now){if(last!=null&&!document.hidden&&C.phase!=="name"){const r_=Math.min(1,(now-last)/1000);S.oynSn=(S.oynSn||0)+r_;if(!durdu)S.lvSn=(S.lvSn||0)+r_;OYS+=r_;if(Math.floor(OYS/3600)>OYK){OYK++;S.news=`${OYK} saattir oynuyorsun, bir mola ver!`;beep(520,.3)}}const d=durdu?0:Math.min(.05,(now-(last??now))/1000);last=now;t+=d;msgT-=d;workTick(d);if(MC)mcGuncelle(d);C.in+=C.angry?(C.phase=="bye"&&msgT<1.2?-d*3:0):d*2;if(!["night","stock","order","city","name","truck"].includes(C.phase)){const was=timeLeft;timeLeft-=d;if(was>0&&timeLeft<=0){say("Kapanış vakti, son müşteri!");beep(400,.3)}}
 if(!["bye","night","stock","order","city","name","truck"].includes(C.phase))C.mood=Math.max(5,C.mood-d*(C.rush?4:served?1:.4));
 if(pour&&C.phase=="cheese")C.weighed=Math.min(900,C.weighed+d*170);
 // çırak okutulan ürünü hemen ve kırmadan poşete dizer
 if(S.up.cirak&&C.phase=="scan"){const it=C.items.find(i=>i.scan&&!i.bag&&i!==drag?.it);if(it)pack(it)}
 if(!["night","stock","order","city","name","truck"].includes(C.phase))crowd(d);
 fxTick(d);draw();durCiz();defterIzle()}
