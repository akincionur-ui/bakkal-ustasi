/* ---------- şehir: arsalar, işletmeler, eleman, nakliye seferleri, iflas ---------- */
const DEVIR=500,ARSA=400000,MARKET=3000,SURE=60,UCRET=180,ISE=1000,MUDUR_SART=1;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* her yayında bir artır: ekranda görünür, güncellendiği anlaşılır */
const SURUM="5.49";
const TIP={ev:{ad:"Ev",kur:30000,kira:0,gelir:1500,g:null,c:"#cdbb9c",z:30,info:"Alırsın, kiraya verirsin. Riski yok."},
 depo:{ad:"Depo",kur:20000,kira:800,g:null,c:"#8f8574",z:24,info:"Toptancıda mal %10 ucuz. Market için şart."},
 firin:{ad:"Fırın",kur:8000,kira:600,g:[800,4500],c:"#a8754f",z:28,awn:"#8d4038",info:"Küçük ama hızlı döner."},
 manav:{ad:"Manav",kur:12000,kira:900,g:[800,6500],c:"#6f8a5e",z:24,awn:"#3f6b4a",info:"Kârlı günü de, fireli günü de olur."},
 sube:{ad:"Şube",kur:40000,kira:2200,g:[1000,13000],c:"#b08a5c",z:34,awn:"#8d4038",info:"İkinci dükkân. Mahalle payını artırır."},
 garaj:{ad:"Nakliye garajı",kur:25000,kira:1200,g:null,c:"#6d7883",z:22,info:"Her seviye 2 araçlık park yeri."},
 liman:{ad:"Liman antreposu",kur:50000,kira:2600,g:[2000,13000],c:"#86705c",z:30,info:"Konteyner alıp satarsın. Sadece kıyıda."},
 kafe:{ad:"Kafe",kur:15000,kira:1000,g:[1000,7500],c:"#7a5c4b",z:26,awn:"#2f5d63",info:"Müşterisi sadık, kazancı düzenli."},
 pastane:{ad:"Pastane",kur:18000,kira:1100,g:[1200,8500],c:"#c79a9e",z:26,awn:"#a2526a",info:"Bayram ve hafta sonu iyi satar."},
 kasap:{ad:"Kasap",kur:22000,kira:1400,g:[1000,11000],c:"#cfc6bb",z:24,awn:"#a12f2a",info:"Mal pahalı, kazancı da yüksek."},
 giyim:{ad:"Giyim mağazası",kur:30000,kira:1800,g:[1000,12000],c:"#8a86a8",z:40,awn:"#4a4470",info:"Sezonu tutarsa çok kazandırır."},
 bar:{ad:"Sahil barı",kur:35000,kira:2000,g:[1500,10000],c:"#3d5a6b",z:24,awn:"#c2603a",kiyi:1,info:"Sadece sahilde. Yazın dolar, kışın boşalır. En fazla 3 kat."},
 restoran:{ad:"Sahil restoranı",kur:50000,kira:2600,g:[2000,14000],c:"#c9b79a",z:26,awn:"#2f6f8f",kiyi:1,info:"Sadece sahilde. Turist getirir, mal ister. En fazla 3 kat."},
 gece:{ad:"Gece kulübü",kur:90000,kira:4500,g:[3000,26000],c:"#2d2a4a",z:28,awn:"#b03a8a",kiyi:1,info:"Sadece sahilde. Yazın çok kazandırır. En fazla 3 kat."},
 otel:{ad:"Plaj oteli",kur:160000,kira:7000,g:[5000,42000],c:"#e0d8c6",z:34,awn:"#2b6f9c",kiyi:1,info:"Sadece sahilde. Büyük yatırım, yazın büyük gelir. En fazla 3 kat."},
 elektronik:{ad:"Elektronik mağazası",kur:60000,kira:3000,g:[1500,19000],c:"#5f7488",z:36,awn:"#24486b",info:"Büyük yatırım, büyük ciro."}};
const ARSALAR={a:[1,2],b:[4,2],c:[1,4],d:[1,5],e:[4,5],f:[5,5],g:[5,2],h:[6,2],i:[1,1],j:[5,1],k:[-2,2],l:[-2,4],m:[-4,2],n:[-4,4],o:[-2,1],p:[-2,5],q:[-4,1],s:[-4,5],t:[0,10],u:[1,10],v:[4,10],w:[5,10],x:[0,11],y:[1,11],z:[4,11],A:[5,11],B:[1,-2],C:[2,-2],D:[4,-2],E:[5,-2],F:[1,-4],G:[2,-4],H:[4,-4],I:[5,-4]};
/* yeni semt: kasa SEMT'e ulaşınca açılır */
const SEMT=250000;
/* semtler: her biri ayrı bir şartla açılır */
const SEMTLER=[
 {id:"bati",ad:"Batı Semti",arsa:"klmnopqs",tabela:[-2,2],kam:[560,290],tam:()=>S.money>=SEMT,kisa:"250.000 TL",sart:()=>`Kasan ${tl(SEMT)} olunca açılır. Şu an ${tl(S.money)}.`},
 {id:"guney",ad:"Güney Mahallesi",arsa:"tuvwxyzA",tabela:[2,9],kam:[500,60],tam:()=>isletme().length>=8,kisa:"8 bina",sart:()=>`8 arsaya bina kurunca açılır. Şu an ${isletme().length}.`},
 {id:"kuzey",ad:"Sanayi Bölgesi",arsa:"BCDEFGHI",tabela:[3,-1],kam:[-60,360],tam:()=>Object.keys(S.alinan||{}).length>=2,kisa:"2 rakip al",sart:()=>`2 rakibi satın alınca açılır. Şu an ${Object.keys(S.alinan||{}).length}.`}];
const RC=[6,4];let ROT=0,rotT=0,rotDir=0;
const gor=(gx,gy)=>{let u=gx-RC[0],v=gy-RC[1];for(let i=0;i<ROT;i++){const t_=u;u=-v;v=t_}return[u+RC[0],v+RC[1]]};
const dun=(vx,vy)=>{let u=vx-RC[0],v=vy-RC[1];for(let i=0;i<ROT;i++){const t_=u;u=v;v=-t_}return[u+RC[0],v+RC[1]]};
const RL=(u,v)=>{for(let i=0;i<ROT;i++){const t_=u;u=-v;v=t_}return[u,v]};
const dz=(gx,gy)=>{const q=gor(gx,gy);return q[0]+q[1]};
const odak=(a,b)=>{const q=gor(a,b);return[180-(q[0]-q[1])*42,320-(q[0]+q[1])*21]};
const kamGit=k=>{const p=(180-k[0])/42,q=(320-k[1])/21;return odak((p+q)/2,(q-p)/2)};
const donder=d=>{if(rotT>0)return;rotDir=d;rotT=.34};
function donderUygula(){const p=(180-cam.x)/42,q=(320-cam.y)/21,w=dun((p+q)/2,(q-p)/2);ROT=(ROT+rotDir+4)%4;const o=odak(w[0],w[1]);cam.x=o[0];cam.y=o[1];kamSinir()}
/* yan yana yeni mahalleler: her biri 8 arsa */
for(const[id,ad,on,xs,y0,sart,kisa,yazi]of[
 ["tepe","Tepe Mahallesi","T",[-13,-12],-1,()=>isletme().length>=12,"12 bina","12 binan olunca açılır."],
 ["yeni","Yenikent","Y",[-8,-7],10,()=>sermaye()>=1000000,"1 milyon sermaye","Sermayen 1.000.000 TL olunca açılır."],
 ["bahce","Bahçelievler","H",[-13,-12],4,()=>sermaye()>=5000000,"5 milyon sermaye","Sermayen 5.000.000 TL olunca açılır."],
 ["camlik","Çamlık","C",[-2,-1],-8,()=>sermaye()>=15000000,"15 milyon sermaye","Sermayen 15.000.000 TL olunca açılır."]]){
 const keys=[];xs.forEach(gx=>{for(let i=0;i<4;i++){const k=on+keys.length;ARSALAR[k]=[gx,y0+i];keys.push(k)}});
 const m=[(xs[0]+xs[1])/2,y0+1.5];SEMTLER.push({id,ad,arsa:keys,merkez:m,tabela:[xs[0],y0+1],kam:odak(...m),tam:sart,kisa,sart:()=>yazi,yeni:true})}
const semtAcik=id=>id==="bati"?!!S.semt:!!S.semtler?.[id];
const kapaliMi=k=>SEMTLER.some(m=>m.arsa.includes(k)&&!semtAcik(m.id));
/* AVM: 2x2 yan yana arsa birleşir */
const AVMLER=[{id:"av1",arsa:"tuxy",g:[.5,10.5]},{id:"av2",arsa:"vwzA",g:[4.5,10.5]}];
const AVM_INSAAT=2000000,AVM_GELIR=150000,AVM_KAT=2000000,AVM_SON=3;
const avmBedel=()=>4*ARSA+AVM_INSAAT;
const avmListe=()=>[...AVMLER,...Object.entries(S.avm||{}).filter(([,m])=>m.arsa).map(([id,m])=>({id,arsa:m.arsa,g:m.g}))];
const avmAlani=k=>avmListe().find(a=>a.arsa.includes(k));
const ozKey=(x,y)=>"Z"+x+"_"+y;
function avmOzelBlok(k){const o=ARSALAR[k];if(!o||!ozelMi(k))return null;for(const dx of[0,-1])for(const dy of[0,-1]){const x=o[0]+dx,y=o[1]+dy,ks=[ozKey(x,y),ozKey(x+1,y),ozKey(x,y+1),ozKey(x+1,y+1)];if(ks.every(q=>ozelMi(q)&&!S.plots[q]&&!avmVar(q)))return{id:"Z"+x+"_"+y,arsa:ks,g:[x+.5,y+.5]}}return null}
function avmOzelKart(b){const f=AVM_INSAAT;card={t:"Dev AVM",lines:["Dört arsan yan yana, birleşip tek dev bina olur.",`Arsa zaten senin, sadece inşaat: ${tl(f)}.`,`Mağaza kiraları: her hafta ${tl(AVM_GELIR)}.`],btns:[{t:`AVM'yi kur · ${tl(f)}`,sub:need(f)||"Tapu senin, kira yok",ok:S.money>=f,fn:()=>{S.money-=f;(S.avm??={})[b.id]={lv:1,arsa:b.arsa,g:b.g};S.news=`${S.name||""} AVM açıldı!`;beep(880,.3)}},...krediDugme(f),close]}}
const avmVar=k=>{const a=avmAlani(k);return!!a&&!!S.avm?.[a.id]};
const avmGeliri=()=>Object.values(S.avm||{}).reduce((t,m)=>t+AVM_GELIR*m.lv,0);
function avmKurKart(a){const dolu=[...a.arsa].filter(k=>S.plots[k]||S.taken[k]).length,f=avmBedel();
 card={t:"Dev AVM",lines:["4 yan yana arsa birleşir, tek dev bina olur.",`Mağaza kiraları: her hafta ${tl(AVM_GELIR)}.`,dolu?`${dolu} arsa dolu. Önce boşaltman gerek.`:"4 arsanın hepsi boş, hazır."],btns:[
  {t:`4 arsayı al, AVM'yi kur · ${tl(f)}`,sub:dolu?"Binaları kapat, rakibi devral":need(f)||"Tapu senin, kira yok",ok:!dolu&&S.money>=f,fn:()=>{S.money-=f;(S.avm??={})[a.id]={lv:1};S.news=`${S.name||""} AVM açıldı!`;beep(880,.3)}},...krediDugme(f),close]}}
function avmKart(id){const m=S.avm[id];card={t:`AVM · ${m.lv} katlı`,lines:["Mağazalar kiracı, mal derdi yok.",`Her hafta ${tl(AVM_GELIR*m.lv)} kira geliyor.`],btns:[
 {t:m.lv<AVM_SON?`Kat ekle · ${tl(AVM_KAT)}`:"En yüksek kat",sub:m.lv<AVM_SON?need(AVM_KAT)||`Haftalık gelir ${tl(AVM_GELIR*(m.lv+1))} olur`:"",ok:m.lv<AVM_SON&&S.money>=AVM_KAT,fn:()=>{S.money-=AVM_KAT;m.lv++;beep(880,.2)}},close]}}
const acikArsa=()=>Object.keys(ARSALAR).filter(k=>!kapaliMi(k)&&!avmVar(k));
function semtKontrol(){if(C.phase!=="city"||card)return;const m=SEMTLER.find(m=>!semtAcik(m.id)&&m.tam());if(!m)return;
 if(m.id==="bati")S.semt=true;else(S.semtler??={})[m.id]=true;beep(880,.3);save();
 card={t:`${m.ad} açıldı!`,lines:["8 yeni arsa seni bekliyor.",m.yeni?"Şehrin büyüyor, müşteri de çok.":"Yeni rakip var, müşteri de çok."],btns:[{t:"Göster",fn:()=>{const o=kamGit(m.kam);cam.x=o[0];cam.y=o[1]}},{t:"Sonra",fn:()=>{}}]}}
const KIYI=["h","g","j"];
const RIVALS=[{ad:"Köşe Market",g:[2,4],gun:1,c:"#5b7ea8"},{ad:"Ucuzluk Pazarı",g:[5,4],gun:5,c:"#7d6a92"},{ad:"MegaM Zinciri",g:[4,1],gun:10,c:"#96605b"},{ad:"Semt Gross",g:[-5,2],gun:1,semt:"bati",c:"#5f8a6b"},{ad:"Hızlı Market",g:[-5,4],gun:1,semt:"bati",c:"#8a7a4e"},{ad:"Güney Toptan",g:[-2,10],gun:1,semt:"guney",c:"#7c5f86"},{ad:"Sanayi Gross",g:[0,-2],gun:1,semt:"kuzey",c:"#4f6f7a"}];
const rakipAcik=r=>r.semt?semtAcik(r.semt):S.day>=r.gun;
const activeRivals=()=>RIVALS.filter(r=>rakipAcik(r)&&!S.alinan?.[r.ad]&&!S.yikik?.[r.ad]);
const isletme=t=>Object.values(S.plots||{}).filter(p=>!t||p.t===t);
const share=()=>Math.round(clamp(50+(S.rep-(S.rp??62))*.8+(S.up.market?12:0)+8*isletme("sube").length+(S.sale?15:0)-(S.ignored?15:0)-8*(activeRivals().length-1)+(S.semt?26:0)+14*Object.keys(S.semtler||{}).length+clamp((1-fiyatEndeksi())*60,-15,15)-Math.min(30,3*demirSayi())-(S.fiyatSavasi>=S.day?10:0)-(S.demirKazandi?10:0)-(S.rk2?1.5*clamp(Object.keys(S.rb).length-isletme().length,0,10):0),15,85));
const unvan=()=>{const n=isletme().filter(p=>p.t!=="depo").length;return n>=7?(S.yapi?.merkez?"Holding":"Şirketler grubu"):n>=4?"Şirketler grubu":n>=2?"Yerel zincir":S.up.market?"Market":"Bakkal"};
let card=null,auto=false,cam=null,pan=null,ZM=1;
function sync(){for(const k in ARSALAR)if(k[0]==="Z")delete ARSALAR[k];Object.assign(ARSALAR,S.ozel||{});S.harita=null;S.rp??=62;S.plots??={};S.taken??={};S.trips??=[];S.evler??={};S.alinan??={};S.ret??={};if(typeof S.red!=="number")S.red=0;S.trade??={n:0,p:9000,cost:0};S.saat??=0;S.gun??={sales:0,mal:0,extra:0};S.crew??={};S.price??={};S.kiralik??={};
 if(!S.fleet){S.fleet={};const g=isletme("garaj").reduce((t,p)=>t+p.lv,0);if(g)S.fleet.kamyonet=g}
 if(S.biz){const yer={firin:"b",sube:"d",nakliye:"f",liman:"h"};for(const k in S.biz)if(S.biz[k])S.plots[yer[k]]={t:k==="nakliye"?"garaj":k,lv:1};delete S.biz}
 if(S.depo===1&&!isletme("depo").length)S.plots.a={t:"depo",lv:1,own:!!S.owned};
 if(S.depo==="rakip")S.taken.a=1;S.depo=isletme("depo").length?1:0}
/* her haftaun başında bir kez */
function yeniTur(){S.seen=S.day;S.nakSay=0;if(!S.garajIade&&S.plots){S.garajIade=1;const lv=isletme("garaj").reduce((t,q)=>t+q.lv,0),fz=Math.max(0,lv-149);if(fz>0){S.money+=fz*75000;S.news=`Garaj tazminatı: fazla ${fz} garaj seviyesi için +${tl(fz*75000)}`}}S.sale=false;S.ignored=false;S.news="";S.rented=false;
 if(S.day>1){S.rp=Math.min(92,S.rp+1.2);S.trade.p=Math.round(clamp(S.trade.p*(.65+Math.random()*.75),5000,17000)/100)*100;const lm=S.trade.n>0||Object.values(S.plots).some(q=>q.t==="liman");if(lm&&Math.random()<.15){const OL=[["Kanal tıkandı, gemiler bekliyor","Konteyner fiyatları fırladı.",1.6],["Limanlar konteynerle doldu","Fiyatlar çöktü, alım fırsatı olabilir.",.55],["Limanda grev başladı","Yükleme durdu, fiyatlar yükseldi.",1.4],["Dövizde sert hareket","İthalat pahalandı, konteyner de.",1.3],["Yeni gemi hattı açıldı","Navlun düştü, fiyatlar geriledi.",.7]],e=OL[Math.floor(Math.random()*OL.length)];S.trade.p=Math.round(clamp(S.trade.p*e[2],5000,17000)/100)*100;gazeteGoster(e[0],e[1]+" Konteyner şimdi "+tl(S.trade.p)+".")}}
 S.jobs=isler();
 const yeni=RIVALS.find(r=>r.gun===S.day&&r.gun>1&&!S.alinan?.[r.ad]);
 if(yeni)gazeteGoster(`${yeni.ad} mahallede kapılarını açtı`,"Müşteri artık daha çok yere bölünüyor, esnaf yeni rakibi konuşuyor.",null,yeni.ad)
 else if(activeRivals().length&&S.day>=3&&Math.random()<(S.staff?.2:.4)){const r=activeRivals()[rnd(activeRivals().length)];card={t:`${r.ad} indirime girdi`,lines:["Nasıl karşılık vereceksin?"],btns:[
  {t:"Ben de indireyim",sub:"Fiyat %10 düşer, müşteri sende kalır",fn:()=>{S.sale=true}},{t:"Fiyatımı koru",sub:"Müşterinin bir kısmı ona gider",fn:()=>{S.ignored=true}}]}}}
function city(){sync();yetkiliAl();msgT=0;card=null;drag=null;auto=false;C={phase:"city",mood:100,in:1};ZM=clamp(S.zm||1,.5,1.3);cam??={x:180,y:246};
 if(S.bankrupt){iflas();return}
 if(S.seen!==S.day)yeniTur();else if(!S.jobs)S.jobs=isler();
 if(!S.work)startStaff();save()}
function start(){S.name?city():askName()}
function askName(){adCB=null;{const h=document.querySelector('#ad h1');if(h)h.textContent='Dükkânının adı ne?';document.querySelectorAll('#ad .oneri').forEach(b=>b.style.display='')}sync();msgT=0;card=null;cam??={x:180,y:246};C={phase:"name",mood:100,in:1};const box=document.getElementById("ad"),inp=document.getElementById("adi");box.style.display="flex";inp.value=S.name||"";document.getElementById("adiptal").style.display=S.name?"":"none"}
document.querySelectorAll("#ad .oneri").forEach(b=>b.onclick=()=>{document.getElementById("adi").value=b.textContent});
document.getElementById("adiptal").onclick=()=>{document.getElementById("ad").style.display="none";city()};
let adCB=null;
function adSor(h,ilk,cb){adCB=cb;document.querySelector('#ad h1').textContent=h;document.querySelectorAll('#ad .oneri').forEach(b=>b.style.display='none');document.getElementById("adi").value=ilk||"";document.getElementById("adiptal").style.display="";document.getElementById("ad").style.display="flex"}
document.getElementById("adok").onclick=()=>{const v=document.getElementById("adi").value.trim().slice(0,22);if(!v){document.getElementById("adi").focus();return}
 if(adCB){const f=adCB;adCB=null;document.getElementById("ad").style.display="none";f(v);save();beep(660,.15);return}
 S.name=v;document.getElementById("ad").style.display="none";save();beep(660,.15);kurulum()};
const PATRON=[["Klasik takım elbise","Koyu takım, kırmızı kravat"],["Spor ceketli girişimci","Rahat, genç, hızlı"],["Esnaf önlüklü usta","Mahalleden yetişen patron"],["Kadın girişimci","Şık blazer, güçlü duruş"]];
function kurulum(){
 if(!S.sehirAd){const i=document.getElementById("adi");i.placeholder="Örn. Ankara, Kocaeli";const ok_=document.getElementById("adok");ok_.textContent="Şehri kur";adSor("Şehrinin adı ne?","",v=>{S.sehirAd=v;i.placeholder="Tabelaya yazılacak ad";ok_.textContent="Tabelayı as";kurulum()});document.getElementById("adiptal").style.display="none";return}
 if(S.patron==null){C={phase:"city",mood:100,in:1};cam??={x:180,y:246};card={t:"Patronun kim?",lines:["Şehrin ve çalışanların seni böyle tanıyacak.","Sonra değiştirmesi zor, iyi seç."],btns:[...PATRON.map(([a,b],i)=>({t:a,sub:b,fn:()=>{S.patron=i;save();kurulum();return"yeni-kart"}}))]};return}
 if(S.rehber==null&&S.day===1&&!isletme().length)S.rehber=0;
 if(!S.rk2&&S.day===1&&!isletme().length)rakipKur();
 city();S.news=`${S.sehirAd} şehrine hoş geldin, patron!`;if(S.rehber===0&&!card)rehberKart()}
function fit(s,a,b,w,size,c){x.font=`bold ${size}px system-ui,sans-serif`;const m=x.measureText(s).width;tx(s,a,b,m>w?size*w/m:size,c)}
/* izometrik çizim */
const TW=84,TH=42,iso=(gx,gy)=>{const q=gor(gx,gy);return{a:(q[0]-q[1])*TW/2+cam.x,b:(q[0]+q[1])*TH/2+cam.y}};
function poly(p,c){x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.fill()}
function shade(c,k){const n=c[0]=="#"?parseInt(c.slice(1),16):0;return"rgb("+(n?[n>>16,n>>8&255,n&255]:c.match(/\d+/g).map(Number)).map(v=>Math.round(clamp(v*k,0,255))).join()+")"}
function diamond(a,b,w,h,c){poly([[a,b-h/2],[a+w/2,b],[a,b+h/2],[a-w/2,b]],c)}
function box(a,b,w,h,z,c,roof){const d=w/2,e=h/2;
 poly([[a-d,b],[a,b+e],[a,b+e-z],[a-d,b-z]],shade(c,.82));poly([[a,b+e],[a+d,b],[a+d,b-z],[a,b+e-z]],shade(c,1.02));
 diamond(a,b-z,w,h,roof||shade(c,.66));diamond(a,b-z-1.5,w-10,h-5,shade(roof||shade(c,.66),1.14))}
function windows(a,b,w,h,z,lit){const d=w/2,e=h/2;for(let f=0;f<Math.floor((z-8)/15);f++)for(let i=0;i<3;i++){const u=.14+i*.29,yy=-11-f*15;
  poly([[a-d+d*u,b+e*u+yy],[a-d+d*(u+.17),b+e*(u+.17)+yy],[a-d+d*(u+.17),b+e*(u+.17)+yy-9],[a-d+d*u,b+e*u+yy-9]],"#cfe3ee");
  poly([[a+d*u,b+e-e*u+yy],[a+d*(u+.17),b+e-e*(u+.17)+yy],[a+d*(u+.17),b+e-e*(u+.17)+yy-9],[a+d*u,b+e-e*u+yy-9]],lit?"#ffe6a3":"#b9d2e0")}}
function awning(a,b,z,c){for(let i=0;i<4;i++){const u=i/4,v=(i+1)/4,P=(t,dy,out)=>[a+33*t-out,b+16.5-16.5*t-dy+out*.5];poly([P(u,22,0),P(v,22,0),P(v,15,5),P(u,15,5)],i%2?"#f4efe6":c)}}
function tabelaCiz(s,a,b,tab){const tm=performance.now()/1000,sz=[0,11,12,12,13,15,16][tab];x.font=`bold ${sz}px system-ui,sans-serif`;const w=Math.min(tab>=5?196:150,x.measureText(s).width+sz*1.8),h=sz+10,hue=(tm*70)%360,cols=["#ff3fa4","#3fe0ff","#7dff5a","#ffb02e"],nc=cols[s.length%4];
 if(tab===1){rr(a-w/2,b-h/2,w,h,"#5a3b22",5);rr(a-w/2+2,b-h/2+2,w-4,h-4,"#7a5230",4);fit(s,a,b,w-10,sz,"#f4e2b8")}
 else if(tab===2){rr(a-w/2,b-h/2,w,h,"#0f2a40",6);fit(s,a,b,w-10,sz,"#ffd98a");for(const dx of[-w/2+4,w/2-4])for(const dy of[-h/2+4,h/2-4]){x.save();x.shadowColor="#ffcf6a";x.shadowBlur=6;el(a+dx,b+dy,2,2,"#ffe9a8");x.restore()}}
 else if(tab===3){rr(a-w/2,b-h/2,w,h,"#07090d",6);const c=`hsl(${190+Math.sin(tm)*30},100%,62%)`;x.save();x.shadowColor=c;x.shadowBlur=8;fit(s,a,b,w-10,sz,c);x.restore();for(let i=0;i<w/6;i++)el(a-w/2+3+i*6,b+h/2-2,.9,.9,(i+Math.floor(tm*6))%3?"#1c2a3a":c)}
 else if(tab===4){const on=Math.sin(tm*23+s.length)>-.92?1:.35;x.save();x.shadowColor=nc;x.shadowBlur=14;rr(a-w/2-2,b-h/2-2,w+4,h+4,nc,h/2+2);x.restore();rr(a-w/2,b-h/2,w,h,"#0b0d12",h/2);x.save();x.globalAlpha=on;x.shadowColor=nc;x.shadowBlur=12;fit(s,a,b,w-14,sz,nc);x.restore()}
 else{const c=tab===6?`hsl(${hue},100%,60%)`:nc,c2=tab===6?`hsl(${(hue+140)%360},100%,62%)`:cols[(s.length+1)%4];
  x.save();x.shadowColor=c;x.shadowBlur=20;rr(a-w/2-3,b-h/2-3,w+6,h+6,c,h/2+3);x.restore();rr(a-w/2,b-h/2,w,h,"#080a0f",h/2);
  x.save();x.shadowColor=c2;x.shadowBlur=14;const p_=1+Math.sin(tm*6)*.04;fit(s,a,b,(w-16)*p_,sz*p_,c2);x.restore();
  const n=Math.floor(w/9);for(let i=0;i<n;i++){const u=a-w/2+4.5+i*9;for(const v of[b-h/2-3.5,b+h/2+3.5])el(u,v,1.6,1.6,(i+Math.floor(tm*8))%3===0?"#fff6c2":"#4a3f1c")}
  if(tab===6)for(let i=0;i<5;i++){const ph=tm*2+i*1.7,sx=a-w/2+(Math.sin(ph)*.5+.5)*w;x.save();x.globalAlpha=Math.max(0,Math.sin(ph*2));cizgi(sx-4,b-h/2-14,sx+4,b-h/2-14,"#fff",1);cizgi(sx,b-h/2-18,sx,b-h/2-10,"#fff",1);x.restore()}
  cizgi(a-w/2+10,b+h/2+4,a-w/2+10,b+h/2+22,"#9aa4ac",1.5);cizgi(a+w/2-10,b+h/2+4,a+w/2-10,b+h/2+22,"#9aa4ac",1.5)}}
function neonSign(s,a,b){const c=["#ff3fa4","#3fe0ff","#7dff5a","#ffb02e"][s.length%4];x.font="bold 11px system-ui,sans-serif";const w=Math.min(126,x.measureText(s).width+20);x.save();x.shadowColor=c;x.shadowBlur=gece()>0?16:7;rr(a-w/2-1.5,b-11.5,w+3,23,c,11.5);x.restore();rr(a-w/2,b-10,w,20,"#10131a",10);fit(s,a,b,w-12,11,c)}
function sign(s,a,b,c="#1c242dee",tc="#e9edf1",z=10){x.font=`bold ${z}px system-ui,sans-serif`;const w=Math.min(118,x.measureText(s).width+z*1.4),h=z*1.8;rr(a-w/2,b-h/2,w,h,c,h/2);fit(s,a,b,w-z,z,tc)}
const TREE=(a,b)=>{el(a+3,b+3,9,4,"#0002");rr(a-1.5,b-8,3,11,"#6e5136",1);el(a,b-14,8,10,"#4e7d57");el(a-2,b-17,5,6,"#629469")};
const her=(v,k)=>(v-k)%6===0,road=(gx,gy)=>her(gx,3)||her(gy,3),sea=(gx,gy)=>gx>=8||(gx===7&&gy<5);
/* işletme geliri: kira sabit, ciro değişken; zarar da olur */
 const kiraOf=p=>p.own?0:TIP[p.t].kira;
/* sahil şeridi: turizm, kat sınırı, sezon */
const kiyiXY=(gx,gy)=>!sea(gx,gy)&&sea(gx+1,gy),kiyiMi=k=>!!ARSALAR[k]&&kiyiXY(ARSALAR[k][0],ARSALAR[k][1]);
const TUR=["bar","restoran","gece","otel"],KIYI_KAT=3;
const sezon=()=>1+.6*Math.cos(2*Math.PI*(((S.day||1)%52)-30)/52);
const sezonAd=()=>{const s=sezon();return s>1.3?"Yaz sezonu, turist akını":s<.7?"Kış, sahil boş":"Ara sezon"};
const katSon=(k,p)=>kiyiMi(k)?KIYI_KAT:(p.t==="ev"?KATSON:LVMAX);
const turizmCarpan=p=>{if(!TUR.includes(p.t))return 1;const k=Object.keys(S.plots).find(j=>S.plots[j]===p),g=k&&ARSALAR[k];let c=sezon()*(1-.05*Math.min(6,S.sahilRakip||0));
 if(g){let ls=0,cl=0;for(const j in S.plots){if(j===k)continue;const q=S.plots[j],h=ARSALAR[j];if(!h)continue;const d=Math.max(Math.abs(h[0]-g[0]),Math.abs(h[1]-g[1]));if(d<=4&&(q.t==="liman"||q.t==="garaj"||q.t==="depo"))ls++;if(d<=3&&TUR.includes(q.t))cl++}
  c*=clamp(1-.08*ls,.5,1)*(1+Math.min(4,cl)*.08)}
 return c};
const SAHIL_RAKIP=["Mavi Koy Turizm","Marina Holding","Sahil Eğlence","Demir Otelcilik","Lale Resort","Gece Yıldızı"];
function sahilOlay(){if(S.day<8||(S.sahilRakip||0)>=6||Math.random()>.12)return;S.sahilRakip=(S.sahilRakip||0)+1;gazeteGoster(`${SAHIL_RAKIP[S.sahilRakip-1]} sahilde yeni tesis açtı`,"Turist payı bölünüyor, sahil arsaları günden güne pahalanıyor.",null,SAHIL_RAKIP[S.sahilRakip-1])}
/* işletmeler de toptancıdan mal alır: mal yoksa o gün satış olmaz */
const KAT=1.8,MALAD={firin:"un ve maya",manav:"sebze meyve",sube:"raf malı",liman:"antrepo malı",kafe:"kahve ve süt",pastane:"pastane malzemesi",kasap:"et",giyim:"kıyafet",elektronik:"cihaz"};
const malli=p=>!!TIP[p.t].g;
const stokGun=p=>p.stok??1;
const gunMal=p=>{const g=TIP[p.t].g;return Math.round((g[0]+g[1])/2*p.lv*(1+.1*(p.lv-1))*.8*(S.port?.8:1)/10)*10};
const malAdet=p=>Math.max(0,Math.min(3-stokGun(p),Math.floor(Math.max(0,S.money)/gunMal(p))));
function malAl(p){const n=malAdet(p),f=n*gunMal(p);S.money-=f;p.stok=stokGun(p)+n;return f}
const plotStokDegeri=()=>Object.values(S.plots||{}).reduce((t,p)=>t+(malli(p)?stokGun(p)*gunMal(p):0),0);
const toplamStok=()=>stokDegeri()+plotStokDegeri()+(S.port?depoDeger():0);
function calisanBolumu(sat){const D=calisanDetay();return`<h3>Çalışanlar</h3>`+D.map(([a,n])=>sat(a,n.toLocaleString("tr-TR")+" kişi")).join("")+sat("Toplam çalışan",D.reduce((t,q)=>t+q[1],0).toLocaleString("tr-TR")+" kişi")+sat(`Bina personeli maaşı (kişi başı ${tl(kisiMaas())}/gün)`,para(binaMaas()),"eksi")+(alinanMaas()?sat("Satın alınan işletmelerin maaşı",para(alinanMaas()),"eksi"):"")}
function stokBolumu(sat){const G={};for(const p of Object.values(S.plots||{})){if(!malli(p))continue;const g=G[p.t]??={n:0,gun:0,v:0,bos:0};g.n++;g.gun+=stokGun(p);g.v+=stokGun(p)*gunMal(p);if(!stokGun(p))g.bos++}
 let h=`<h3>Stok dağılımı</h3>`+sat("Ana dükkân rafı",para(stokDegeri()));
 for(const t of Object.keys(G).sort((a,b)=>G[b].v-G[a].v))h+=sat(`${TIP[t].ad} × ${G[t].n}${G[t].bos?` · ${G[t].bos} tanesi malsız`:""}`,para(G[t].v),G[t].bos?"eksi":"");
 if(S.port)h+=sat("Liman deposu (kargo)",para(depoDeger()));
 return h+sat("Toplam mal",para(toplamStok()))}
const malsiz=()=>Object.values(S.plots||{}).filter(p=>malli(p)&&!stokGun(p));
/* mahalle evleri ve satın alınan rakipler */
const EVGELIR=2500,evFiyat=z=>100000+Math.round(z)*3000;
const DEGER={"Köşe Market":750000,"Ucuzluk Pazarı":1500000,"MegaM Zinciri":5000000,"Semt Gross":3000000,"Hızlı Market":2000000,"Güney Toptan":8000000,"Sanayi Gross":12000000};
const evGeliri=()=>EVGELIR*Object.keys(S.evler||{}).length;
const alinanGelir=a=>DEGER[a]*.02*(1+.5*((S.alinanLv?.[a]||1)-1));
const hashAd=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
function rakipProfil(ad){const d=DEGER[ad];if(!d)return null;const h=hashAd(ad),r=i=>((h>>>(i*5))&31)/31;
 return{n:Math.max(4,Math.round(Math.sqrt(d)/170+3+r(0)*4)),maas:Math.round(d*.02*(.22+r(1)*.18)/100)*100,borc:Math.round(d*r(2)*.22/1000)*1000,dava:Math.round(3+r(3)*14),grev:Math.round(2+r(4)*11),itibar:Math.round(45+r(5)*50)}}
const alinanMaas=()=>Object.values(S.alinanKadro||{}).reduce((t,k)=>t+k.maas,0),alinanCalisan=()=>Object.values(S.alinanKadro||{}).reduce((t,k)=>t+k.n,0);
const profilSatir=P=>[`${P.n} çalışan · haftalık maaş ${tl(P.maas)}`,`Devralınacak borç ${tl(P.borc)} · itibar %${P.itibar}`,`Dava riski %${P.dava} · grev riski %${P.grev}`];
function alinanRisk(){for(const ad in S.alinan||{}){const P=S.alinanKadro?.[ad]||rakipProfil(ad);if(!P)continue;const g=alinanGelir(ad),r=Math.random()/(S.crew?.ik?.5:1);let ne=null,c=0;
 if(r<P.dava/1000){ne="Dava";c=Math.round(g*12)}else if(r<(P.dava+P.grev)/1000){ne="Grev";c=Math.round(g*3)}
 if(ne){S.money-=c;defterYaz(`${ne}: ${ad}`,-c);S.news=`${ad}: ${ne.toLowerCase()}, ${tl(c)} gitti`}}}
const rakipGeliri=()=>Object.keys(S.alinan||{}).reduce((t,a)=>t+alinanGelir(a),0);
function alinanKart(rv){const ad=rv.ad,L=S.alinanLv?.[ad]||1,up=Math.round(DEGER[ad]*.25*L/1000)*1000,yk=Math.round(DEGER[ad]*.1/1000)*1000;
 const PK=S.alinanKadro?.[ad]||rakipProfil(ad);card={t:`${ad} · ${L}. kat`,lines:[`Her hafta ${tl(alinanGelir(ad))} kazandırıyor.`,...(PK?[`${PK.n} çalışanı var · haftalık maaş ${tl(PK.maas)}`,`Dava riski %${PK.dava} · grev riski %${PK.grev}`,`Net kazanç haftalık ${tl(alinanGelir(ad)-PK.maas)}`]:[]),L<8?"Kat çıkarsan geliri artar.":"En yüksek kat."],btns:[...(L<8?[{c:"#8a6427",t:`Kat çık: ${L+1}. kat · ${tl(up)}`,sub:need(up)||`Gelir ${tl(Math.round(DEGER[ad]*.02*(1+.5*L)))} olur`,ok:S.money>=up,fn:()=>{S.money-=up;(S.alinanLv??={})[ad]=L+1;beep(700,.15);alinanKart(rv);return"yeni-kart"}}]:[]),
  {c:"#a23b32",t:`Yık, arsa yap · ${tl(yk)}`,sub:need(yk)||"Yerine kendi binanı kurarsın",ok:S.money>=yk,fn:()=>{card={t:"Emin misin?",lines:[`${ad} yıkılacak, geri gelmez.`,`Kasadan ${tl(yk)} çıkar, haftalık geliri biter.`],btns:[{t:"Vazgeç",fn:()=>{}},{c:"#a23b32",t:"Evet, yık",fn:()=>{S.money-=yk;delete S.alinan[ad];delete S.alinanLv?.[ad];delete S.alinanKadro?.[ad];(S.yikik??={})[ad]=true;const k=araziAl(rv.g[0],rv.g[1]);beep(180,.4);S.news=`${ad} yıkıldı, arsa senin.`;arsaKart(k)}}]};return"yeni-kart"}},close]}}
function evKart(o){const k=o.gx+","+o.gy,odenen=S.evler[k];
 if(odenen){const iade=Math.round(odenen*.6);card={t:"Senin evin",lines:[`Kiracı her hafta ${tl(EVGELIR)} ödüyor.`],btns:[{c:"#a23b32",t:`Evi sat · +${tl(iade)}`,sub:"Aldığından ucuza gider",fn:()=>{card={t:"Emin misin?",lines:[`Evi ${tl(iade)} karşılığı satacaksın.`],btns:[{t:"Vazgeç",fn:()=>{}},{c:"#a23b32",t:"Evet, sat",fn:()=>{S.money+=iade;delete S.evler[k]}}]};return"yeni-kart"}},yikDugme(o,Math.max(YIKIM,araziBedel(o.gx,o.gy)+YIKIM-odenen),"Yık, yerine yeni yap"),close]};return}
 const f=evFiyat(o.z);card={t:"Mahalle evi",lines:["Sahibi satmaya pek niyetli değil.",`Alırsan her hafta ${tl(EVGELIR)} kira getirir.`],btns:[{t:`Satın al · ${tl(f)}`,sub:need(f)||"Tapu senin olur",ok:S.money>=f,fn:()=>{S.money-=f;S.evler[k]=f;beep(880,.2);say("Ev artık senin.")}},yikDugme(o,Math.max(f,araziBedel(o.gx,o.gy))+YIKIM,"Satın al ve yık"),close]}}
function rakipKart(ad){const d=DEGER[ad],red=S.ret[ad]===S.day;
 const teklif=(isim,f,sans)=>({t:`${isim} · ${tl(f)}`,sub:red?"Bu hafta reddetti, haftaya dene":need(f)||(sans<.2?"Kabul etmesi zor":sans<.6?"Yarı yarıya":"Büyük ihtimalle kabul eder"),ok:!red&&S.money>=f,fn:()=>{
  if(Math.random()<sans){S.money-=f;S.alinan[ad]=f;beep(880,.3);const P=rakipProfil(ad);if(P){(S.alinanKadro??={})[ad]={n:P.n,maas:P.maas,dava:P.dava,grev:P.grev};if(P.borc>0)(S.kredi??=[]).push({ana:P.borc,kalan:P.borc,taksit:Math.ceil(P.borc/30),vade:30,kacan:0})}card={t:"Teklif kabul edildi!",lines:[`${ad} artık senin.`,P?`${P.n} çalışan sana geçti, ${tl(P.borc)} borcu devraldın.`:"",`Her hafta ${tl(d*.02)} kazandırır.`].filter(Boolean),btns:[{t:"Hayırlı olsun",fn:()=>{}}]}}
  else{S.ret[ad]=S.day;beep(150,.3);card={t:"Teklif reddedildi",lines:[`${ad} "satılık değil" dedi.`,"Yarın tekrar deneyebilirsin."],btns:[{t:"Tamam",fn:()=>{}}]}}
  return"yeni-kart"}});
 const PR=rakipProfil(ad);card={t:ad,lines:["Rakibine satın alma teklifi yap.",`Alırsan haftalık ${tl(d*.02)} kazanç.`,...(PR?[...profilSatir(PR),`Maaş çıkınca net ${tl(d*.02-PR.maas)} haftalık`]:[]),`Mahallenin payı şu an sende %${share()}.`],btns:[teklif("Düşük teklif",d*.7,.08),teklif("Değerinde teklif",d,.4),teklif("Yüksek teklif",d*1.5,.9),close]}}
/* bir işletmenin ortalama haftalık kârı: satış - mal - kira - yetkili maaşı */
const tahminKar=p=>{const g=TIP[p.t].g;if(!g)return Math.round((TIP[p.t].gelir||0)*p.lv*grupCarpani(p))-kiraOf(p)-(p.eleman?KADRO.tezgahtar.maas:0);
 const satis=turizmCarpan(p)*KAT*(g[0]+g[1])/2*p.lv*(1+.1*(p.lv-1))*clamp(share()/50,.6,1.4)*(S.crew?.mudur?1.15:1)*(p.eleman?1.25:1)*(S.crew?.genel?1.1:1)*(S.crew?.ceo?1.05:1)*prestijCarpan();
 return Math.round(satis*grupCarpani(p)-gunMal(p)-kiraOf(p)-(p.eleman?KADRO.tezgahtar.maas:0))};
function karBolumu(){const sat=(a,v)=>`<div class="sat ${v<0?"eksi":""}"><span>${a}</span><b>${para(Math.round(v))}</b></div>`;
 const L=Object.values(S.plots).map(p=>[`${TIP[p.t].ad}${p.lv>1?(p.t==="ev"?` (${p.lv} kat)`:` ${p.lv}`):""}${malli(p)&&!stokGun(p)&&!p.eleman?" · mal yok!":""}`,tahminKar(p)]);
 if(evGeliri())L.push([`Mahalle evleri × ${Object.keys(S.evler).length}`,evGeliri()]);
 for(const a in S.alinan)L.push([a,alinanGelir(a)]);
 for(const q of yatirimlar())L.push([`${q.T.ad} (ortalama)`,q.T.iyi[0]*q.T.iyi[1]+(1-q.T.iyi[0]-q.T.kotu[0])*q.T.orta-q.T.kotu[0]*q.T.kotu[1]]);
 if(yapiGeliri())L.push(["Büyük yapılar",yapiGeliri()]);
 if(avmGeliri())L.push([`AVM × ${Object.keys(S.avm).length}`,avmGeliri()]);
 const top=L.reduce((t,q)=>t+q[1],0);
 return `<h3>Diğer işlerin haftalık kârı (tahmini)</h3>`+(L.length?L.map(q=>sat(q[0],q[1])).join("")+sat("<b>Toplam</b>",top)+(S.last?sat("Son hafta gerçekleşen",S.last.biz):""):`<p>Henüz başka işin yok.</p>`)}
const bizNet=()=>Object.values(S.plots||{}).reduce((t,p)=>{const g=TIP[p.t].g;let c=0;if(g&&stokGun(p)>0){p.stok=stokGun(p)-1;c=Math.round(KAT*(g[0]+Math.random()*(g[1]-g[0]))*p.lv*(1+.1*(p.lv-1))*clamp(share()/50,.6,1.4)*(S.crew?.mudur?1.15:1)*(p.eleman?1.25:1)*(S.crew?.genel?1.1:1)*(S.crew?.ceo?1.05:1)*prestijCarpan())}return t+Math.round((c*gunCarpani()+(TIP[p.t].gelir||0)*p.lv)*grupCarpani(p)*krizCarpani())-kiraOf(p)},0)+Math.round((evGeliri()+rakipGeliri()+avmGeliri()+yapiGeliri())*krizCarpani());
/* liman: gemiler yurt dışından mal getirir, toptan satılır */
const LIMAN_BEDEL=2500000,GEMI_EN=5,LG=[8,6];
const PLX=[{sv:8,f:4000000,ek:"8 gemi rıhtımı"},{sv:14,f:10000000,ek:"12 gemi, Almanya otomotiv seferleri"},{sv:20,f:25000000,ek:"16 gemi, Mega konteyner, Rotterdam Limanı bölgesi açılır"},{sv:28,f:60000000,ek:"20 gemi, Norveç enerji seferleri"}];
const gemiMax=()=>[5,8,12,16,20][(S.port?.lv||1)-1],kUc=m=>(KARGO[m].lv||1)<=(S.port?.lv||1);
function limanEk(a,b,lv){for(let i=1;i<lv;i++){const dx=[-44,46,-62,64][i-1],dy=[18,22,6,10][i-1];konteyner(a+dx,b+dy,["#9a4a3e","#3e688c","#b08a36","#56775a"][i-1]);konteyner(a+dx+12,b+dy-5,["#56775a","#9a4a3e","#3e688c","#b08a36"][i-1]);cizgi(a+dx+20,b+dy,a+dx+20,b+dy-46-i*4,"#c8922c",2.2);cizgi(a+dx+8,b+dy-46-i*4,a+dx+38,b+dy-46-i*4,"#d9a23a",3)}}
const GEMI={silep:{ad:"Şilep",ton:100,al:1500000,c:"#8d4038"},konteyner:{ad:"Konteyner gemisi",ton:400,al:5000000,c:"#2f5d84"},dev:{ad:"Dev yük gemisi",ton:1200,al:20000000,c:"#2f6a58"},mega:{ad:"Mega konteyner",ton:3000,al:60000000,c:"#5a3f8a",lv:4}};
const KARGO={sebze:{ad:"sebze meyve",ulke:"Mısır",f:1000,sure:120},gida:{ad:"gıda",ulke:"İtalya",f:2000,sure:200},elektronik:{ad:"elektronik",ulke:"Çin",f:4000,sure:300},otomotiv:{ad:"otomotiv",ulke:"Almanya",f:9000,sure:420,lv:3},enerji:{ad:"enerji",ulke:"Norveç",f:16000,sure:600,lv:5}};
const ALICI=["Ankara Hali","Anadolu Marketler","Ege Toptancılık","Semt Pazarcıları","Karadeniz Gıda","Trakya Zinciri","Güven Ticaret","Otel tedarikçisi"];
const tonSay=m=>Math.round(S.port?.depo?.[m]||0);
const depoDeger=()=>Object.keys(KARGO).reduce((t,m)=>t+tonSay(m)*KARGO[m].f,0);
const gemiDeger=()=>S.port?LIMAN_BEDEL*.7+S.port.gemi.reduce((t,g)=>t+GEMI[g.tip].al*.6+(g.yol?GEMI[g.tip].ton*KARGO[g.yol.mal].f:0),0)+depoDeger():0;
function siparisUret(){const ku=Object.keys(KARGO).filter(kUc),m=ku[rnd(ku.length)],buyuk=Math.max(...S.port.gemi.map(g=>GEMI[g.tip].ton),100),ton=Math.max(20,Math.round(buyuk*(.2+Math.random()*.6)/10)*10);
 return{kim:ALICI[rnd(ALICI.length)],mal:m,ton,f:Math.round(KARGO[m].f*(1.25+Math.random()*.3)/10)*10}}
function limanKur(){S.money-=LIMAN_BEDEL;S.port={gemi:[],depo:{},sip:[]};for(let i=0;i<3;i++)S.port.sip.push(siparisUret());S.news="Limanın açıldı!";beep(880,.3);cam.x=96;cam.y=40}
function limanKart(){const P=S.port;card={t:"Liman",lines:[`Liman seviye ${P.lv||1} · Depoda: ${Object.keys(KARGO).filter(kUc).map(m=>`${tonSay(m)} ton ${KARGO[m].ad.split(" ")[0]}`).join(" · ")}`,`Gemi ${P.gemi.length} · seferde ${P.gemi.filter(g=>g.yol).length}`,"İşletmelerinin malı artık %20 ucuz."],btns:[
 ...(()=>{const lv=P.lv||1,X=PLX[lv-1];return[X?{c:"#2b6f9c",t:`Limanı genişlet: seviye ${lv+1} · ${tl(X.f)}`,sub:seviye()<X.sv?`Seviye ${X.sv} olunca açılır (şu an ${seviye()})`:need(X.f)||X.ek,ok:seviye()>=X.sv&&S.money>=X.f,fn:()=>{S.money-=X.f;P.lv=lv+1;beep(990,.4);S.news=`Liman genişledi: seviye ${lv+1}`;limanKart();return"yeni-kart"}}:{t:"Liman en üst seviyede",sub:"20 gemi, tüm seferler",ok:false,fn:()=>{}}]})(),
 {t:"Gemilerim",sub:P.gemi.length?"Yurt dışından mal getir":"Önce gemi al",fn:()=>{gemiKart();return"yeni-kart"}},
 {t:"Toptan satış",sub:"Alıcıların siparişleri",fn:()=>{toptanKart();return"yeni-kart"}},close]}}
function gemiKart(){const P=S.port,yolda=P.gemi.filter(g=>g.yol);card={t:"Gemilerim",lines:[P.gemi.length?"Boştaki gemiyi sefere yolla.":"Henüz gemin yok.",...yolda.map(g=>`${GEMI[g.tip].ad}: ${KARGO[g.yol.mal].ulke}'den dönüyor · ${Math.ceil(g.yol.left)} sn`)],btns:[
 ...P.gemi.filter(g=>!g.yol).map(g=>({t:`${GEMI[g.tip].ad} · ${GEMI[g.tip].ton} ton`,sub:"Sefere yolla",fn:()=>{rotaKart(g);return"yeni-kart"}})),
 {c:"#8a6427",t:"Gemi satın al",sub:P.gemi.length>=gemiMax()?"Rıhtım dolu, limanı genişlet":`En fazla ${gemiMax()} gemi`,ok:P.gemi.length<gemiMax(),fn:()=>{gemiAlKart();return"yeni-kart"}},
 {t:"Geri",fn:()=>{limanKart();return"yeni-kart"}}]}}
function gemiAlKart(){card={t:"Gemi satın al",lines:["Büyük gemi, seferde daha çok mal."],btns:[...Object.keys(GEMI).map(k=>{const G=GEMI[k];return{t:`${G.ad} · ${tl(G.al)}`,sub:(G.lv||1)>(S.port.lv||1)?`Liman seviye ${G.lv} lazım`:need(G.al)||`${G.ton} ton taşır`,ok:S.money>=G.al&&(G.lv||1)<=(S.port.lv||1),fn:()=>{S.money-=G.al;S.port.gemi.push({tip:k});beep(880,.2);gemiKart();return"yeni-kart"}}}),{t:"Geri",fn:()=>{gemiKart();return"yeni-kart"}}]}}
function rotaKart(g){const G=GEMI[g.tip];card={t:`${G.ad} nereye gitsin?`,lines:["Malın parasını yola çıkarken ödersin."],btns:[...Object.keys(KARGO).filter(kUc).map(m=>{const Y=KARGO[m],f=G.ton*Y.f;return{t:`${Y.ulke} · ${Y.ad} · ${tl(f)}`,sub:need(f)||`${G.ton} ton · ${Y.sure} sn`,ok:S.money>=f,fn:()=>{S.money-=f;g.yol={mal:m,left:Y.sure,sure:Y.sure};beep(500,.2);gemiKart();return"yeni-kart"}}}),{t:"Geri",fn:()=>{gemiKart();return"yeni-kart"}}]}}
function toptanKart(){const P=S.port,kalan=depoDeger();card={t:"Toptan satış",lines:[`Depo: ${Object.keys(KARGO).filter(kUc).map(m=>`${tonSay(m)} t ${KARGO[m].ad.split(" ")[0]}`).join(" · ")}`],btns:[
 ...P.sip.map((q,i)=>{const var_=tonSay(q.mal),gelir=q.ton*q.f;return{t:`${q.kim} · ${q.ton} ton ${KARGO[q.mal].ad}`,sub:var_>=q.ton?`Sat: ${tl(gelir)}`:`${tl(gelir)} · ${q.ton-var_} ton eksik`,ok:var_>=q.ton,fn:()=>{P.depo[q.mal]-=q.ton;S.money+=gelir;P.sip[i]=siparisUret();beep(880,.2);toptanKart();return"yeni-kart"}}}),
 {c:"#8a6427",t:`Depoyu piyasaya boşalt · ${tl(kalan*1.1)}`,sub:"Hemen satılır, kârı az",ok:kalan>0,fn:()=>{S.money+=Math.round(kalan*1.1);P.depo={};beep(700,.2);toptanKart();return"yeni-kart"}},
 {t:"Geri",fn:()=>{limanKart();return"yeni-kart"}}]}}
function gemiTick(d){for(const g of S.port?.gemi||[]){if(!g.yol)continue;g.yol.left-=d;if(g.yol.left<=0){const m=g.yol.mal,firtina=Math.random()<.08,ton=Math.round(GEMI[g.tip].ton*(firtina?.75:1));g.yol=null;S.port.depo[m]=(S.port.depo[m]||0)+ton;say(firtina?`Fırtına! ${ton} ton ${KARGO[m].ad} limana ulaştı`:`Gemi döndü: ${ton} ton ${KARGO[m].ad}`);beep(880,.3);save()}}}
const krediDugme=f=>S.money<f?[{c:"#3d5f86",t:"Bankadan kredi çek",sub:krediLimit()>0?`${tl(krediLimit())} alabilirsin`:"Teminatını gör",fn:()=>{openPanel("banka");return"git"}}]:[];
/* banka kredisi: teminat = binalar + araçlar + 20 haftalık kazanç; bunun %70'i kadar borçlanılır */
const VADE={10:.10,20:.18,30:.25};let KVADE=20;
const gunlukKazanc=()=>Object.values(S.plots||{}).reduce((t,p)=>t+Math.max(0,tahminKar(p)),0)+evGeliri()+rakipGeliri()+avmGeliri()+yapiGeliri();
const teminat=()=>Math.round(binaDegeri()+aracDegeri()+gunlukKazanc()*20);
const krediBorc=()=>(S.kredi||[]).reduce((t,k)=>t+k.kalan,0);
const krediLimit=()=>Math.max(0,Math.floor((teminat()*.7-krediBorc())/10000)*10000);
const kapama=k=>Math.round(k.kalan*(1-VADE[k.vade]/(1+VADE[k.vade])/2));
function krediCek(n){n=Math.min(n,krediLimit());if(n<=0)return;DEF.neden="Kredi çekildi";const kalan=Math.round(n*(1+faizOran(KVADE)));(S.kredi??=[]).push({ana:n,kalan,taksit:Math.ceil(kalan/KVADE),vade:KVADE,kacan:0});S.money+=n;S.news=`Banka ${tl(n)} kredi verdi.`;beep(880,.2)}
/* üst üste 3 taksit kaçarsa banka en değerli teminata el koyar */
function hacizEt(){const L=[];
 for(const k in S.plots){const p=S.plots[k];L.push({ad:TIP[p.t].ad,d:TIP[p.t].kur*p.lv*.3+(p.own?ARSA:0),sil:()=>{delete S.plots[k];S.depo=isletme("depo").length?1:0}})}
 for(const id in S.avm||{})L.push({ad:"AVM",d:(avmBedel()+AVM_KAT*(S.avm[id].lv-1))*.7,sil:()=>delete S.avm[id]});
 for(const k in S.evler||{})L.push({ad:"Mahalle evi",d:S.evler[k]*.6,sil:()=>delete S.evler[k]});
 for(const a in S.alinan||{})L.push({ad:a,d:DEGER[a]*.7,sil:()=>{delete S.alinan[a];delete S.alinanKadro?.[a]}});
 for(const a in S.fleet||{})if(S.fleet[a]>0&&filo(a)>yoldaki(a))L.push({ad:ARAC[a].ad||"Araç",d:ARAC[a].al*.6,sil:()=>S.fleet[a]--});
 for(const m of YAPILAR)if(yapiVar(m))L.push({ad:m.ad,d:m.f*.6,sil:()=>delete S.yapi[m.id]});
 for(const q of yatirimlar())L.push({ad:q.T.ad,d:q.T.f*.6,sil:()=>delete S.sehir[q.id][q.i]});
 if(!L.length)return null;const m=L.sort((p,q)=>q.d-p.d)[0];m.sil();let d=Math.round(m.d);
 for(const k of S.kredi){const o=Math.min(k.kalan,d);k.kalan-=o;d-=o;k.kacan=0}S.money+=d;return m.ad}
function krediOde(){let haciz=false;for(const k of S.kredi||[]){const t=Math.min(k.taksit,k.kalan);
  if(S.money>=t){S.money-=t;k.kalan-=t;k.kacan=0}else{const o=Math.max(0,S.money);S.money-=o;k.kalan+=Math.round(t*.05)-o;k.kacan++;S.news=`Kredi taksiti gecikti! (${Math.min(3,k.kacan)}/3)`;if(k.kacan>=3)haciz=true}}
 if(haciz){const ad=hacizEt();if(ad){S.news=`Banka el koydu: ${ad}`;say(S.news)}}
 S.kredi=(S.kredi||[]).filter(k=>k.kalan>0)}
/* ---- Heyecan: baş rakip, süreli ihaleler, ani olaylar ---- */
const YARIS=17,BOSS="Demir Holding",BOSS_ESIK=6;
const benimSayi=()=>isletme().length+4*Object.keys(S.avm||{}).length;
const demirSayi=()=>Object.values(S.taken||{}).filter(v=>v==="d").length;
const olcek=()=>1+(seviye()-1)*.6;
const devirBedeli=()=>Math.round((ARSA*1.1+25000*demirSayi())*olcek()/10000)*10000;
const bosArsa=()=>acikArsa().filter(k=>!S.plots[k]&&!S.taken[k]&&!ozelMi(k));
const sigortaUcreti=()=>500+300*isletme().length+(Object.keys(S.avm||{}).length+(S.port?1:0))*3000;
const gunCarpani=()=>(S.fiyatSavasi>=S.day?.75:1)*(S.grev===S.day?0:1)*(S.bayram===S.day?1.5:1);
function yarisKontrol(){if(!S.kazandi&&benimSayi()>=YARIS){S.kazandi=true;S.money+=5000000;card={t:"ŞEHRİN PATRONU SENSİN!",lines:[`Şehirde ${YARIS} arsaya ulaştın.`,S.rk2?"Rakiplerin seni alkışlıyor.":`${BOSS} geri çekiliyor.`,"Ödül: 5.000.000 TL"],btns:[{t:"Devam et",fn:()=>{}}]};beep(990,.5);return true}
 if(!S.kazandi&&!S.demirKazandi&&demirSayi()>=YARIS){S.demirKazandi=true;card={t:`${BOSS} öne geçti!`,lines:["Şehrin yarısı artık onun.","Müşterin azaldı.","Arsalarını devralarak geri al."],btns:[{t:"Daha bitmedi",fn:()=>{}}]};beep(120,.5);return true}
 if(S.demirKazandi&&demirSayi()<YARIS-2)S.demirKazandi=false;return false}
function bossHamle(){const b=bosArsa();if(!b.length||S.kazandi)return;const komsu=b.filter(k=>Object.keys(S.plots).some(j=>Math.abs(ARSALAR[j][0]-ARSALAR[k][0])+Math.abs(ARSALAR[j][1]-ARSALAR[k][1])<=2)),k=(komsu.length&&Math.random()<.7?komsu:b)[rnd((komsu.length&&Math.random()<.7?komsu:b).length)];S.taken[k]="d";let fs=false;if(demirSayi()>=3&&Math.random()<.3&&!(S.fiyatSavasi>=S.day)){S.fiyatSavasi=S.day+2;fs=true}beep(150,.4);save();
 gazeteGoster(fs?`${BOSS} fiyat savaşı başlattı: raflar indirimde`:`${BOSS} şehre bir bina daha dikti`,fs?"Demir Holding fiyatları kırdı, mahalle esnafı telaşta. İki hafta müşteri payın düşecek.":`Yarış kızışıyor: sen ${benimSayi()}, Demir ${demirSayi()}, hedef ${YARIS} bina.`,[{t:`Hemen devral · ${tl(devirBedeli())}`,sub:need(devirBedeli())||"Arsa boşalır",ok:S.money>=devirBedeli(),fn:()=>{S.money-=devirBedeli();delete S.taken[k];say("Arsayı geri aldın.")}},{t:"Sonra",fn:()=>{}}],BOSS)}
/* ihale: kazanırsan tapulu hazır işletme, bırakırsan Demir'in olur */
function ihaleAc(){const b=bosArsa();if(!b.length||S.money<100000)return false;const k=b[rnd(b.length)];S.ihaleYer={k,tip:null};const tip=["kasap","giyim","elektronik","pastane","sube","kafe"][rnd(6)],O=olcek(),ADIM=Math.round(50000*O/10000)*10000,limit=Math.round((150000+rnd(13)*50000)*O/10000)*10000;S.ihaleYer.tip=tip;{const[a_,b_]=odak(...ARSALAR[k]);cam={x:a_,y:b_-135};kamSinir()}const I={teklif:Math.round(100000*O/10000)*10000,sende:false,sira:0};
 const K={t:"BELEDİYE İHALESİ",ihale:true,sure:20,lines:[],btns:[]};
 const bitir=kazandi=>{S.ihaleYer=null;if(kazandi){S.money-=I.teklif;S.plots[k]={t:tip,lv:2,own:true};card={t:"İhale senin!",lines:[`Tapulu ${TIP[tip].ad} (seviye 2) aldın.`,`Ödediğin: ${tl(I.teklif)}`],btns:[{t:"Harika",fn:()=>{}}]};beep(990,.3)}
   else{S.taken[k]="d";card={t:"İhaleyi kaçırdın",lines:[`Arsa ${BOSS}'e gitti.`],btns:[{t:"Tamam",fn:()=>{}}]};beep(150,.3)}save()};
 const yaz=()=>{K.lines=["Haritada yukarıda işaretli arsa.",`Satılık: tapulu ${TIP[tip].ad}, seviye 2`,`Teklif: ${tl(I.teklif)} · ${I.sende?"SENDE":BOSS+"'de"}`,`Kalan süre: ${Math.ceil(K.sure)} sn`];const y=I.teklif+ADIM;
   K.btns=[{t:I.sende?"Teklif sende, bekle":`Artır: ${tl(y)}`,sub:I.sende?"":need(y)||"",ok:!I.sende&&S.money>=y,fn:()=>{I.teklif=y;I.sende=true;I.sira=1+Math.random()*2;K.sure=Math.max(K.sure,8);card=K;yaz();return"yeni-kart"}},
   {c:"#a23b32",t:"Çekil",sub:`Arsa ${BOSS}'e kalır`,fn:()=>{bitir(I.sende);return"yeni-kart"}}]};
 K.guncelle=d=>{if(I.sende){I.sira-=d;if(I.sira<=0&&I.teklif<limit){I.teklif+=ADIM;I.sende=false;K.sure=Math.max(K.sure,10);beep(300,.2)}}if(K.sure<=0){bitir(I.sende);return}yaz()};
 yaz();card=K;beep(660,.4);return true}
/* ani olaylar: süre dolarsa son seçenek uygulanır */
function olayKart(t,lines,secenek){const K={t,sure:25,lines:[],btns:secenek.map(q=>({t:q.t,sub:q.sub,c:q.c,ok:q.ok,fn:()=>{q.yap();save();return"yeni-kart"}}))};
 const yaz=()=>K.lines=[...lines,`Karar için ${Math.ceil(K.sure)} sn`];
 K.guncelle=()=>{if(K.sure<=0){card=null;secenek[secenek.length-1].yap();save()}else yaz()};yaz();card=K;beep(440,.3)}
const sonuc=(t,...lines)=>{card={t,lines,btns:[{t:"Tamam",fn:()=>{}}]}};
function olayAc(){const keys=Object.keys(S.plots),mallar=isletme().filter(malli),L=[];
 if(keys.length)L.push(()=>{const k=keys[rnd(keys.length)],p=S.plots[k],ad=TIP[p.t].ad,f=Math.round(TIP[p.t].kur*p.lv*.6/1000)*1000;
   if(S.sigorta){S.news=`${ad}'da yangın: sigorta karşıladı.`;sonuc("Yangın!",`${ad} tutuştu ama sigortalıydı.`,"Cebinden para çıkmadı.");beep(440,.3);return}
   olayKart("YANGIN!",[`${ad} yanıyor! Sigortan yok.`],[{t:`Söndür ve onar · ${tl(f)}`,sub:need(f)||"İşletme kurtulur",ok:S.money>=f,yap:()=>{S.money-=f}},
     {c:"#a23b32",t:p.lv>1?"Bir seviye kaybet":"İşletmeyi kaybet",sub:"Para ödemezsin",yap:()=>{if(p.lv>1)p.lv--;else{delete S.plots[k];S.depo=isletme("depo").length?1:0}}}])});
 if(S.money>20000)L.push(()=>{const f=Math.max(5000,Math.round(Math.min(S.money*.05,200000)/1000)*1000);
   olayKart("Zabıta denetimi",["Eksik evrak bulundu."],[{t:`İtiraz et · yarı yarıya`,sub:`Kaybedersen ${tl(f*2)} ceza`,c:"#8a6427",yap:()=>{if(Math.random()<.5)sonuc("İtiraz kabul!","Ceza iptal edildi.");else{S.money-=f*2;sonuc("İtiraz reddedildi",`${tl(f*2)} ceza ödedin.`)}}},
     {t:`Cezayı öde · ${tl(f)}`,sub:"Konu kapanır",yap:()=>{S.money-=f}}])});
 if(mallar.length&&maaslar()>0&&!(S.crew?.ik&&Math.random()<.5))L.push(()=>{const f=Math.max(5000,maaslar()*3);
   olayKart("Personel zam istiyor",["Vermezsen bu hafta iş bırakacaklar."],[{t:`Ek ödeme yap · ${tl(f)}`,sub:need(f)||"İşler aksamaz",ok:S.money>=f,yap:()=>{S.money-=f}},
     {c:"#a23b32",t:"Reddet",sub:"Bu hafta işletmeler kazanmaz",yap:()=>{S.grev=S.day;S.news="Grev var: işletmeler bugün duruyor."}}])});
 if(mallar.length)L.push(()=>{const f=Math.round(mallar.reduce((t,p)=>t+gunMal(p),0)*.6/1000)*1000+2000;
   olayKart("Bayram geliyor!",["Fazladan mal yığarsan bu hafta kapış kapış."],[{t:`Hazırlan · ${tl(f)}`,sub:need(f)||"İşletme cirosu bu hafta %50 artar",ok:S.money>=f,yap:()=>{S.money-=f;S.bayram=S.day;S.news="Bayram kalabalığı: ciro %50 fazla."}},
     {t:"Boş ver",sub:"Normal gün",yap:()=>{}}])});
 if(S.port&&depoDeger()>0)L.push(()=>{sonuc("Döviz fırladı!","Depondaki mal değerlendi.","Sipariş fiyatları %50 arttı.");for(const q of S.port.sip)q.f=Math.round(q.f*1.5);beep(880,.4)});
 if(S.money>30000)L.push(()=>{const f=Math.round(Math.min(S.money*.2,500000)/1000)*1000;
   olayKart("Fırsat kapıda",["Bir toptancı batıyor, malını ucuza veriyor.","Satabilirsen iyi kazanırsın."],[{c:"#8a6427",t:`Malı al · ${tl(f)}`,sub:"%65 ihtimalle 1,8 katı döner",yap:()=>{S.money-=f;if(Math.random()<.65){const g=Math.round(f*1.8);S.money+=g;sonuc("Kapıştılar!",`${tl(g)} geri döndü.`)}else{const g=Math.round(f*.4);S.money+=g;sonuc("Mal elinde kaldı",`Ancak ${tl(g)} kurtardın.`)}}},
     {t:"Geç",sub:"Riske girme",yap:()=>{}}])});
 const bas=S.money;if(!L.length)return false;L[rnd(L.length)]();return true}
function heyecanTick(d){if(C.phase!=="city"||PNL||!d||S.bankrupt)return;
 if(card){if(card.guncelle){card.sure-=d;card.guncelle(d)}return}
 if(S.rapor){raporKart();return}
 if(MCbek&&!MC){MC=mcBaslat(MCbek);MCbek=null;beep(520,.2);return}if(MC)return;
 if(S.macRapor){const q=S.macRapor;S.macRapor=null;card={t:q.t,lines:q.lines,btns:[{t:"Tamam",fn:()=>{}}]};beep(660,.4);return}
 if(rehberKontrol())return;
 if(yarisKontrol()||sehirKontrol()||yapiKontrol()||imparatorKontrol())return;
 const H=(S.h??={boss:150,ihale:120,olay:75});
 /* holding ancak sen büyüyünce sahneye çıkar */
 if(!S.bossAktif){if(!S.rk2&&benimSayi()>=BOSS_ESIK){S.bossAktif=true;H.boss=90;H.ihale=60;gazeteGoster(`${BOSS} şehre geldi: büyük yatırım sinyali`,"Sektörün devi şehirde arsa topluyor. Esnaf endişeli.",null,BOSS);beep(150,.5);save();
   card={t:`${BOSS} şehre geldi`,lines:["Büyüdüğünü fark ettiler.","Arsa kapacak, ihalede karşına çıkacak.",`Şehir yarışı: ${YARIS} arsaya ilk ulaşan kazanır.`],btns:[{t:"Gelsinler",fn:()=>{}}]};return}
  for(const k in S.taken)if(S.taken[k]==="d")delete S.taken[k]}
 const basladi=S.bossAktif;
 H.boss-=d;if(!(rehberAdim()&&S.rehber<4))H.olay-=d;/* ilk görevlerde sürpriz olay yok */if(basladi)H.ihale-=d;
 if(basladi&&H.boss<=0){H.boss=benimSayi()>=8?45:75;bossHamle();if(Math.random()<.45&&demirSayi()>=2)bossHamle()}
 else if(basladi&&H.ihale<=0){H.ihale=ihaleAc()?200+rnd(100):30}
 else if(H.olay<=0){H.olay=olayAc()?110+rnd(80):30}}
/* yan yana aynı işletmeler birleşir: tek dev iş yeri, bina başı +%15 (en çok +%45) */
function grupBul(k){const t=S.plots[k]?.t;if(!t)return[];const G=[k];for(let i=0;i<G.length;i++){const[a,b]=ARSALAR[G[i]];
  for(const j in S.plots)if(!G.includes(j)&&S.plots[j].t===t&&Math.abs(ARSALAR[j][0]-a)+Math.abs(ARSALAR[j][1]-b)===1)G.push(j)}return G}
const grupCarpani=p=>1+.15*Math.min(3,grupBul(Object.keys(S.plots).find(k=>S.plots[k]===p)).length-1||0);
const devAd=t=>t==="ev"?"Dev Site":t==="sube"?"Dev Market":t==="garaj"?"Dev Garaj":t==="depo"?"Dev Depo":"Dev "+TIP[t].ad.replace(" mağazası","").replace(" antreposu","");
function birlesti(k){const n=grupBul(k).length;if(n>1){S.news=`Birleşti: ${devAd(S.plots[k].t)} (${n} bina)`;beep(990,.3)}}
/* ---- yeni şehirler: sermayeyle açılır, yatırımları her hafta kazandırır ya da batırır ---- */
const SEHIRLER={
 antalya:{ad:"Antalya Sahili",xs:[4,5,6],ys:[16,18,20],alan:[4,7,16,20],sart:10000000,zemin:["#d9c28e","#cdb47e"],gok:"#2e7f9c",tur:[
   {ad:"Plaj tesisi",f:2000000,iyi:[.55,180000],orta:40000,kotu:[.2,90000],c:"#e2a06a",z:22},
   {ad:"Tatil oteli",f:6000000,iyi:[.5,700000],orta:100000,kotu:[.25,450000],c:"#e8e0cc",z:44},
   {ad:"Lüks resort",f:15000000,iyi:[.45,2200000],orta:0,kotu:[.35,1300000],c:"#d5b4c0",z:58}]},
 kocaeli:{ad:"Kocaeli Sanayi",xs:[-14,-12,-10],ys:[-8,-6,-4],alan:[-14,-10,-8,-4],sart:30000000,zemin:["#76786f","#6b6d66"],gok:"#4d5a66",tur:[
   {ad:"Tekstil atölyesi",f:8000000,iyi:[.55,850000],orta:150000,kotu:[.25,600000],c:"#a78f7a",z:28},
   {ad:"Otomotiv yan sanayi",f:20000000,iyi:[.5,2600000],orta:200000,kotu:[.3,2000000],c:"#7f93a6",z:36},
   {ad:"Rafineri",f:50000000,iyi:[.45,9000000],orta:0,kotu:[.35,6500000],c:"#8d8d94",z:50}]},
 rotterdam:{ad:"Rotterdam Limanı",xs:[-14,-12,-10],ys:[10,12,14],alan:[-14,-10,10,14],sart:0,ac:()=>(S.port?.lv||1)>=4&&!!S.port,sartYazi:"Liman seviye 4 olunca açılır.",zemin:["#7d8a93","#727f88"],gok:"#3a5a70",tur:[
   {ad:"Konteyner terminali",f:15000000,iyi:[.55,2000000],orta:300000,kotu:[.25,1400000],c:"#4f7fa8",z:34},
   {ad:"Petrokimya tesisi",f:40000000,iyi:[.5,6500000],orta:250000,kotu:[.3,4800000],c:"#9a9aa2",z:48},
   {ad:"Lojistik merkezi",f:90000000,iyi:[.5,16000000],orta:0,kotu:[.3,12000000],c:"#6d8fa8",z:60}]},
 istanbul:{ad:"İstanbul",xs:[4,5,6],ys:[-14,-12,-10],alan:[4,7,-14,-10],sart:100000000,zemin:["#59606b","#505763"],gok:"#1f4563",tur:[
   {ad:"Plaza",f:30000000,iyi:[.55,3200000],orta:500000,kotu:[.25,2200000],c:"#6f9fbd",z:70},
   {ad:"Gökdelen",f:80000000,iyi:[.5,11000000],orta:0,kotu:[.3,9000000],c:"#5f7f9f",z:100},
   {ad:"Tekno Park",f:150000000,iyi:[.45,32000000],orta:0,kotu:[.4,24000000],c:"#77b0a8",z:64}]}};
const sehirAcik=id=>!!S.sehirAcik?.[id];
const yatirimlar=()=>Object.keys(SEHIRLER).flatMap(id=>Object.entries(S.sehir?.[id]||{}).map(([i,t])=>{const T0=SEHIRLER[id].tur[t],L=S.sehirLv?.[id]?.[i]||1,m=1+.7*(L-1);return{id,i,t,T:L>1?{...T0,ad:`${T0.ad} ${L}. seviye`,iyi:[T0.iyi[0],Math.round(T0.iyi[1]*m)],orta:Math.round(T0.orta*m),kotu:[T0.kotu[0],Math.round(T0.kotu[1]*(1+.4*(L-1)))]}:T0}}));
const yatirimDeger=()=>yatirimlar().reduce((n,q)=>n+q.T.f*.6,0);
/* kriz: önce uyarı gelir, çoğu zaman gerçekleşir; 2 gün kazançlar çöker */
const krizCarpani=()=>S.kriz>0?.55:1;
function gunRiski(){let net=0;const satir=[];
 for(const{id,T}of yatirimlar()){const x_=Math.random(),pk=T.kotu[0]+(S.kriz>0?.25:0);const g=x_<pk?-T.kotu[1]:x_<pk+T.iyi[0]*(S.kriz>0?.4:1)?T.iyi[1]:T.orta;net+=g;satir.push([T.ad,g])}
 S.money+=net;const lines=[];
 if(satir.length){satir.sort((p,q)=>Math.abs(q[1])-Math.abs(p[1]));lines.push(...satir.slice(0,4).map(([a,g])=>`${a}: ${g>0?"+":""}${tl(g)}`));if(satir.length>4)lines.push(`ve ${satir.length-4} yatırım daha`);lines.push(`Toplam: ${net>0?"+":""}${tl(net)}`)}
 let baslik=lines.length?"Yatırımların sonucu":null;
 if(S.kriz>0){S.kriz--;if(!S.kriz)S.news="Kriz bitti."}
 else if(S.krizGeliyor){S.krizGeliyor=false;if(Math.random()<.7){S.kriz=2;baslik="EKONOMİK KRİZ!";lines.push("2 hafta boyunca kazançlar çöküyor.","Kira, maaş ve taksit aynen sürüyor.");S.news="Kriz var: kazançlar düştü."}else{lines.push("Beklenen kriz gelmedi.");baslik??="Piyasa rahatladı"}}
 else if(S.day>=6&&binaDegeri()>2000000&&Math.random()<.08){S.krizGeliyor=true;baslik="Ekonomistler uyarıyor";lines.push("Haftaya kriz çıkabilir (%70).","Nakit tut ya da riskli yatırımı sat.")}
 if(baslik)S.rapor={t:baslik,lines};return net}
function raporKart(){const q=S.rapor;S.rapor=null;card={t:q.t,lines:q.lines,btns:[{t:"Tamam",fn:()=>{}}]};beep(q.t.startsWith("EKO")?120:520,.4)}
function sehirKontrol(){const id=Object.keys(SEHIRLER).find(id=>!sehirAcik(id)&&(SEHIRLER[id].ac?SEHIRLER[id].ac():sermaye()>=SEHIRLER[id].sart));if(!id)return false;(S.sehirAcik??={})[id]=true;save();beep(990,.5);
 card={t:`${SEHIRLER[id].ad} açıldı!`,lines:["Yeni şehir, büyük para.","Ama yatırımlar zarar da edebilir."],btns:[{t:"Git bak",fn:()=>bolgeGit(sehirMerkez(id))},{t:"Sonra",fn:()=>{}}]};return true}
const HBTN={a:290,b:128,w:62,h:30},MBTN={a:290,b:164,w:62,h:28},ROTB={a:290,b:196,w:62,h:28};
const sehirMerkez=id=>{const a=SEHIRLER[id].alan;return[(a[0]+a[1])/2,(a[2]+a[3])/2]};
const bolgeAl=(gx,gy)=>Object.keys(SEHIRLER).find(id=>{const a=SEHIRLER[id].alan;return gx>=a[0]&&gx<=a[1]&&gy>=a[2]&&gy<=a[3]});
function kamSinir(){const p=(180-cam.x)/42,q=(320-cam.y)/21,w=dun((p+q)/2,(q-p)/2),u=w[0]-w[1],sm=w[0]+w[1],u2=clamp(u,-38.6,24.5),s2=clamp(sm,-32.4,31);if(u2!==u||s2!==sm){const o=odak((u2+s2)/2,(s2-u2)/2);cam.x=o[0];cam.y=o[1]}}
function bolgeGit(m){const[x_,y_]=odak(...m);cam={x:x_,y:y_};kamSinir()}
function haritaKart(){const git=(t,acik,m)=>({t,sub:acik?"Oraya git":"Kilitli · yerini gör",c:acik?"#24705a":"#4b5563",fn:()=>bolgeGit(m)});
 card={t:"Bölgeler",iki:true,lines:["Hepsi aynı haritada. Sürükleyerek de gidersin."],btns:[git("Merkez",true,[2,3]),
  git("Batı Semti",semtAcik("bati"),[-4,2]),git("Güney Mah.",semtAcik("guney"),[2.5,10.5]),git("Sanayi Böl.",semtAcik("kuzey"),[3,-3]),
  ...SEMTLER.filter(m=>m.yeni).map(m=>git(m.ad,semtAcik(m.id),m.merkez)),
  ...Object.entries(SEHIRLER).map(([id,H])=>git(H.ad.replace(" Sanayi",""),sehirAcik(id),sehirMerkez(id))),close]}}
function dunyaBina(id,t){const T=SEHIRLER[id].tur[t],w=62,z=T.z;return sprite(["dunya",id,t].join(),w+80,z+w+60,w/2+40,z+w/2+30,()=>{const r=tohum(91+t*7+id.length);
 golge(w,z);govde(w,z,T.c);pencereler(w,z,r,id==="antalya"?6:14);duzCati(w,z,T.c,r);
 if(id==="antalya"){el(-30,14,13,6,"#4fb3d0");cizgi(32,14,30,-14,"#6b4a2a",3);for(const[u,v]of[[-12,-2],[12,-3],[-8,6],[9,7],[0,-9]])el(30+u*.8,-16+v,9,3.5,"#3f7a44")}
 if(id==="kocaeli"){for(let i=0;i<t+1;i++){box(-20+i*14,-z-2,7,4,20+t*5,"#8d5b45");el(-20+i*14,-z-28-t*5,6,4,"#ffffff66");el(-17+i*14,-z-36-t*5,8,5,"#ffffff44")}}
 if(id==="istanbul"){cizgi(0,-z,0,-z-22,"#c9d4dc",2);el(0,-z-23,2.5,2.5,"#e8554a");for(let i=1;i<4;i++)cizgi(-w/2,-z*i/4,0,w/4-z*i/4,"#bfe6f5aa",1)}})}
function parselKart(id,n){const H=SEHIRLER[id],v=S.sehir?.[id]?.[n];
 if(v==null){card={t:`${H.ad} · boş arsa`,lines:["Her hafta sonunda kazandırır ya da batırır."],btns:[...H.tur.map((T,i)=>({t:`${T.ad} · ${tl(T.f)}`,sub:`İyi hafta +${tl(T.iyi[1])} · kötü hafta -${tl(T.kotu[1])} (%${Math.round(T.kotu[0]*100)})`,ok:S.money>=T.f,fn:()=>{S.money-=T.f;((S.sehir??={})[id]??={})[n]=i;beep(880,.2)}})),...krediDugme(H.tur[0].f),close]};return}
 const T0=H.tur[v],L=S.sehirLv?.[id]?.[n]||1,m=1+.7*(L-1),T={iyi:[T0.iyi[0],Math.round(T0.iyi[1]*m)],orta:Math.round(T0.orta*m),kotu:[T0.kotu[0],Math.round(T0.kotu[1]*(1+.4*(L-1)))]},iade=Math.round(T0.f*.6*L),up=Math.round(T0.f*.7*L);
 card={t:`${T0.ad}${L>1?" · "+L+". seviye":""}`,lines:[`İyi hafta (%${Math.round(T.iyi[0]*100)}): +${tl(T.iyi[1])}`,`Sıradan hafta: +${tl(T.orta)}`,`Kötü hafta (%${Math.round(T.kotu[0]*100)}): -${tl(T.kotu[1])}`,"Krizde kötü hafta ihtimali artar."],btns:[...(L<5?[{c:"#8a6427",t:`Geliştir: seviye ${L+1} · ${tl(up)}`,sub:need(up)||"Kazanç da risk de artar",ok:S.money>=up,fn:()=>{S.money-=up;((S.sehirLv??={})[id]??={})[n]=L+1;beep(700,.15);parselKart(id,n);return"yeni-kart"}}]:[]),{c:"#a23b32",t:`Sat · +${tl(iade)}`,sub:"Aldığından ucuza gider",fn:()=>{S.money+=iade;delete S.sehir[id][n];if(S.sehirLv?.[id])delete S.sehirLv[id][n]}},close]}}
const sehirKilit=id=>{const H=SEHIRLER[id];return{ad:H.ad,kisa:H.ac?"Liman Sv 4":tl(H.sart),sart:()=>H.sartYazi||`Sermayen ${tl(H.sart)} olunca açılır.`,durum:()=>H.ac?`Liman seviyen ${S.port?.lv||0}.`:`Sermayen şu an ${tl(sermaye())}.`,ek:"Büyük yatırımlar: kazandırır da batırır da."}};
/* boş araziler ve yıkılan evlerin yeri: satın alınınca tapulu arsa olur */
const ARAZI=250000,YIKIM=50000;let DOLU=new Set();
function rezervKart(r){const gx=r.g[0],gy=r.g[1],f=araziBedel(gx,gy)*2;card={t:"Ayrılmış arsa",lines:[`Buraya ${r.semt?"bölge açılınca":"hafta "+r.gun+"'de"} bir rakip şirket yerleşecek.`,"Şimdi sen alırsan rakip yerleşemez, arsa senin olur."],btns:[{c:"#8a6427",t:`Arsayı şimdi al · ${tl(f)}`,sub:need(f)||"Tapulu arsan olur",ok:S.money>=f,fn:()=>{S.money-=f;const k=araziAl(gx,gy,f);S.news="Ayrılmış arsayı kaptın.";beep(660,.2);arsaKart(k);return"yeni-kart"}},close]}}
const ozelMi=k=>!!S.ozel?.[k];
const araziBedel=(gx,gy)=>{const ky=kiyiXY(gx,gy);return Math.round(ARAZI*(1+Object.keys(S.ozel||{}).length/6)*(ky?3*(1+.1*(S.sahilRakip||0)):1)/10000)*10000};
function araziAl(gx,gy,b){const k="Z"+gx+"_"+gy;(S.ozel??={})[k]=[gx,gy];(S.araziBdl??={})[k]=b||ARAZI;ARSALAR[k]=[gx,gy];return k}
const araziDeger=()=>Object.keys(S.ozel||{}).filter(k=>!S.plots[k]).reduce((t,k)=>t+(S.araziBdl?.[k]||ARAZI)*.6,0);
function araziKart(gx,gy){const B=araziBedel(gx,gy),ky=kiyiXY(gx,gy);card={t:ky?"Sahil arsası":"Boş arazi",lines:ky?["Deniz kenarı: bar, restoran, kulüp, otel ve liman kurulur.","En fazla 3 kat çıkılır. Sezon: "+sezonAd()+".",`Sahilde ${S.sahilRakip||0} rakip tesis var, fiyat bu yüzden yüksek.`]:["Satın alırsan tapulu arsan olur.",`Arsa fiyatı şehir büyüdükçe artar (${Object.keys(S.ozel||{}).length} arsan var).`],btns:[{c:"#8a6427",t:`Araziyi satın al · ${tl(B)}`,sub:need(B)||"Tapu senin olur",ok:S.money>=B,fn:()=>{S.money-=B;const k=araziAl(gx,gy,B);beep(880,.2);arsaKart(k);return"yeni-kart"}},...krediDugme(B),close]}}
function evYik(gx,gy,bedel){S.money-=bedel;delete S.evler[gx+","+gy];const k=araziAl(gx,gy);beep(180,.4);S.news="Ev yıkıldı, arsa senin.";arsaKart(k)}
const yikDugme=(o,bedel,t)=>({c:"#8a6427",t:`${t} · ${tl(bedel)}`,sub:need(bedel)||"Yerine yeni bina yaparsın",ok:S.money>=bedel,fn:()=>{card={t:"Emin misin?",lines:["Ev yıkılacak, geri gelmez.",`Kasadan ${tl(bedel)} çıkar.`],btns:[{t:"Vazgeç",fn:()=>{}},{c:"#a23b32",t:"Evet, yık",fn:()=>{evYik(o.gx,o.gy,bedel);return"yeni-kart"}}]};return"yeni-kart"}});
/* dokunulan karo boşsa koordinatını verir */
function bosKaro(p){const d=(p.x-cam.x)/(TW/2),t_=(p.y-cam.y)/(TH/2),q_=dun(Math.round((t_+d)/2),Math.round((t_-d)/2)),gx=q_[0],gy=q_[1];
 return gx<-16||gx>7||gy<-15||gy>22||road(gx,gy)||sea(gx,gy)||bolgeAl(gx,gy)||DOLU.has(gx+","+gy)?null:[gx,gy]}
function kilitKart(m){const d=m.durum?m.durum():m.yeni?(m.id==="tepe"?`Şu an ${isletme().length} binan var.`:`Sermayen şu an ${tl(sermaye())}.`):null;
 card={t:`${m.ad} · KİLİTLİ`,lines:["Buraya henüz bina yapılamaz.",m.sart(),...(d?[d]:[]),m.ek||(m.yeni?"Açılınca 8 yeni arsa gelir.":"Açılınca 8 arsa ve yeni rakip gelir.")],btns:[close]};beep(200,.1)}
const oncelik=o=>o.id==="ev"?0:o.id==="yapi"||o.id==="yapiyeri"?1:2;
function bolgeTabelalari(){const L=[];const ekle=(ad,m,c)=>{const{a,b}=iso(...m);L.push({s:998,d:()=>{if(a>-60&&a<420&&b>90&&b<600)sign(ad.toLocaleUpperCase("tr-TR"),a,b-48,c,"#fff")}})};
 for(const m of SEMTLER)if(m.yeni&&semtAcik(m.id))ekle(m.ad,[m.merkez[0]-1.5,m.merkez[1]-2.5],"#35628cdd");
 for(const id in SEHIRLER)if(sehirAcik(id))ekle(SEHIRLER[id].ad,[SEHIRLER[id].alan[0],SEHIRLER[id].alan[2]],"#6a4a8add");return L}
/* risk durumu: yanlış hamleler birikir; yüksek riskte banka faizi artar */
const gunlukZorunlu=()=>maaslar()+rent()+bakim()+Object.values(S.plots||{}).reduce((t,p)=>t+kiraOf(p),0)+(S.kredi||[]).reduce((t,k)=>t+k.taksit,0);
function risk(){let puan=0;const neden=[],z=Math.max(1,gunlukZorunlu()),ek=(n,m)=>{puan+=n;neden.push(m)};
 if(S.money<0)ek(4,"Kasa ekside.");else if(S.money<z*2&&benimSayi()>0)ek(S.kredi?.length?3:2,"Nakit 2 haftalık gideri karşılamıyor.");
 const tm=Math.max(1,teminat()),kb=krediBorc();if(kb>tm*.5)ek(3,"Kredi borcun çok yüksek.");else if(kb>tm*.3)ek(2,"Kredi borcun birikiyor.");
 const se=Math.max(1,sermaye()),yd=yatirimDeger();if(yd>se*.6)ek(3,"Paranın çoğu riskli yatırımda.");else if(yd>se*.35)ek(2,"Riskli yatırımın payı yüksek.");
 if((S.kredi||[]).some(k=>k.kacan))ek(3,"Ödenmemiş taksit var.");
 return{neden,d:puan>=4?2:puan>=2?1:0}}
const faizOran=v=>VADE[v]*(risk().d===2?1.5:1)*(S.crew?.cfo?.75:1);
const RBTN={a:8,b:128,w:96,h:30};
function riskKart(){const q=risk();card={t:q.d===2?"Risk: YÜKSEK":"Risk: ORTA",lines:[...q.neden,q.d===2?"Banka faizi %50 daha pahalı.":"Dikkat etmezsen yükselir.","Nakit tut, borcu kapat ya da mal sat."],btns:[close]}}
/* merkez haritanın büyük yapıları: ilerledikçe sırayla açılır, her biri bir kez kurulur */
const YAPILAR=[
 {id:"pazar",ad:"Pazar Yeri",g:[0,4],bina:3,f:60000,gelir:6000},
 {id:"benzin",ad:"Akaryakıt İstasyonu",g:[6,4],bina:6,f:400000,gelir:30000},
 {id:"hastane",ad:"Özel Hastane",g:[0,1],sermaye:3000000,f:2000000,gelir:120000},
{id:"merkez",ad:"Holding Merkezi",g:[-6.5,5.5],bina:7,sermaye:5000000,f:4000000,gelir:150000},
 {id:"stadyum",ad:"Stadyum",g:[-1.5,6.5],kare:[[-2,6],[-1,6],[-2,7],[-1,7]],sermaye:10000000,f:8000000,gelir:420000},
 {id:"havalimani",ad:"Havalimanı",g:[-5.5,.5],kare:[[-6,0],[-5,0],[-6,1],[-5,1]],sermaye:40000000,f:30000000,gelir:1500000}];
const yapiAcik=m=>!!S.yapiAcik?.[m.id],yapiVar=m=>!!S.yapi?.[m.id];
const yapiGeliri=()=>YAPILAR.reduce((t,m)=>t+(yapiVar(m)?m.gelir+(m.id==="merkez"?100000*((S.merkezLv||1)-1):0)+(m.id==="stadyum"?150000*((S.stadLv||1)-1):0):0),0);
const yapiDeger=()=>YAPILAR.reduce((t,m)=>t+(yapiVar(m)?m.f*.6:0),0);
const sartSaglandi=m=>(m.bina?benimSayi()>=m.bina:true)&&(m.sermaye?sermaye()>=m.sermaye:true);
const sartDurum=m=>m.bina&&m.sermaye?`${Math.min(benimSayi(),m.bina)}/${m.bina} bina · %${Math.max(0,Math.min(99,Math.floor(sermaye()/m.sermaye*100)))}`:m.bina?`${Math.min(benimSayi(),m.bina)}/${m.bina} bina`:`%${Math.max(0,Math.min(99,Math.floor(sermaye()/m.sermaye*100)))}`;
const sartYazi=m=>m.bina&&m.sermaye?`${m.bina} bina ve ${tl(m.sermaye)} sermaye olunca açılır. Şu an ${benimSayi()} bina.`:m.bina?`${m.bina} binan olunca açılır. Şu an ${benimSayi()}.`:`Sermayen ${tl(m.sermaye)} olunca açılır.`;
function yapiGoster(m){bolgeGit(m.g)}
function yapiKontrol(){const m=YAPILAR.find(m=>!yapiAcik(m)&&sartSaglandi(m));if(!m)return false;(S.yapiAcik??={})[m.id]=true;save();beep(880,.3);
 card={t:`${m.ad} açıldı!`,lines:[`Kurulumu ${tl(m.f)}.`,`Her hafta ${tl(m.gelir)} kazandırır.`],btns:[{t:"Göster",fn:()=>yapiGoster(m)},{t:"Sonra",fn:()=>{}}]};return true}
function merkezYeri(){const b=bosArsa();if(b.length){b.sort((p,q)=>Math.hypot(ARSALAR[p][0]-2,ARSALAR[p][1]-2)-Math.hypot(ARSALAR[q][0]-2,ARSALAR[q][1]-2));return{k:b[0],g:ARSALAR[b[0]].slice()}}
 for(let r=1;r<=14;r++)for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const gx=2+dx,gy=2+dy;if(gx<-16||gx>7||gy<-15||gy>22||road(gx,gy)||sea(gx,gy)||bolgeAl(gx,gy)||DOLU.has(gx+","+gy))continue;return{k:null,g:[gx,gy]}}
 return null}
function merkezKurKart(){const m=YAPILAR.find(q=>q.id==="merkez"),y=merkezYeri();
 if(!y){card={t:m.ad,lines:["Yakında boş yer bulamadım.","Bir binanı yıkıp yerini açabilirsin."],btns:[close]};return}
 const f=m.f+(y.k?0:ARAZI);
 card={t:m.ad,lines:["Dev kule için uygun yer buldum.",y.k?"Boş bir arsan var, tapu hazır.":`Boş arazi alınır: ${tl(ARAZI)} + kule ${tl(m.f)}.`,"İstersen önce yeri gör."],btns:[{c:"#2b6f9c",t:`Buraya kur · ${tl(f)}`,sub:need(f)||"Dev kule yükselir",ok:S.money>=f,fn:()=>{S.money-=m.f;let k=y.k;if(!k){S.money-=ARAZI;k=araziAl(y.g[0],y.g[1])}(S.yapi??={}).merkez=true;S.merkezG=ARSALAR[k].slice();bolgeGit(S.merkezG);S.news="Holding Merkezi yükseliyor!";beep(990,.4)}},{t:"Yeri göster",fn:()=>{bolgeGit(y.g);S.news="Kulenin kurulacağı yer"}},close]}}
const merkezDugme=k=>{const m=YAPILAR.find(q=>q.id==="merkez");return{c:"#2b6f9c",t:`Holding Merkezi kur · ${tl(m.f)}`,sub:need(m.f)||"Dev kule burada yükselir",ok:S.money>=m.f,fn:()=>{S.money-=m.f;(S.yapi??={}).merkez=true;S.merkezG=ARSALAR[k].slice();S.news="Holding Merkezi yükseliyor!";beep(990,.4)}}};
function yapiKart(m){if(m.id==="merkez"&&yapiAcik(m)&&!yapiVar(m)){merkezKurKart();return}
 if(yapiVar(m)&&m.id==="merkez"){const L=S.merkezLv||1,c=[0,3000000,8000000][L];card={t:`${S.name} Holding · merkez`,lines:[`Her hafta ${tl(m.gelir+100000*(L-1))} kazandırıyor.`,L<3?["Meydan ve çeşme yapılabilir.","Park, heliport ve anıt yapılabilir."][L-1]:"Merkez tamamlandı."],btns:[...(L<3?[{c:"#8a6427",t:`${["Meydanı yap","Çevreyi tamamla"][L-1]} · ${tl(c)}`,sub:need(c)||"Gelir artar, merkez güzelleşir",ok:S.money>=c,fn:()=>{S.money-=c;S.merkezLv=L+1;S.news="Holding merkezi güzelleşti!";beep(990,.3)}}]:[]),close]};return}
 if(yapiVar(m)&&m.id==="stadyum"){stadKart();return}
 if(yapiVar(m)){card={t:m.ad,lines:[`Her hafta ${tl(m.gelir)} kazandırıyor.`],btns:[close]};return}
 if(!yapiAcik(m)){card={t:`${m.ad} · kilitli`,lines:[sartYazi(m),`Açılınca: ${tl(m.f)}, haftalık ${tl(m.gelir)}.`],btns:[close]};return}
 card={t:m.ad,lines:["Tek seferlik büyük yatırım.",`Her hafta ${tl(m.gelir)} kazandırır.`],btns:[{c:"#8a6427",t:`Kur · ${tl(m.f)}`,sub:need(m.f)||"Tapu senin",ok:S.money>=m.f,fn:()=>{S.money-=m.f;(S.yapi??={})[m.id]=true;S.news=`${m.ad} hizmete girdi!`;beep(990,.3)}},...krediDugme(m.f),close]}}

/* ---------- stadyum, şehir takımı, maç günü ---------- */
const STAD=[{k:8000,f:0},{k:15000,f:6000000},{k:28000,f:15000000},{k:45000,f:40000000},{k:70000,f:90000000}];
const stadLv=()=>S.stadLv||1,stadKap=()=>STAD[stadLv()-1].k;
const takim=()=>S.takim??={ad:`${S.sehirAd||S.name||"Şehir"} Spor`,guc:20,o:0,g:0,b:0,son:null};
const STADM=YAPILAR.find(q=>q.id==="stadyum"),CEVRE={kafe:60000,pastane:50000,kasap:40000,giyim:70000,firin:30000,manav:30000};
function stadCevre(){let n=0,b=0;const g=STADM.g;for(const k in S.plots||{}){const p=S.plots[k],A=ARSALAR[k];if(!A||!CEVRE[p.t])continue;if(Math.hypot(A[0]-g[0],A[1]-g[1])<=4){n++;b+=CEVRE[p.t]*(p.lv||1)}}return{n,b:Math.round(b*Math.sqrt(stadKap()/8000))}}
const biletFiyat=()=>120+takim().guc*3;
/* sponsorluk: forma ve stadyum adı, 30 haftalık sözleşme */
const SPON_FIRMA=["Anadolu Marketler","Ege Toptancılık","Mavi Koy Turizm","Marina Holding","Karadeniz Gıda","Trakya Zinciri","Sanayi Gross"];
const SPON_TUR={forma:{ad:"Forma sponsoru",taban:25000},stad:{ad:"Stadyum adı sponsoru",taban:50000}};
const sponGelir=(tur,firma)=>Math.round(SPON_TUR[tur].taban*(1+takim().guc/50)*(tur==="stad"?stadLv():1)*(firma===BOSS?1.3:1)*ligCarpan()*(S.crew?.pr?1.2:1)/1000)*1000;
const sponsorGunluk=()=>Object.values(S.sponsor||{}).reduce((t,c)=>t+c.gelir,0);
function sponsorGun(){const sp=S.sponsor??={};const g=sponsorGunluk();if(g){S.money+=g;defterYaz("Sponsor geliri",g)}
 for(const k of["forma","stad"]){const c=sp[k];if(!c)continue;
  if(S.day>=c.bit){delete sp[k];gazeteGoster(`${c.firma} sponsorluğu bitirdi`,`${SPON_TUR[k].ad} sözleşmesi doldu. Haftalık ${tl(c.gelir)} gelir kesildi, yeni teklif bekleniyor.`,null,c.firma);continue}
  if(c.firma!==BOSS&&S.bossAktif&&Math.random()<.04){delete sp[k];gazeteGoster(`${BOSS} sponsorunu kaptı`,`${c.firma}, ${BOSS}'in teklifini kabul etti. ${SPON_TUR[k].ad} gelirin (${tl(c.gelir)}/gün) kesildi.`,null,BOSS);continue}
  if(takim().guc<30&&Math.random()<.05){delete sp[k];gazeteGoster(`${c.firma} takımdan çekildi`,`Başarısız sezon sponsoru kaçırdı. Haftalık ${tl(c.gelir)} gelir gitti, takıma yatırım yapma zamanı.`,null,c.firma);continue}}
 if(!yapiVar(STADM)||S.day<5||Math.random()>.2)return;const bos=["forma","stad"].filter(k=>!sp[k]);if(!bos.length)return;
 const k=bos[rnd(bos.length)],havuz=S.bossAktif&&Math.random()<.4?[BOSS]:SPON_FIRMA,firma=havuz[rnd(havuz.length)],gelir=sponGelir(k,firma);
 gazeteGoster(`${firma} ${k==="forma"?"forma sponsorluğu":"stadyum adı"} için teklif yaptı`,`${firma}, ${takim().ad} ile 12 haftalık anlaşma istiyor: haftalık ${tl(gelir)}.${k==="stad"?` Stadyumun adı "${firma} Arena" olacak.`:" Logosu formada yer alacak."}${firma===BOSS?" Rakip yarışta olduğun şirkete reklam vermiş olursun.":""}`,[{c:"#8a6427",t:`Kabul · haftalık ${tl(gelir)}`,sub:"12 hafta sözleşme",fn:()=>{sp[k]={firma,gelir,bit:S.day+12};S.news=`${firma} ile sponsorluk imzalandı`;beep(880,.2)}},{t:"Reddet",fn:()=>{}}],firma)}
/* lig: 10 takım, 18 haftalık sezon, puan tablosu, şampiyonluk ödülü */
const LIG_AD=["Demir Spor","Sanayi Gross FK","Marina Spor","Anadolu Gücü","Ege Gençlik","Mavi Koy SK","Trakya Spor","Karadeniz Spor","Lale Belediyespor"],LIG_GUC=[68,55,50,48,44,40,36,33,30],LIG_HAFTA=18;
function ligAl(){if(!S.lig)S.lig={sezon:1,hafta:0,t:[{ad:"",guc:0},...LIG_AD.map((a,i)=>({ad:a,guc:LIG_GUC[i]+rnd(7)-3}))].map(q=>({...q,o:0,g:0,b:0,m:0,p:0,av:0}))};const L=S.lig;L.t[0].ad=takim().ad;L.t[0].guc=takim().guc;return L}
function ligEs(h){const ids=[...Array(10).keys()],rest=ids.slice(1),r=h%9,rot=rest.slice(r).concat(rest.slice(0,r)),l=[0,...rot],P=[];for(let i=0;i<5;i++)P.push([l[i],l[9-i]]);return P}
const ligRakip=()=>{const L=ligAl(),P=ligEs(L.hafta).find(q=>q.includes(0));return L.t[P[0]===0?P[1]:P[0]]};
const ligSirali=()=>{const L=ligAl();return L.t.map((q,i)=>({...q,i})).sort((a,b)=>b.p-a.p||b.av-a.av||b.g-a.g||a.i-b.i)};
const ligSira=()=>ligSirali().findIndex(q=>q.i===0)+1,ligCarpan=()=>{const s=ligSira();return s<=3?1.25:s<=5?1.1:1};
function ligYaz(A,B,ga,gb){A.o++;B.o++;A.av+=ga-gb;B.av+=gb-ga;if(ga>gb){A.g++;A.p+=3;B.m++}else if(ga<gb){B.g++;B.p+=3;A.m++}else{A.b++;B.b++;A.p++;B.p++}}
function ligIsle(opp,son,a,b){const L=ligAl();ligYaz(L.t[0],opp,a,b);
 for(const[x1,y1]of ligEs(L.hafta)){if(x1===0||y1===0)continue;const A=L.t[x1],B=L.t[y1],pa=clamp(.42+(A.guc-B.guc)/140,.1,.8),r=Math.random(),g1=()=>rnd(4),g2=()=>rnd(3);let ga,gb;if(r<pa){gb=g2();ga=gb+1+rnd(2)}else if(r<pa+.22){ga=gb=rnd(3)}else{ga=g2();gb=ga+1+rnd(2)}ligYaz(A,B,ga,gb)}
 L.hafta++;if(L.hafta>=LIG_HAFTA)ligSezonBitir()}
function ligSezonBitir(){const L=ligAl(),pos=ligSira(),pr=[25e6,12e6,6e6,2e6,2e6][pos-1]||0,T=takim(),pu=L.t[0].p;
 if(pr){S.money+=pr;defterYaz("Lig ödülü",pr)}L.son={sezon:L.sezon,pos,pu};
 gazeteGoster(pos===1?`${T.ad} ŞAMPİYON!`:`${T.ad} sezonu ${pos}. sırada bitirdi`,`${L.sezon}. sezon bitti: ${pu} puan.${pr?` Lig ödülü ${tl(pr)} kasana girdi.`:" Ödül yok, ilk 5'e girmek lazım."} Yeni sezon başlıyor.`,null,"Lig");
 L.sezon++;L.hafta=0;if(pos===1)S.sampiyon=(S.sampiyon||0)+1;L.t.forEach((q,i)=>{q.o=q.g=q.b=q.m=q.p=q.av=0;if(i)q.guc=clamp(q.guc+rnd(7)-3+(i===1&&S.bossAktif?2:0),20,85)})}
function ligKart(){const L=ligAl(),R=ligSirali(),nx=ligRakip();card={t:`Lig · ${L.sezon}. sezon · hafta ${L.hafta}/${LIG_HAFTA}`,lines:[...R.map((q,k)=>`${q.i===0?"▶ ":""}${k+1}. ${q.ad}   O${q.o} G${q.g} B${q.b} M${q.m}  Av${q.av>0?"+":""}${q.av}  ${q.p}P`),`Sıradaki maç: ${nx.ad} (güç ${nx.guc})`],btns:[{t:"Stadyum",fn:()=>{stadKart();return"yeni-kart"}},close]}}
function macOyna(gun){if(!yapiVar(STADM))return;const T=takim(),opp=ligRakip(),p=clamp(.42+(T.guc-opp.guc)/120,.08,.85),r=Math.random(),son=r<p?"G":r<p+.22?"B":"M";
 const a=son==="G"?1+Math.floor(Math.random()*3)+(Math.random()<.2?1:0):son==="B"?Math.floor(Math.random()*3):Math.floor(Math.random()*2),b=son==="G"?Math.floor(Math.random()*a):son==="B"?a:a+1+Math.floor(Math.random()*2);
 const dol=Math.max(.4,Math.min(1,.45+T.guc/200+(T.son==="G"?.1:T.son==="M"?-.05:0)+(ligSira()<=3?.06:ligSira()>=8?-.05:0))),seyirci=Math.round(stadKap()*dol),bilet=seyirci*biletFiyat(),C=stadCevre(),cevre=Math.round(C.b*dol),topl=bilet+cevre;
 S.money+=topl;defterYaz("Maç günü geliri",topl);T.o++;if(son==="G")T.g++;else if(son==="B")T.b++;T.son=son;T.para=(T.para||0)+topl;
 const sk=`${T.ad} ${a} - ${b} ${opp.ad}`;ligIsle(opp,son,a,b);
 S.macRapor={t:"MAÇ GÜNÜ",lines:[sk,son==="G"?"Şehir sevinçten çıldırdı!":son==="B"?"Beraberlik, taraftar kararsız.":"Yenildik, ama taraftar yanımızda.",`Seyirci: ${seyirci.toLocaleString("tr-TR")} kişi · Lig: ${ligSira()}. sıra`,`Bilet geliri: ${tl(bilet)}`,C.n?`Çevre kafe ve dükkânlar (${C.n}): ${tl(cevre)}`:"Çevrene kafe, pastane kurarsan maç günü daha çok kazanırsın."]};
 MCbek={ad:T.ad,opp:opp.ad,a,b,son,seyirci,sira:ligSira()};
 S.news=`Maç günü: ${a}-${b} · +${tl(topl)}`}
function stadKart(){const T=takim(),L=stadLv(),C=stadCevre(),nx=STAD[L];
 const sf=S.sponsor?.forma,ss=S.sponsor?.stad;card={t:ss?`${ss.firma} Arena`:`${T.ad} · Stadyum`,iki:true,lines:[`Seviye ${L}/5 · ${stadKap().toLocaleString("tr-TR")} kişilik`,`Lig ${ligSira()}. sıra · Güç ${T.guc}/100 · ${T.o} maç: ${T.g} G ${T.b} B ${T.o-T.g-T.b} M`,`Çevrede ${C.n} kafe/dükkân · maç başı +${tl(C.b)}`,"Her hafta bir maç oynanır.",sf?`Forma: ${sf.firma} · +${tl(sf.gelir)}/hafta · ${Math.max(0,sf.bit-S.day)} hafta`:"Forma sponsoru yok (teklif bekleniyor)",ss?`Stadyum adı: ${ss.firma} · +${tl(ss.gelir)}/hafta · ${Math.max(0,ss.bit-S.day)} hafta`:"Stadyum adı sponsoru yok"],
 btns:[...(nx?[{c:"#8a6427",t:`Stadyumu genişlet · ${tl(nx.f)}`,sub:need(nx.f)||`${nx.k.toLocaleString("tr-TR")} kişilik, haftalık gelir artar`,ok:S.money>=nx.f,fn:()=>{S.money-=nx.f;S.stadLv=L+1;S.news="Stadyum genişledi!";beep(990,.3);stadKart();return"yeni-kart"}}]:[]),
  ...(T.guc<100?(()=>{const c=500000+T.guc*50000;return[{c:"#2b6f9c",t:`Takıma yatırım · ${tl(c)}`,sub:need(c)||"Güç +5, maçı kazanma şansı artar",ok:S.money>=c,fn:()=>{S.money-=c;T.guc=Math.min(100,T.guc+5);S.news="Takıma yeni transferler geldi!";beep(880,.3);stadKart();return"yeni-kart"}}]})():[]),
  {c:"#2b6f9c",t:"Lig tablosu",sub:`${ligSira()}. sıra · ${ligAl().sezon}. sezon`,fn:()=>{ligKart();return"yeni-kart"}},
  {t:"Takım adını değiştir",fn:()=>{adSor("Takımın adı ne?",T.ad,v=>{if(v)T.ad=v;save();stadKart()});return"yeni-kart"}},close]}}
const SBTN={a:110,b:128,w:174,h:30};const ISIM={a:96,b:8,w:144,h:28};
const siradaki=()=>YAPILAR.find(m=>!yapiVar(m));
function ucak(a,b,k){el(a+4,b+22*k,24*k,6*k,"#0c120e40");poly([[a-30*k,b+4*k],[a+26*k,b-10*k],[a+32*k,b-6*k],[a-24*k,b+10*k]],"#eef1f4");poly([[a-4*k,b-2*k],[a-20*k,b-18*k],[a-12*k,b-19*k],[a+10*k,b-6*k]],"#c9d2da");poly([[a-4*k,b+3*k],[a+4*k,b+22*k],[a+12*k,b+20*k],[a+10*k,b-1*k]],"#dfe4e9");poly([[a-28*k,b+4*k],[a-33*k,b-10*k],[a-26*k,b-9*k],[a-20*k,b+2*k]],"#c0392b")}
function yapiSprite(m){const MK=m.id==="merkez";return sprite("yapi"+m.id+(MK?S.merkezLv||1:m.id==="stadyum"?"L"+(S.stadLv||1):""),MK?380:260,MK?560:210,MK?190:130,MK?490:140,()=>{const r=tohum(517);
 if(m.id==="pazar"){diamond(0,0,78,40,"#b7ad98");for(const[u,v,c]of[[-18,-6,"#b3413a"],[4,-16,"#3f6b4a"],[-2,4,"#35628c"],[20,-4,"#c9992f"]]){box(u,v,18,9,8,"#8a6a4a","#a98a63");poly([[u-13,v-14],[u,v-21],[u+13,v-14],[u,v-8]],c);poly([[u-7,v-17],[u,v-21],[u+7,v-17],[u,v-13]],"#e8e2d6");cizgi(u-11,v-13,u-11,v-3,"#3a4046",1);cizgi(u+11,v-13,u+11,v-3,"#3a4046",1)}}
 else if(m.id==="benzin"){diamond(0,0,80,41,"#8b8a86");box(-18,-8,22,11,20,"#d9d5cb","#eceae4");for(const u of[2,20]){box(u,8-u*.2,6,3,13,"#c0392b")}for(const[u,v]of[[-4,6],[30,2]])cizgi(u,v,u,v-28,"#c9d4dc",2.5);poly([[-12,-22],[14,-36],[40,-24],[14,-10]],"#c0392b");poly([[-12,-22],[14,-10],[14,-5],[-12,-17]],"#8f2b22");poly([[14,-10],[40,-24],[40,-19],[14,-5]],"#e0574a")}
 else if(m.id==="merkez"){const L=S.merkezLv||1;diamond(0,0,168,84,"#c4bdad");diamond(0,0,150,75,"#d9d3c4");
  if(L>=2){el(52,16,17,8,"#6fa6c4");el(52,14,12,5,"#a9d3ea");cizgi(52,14,52,-2,"#eaf6fb",1.4);cizgi(49,-2,55,-2,"#eaf6fb",1)}
  for(const[u,v]of(L>=2?[[-70,-2],[70,-6],[-48,30],[60,32],[-72,20],[26,38]]:[[-70,-2],[70,-6]])){cizgi(u,v,u,v-9,"#4a3628",2.4);el(u,v-14,8,7,"#3f7d4a");el(u-2,v-16,5,4,"#58a062")}
  if(L>=3){x.save();x.translate(-58,14);golge(30,70);govde(30,70,"#b9c5ce");pencereler(30,70,r,14);duzCati(30,70,"#8fa0ad",r);x.restore();cizgi(70,20,70,-34,"#dde3e8",2);poly([[70,-34],[92,-27],[70,-20]],"#c0392b")}
  golge(96,40);govde(96,40,"#b9c3cc");pencereler(96,40,r,14);duzCati(96,40,"#a0adb8",r);
  x.save();x.translate(0,-40);govde(66,230,"#9fb4c4");pencereler(66,230,r,14);duzCati(66,230,"#8aa0b2",r);x.restore();
  x.save();x.translate(0,-270);govde(46,70,"#8aa3b6");pencereler(46,70,r,14);duzCati(46,70,"#7a93a6",r);x.restore();
  x.save();x.translate(0,-340);govde(26,26,"#6d8599");duzCati(26,26,"#5f7487",r);x.restore();
  if(L>=3){el(0,-370,14,7,"#3a4046");rr(-3,-374,6,3,"#e8c84a",0)}
  cizgi(0,-366,0,-428,"#9aa4ac",2.4);el(0,-430,2.6,2.6,"#e04b3a");vitrin(96,"#2f5d8c")}
 else if(m.id==="hastane"){golge(66,58);govde(66,58,"#e9ebee");pencereler(66,58,r,14);duzCati(66,58,"#e9ebee",r);vitrin(66,"#2f5d8c");rr(-13,-82,26,26,"#fff",4);rr(-4,-79,8,20,"#d33b33",0);rr(-10,-73,20,8,"#d33b33",0)}
 else if(m.id==="stadyum"){diamond(0,0,168,84,"#9a968d");el(0,-4,72,36,"#6d7883");el(0,-16,72,36,"#c9ced4");el(0,-16,62,30,"#8b4d45");el(0,-14,50,23,"#3f7d46");cizgi(0,-36,0,8,"#e8efe8",1);el(0,-14,11,5,"#e8efe8");el(0,-14,9.5,4,"#3f7d46");for(const[u,v]of[[-62,-24],[62,-24],[-28,-44],[34,8]]){cizgi(u,v,u,v-30,"#dde3e8",2);rr(u-7,v-36,14,7,"#fff2b0",2)}
  const SL=S.stadLv||1;if(SL>=2)for(const[u,v]of[[-62,-24],[62,-24],[-28,-44],[34,8]]){cizgi(u,v-30,u,v-44,"#dde3e8",2);rr(u-8,v-50,16,7,"#fffbd0",2)}
  if(SL>=3)for(let i=0;i<14;i++){const q=i/14*Math.PI*2;rr(Math.cos(q)*70-3,-16+Math.sin(q)*35-2,6,4,i%2?"#c0392b":"#f2c94c",1)}
  if(SL>=4){let q0=null;for(let i=0;i<=24;i++){const q=i/24*Math.PI*2,pt=[Math.cos(q)*68,-34+Math.sin(q)*34];if(q0)cizgi(q0[0],q0[1],pt[0],pt[1],"#e6ebef",3.2);q0=pt}}
  if(SL>=5){cizgi(0,-40,0,-72,"#dde3e8",2);poly([[0,-72],[22,-67],[0,-60]],"#c0392b")}}
 else{diamond(0,0,168,84,"#77766f");poly([[-78,6],[-40,24],[62,-27],[24,-42]],"#3f4349");cizgi(-59,15,43,-34,"#e8e4d8",2);box(26,14,44,22,24,"#cfd8df","#e9eef2");box(50,2,12,6,50,"#b8c2ca","#5f7f92");rr(42,-56,18,10,"#35546b",3);ucak(-18,-8,1);ucak(14,30,.6)}})}
/* iflas: kasa üç tur eksideyse ya da çok battıysa */
function kontrol(){if(S.money<0){S.red=(S.red||0)+1;S.news=`Kasa ekside! ${Math.max(0,5-S.red)} hafta içinde toparlamazsan iflas.`}else S.red=0;
 const esik=Math.max(100000,(binaDegeri()+aracDegeri())*.5);
 if(S.red===1&&!(S.money<-esik))S.rapor={t:"KASA EKSİDE!",lines:[`Borcun: ${tl(-S.money)}`,"5 hafta içinde toparlaman gerek.",`Açık ${tl(esik)} olursa batarsın.`,"Mal sat ya da kredi çek."]};
 if(S.red>=5||S.money<-esik){S.bankrupt=true;S.work=null;S.staff=false;S.trips=[]}}
function iflas(){card={t:"İflas ettin",lines:[`${S.name} kapandı.`,`${label(S.day)} boyunca ayakta kaldın.`,"Kasa borçları karşılayamadı."],btns:[{t:"Sıfırdan başla",fn:()=>{S={name:S.name,day:1,money:CAPITAL,debt:DEBT,up:{},book:[],rep:70,stock:{peynir:2000},lots:{},expired:{},risky:[]};served=0;return"yeni"}}]}}
/* eleman: malı alır, dizer, satar */
/* rafı hedef adede kadar koli koli doldurur */
const HEDEF=60;
const butce=()=>Math.max(0,S.money<3000?S.money:S.money*.6);
function eksik(butce,al){let harca=0;for(let tur=0;tur<HEDEF/KOLI;tur++)for(const k of ["peynir",...(S.up.zeytin?["zeytin"]:[]),...PRODUCTS2]){const hedef=DELI[k]?2000:HEDEF;if((S.stock[k]||0)>=hedef)continue;const f=koli(k);if(harca+f>butce)continue;
  harca+=f;const v=al?S.stock:null;if(v){v[k]=(v[k]||0)+pack1(k);if(LIFE[k])(S.lots[k]??=[]).push([KOLI,S.day])}else break}
 return harca}
function tamTutar(){const stok={...S.stock},lots=JSON.stringify(S.lots),h=eksik(butce(),true);S.stock=stok;S.lots=JSON.parse(lots);return h}
function doldur(){const h=eksik(butce(),true);S.money-=h;S.gun.mal+=h;say(h?`Raflar dolduruldu · ${tl(h)}`:"Mal almaya paran yetmiyor.");beep(700,.15);save()}
const DOLDUR={a:30,b:474,w:300,h:36};
const otoYonetim=()=>!!(S.crew?.genel||(S.staff&&S.yetki));
const rafBos=()=>C.phase==="city"&&!card&&(azalan()>=5||malsiz().length>0)&&!otoYonetim();
function raflarKart(){const ms=malsiz(),G={};for(const p of ms)G[p.t]=(G[p.t]||0)+1;const ad=Object.keys(G).sort((a,b)=>G[b]-G[a]);
 card={t:"Raf durumu",lines:[azalan()>=5?`Ana dükkân: ${azalan()} ürün azaldı`:"Ana dükkân rafı iyi.",ms.length?`Malı biten dükkân: ${ms.length}`:"Diğer dükkânların hepsinde mal var.",...ad.slice(0,5).map(t=>`${TIP[t].ad} × ${G[t]} malsız`),...(ad.length>5?[`ve ${ad.length-5} tür daha`]:[]),"Yetkili atarsan mal alımını kendisi yapar, bu uyarı çıkmaz."],btns:[...(azalan()>=5?[{c:"#8a6427",t:"Ana rafı doldur",sub:"Eksik ürünleri toptancıdan al",fn:()=>{doldur()}}]:[]),...(ms.length?[{c:"#2b6f9c",t:`Malsız ${ms.length} dükkâna mal al`,sub:"Her birine 3 haftalık mal",fn:()=>{let top=0,n=0;for(const p of ms)if(malAdet(p)>0){top+=malAl(p);n++}if(S.gun)S.gun.mal+=top;say(n?`${n} dükkâna mal alındı · ${tl(top)}`:"Mal almaya paran yetmiyor.");save()}}]:[]),{c:"#24705a",t:"Yetkili ata",sub:"Genel müdür ya da usta eleman",fn:()=>{openPanel("personel");return"git"}},close]}}
function restock(){const h=eksik(Math.max(0,S.money*.6),true);S.money-=h;return h}
function startStaff(){expire();if(S.staff)S.expired={};const h=S.crew.genel||(S.staff&&S.yetki)?restock():0;avail=PRODUCTS2.slice();
 const n=Math.round((share()+rnd(8)+(S.up.market?20:0)+12*(S.crew.kasiyer||0))*carpan());S.work={left:vSure(),sure:vSure(),n:S.staff?n:Math.round(n/2),done:0,ok:0,sales:0,spent:h,staff:!!S.staff,yari:!S.staff}}
function autoSell(){avail=avail.length?avail:PRODUCTS2.slice();S.work={left:vSure(),sure:vSure(),n:Math.round((share()+rnd(8)+(S.up.market?20:0))*carpan()),done:0,ok:0,sales:0,spent};auto=false;save();city();say("Çırak tezgâhta.")}
function sellOne(w){const have=()=>PRODUCTS2.filter(k=>S.stock[k]>0&&(!avail.length||avail.includes(k)));if(have().length){w.ok++;for(let j=0,m=6+rnd(7);j<m;j++){const h=have();if(!h.length)break;const k=h[rnd(h.length)];if(Math.random()>istek(k))continue;S.stock[k]--;const lot=(S.lots[k]||[]).find(l=>l[0]>0);if(lot)lot[0]--;w.sales+=Math.round(fiyat(k)*(S.sale?.9:1))}}
 for(const k of ["peynir","zeytin"])if((k==="peynir"||S.up.zeytin)&&S.stock[k]>=250&&Math.random()<.25){S.stock[k]-=250;w.sales+=Math.round(fiyat(k)/4)}}
function workTick(d){
 gemiTick(d);sevkEt();heyecanTick(d);
 for(const q of [...(S.trips||[])]){q.left-=d;if(q.left<=0){S.trips.splice(S.trips.indexOf(q),1);const kaza=Math.random()<q.risk,p=kaza?Math.round(q.pay*.35):q.pay;S.money+=p;kazancEkle(p);if(kaza){say(`${q.ad}: arıza çıktı, ${tl(p)}`);beep(180,.2)}save()}}
 const w=S.work;if(!w||C.phase==="name"||PNL)return;if((w.staff||w.yari)&&(C.phase!=="city"||card))return;w.left-=d;
 const due=Math.min(w.n,Math.floor(((w.sure||SURE)-w.left)/(w.sure||SURE)*w.n));while(w.done<due){sellOne(w);w.done++;save()}
 if(w.left<=0&&C.phase==="city"&&!card){while(w.done<w.n){sellOne(w);w.done++}S.work=null;
  if(!w.staff&&!w.yari){daySales=w.sales;extra=-120;spent=w.spent;inDay=w.ok;evening();return}
  S.money+=w.sales;const G=vardiyaEkle(w.sales,0,w.spent,VARDIYA);city();say(G&&malsiz().length?`${TIP[malsiz()[0].t].ad}: mal bitti, toptancıdan al!`:S.staff&&!S.yetki&&azalan()>=3?"Raf azalıyor, sipariş ver!":G?`Hafta ${G.gun} bitti · ${G.net>=0?"kâr":"zarar"} ${tl(Math.abs(G.net))}`:`${saatYazi(S.saat)} · satış ${tl(w.sales)}`)}}
const serve=()=>auto?autoSell():customer();
const GUNSON=1440,VARDIYA=180;
const dkS=m=>{const h=((7*60+m)%1440)/60;return h>=20||h<5?1/6:1/3};
const vSure=()=>{let t_=0;const a=S.saat||0;for(let m=0;m<VARDIYA;m++)t_+=dkS(a+m);return t_};
const gmDak=w=>{const D=w.sure||SURE,hedef=clamp(1-w.left/D,0,1)*D;let acc=0;const a=S.saat||0;for(let m=0;m<VARDIYA;m++){const c=dkS(a+m);if(acc+c>=hedef)return m+(hedef-acc)/c;acc+=c}return VARDIYA};
const saatKac=d=>((7*60+d)%1440)/60;
const gece=()=>{const h=saatKac(anlik());return h>=20||h<5?1:h>=18?(h-18)/2:h<7?(7-h)/2:0};
/* gece vardiyasında (22:00–07:00) müşteri azalır */
const carpan=()=>{const h=saatKac(S.saat||0);return h>=22||h<7?.35:1};
const saatYazi=d=>{d=Math.min(GUNSON,Math.round(d/10)*10);return String(Math.floor(saatKac(d))).padStart(2,"0")+":"+String(d%60).padStart(2,"0")};
const anlik=()=>{if(["night","order","stock","name"].includes(C.phase))return S.saat||0;if(C.phase==="city")return(S.saat||0)+(S.work?gmDak(S.work):0);return(S.saat||0)+(1-clamp(timeLeft/dayTime(),0,1))*VARDIYA};
/* yetkili, genel müdür ya da yetkili eleman: mal azalınca beklemeden alır */
const sorumlu=p=>!!(p.eleman||S.crew?.genel||(S.staff&&S.yetki));
function yetkiliAl(){for(const p of Object.values(S.plots||{}))if(malli(p)&&sorumlu(p)&&stokGun(p)<=1){const f=malAl(p);if(f&&S.gun)S.gun.oto=(S.gun.oto||0)+f}}
const DEF={son:null,neden:null,S:null};
function defterYaz(ad,v,gun){v=Math.round(v);if(!v)return;const D=S.defter??=[],g=gun??S.day,e=D.find(q=>q.g===g&&q.a===ad);if(e)e.v+=v;else D.push({g,a:ad,v});if(D.length>400)D.splice(0,D.length-400)}
function defterIzle(){if(DEF.S!==S||DEF.son===null){DEF.S=S;DEF.son=S.money;DEF.neden=null;return}const d=S.money-DEF.son;DEF.son=S.money;if(Math.abs(d)>=1)defterYaz(DEF.neden||"Tezgâh ve diğer",d);DEF.neden=null}
function defterBolumu(sat){const D=S.defter||[];if(!D.length)return`<h3>Para hareketleri</h3><p>Henüz kayıt yok. Bir hafta bitince burada görürsün.</p>`;
 const son=D.filter(q=>q.g>S.day-8),kotu=son.reduce((m,q)=>q.v<m.v?q:m,{v:0});
 return`<h3>Para hareketleri</h3>`+(kotu.v<0?sat(`En büyük kayıp (Hafta ${kotu.g})`,"-"+para(-kotu.v),"eksi")+sat(kotu.a,"","") :"")+D.slice(-40).reverse().map(q=>sat(`Hafta ${q.g} · ${q.a}`,(q.v>0?"+":"-")+para(Math.abs(q.v)),q.v<0?"eksi":"arti")).join("")}
function gunSonu(){yetkiliAl();if(S.port)S.port.sip=[0,1,2].map(siparisUret);
 const ham=bizNet(),g=gider(),G=S.gun;kazancEkle(ham);const m0=S.money;S.money+=ham-g;defterYaz("Haftalık kazanç (işletmeler, yapılar)",ham);defterYaz("Haftalık gider (kira, maaş, bakım, sigorta)",-g);const m1=S.money;const risk=gunRiski();defterYaz("Şehir yatırımları sonucu",S.money-m1);const m2=S.money;krediOde();defterYaz("Kredi taksitleri",S.money-m2);const biz=ham-(G.oto||0);S.last={sales:G.sales,mal:G.mal,biz:biz+risk,net:G.sales+G.extra-G.mal+biz+risk-g};
 if(S.debt>0&&S.day>=DAYS)S.debt+=100;const gun=S.day;alinanRisk();macOyna(gun);sahilOlay();sponsorGun();erkenSavas();DEF.son=S.money;S.day++;S.saat=0;S.gun={sales:0,mal:0,extra:0};expire();if(S.staff)S.expired={};rakipTur();kontrol();return{biz,g,gun,net:S.last.net}}
/* tezgâhtar çalıştıkça öğrenir; 8 vardiyada (1 gün) usta olur, o zaman sipariş yetkisi verilebilir */
const USTA=8;let sadeceSiparis=false;
const tecrube=()=>Math.min(USTA,S.tec||0);
const rutbe=()=>tecrube()>=USTA?"Usta":tecrube()>=3?"Kalfa":"Acemi";
const azalan=()=>PRODUCTS2.filter(k=>(S.stock[k]||0)<3).length;
const ogrenme=()=>tecrube()<USTA?`${rutbe()} · öğreniyor ${tecrube()}/${USTA} vardiya`:S.yetki?"Usta · siparişi kendi veriyor":"Usta · sipariş yetkisi verebilirsin";
function siparisAc(){morning();sadeceSiparis=true}
/* bakkal bonus oyunu: tezgâhta elle çalışınca imparatorluk prim öder; erken oyunda rakip fiyat savaşı */
const primTutar=sure=>Math.round(Math.min(5e6,Math.max(0,gunlukKazanc())*.05*clamp((sure??VARDIYA)/VARDIYA,0,1))/10)*10;
function tezgahPrimi(sure){const b=primTutar(sure);if(b>0){S.money+=b;defterYaz("Tezgâh primi (bakkalda çalıştın)",b);S.news=`Tezgâh primi +${tl(b)}: patron bakkalda çalıştı`}return b}
/* büyük hedef: Ticaret İmparatoru; bitirince prestij kazanılır, yeni oyunda bonus verir */
const prestij=()=>{try{return +localStorage.getItem("tezgah-prestij")||0}catch{return 0}},prestijCarpan=()=>1+.05*prestij();
const IMP_HEDEF=[{ad:"Sermaye 2 milyar TL",v:()=>sermaye(),h:2e9,f:n=>tl(n)},{ad:"40 işletme",v:()=>benimSayi(),h:40,f:n=>n},{ad:"Holding Merkezi 3. seviye",v:()=>S.yapi?.merkez?(S.merkezLv||1):0,h:3,f:n=>n},
 {ad:"Stadyum 5. seviye",v:()=>yapiVar(STADM)?stadLv():0,h:5,f:n=>n},{ad:"2 lig şampiyonluğu",v:()=>S.sampiyon||0,h:2,f:n=>n},{ad:"Yönetim kadrosu (CEO, CFO, İK, PR)",v:()=>["ceo","cfo","ik","pr"].filter(r=>S.crew?.[r]).length,h:4,f:n=>n}];
function hedefBolumu(sat){return `<h3>Büyük hedef: Ticaret İmparatoru${prestij()?` · prestij ${prestij()}`:""}</h3>`+IMP_HEDEF.map(q=>{const ok=q.v()>=q.h;return sat(q.ad,ok?"✓ tamam":`${q.f(Math.round(Math.min(q.v(),q.h)))} / ${q.f(q.h)}`,ok?"arti":"")}).join("")+(S.imparator?sat("Ticaret İmparatoru","unvanı aldın","arti"):"")}
function imparatorKontrol(){if(S.imparator||card||S._hk===S.day)return false;S._hk=S.day;if(!IMP_HEDEF.every(q=>q.v()>=q.h))return false;S.imparator=true;try{localStorage.setItem("tezgah-prestij",String(prestij()+1))}catch{}
 gazeteGoster(`${S.name||"Patron"} TİCARET İMPARATORU oldu!`,`${S.sehirAd||"Şehir"} artık senin. Prestij puanı kazandın: yeni oyunlarda +%5 kazanç ve başlangıç parası.`,[{c:"#8a6427",t:"Oyuna devam et",fn:()=>{}},{c:"#2b6f9c",t:"Yeni oyun (bunu sakla)",sub:slotBos()?"Prestij bonusuyla baştan başla":"Önce bir kayıt yuvası boşalt",ok:!!slotBos(),fn:()=>{save();localStorage.setItem(SLOT(slotBos()),JSON.stringify(S));sifirla();return"yeni"}}],"Ticaret İmparatoru");return true}
function yapiBolumu(sat,dug){return `<h3>Büyük yapılar</h3>`+YAPILAR.map(m=>{const var_=yapiVar(m),ac=yapiAcik(m);const d=var_?"yapıldı":ac?`açık · yapım ${tl(m.f)}`:`kilitli · ${sartDurum(m)}`;return sat(m.ad,d,var_?"arti":ac?"":"")+(var_?"":dug("yapi_git",m.id,ac?"Yerine git, yap":"Şartlar ve yeri gör",true,""))}).join("")}
function erkenSavas(){if(S.day<2||S.day>16||S.fiyatSavasi>=S.day||Math.random()>.35)return;const r=activeRivals();if(!r.length)return;const ad=r[rnd(r.length)].ad,c=Math.max(500,Math.round(S.money*.08/100)*100);S.fiyatSavasi=S.day+2;
 gazeteGoster(`${ad} fiyatları kırdı: kuyruk onlarda`,"Mahallede indirim savaşı başladı. İki hafta cirona %25 düşecek. Karşı kampanya yaparsan müşteriyi geri alırsın.",[{c:"#8a6427",t:`Karşı kampanya · ${tl(c)}`,sub:need(c)||"Savaş biter, itibarın artar",ok:S.money>=c,fn:()=>{S.money-=c;S.fiyatSavasi=0;S.rep=Math.min(100,(S.rep||0)+3);S.news=`${ad}'a karşı kampanya tuttu!`;beep(880,.2)}},{t:"Bekle",fn:()=>{}}],ad)}
function vardiyaEkle(satis,ek,mal,sure){kazancEkle(satis);if(S.staff&&sure>=VARDIYA/2)S.tec=(S.tec||0)+1;S.gun.sales+=satis;S.gun.extra+=ek;S.gun.mal+=mal;S.saat+=sure;S.jobs=isler();S.rented=false;if(S.saat>=GUNSON/2&&S.saat-sure<GUNSON/2)rakipTur();const son=S.saat>=GUNSON?gunSonu():null;yetkiliAl();return son}
/* dükkân kendi halinde satarken başına geçilirse: o ana kadarki satış kasaya */
function devral(){const w=S.work;if(!w)return;S.work=null;S.money+=w.sales;vardiyaEkle(w.sales,0,w.spent,Math.round(gmDak(w)/10)*10)}
/* ilk 10 dakika: yalnız yeni oyunda görünen sıralı görevler (S.rehber = sıradaki adım) */
const RHB={a:12,b:430,w:336,h:40};
const REHBER=[
 {ad:"İlk vardiyanı tamamla",yazi:"Tezgâha geç, mal al ve müşterilere sat.",odul:500,ok:()=>(S.elle||0)>0,dug:"Tezgâha geç",git:()=>{devral();morning();return"git"}},
 {ad:"Toptancı borcunu kapat",yazi:"Dükkân kartından ya da gece ekranından ödenir.",odul:1500,ok:()=>S.debt<=0,dug:"Dükkân kartını aç",git:()=>{dukkanKart();return"yeni-kart"}},
 {ad:"Eleman al",yazi:"Sen yokken de dükkân satış yapar.",odul:7000,ok:()=>!!S.staff,dug:"Eleman kartını aç",git:()=>{elemanKart();return"yeni-kart"}},
 {ad:"İlk şubeni aç: fırın",yazi:"Boş arsaya dokun ve bir işletme kur.",odul:5000,ok:()=>isletme().length>=1,dug:"Boş arsayı göster",git:()=>rehberArsa()},
 {ad:"Bir işletmeyi 2. seviyeye çıkar",yazi:"Binana dokun, kat çık.",odul:8000,ok:()=>isletme().some(p=>p.lv>=2),dug:"Binamı göster",git:()=>{const k=Object.keys(S.plots)[0];if(k){bolgeGit(ARSALAR[k]);isletmeKart(k);return"yeni-kart"}return rehberArsa()}},
 {ad:"3 işletmeye ulaş",yazi:"Pazar Yeri bu adımda açılır.",odul:20000,ok:()=>isletme().length>=3,dug:"Boş arsayı göster",git:()=>rehberArsa()},
 {ad:"Pazar Yeri'ni kur",yazi:"İlk büyük yapın, her hafta kazandırır.",odul:30000,ok:()=>yapiVar(YAPILAR[0]),dug:"Yerini göster",git:()=>{yapiGoster(YAPILAR[0]);yapiKart(YAPILAR[0]);return"yeni-kart"}}];
const rehberAdim=()=>S.rehber==null?null:REHBER[S.rehber]||null;
function rehberArsa(){const k=bosArsa()[0];if(!k)return;bolgeGit(ARSALAR[k]);arsaKart(k);return"yeni-kart"}
function rehberKart(){const q=rehberAdim();if(!q)return;card={t:q.ad,lines:[`Görev ${S.rehber+1}/${REHBER.length}`,q.yazi,`Ödül: ${tl(q.odul)}`],btns:[{t:q.dug,fn:q.git},close]}}
function rehberKontrol(){const q=rehberAdim();if(!q||!q.ok())return false;S.money+=q.odul;defterYaz("Görev ödülü",q.odul);S.rehber++;save();beep(880,.3);const n=rehberAdim();
 card={t:"Görev tamam!",lines:[`${q.ad}: +${tl(q.odul)}`,n?`Sıradaki: ${n.ad}`:"Temel görevler bitti, şehir senin."],btns:[{t:n?"Devam":"Harika",fn:()=>{}}]};return true}
function rehberCiz(){const q=rehberAdim();if(!q)return;rr(RHB.a,RHB.b,RHB.w,RHB.h,"#e0bd75",8);fit(`Görev ${S.rehber+1}/${REHBER.length}: ${q.ad}`,180,RHB.b+13,RHB.w-16,13,"#1a222b");fit(`Ödül ${tl(q.odul)} · dokun`,180,RHB.b+29,RHB.w-16,10,"#4a3a1c")}
/* seviyeyle açılan iş yerleri */
const ACILIS={ev:1,firin:1,manav:3,depo:3,kafe:5,garaj:5,kasap:7,pastane:7,sube:9,liman:9,bar:11,restoran:11,giyim:11,elektronik:13,gece:13,otel:15},MARKET_SV=3;
const acilanlar=(a,b)=>[...Object.keys(ACILIS).filter(t=>ACILIS[t]>a&&ACILIS[t]<=b).map(t=>TIP[t].ad.replace(" mağazası","").replace(" antreposu","")),...(a<MARKET_SV&&b>=MARKET_SV?["Markete büyüme"]:[])];
/* iki rakip: oyuncuyla aynı bina fiyatları ve kazanç formülü; yalnız yeni oyunda (S.rk2) */
const rkBina=i=>Object.entries(S.rb||{}).filter(([,b])=>b.r===i);
const rkServet=i=>S.rk2[i].para+rkBina(i).reduce((t,[,b])=>t+TIP[b.t].kur*b.lv,0);
const rkSayi=()=>Object.keys(S.rb||{}).length;
const rkKar=b=>{const g=TIP[b.t].g;if(!g)return TIP[b.t].gelir||0;const o=(g[0]+g[1])/2,c=b.lv*(1+.1*(b.lv-1));return Math.round(KAT*o*c-o*c*.8-TIP[b.t].kira-(CAL_TIP[b.t]||0)*b.lv*kisiMaas()*.25)};
function rkKur(i,k,t){S.taken[k]=S.rk2[i].ad;S.rb[k]={t,lv:1,r:i}}
function rakipKur(){S.rk2=[{ad:"Kartal Market",c:"#2f6fb0",para:6000,hiz:.9},{ad:"Aslan Ticaret",c:"#b0472f",para:6000,hiz:.65}];S.rb={};
 S.rk2.forEach((r,i)=>{const b=bosArsa();if(b.length)rkKur(i,b[rnd(b.length)],"firin")})}
/* haftada iki kez: kazanır, sonra bina kurar ya da kat çıkar */
function rakipTur(){if(!S.rk2)return;const benim=Math.max(0,S.last?.biz||0);
 S.rk2.forEach((r,i)=>{const L=rkBina(i);/* denge: rakip seni çok geçince yavaşlar, geride kalınca hızlanır */
  const hedef=sermaye()*(i?.9:1.25)+20000,gelir=Math.round((2500+L.reduce((t,[,b])=>t+rkKar(b),0)*r.hiz+benim*r.hiz*.6)/2);
  r.para+=Math.max(0,Math.min(gelir,hedef-rkServet(i)));
  const sv=1+L.length*2+Math.floor((S.day||1)/3);
  for(let n=0;n<2;n++){const M=rkBina(i),bos=bosArsa(),tip=Object.keys(ACILIS).filter(t=>ACILIS[t]<=sv&&TIP[t].g&&!TIP[t].kiyi&&t!=="liman"&&TIP[t].kur<=r.para);
   const pay=Math.max(2,Math.floor(acikArsa().length*(i?.2:.3)));/* arsaların yarısı hep oyuncuya kalır */
   if(M.length<Math.min(pay,Math.ceil(benimSayi()*r.hiz)+2)&&bos.length>3&&tip.length){tip.sort((p,q)=>TIP[q].kur-TIP[p].kur);const t=tip[rnd(Math.min(2,tip.length))];r.para-=TIP[t].kur;rkKur(i,bos[rnd(bos.length)],t);S.news=`${r.ad} yeni ${TIP[t].ad} açtı`}
   else{const u=M.filter(([,b])=>b.lv<LVMAX&&TIP[b.t].kur*b.lv<=r.para).sort((p,q)=>p[1].lv-q[1].lv)[0];if(!u)break;const b=u[1];r.para-=TIP[b.t].kur*b.lv;b.lv++;S.news=`${r.ad}: ${TIP[b.t].ad} ${b.lv}. seviye oldu`}}});
 const ben=sermaye(),one=S.rk2.findIndex((r,i)=>rkServet(i)>ben);
 if(one>=0&&!S.rkOnde&&S.day>2){S.rkOnde=true;gazeteGoster(`${S.rk2[one].ad} seni geçti!`,"Şehrin zirvesi el değiştirdi. Yeni işletme aç, kat çık, zirveyi geri al.",null,S.rk2[one].ad)}else if(one<0)S.rkOnde=false}
const rkFiyat=b=>Math.round((TIP[b.t].kur*b.lv*2.5+20000)/1000)*1000;
function rkArsaKart(k){const b=S.rb[k],r=S.rk2[b.r],f=rkFiyat(b);card={t:`${r.ad} · ${TIP[b.t].ad}`,lines:[`${b.lv}. seviye · haftalık kârı ${tl(rkKar(b))}`,"Devralırsan bina senin olur, tapulu."],btns:[{t:`Devral · ${tl(f)}`,sub:need(f)||"Rakip küçülür, sen büyürsün",ok:S.money>=f,fn:()=>{S.money-=f;r.para+=f;S.plots[k]={t:b.t,lv:b.lv,own:true};delete S.rb[k];delete S.taken[k];S.depo=isletme("depo").length?1:0;S.news=`${TIP[b.t].ad} artık senin.`;birlesti(k)}},close]}}
function yarisKart(){const L=[{ad:`${S.name} (sen)`,s:sermaye(),n:benimSayi()},...S.rk2.map((r,i)=>({ad:r.ad,s:rkServet(i),n:rkBina(i).length}))].sort((p,q)=>q.s-p.s);
 card={t:"Şehir sıralaması",lines:[...L.map((q,i)=>`${i+1}. ${q.ad}: ${tl(q.s)} · ${q.n} bina`),`${YARIS} binaya ilk ulaşan şehrin patronu.`],btns:[close]}}
/* kartlar */
const close={t:"Kapat",fn:()=>{}};
const need=n=>S.money>=n?null:`${tl(n-S.money)} eksiğin var`;
const satirSay=()=>card.iki?Math.ceil((card.btns.length-1)/2)+1:card.btns.length;
const cardTop=()=>{const h=46+card.lines.length*19+satirSay()*ADIM()+12;return{h,top:h>624?8-(card.sy||0):Math.max(8,(640-h)/2)}};
const cardTall=()=>cardTop().h>624,KX={a:258,b:8,w:94,h:32};let CSC=null;
const B=i=>{const y=cardTop().top+46+card.lines.length*19+6;if(card.iki&&i<card.btns.length-1)return{a:34+(i%2)*148,b:y+Math.floor(i/2)*ADIM(),w:144,h:ADIM()-6};
 return{a:34,b:y+(card.iki?satirSay()-1:i)*ADIM(),w:292,h:ADIM()-6}};
const ADIM=()=>card.btns.length>6?50:54;
/* gazete kupürü: rakip hamleleri ve şehir haberleri */
const GAZ_AD=["Postası","Haber","Gazetesi","Sabah"],gazAd=()=>`${S.sehirAd||"Şehir"} ${GAZ_AD[(S.sehirAd||"x").length%4]}`;
function gazeteGoster(baslik,alt,btns,kim){S.news=baslik;if(card||C.phase!=="city")return false;card={t:"",gz:{b:baslik,a:alt||"",k:kim||""},lines:Array(8).fill(""),btns:btns||[{t:"Gazeteyi kapat",fn:()=>{}}]};beep(330,.12);return true}
function kagitYaz(s,w,f){x.font=f;const k=s.split(" "),L=[];let c="";for(const q of k){const t_=c?c+" "+q:q;if(x.measureText(t_).width>w&&c){L.push(c);c=q}else c=t_}if(c)L.push(c);return L}
function gazeteCiz(top,h){const G=card.gz,a=26,w=308,y0=top+2;x.save();x.translate(180,y0+(h-(card.btns.length*ADIM()+12))/2+4);x.rotate(-.012);x.translate(-180,-(y0+(h-(card.btns.length*ADIM()+12))/2+4));
 const ph=46+8*19-4;x.fillStyle="#0006";x.fillRect(a+3,y0+4,w,ph);x.fillStyle="#e9e0c8";x.fillRect(a,y0,w,ph);
 x.textAlign="center";x.textBaseline="middle";x.fillStyle="#1d1b17";x.font="bold 20px Georgia,serif";x.fillText(gazAd().toUpperCase(),180,y0+16,w-20);
 x.font="9px Georgia,serif";x.fillStyle="#4a4538";x.fillText(`GÜN ${S.day||1}  ·  ${sezonAd().toUpperCase()}  ·  FİYATI 1 TL`,180,y0+32,w-16);
 x.fillStyle="#1d1b17";x.fillRect(a+8,y0+40,w-16,2);x.fillRect(a+8,y0+44,w-16,1);
 x.textAlign="left";x.fillStyle="#17150f";let f="bold 17px Georgia,serif",H=kagitYaz(G.b.toUpperCase(),w-24,f),sz=17;if(H.length>3){sz=14;f=`bold ${sz}px Georgia,serif`;H=kagitYaz(G.b.toUpperCase(),w-24,f)}
 H.slice(0,3).forEach((l,i)=>{x.font=f;x.fillText(l,a+12,y0+60+i*(sz+3))});
 let yy=y0+60+Math.min(3,H.length)*(sz+3)+4;x.font="italic 11px Georgia,serif";x.fillStyle="#3b372c";kagitYaz(G.a,w-24,"italic 11px Georgia,serif").slice(0,3).forEach((l,i)=>x.fillText(l,a+12,yy+i*13));
 yy+=Math.min(3,kagitYaz(G.a,w-24,"italic 11px Georgia,serif").length)*13+4;
 for(let i=0;yy+i*7<y0+ph-10;i++){x.fillStyle=i%5===4?"#0000":"#b9b09a";x.fillRect(a+12,yy+i*7,i%3===2?w-70:w-24,2.5)}
 if(G.k){x.font="bold 9px system-ui,sans-serif";x.fillStyle="#7a2f26";x.textAlign="right";x.fillText(G.k.toUpperCase(),a+w-10,y0+ph-8)}
 x.restore()}
function drawCard(){x.fillStyle="#000a";x.fillRect(0,0,360,640);const{h,top}=cardTop();if(card.gz){gazeteCiz(top,h)}else{rr(20,top,320,h,"#222b35",8);
 fit(card.t,180,top+26,296,17,"#fff");card.lines.forEach((l,i)=>fit(l,180,top+52+i*19,296,12,"#a3afbb"))}
 card.btns.forEach((q,i)=>{const b=B(i),ok=q.ok!==false;rr(b.a,b.b,b.w,b.h,!ok?"#3a424d":q===close?"#465160":q.c||"#24705a",8);fit(q.t,b.a+b.w/2,b.b+(q.sub?16:24),b.w-12,13,ok?"#fff":"#8f9ba7");if(q.sub)fit(q.sub,b.a+b.w/2,b.b+34,b.w-10,10,ok?"#d5e6de":"#8f9ba7")});
 if(!card.sure&&(cardTall()||card.btns.length>5)){rr(KX.a,KX.b,KX.w,KX.h,"#a23b32",8);fit("✕ Kapat",KX.a+KX.w/2,KX.b+16,KX.w-10,13,"#fff");if(cardTall())fit("↕ kaydır",180,632,120,10,"#e0bd75")}}
function arsaKart(k){if(S.rb?.[k]){rkArsaKart(k);return}const tips=Object.keys(TIP).filter(t=>(t!=="liman"||KIYI.includes(k)||kiyiMi(k))&&(t!=="depo"||!S.depo)&&(!TIP[t].kiyi||kiyiMi(k)));
 if(S.taken[k]){const demir=S.taken[k]==="d",f=devirBedeli();card={t:demir?BOSS:S.taken[k]==="r"?"Rakipte":S.taken[k],lines:[demir?"Bu bina Demir Holding'in.":"Bu arsayı "+(S.taken[k]==="r"?"rakip":S.taken[k])+" tutuyor."],btns:[{t:`Devir al · ${tl(f)}`,sub:need(f)||"Arsa boşalır",ok:S.money>=f,fn:()=>{S.money-=f;delete S.taken[k]}},close]};return}
 const av=avmAlani(k);const oz=ozelMi(k),iade=(S.araziBdl?.[k]||ARAZI)*.6;card={t:oz?"Senin arsan":"Boş arsa",iki:true,lines:[oz?"Tapulu arsa: kira yok. Ne kuracaksın?":av?"Buraya ne açacaksın? Bu 4 arsaya AVM de olur.":"Buraya ne açacaksın?"],btns:[...(S.yapi?.merkez?[]:S.yapiAcik?.merkez?[merkezDugme(k)]:[(m=>({c:"#3d4a57",t:"Holding Merkezi · kilitli",sub:sartDurum(m),ok:false,fn:()=>{}}))(YAPILAR.find(q=>q.id==="merkez"))]),...(avmOzelBlok(k)?[{c:"#8a6427",t:"Dev AVM",sub:`4 arsan hazır · ${tl(AVM_INSAAT)}`,fn:()=>{avmOzelKart(avmOzelBlok(k));return"yeni-kart"}}]:[]),...(av&&!ozelMi(k)?[{c:"#8a6427",t:"Dev AVM",sub:`4 arsa · ${tl(avmBedel())}`,fn:()=>{avmKurKart(av);return"yeni-kart"}}]:[]),...tips.sort((p,q)=>ACILIS[p]-ACILIS[q]).map(t=>{const T=TIP[t];if(seviye()<ACILIS[t])return{t:T.ad,sub:`Seviye ${ACILIS[t]}'de açılır`,ok:false,fn:()=>{}};return{t:T.ad,sub:t==="ev"?`${tl(T.kur)} · gelir ${tl(T.gelir)}`:oz?`${tl(T.kur)} · kira yok`:`${tl(T.kur)} · kira ${tl(T.kira)}`,fn:()=>{kurKart(k,t);return"yeni-kart"}}}),...(oz?[{c:"#a23b32",t:"Arsayı sat",sub:`+${tl(iade)}`,fn:()=>{S.money+=iade;delete S.ozel[k];delete ARSALAR[k];delete S.araziBdl?.[k]}}]:[]),close]}}
function kurKart(k,t){const T=TIP[t],al=T.kur+ARSA,kur=own=>()=>{S.money-=own?al:T.kur;S.plots[k]={t,lv:1,own};S.depo=isletme("depo").length?1:0;S.news=`${T.ad} açıldı.`;birlesti(k)};
 if(t==="ev"){card={t:"Ev",lines:[T.info,`Kira geliri: her hafta ${tl(T.gelir)}.`],btns:[{t:`Satın al · ${T.kur.toLocaleString("tr-TR")} TL`,sub:need(T.kur)||"Tapu senin olur",ok:S.money>=T.kur,fn:()=>{S.money-=T.kur;S.plots[k]={t,lv:1,own:true};S.news="Ev senin, kiracı yerleşti.";birlesti(k)}},close]};return}
 if(ozelMi(k)){card={t:T.ad,lines:[T.info,"Arsa senin, kira yok."],btns:[{t:`Kur · ${tl(T.kur)}`,sub:need(T.kur)||"Tapulu bina olur",ok:S.money>=T.kur,fn:()=>{S.money-=T.kur;S.plots[k]={t,lv:1,own:true};S.depo=isletme("depo").length?1:0;S.news=`${T.ad} açıldı.`;birlesti(k)}},close]};return}
 card={t:T.ad,lines:[T.info,T.g?`Haftalık ciro ${Math.round(T.g[0]*KAT)}–${Math.round(T.g[1]*KAT)} TL. Toptancıdan mal alman gerekir.`:"Doğrudan ciro getirmez."],btns:[
  {t:`Kirala ve kur · ${tl(T.kur)}`,sub:need(T.kur)||`Her hafta ${tl(T.kira)} kira`,ok:S.money>=T.kur,fn:kur(false)},
  {t:`Arsayı satın al · ${al.toLocaleString("tr-TR")} TL`,sub:S.money>=al?"Kira yok":"Bunun için çok büyümen lazım",ok:S.money>=al,fn:kur(true)},close]}}
const TABN=["","Boyalı tabela","Işıklı tabela","LED tabela","Neon tabela","Dev neon kule tabelası","Işık şovu tabelası"],TABF=[0,20000,50000,100000,200000,400000,800000],KATUCRET=20000,KATSON=16,LVMAX=8,katB=p=>KATUCRET*(1+Math.floor(p.lv/4));
function isletmeKart(k){const p=S.plots[k],T=TIP[p.t],up=T.kur*p.lv,btns=[];
 if(p.t==="garaj")btns.push({t:"Sefer yolla",fn:()=>{nakliyeKart();return"yeni-kart"}},S.sevk?{t:"Sevk sorumlusunu çıkar",sub:"Seferleri yine sen yollarsın",fn:()=>{S.sevk=false;return"yine"}}:{c:"#8a6427",t:`Sevk sorumlusu al · ${tl(SEVK_ISE)}`,sub:need(SEVK_ISE)||`${tl(SEVK_MAAS)}/gün · seferleri o yollar`,ok:S.money>=SEVK_ISE,fn:()=>{S.money-=SEVK_ISE;S.sevk=true;beep(700,.15);return"yine"}});
 if(p.t==="liman")btns.push(S.port?{c:"#8a6427",t:"Limana git",sub:"Gemiler ve toptan satış",fn:()=>{limanKart();return"yeni-kart"}}:{c:"#8a6427",t:`Büyük liman kur · ${tl(LIMAN_BEDEL)}`,sub:need(LIMAN_BEDEL)||"Rıhtım ve vinç: gemi alabilirsin",ok:S.money>=LIMAN_BEDEL,fn:()=>{limanKur()}},...(S.port?[]:krediDugme(LIMAN_BEDEL)));
 if(p.t==="liman"){const f=S.trade.p;btns.push({t:`Konteyner al · ${tl(f)}`,sub:need(f)||`Elinde ${S.trade.n}`,ok:S.money>=f&&S.trade.n<5*p.lv,fn:()=>{S.money-=f;S.trade.n++;S.trade.cost+=f;return"yine"}},
   {t:`Konteyner sat · ${tl(f)}`,sub:S.trade.n?`Ortalama alışın ${tl(Math.round(S.trade.cost/S.trade.n))}`:"Elinde yok",ok:S.trade.n>0,fn:()=>{const m=S.trade.cost/S.trade.n;S.money+=f;S.trade.n--;S.trade.cost=Math.round(S.trade.cost-m);return"yine"}})}
 if(p.t!=="depo"&&p.t!=="ev")btns.push({t:p.lv<katSon(k,p)?`Kat çık: ${p.lv+1}. kat · ${tl(up)}`:kiyiMi(k)?"Sahilde en fazla 3 kat":"En yüksek kat",sub:p.lv<katSon(k,p)?need(up)||(p.own?"Kazanç artar":"Kazanç artar, kira aynı kalır"):"",ok:p.lv<katSon(k,p)&&S.money>=up,fn:()=>{S.money-=up;p.lv++;return"yine"}});
 {const G=grupBul(k),Ld=G.slice().sort()[0],LP=S.plots[Ld],tr=LP.tab||(LP.neon?4:0),tc=Math.round(TABF[Math.min(6,tr+1)]*(1+.25*(G.length-1))/1000)*1000;
  btns.push({t:LP.ad?`Adı: ${LP.ad} · değiştir`:G.length>1?"Dev binaya isim ver":"Binaya isim ver",sub:"Tek isim, tabelada görünür",fn:()=>{adSor("Binanın adı ne?",LP.ad,v=>{LP.ad=v})}});
  btns.push(tr<6?{c:"#7a3fa0",t:`${TABN[tr+1]} · ${tl(tc)}`,sub:need(tc)||(tr?`Şu an: ${TABN[tr]}${G.length>1?" · hepsi için tek ücret":""}`:"İsmin haritada parlar"),ok:S.money>=tc,fn:()=>{S.money-=tc;LP.tab=tr+1;S.rep=Math.min(100,S.rep+1);beep(990,.3);return"yine"}}:{t:"Tabela en üst seviyede",sub:TABN[6],ok:false,fn:()=>{}});
  if(G.length>1){const ups=G.filter(j=>S.plots[j].lv<katSon(j,S.plots[j])),top=ups.reduce((t_,j)=>{const q=S.plots[j];return t_+(q.t==="ev"?katB(q):TIP[q.t].kur*q.lv)},0);
   btns.push({c:"#8a6427",t:ups.length?`Hepsini bir kat yükselt (${ups.length} bina) · ${tl(top)}`:"Hepsi en yüksek katta",sub:ups.length?need(top)||"Tek hamlede hepsi":"",ok:ups.length>0&&S.money>=top,fn:()=>{S.money-=top;for(const j of ups)S.plots[j].lv++;beep(700,.15);return"yine"}})}}
 if(p.t==="ev")btns.push({t:p.lv<katSon(k,p)?`Kat çık: ${p.lv+1}. kat · ${tl(katB(p))}`:kiyiMi(k)?"Sahilde en fazla 3 kat":"En yüksek kat",sub:p.lv<katSon(k,p)?need(katB(p))||`Haftalık gelir ${tl(T.gelir*(p.lv+1))} olur`:"",ok:p.lv<katSon(k,p)&&S.money>=katB(p),fn:()=>{S.money-=katB(p);p.lv++;beep(700,.15);return"yine"}});
 const iade=Math.round((p.t==="ev"?(T.kur+KATUCRET*(p.lv-1))*.85:T.kur*p.lv*.3));btns.push({c:"#a23b32",t:`${p.t==="ev"?"Evi sat":"Kapat ve devret"} · +${tl(iade)}`,sub:p.t==="ev"?"Kira geliri biter":"Kirası biter",fn:()=>{const ad=p.t==="ev"?"Evi satmak":"Bu işletmeyi kapatmak";card={t:"Emin misin?",lines:[`${ad} istiyorsun. Geri alınamaz.`,`Kasaya ${tl(iade)} girer.`],btns:[{t:"Vazgeç",fn:()=>"yine"},{c:"#a23b32",t:p.t==="ev"?"Evet, sat":"Evet, kapat",fn:()=>{S.money+=iade;delete S.plots[k];S.depo=isletme("depo").length?1:0}}],k};return"yeni-kart"}},close);
 if(malli(p)){const n=malAdet(p),f=n*gunMal(p);btns.unshift({t:n?`Toptancıdan mal al · ${tl(f)}`:"Toptancıdan mal al",sub:n?`${n} haftalık ${MALAD[p.t]}`:stokGun(p)>=3?"Depo dolu":`Paran yetmiyor · 1 haftalık ${tl(gunMal(p))}`,ok:n>0,fn:()=>{malAl(p);beep(700,.15);save();return"yine"}})}
 if(malli(p)){const u=KADRO.tezgahtar,Gy=grupBul(k),n=Gy.length,vr=Gy.every(j=>S.plots[j].eleman),ise=u.ise*n,mas=u.maas*n,kisi=n>1?` (${n} kişi)`:"";btns.splice(1,0,vr?{t:`Yetkilileri görevden al${kisi}`,sub:"Malı yine sen alırsın",fn:()=>{for(const j of Gy)S.plots[j].eleman=false;return"yine"}}:{t:`Bu işe yetkili ata${kisi} · ${tl(ise)}`,sub:need(ise)||`${tl(mas)}/gün · ciro %25 artar, malı onlar alır`,ok:S.money>=ise,fn:()=>{S.money-=ise;for(const j of Gy)S.plots[j].eleman=true;yetkiliAl();beep(700,.15);return"yine"}})}
 const gn=grupBul(k).length;card={t:gn>1?`${devAd(p.t)} · ${gn} bina`:p.t==="ev"?`Ev · ${p.lv} katlı`:`${T.ad} · seviye ${p.lv}`,lines:[...(gn>1?[`Birleşik iş yeri: kazanç %${15*Math.min(3,gn-1)} fazla.`]:[]),...(malli(p)?[...(sorumlu(p)?[stokGun(p)?"Malı yetkili alıyor.":"Yetkili alamadı: kasada para yetmiyor."]:[]),stokGun(p)?`${stokGun(p)} haftalık ${MALAD[p.t]} var.`:"Mal bitti: almazsan kazanç yok."]:[]),p.t==="ev"?`Kiracıların her hafta ${tl(T.gelir*p.lv)} ödüyor.`:p.own?"Tapulu: kira yok.":`Ev sahibine haftalık ${tl(kiraOf(p))} kira ödüyorsun.`,T.info],btns,id:"plot",k}}
function elemanKart(){const btns=[],maas=KADRO.tezgahtar.maas;
 if(S.staff)btns.push({t:"Elemanı çıkar",sub:"Dükkânı yine sen işletirsin",fn:()=>{devral();S.tec=0;S.yetki=false;S.staff=false;startStaff()}});
 else btns.push({t:`Eleman-çırak al · ${tl(ISE)}`,sub:need(ISE)||`Sürekli çalışır · haftalık ${tl(maas)}`,ok:S.money>=ISE,fn:()=>{S.money-=ISE;devral();S.staff=true;startStaff()}});
 btns.push({t:"Kasiyer, şoför, müdür al",fn:()=>{openPanel("personel");return"git"}},close);card={t:"Eleman",lines:S.staff?[`Eleman sürekli çalışıyor. Haftalık ${tl(maas)}.`,"Sen büyümeye bak."]:["Elemanın dükkânı sen yokken de işletir."],btns}}
function dukkanKart(){const btns=[];
 const cirakta=!!(S.work&&!S.work.yari&&!S.work.staff);btns.push({t:"Tezgâha sen geç",sub:cirakta?"Şu an çırakta":`60 sn · prim +${tl(primTutar())}`,ok:!cirakta,fn:()=>{devral();morning();return"git"}});
 const az=azalan();const tam=tamTutar();
 btns.push({t:tam?`Eksikleri tamamla · ${tl(tam)}`:"Eksikleri tamamla",sub:tam?"Her üründen rafı doldurur":"Raflar dolu ya da paran yok",ok:!!tam,fn:()=>{const h=eksik(butce(),true);S.money-=h;S.gun.mal+=h;say("Mal geldi, raflar doldu.");return"dukkan"}});
 btns.push({t:"Toptancıya sipariş ver",sub:az?`${az} ürün bitmek üzere`:"Raflarda mal yeterli",fn:()=>{siparisAc();return"git"}});
 if(S.staff)btns.push({t:S.yetki?"Sipariş yetkisini geri al":"Sipariş yetkisi ver",sub:ogrenme(),ok:tecrube()>=USTA,fn:()=>{S.yetki=!S.yetki;return"dukkan"}});
 if(S.debt>0){const part=Math.min(S.debt,500);btns.push({t:`Borç öde · ${tl(part)}`,sub:need(part)||`Toplam borç ${tl(S.debt)}`,ok:S.money>=part,fn:()=>{S.money-=part;S.debt-=part;return"dukkan"}})}
 if(!S.up.market)btns.push({t:`Markete büyü · ${tl(MARKET)}`,sub:seviye()<MARKET_SV?`Seviye ${MARKET_SV}'te açılır`:!S.depo?"Önce depo aç":need(MARKET)||"Kira artar, müşteri artar",ok:seviye()>=MARKET_SV&&!!S.depo&&S.money>=MARKET,fn:()=>{S.money-=MARKET;S.up.market=1;return"ad"}});
 btns.push({t:"İsmini değiştir",fn:()=>"ad"},close);card={t:S.name,lines:[`${unvan()} · haftalık gider ${tl(gider())}`],btns}}
/* harita */
