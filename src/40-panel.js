/* ---------- fiyat, personel, araç ve yönetim paneli ---------- */
const refF=k=>k==="peynir"?400:k==="zeytin"?300:K[k][1];
const fiyat=k=>S.price?.[k]??refF(k);
const istek=k=>{const o=fiyat(k)/refF(k);return o<=1?1:Math.max(0,1-(o-1)*2.5)};
const fiyatEndeksi=()=>{const L=Object.keys(S.price||{});return L.length?L.reduce((t,k)=>t+S.price[k]/refF(k),0)/(PRODUCTS2.length+2)+(1-L.length/(PRODUCTS2.length+2)):1};
const KADRO={tezgahtar:{ad:"Eleman (çırak)",ise:1000,maas:900,is:"Sürekli çalışır, dükkânı kendi işletir."},
 kasiyer:{ad:"Kasiyer",ise:500,maas:900,is:"Vardiya başı 12 müşteri fazla. Şube açtıkça sınır artar.",max:3},
 sofor:{ad:"Şoför",ise:400,maas:1200,is:"Aynı anda bir sefer daha. Garaj açtıkça sınır artar.",max:6},
 mudur:{ad:"İşletme müdürü",ise:3000,maas:1500,is:"Diğer işlerin cirosu %15 artar.",max:1},
 genel:{ad:"Genel müdür",ise:20000,maas:4000,is:"Tüm işlere bakar: dükkânın ve işletmelerin malını alır, ciro %10 artar.",max:1},
 ceo:{ad:"CEO",ise:5000000,maas:150000,is:"Tüm işlerin cirosu %5 artar. Holding Merkezi gerekir.",max:1,merkez:1},
 cfo:{ad:"Mali işler direktörü (CFO)",ise:3000000,maas:80000,is:"Kredi faizi %25 düşer, kira ve bakım gideri %3 azalır. Holding Merkezi gerekir.",max:1,merkez:1},
 ik:{ad:"İK direktörü",ise:2000000,maas:60000,is:"Grev ve dava riski yarıya iner, bina personeli maaşı %5 azalır. Holding Merkezi gerekir.",max:1,merkez:1},
 pr:{ad:"Halkla ilişkiler (PR) direktörü",ise:2000000,maas:60000,is:"Sponsor gelirleri %20 artar. Holding Merkezi gerekir.",max:1,merkez:1}};
const ARAC={araba:{ad:"Araba",al:30000,kira:1500,bakim:300,sinif:1,is:"Küçük dağıtım",c:"#3d6689"},
 kamyonet:{ad:"Kamyonet",al:80000,kira:3000,bakim:600,sinif:2,is:"Orta yük",c:"#4e6d57"},
 kamyon:{ad:"Kamyon",al:120000,kira:5000,bakim:1200,sinif:3,is:"Ağır yük, en çok para",c:"#c99a2e"}};
const adet=r=>r==="tezgahtar"?(S.staff?1:0):S.crew?.[r]||0;
const CAL_TIP={bar:3,restoran:5,gece:6,otel:10,depo:2,firin:3,manav:3,sube:4,garaj:2,liman:6,kafe:4,pastane:4,kasap:3,giyim:5,elektronik:6};
function calisanDetay(){const D=[],ekle=(ad,n)=>{if(n>0)D.push([ad,Math.round(n)])};
 ekle("Ana dükkân ve ekip",Object.keys(KADRO).reduce((t,r)=>t+adet(r),0)+isElemanlari()+(S.sevk?1:0)+1);
 const T={};for(const p of Object.values(S.plots||{})){const b=CAL_TIP[p.t];if(!b)continue;T[p.t]=(T[p.t]||0)+b*(p.lv||1)}
 for(const t in T)ekle(`${TIP[t].ad} çalışanları`,T[t]);
 ekle("AVM mağaza ve personeli",Object.values(S.avm||{}).reduce((t,m)=>t+40*m.lv,0));
 if(S.port)ekle("Liman, gemi mürettebatı",15*(S.port.lv||1)+(S.port.gemi||[]).length*6);
 const YC={pazar:20,benzin:8,hastane:80,merkez:50,stadyum:40,havalimani:300};
 for(const id in YC)if(S.yapi?.[id])ekle(YAPILAR.find(q=>q.id===id).ad,YC[id]*(id==="merkez"?(S.merkezLv||1):id==="stadyum"?(S.stadLv||1):1));
 if(S.yapi?.stadyum)ekle("Takım ve teknik ekip",25+Math.round((S.takim?.guc||20)/2));
 ekle("Satın alınan işletmeler",alinanCalisan());
 ekle("Mahalle evi ve kiracı hizmetleri",Object.keys(S.evler||{}).length*0);
 return D}
const calisan=()=>calisanDetay().reduce((t,q)=>t+q[1],0);
const kisiMaas=()=>Math.round(800*(1+(seviye()-1)*.02));
const binaPersonel=()=>calisanDetay().reduce((t,q)=>t+(q[0]==="Ana dükkân ve ekip"||q[0]==="Satın alınan işletmeler"?0:q[1]),0);
/* yeni oyun (S.rk2): dükkân personelinin yükü dörtte bir, küçük dükkân da kazandırsın */
const dukkanPersonel=()=>Object.values(S.plots||{}).reduce((t,p)=>t+(TIP[p.t].g?(CAL_TIP[p.t]||0)*(p.lv||1):0),0);
const binaMaas=()=>Math.round((binaPersonel()-(S.rk2?.75*dukkanPersonel():0))*kisiMaas()*(S.crew?.ik?.95:1));
const isElemanlari=()=>Object.values(S.plots||{}).filter(p=>p.eleman).length;
const maaslar=()=>Object.keys(KADRO).reduce((t,r)=>t+adet(r)*KADRO[r].maas,0)+isElemanlari()*KADRO.tezgahtar.maas+(S.sevk?SEVK_MAAS:0)+alinanMaas()+binaMaas();
const seviyeTop=t=>isletme(t).reduce((n,p)=>n+p.lv,0);
const azami=r=>r==="kasiyer"?3+2*isletme("sube").length:r==="sofor"?6+2*seviyeTop("garaj"):r==="mudur"?1+Math.floor(isletme().filter(malli).length/4):1;
/* genel müdür dükkânın rafını da her an takip eder */
const bakim=()=>Object.keys(ARAC).reduce((t,a)=>t+(S.fleet?.[a]||0)*ARAC[a].bakim+(S.kiraGun?.[a]===S.day?0:(S.kiralik?.[a]||0)*ARAC[a].kira),0);
const filo=a=>(S.fleet[a]||0)+(S.kiralik[a]||0);
const gider=()=>Math.round((rent()+bakim())*(S.crew?.cfo?.97:1))+maaslar()+(S.sigorta?sigortaUcreti():0);
const nakCarpan=()=>1/(1+Math.max(0,aracSayisi()-150)/150),nakKota=()=>10+6*isletme("garaj").reduce((t,q)=>t+q.lv,0)+3*aracSayisi(),nakKal=()=>Math.max(0,nakKota()-(S.nakSay||0)),nakRisk=()=>Math.min(.3,Math.max(0,aracSayisi()-150)*.002);
const aracSayisi=()=>Object.keys(ARAC).reduce((t,a)=>t+(S.fleet?.[a]||0)+(S.kiralik?.[a]||0),0);
const park=()=>Math.min(300,3+2*isletme("garaj").reduce((t,p)=>t+p.lv,0));
const yoldaki=a=>S.trips.filter(q=>q.arac===a).length;
const uygunArac=s=>Object.keys(ARAC).find(a=>ARAC[a].sinif>=s&&filo(a)>yoldaki(a));
const YUK=[["Kargo paketi",18,2200,.04,1],["Mahalle dağıtımı",20,2800,.05,1],["Hal'den sebze",30,5200,.12,2],["Beyaz eşya",35,7000,.15,2],["Soğuk zincir",40,9500,.25,2],["Liman konteyneri",45,17000,.18,3],["Şehirlerarası un",55,23000,.25,3]];
const teklif=([ad,sure,pay,risk,sinif])=>({ad,sure,pay:Math.round(pay*(.85+Math.random()*.35)/10)*10,risk,sinif});
const isler=()=>{const L=YUK.slice().sort(()=>Math.random()-.5),kucuk=L.findIndex(j=>j[4]===1),a=L.splice(kucuk,1)[0];return[a,...L.slice(0,3)].sort((p,q)=>p[4]-q[4]).map(teklif)};
/* sevk sorumlusu: boşta araç ve şoför oldukça en çok ödeyen işi yollar */
const SEVK_ISE=1000,SEVK_MAAS=1500;
function sevkEt(){if(!S.sevk||!S.jobs||!S.crew||C.phase==="name"||!isletme("garaj").length)return;
 let en=-1;S.jobs.forEach((j,i)=>{if(!seferEngel(j)&&(en<0||j.pay>S.jobs[en].pay))en=i});
 if(en>=0){seferYolla(S.jobs[en],en);save();if(card?.id==="nakliye")nakliyeKart()}}
function seferYolla(j,i){const a=uygunArac(j.sinif);if(!a)return;S.nakSay=(S.nakSay||0)+1;S.trips.push({...j,pay:Math.round(j.pay*nakCarpan()*(nakKal()>0?1:.35)/10)*10,risk:Math.min(.6,j.risk+nakRisk()),left:j.sure,arac:a});
 const L=YUK.filter(y=>y[4]===j.sinif),F=L.filter(y=>!S.jobs.some(o=>o.ad===teklif(y).ad)),H=F.length?F:L;S.jobs.splice(i,1,teklif(H[rnd(H.length)]))}
function seferEngel(j){if(!aracSayisi())return"Araç al ya da kirala (Panel → Araçlar)";
 if(S.trips.length>(S.crew.sofor||0))return"Boşta şoför yok (Panel → Personel)";
 return uygunArac(j.sinif)?"":`Boşta ${j.sinif===3?"kamyon":j.sinif===2?"kamyonet/kamyon":"araç"} yok`}
function nakliyeKart(){const var_=aracSayisi();
 card={t:"Nakliye işleri",lines:[var_?`Araç ${var_}, seferde ${S.trips.length}, şoför ${S.crew.sofor||0}`:"Henüz aracın yok.",...(S.sevk?["Sevk sorumlusu işleri kendi yolluyor."]:[]),"Arızada ödemenin %35'i kalır.",`Bu hafta tam ücretli sefer hakkı: ${nakKal()}/${nakKota()}${nakKal()?"":" (doldu: kalan seferler %35 öder)"}`,...(aracSayisi()>150?[`Filo büyük: iş başına kazanç ×${nakCarpan().toFixed(2)}, risk +%${Math.round(nakRisk()*100)} (piyasa doyuyor).`]:[]),...[...S.trips].sort((a,b)=>a.left-b.left).slice(0,4).map(q=>`Yolda: ${q.ad} · ${Math.ceil(q.left)} sn sonra döner`)],btns:[
  ...(S.jobs||[]).map((j,i)=>{const e=seferEngel(j);return{t:`${j.ad} · ${tl(Math.round(j.pay*nakCarpan()*(nakKal()>0?1:.35)/10)*10)}`,sub:e||`${["","Araba","Kamyonet","Kamyon"][j.sinif]} · ${j.sure} sn · risk %${Math.round(Math.min(.6,j.risk+nakRisk())*100)}`,ok:!e,fn:()=>{seferYolla(j,i);return"nakliye"}}}),close],id:"nakliye"}}
/* panel */
let PNL=null;
const para=n=>Math.round(n).toLocaleString("tr-TR")+" TL";
const stokDegeri=()=>Object.keys(S.stock).reduce((t,k)=>t+(DELI[k]?S.stock[k]*DELI[k].cost/DELI[k].g:S.stock[k]*K[k][1]*.55),0);
const aracDegeri=()=>Object.keys(ARAC).reduce((t,a)=>t+(S.fleet[a]||0)*ARAC[a].al*.6,0);
const binaDegeri=()=>Object.values(S.plots).reduce((t,p)=>t+(p.t==="ev"?T_EV():TIP[p.t].kur*p.lv*.3+(p.own?ARSA:0)),0)+Object.values(S.evler||{}).reduce((t,f)=>t+f*.6,0)+Object.keys(S.alinan||{}).reduce((t,a)=>t+DEGER[a]*.7,0)+Object.values(S.avm||{}).reduce((t,m)=>t+(avmBedel()+AVM_KAT*(m.lv-1))*.7,0)+gemiDeger()+yatirimDeger()+yapiDeger()+araziDeger();
const T_EV=()=>TIP.ev.kur*.85;
const alacak=()=>(S.book||[]).reduce((t,b)=>t+b.amt,0);
const sermaye=()=>S.money+stokDegeri()+plotStokDegeri()+aracDegeri()+binaDegeri()+alacak()-S.debt-krediBorc();
function openPanel(tab="finans"){sync();PNL=tab;document.getElementById("pn").style.display="flex";panelCiz()}
function panelKapa(){PNL=null;document.getElementById("pn").style.display="none";save()}
/* her şeyi silip baştan: isim kalır */
function sifirla(){S={name:S.name,oynSn:S.oynSn,rehber:0,day:1,money:CAPITAL+25000*prestij(),debt:DEBT,up:{},book:[],rep:70,stock:{peynir:2000},lots:{},expired:{},risky:[]};served=0;cam={x:180,y:246};durdu=false;card=null}
/* oyun kayıtları: 3 yuva; yeni oyun açarken eskisini sakla, istediğinde geri dön */
const SLOT=n=>"tezgah-slot-"+n,slotOku=n=>{try{const k=JSON.parse(localStorage.getItem(SLOT(n)));return k&&k.stock?k:null}catch{return null}},slotBos=()=>[1,2,3].find(n=>!slotOku(n));
function slotBolumu(dug,onT,onC){let h=dug("yeni_sakla",0,slotBos()?"Yeni oyun başlat<br><small>şu anki oyunu saklar, sonra geri dönebilirsin</small>":"Kayıt yuvaları dolu (3), birini sil",!!slotBos(),"");
 for(const n of[1,2,3]){const k=slotOku(n);if(k)h+=`<div class="kart arac"><div><b>Kayıt ${n} · ${k.name||"Oyun"}</b><small>${k.sehirAd||"-"} · Hafta ${k.day||1} · ${para(k.money||0)}</small></div><div>${dug("slot_yukle",n,"Bu oyuna geç",true)}${dug("slotsil",n,onT("slotsil",n,"Sil"),true,onC("slotsil",n))}</div></div>`}
 return h}
function sifirlaSor(){panelKapa();card={t:"Baştan başla?",lines:["Paran, binaların, her şey silinir.","Geri alınamaz."],btns:[{t:"Vazgeç",fn:()=>{}},{c:"#a23b32",t:"Evet, sıfırdan başla",fn:()=>{sifirla();return"yeni"}}]}}
let ONAY=null,onZ=0;
const onT=(a,v,t)=>ONAY&&ONAY.a===a&&ONAY.v==v?"Emin misin?":t,onC=(a,v,c="gri")=>ONAY&&ONAY.a===a&&ONAY.v==v?(c==="tam"?"tam kirmizi":"kirmizi"):c;
function panelCiz(){const el_=document.getElementById("pnic"),sat=(a,b,c="")=>`<div class="sat ${c}"><span>${a}</span><b>${b}</b></div>`,dug=(a,v,t,ok=true,cls="")=>`<button type="button" class="${cls}" data-a="${a}" data-v="${v}"${ok?"":" disabled"}>${t}</button>`;
 document.querySelectorAll("#pn nav button").forEach(b=>b.classList.toggle("sec",b.dataset.v===PNL));
 let h="";
 if(PNL==="finans"){const L=S.last;h+=`<div class="ana"><small>Sermayen</small><strong>${para(sermaye())}</strong></div>`+
   sat("Kasa",para(S.money),S.money<0?"eksi":"")+sat("Mal (tüm dükkânlar ve depo)",para(toplamStok()))+sat("Araçlar",para(aracDegeri()))+sat("Binalar ve arsalar",para(binaDegeri()))+sat("Veresiye alacağı",para(alacak()))+sat("Borç","-"+para(S.debt),S.debt?"eksi":"")+sat("Kredi borcu","-"+para(krediBorc()),krediBorc()?"eksi":"")+
   karBolumu()+`<h3>Her hafta sabit gider</h3>`+sat("Dükkân kirası ve fatura",para(rent()))+sat("Maaşlar",para(maaslar()))+sat("Araç bakımı ve kirası",para(bakim()))+sat("Diğer binaların kirası",para(Object.values(S.plots).reduce((t,p)=>t+kiraOf(p),0)))+
   hedefBolumu(sat)+yapiBolumu(sat,dug)+stokBolumu(sat)+calisanBolumu(sat)+defterBolumu(sat)+(L?`<h3>Son gün</h3>`+sat("Dükkân satışı",para(L.sales))+sat("Toptancıya ödenen","-"+para(L.mal))+sat("Diğer işler (kirası düşülmüş)",para(L.biz),L.biz<0?"eksi":"")+sat("Kasaya kalan",para(L.net),L.net<0?"eksi":"arti"):"")+
   `<h3>Arsa ve binaların</h3>`+sat(`${S.name} (${S.up.market?"market":"bakkal"})`,"kirada · "+para(rent()))+(Object.values(S.plots).map(p=>sat(`${TIP[p.t].ad} · ${p.t==="ev"?p.lv+" kat":"seviye "+p.lv}${p.eleman?" · yetkilisi var":""}${malli(p)?` · ${stokGun(p)} haftalık mal`:""}`,p.t==="ev"?"senin · gelir "+para(TIP.ev.gelir*p.lv):p.own?"tapulu":"kirada · "+para(kiraOf(p)))).join("")||`<p>Başka binan yok. Haritada boş arsaya dokun.</p>`)+(evGeliri()?sat(`Mahalle evi × ${Object.keys(S.evler).length}`,"senin · gelir "+para(evGeliri())):"")+Object.keys(S.alinan).map(a=>sat(a,"satın aldın · gelir "+para(DEGER[a]*.02))).join("")+Object.values(S.avm||{}).map(m=>sat(`AVM · ${m.lv} kat`,"senin · gelir "+para(AVM_GELIR*m.lv))).join("")+(S.port?sat(`Liman · ${S.port.gemi.length} gemi`,"depodaki mal "+para(depoDeger())):"")}
 else if(PNL==="fiyat"){h+=`<p>Satış fiyatını yaz. Alıştan uzaklaşıp pahalılaştıkça müşteri almaz; ucuzlatırsan payın artar. Peynir ve zeytin kilo fiyatıdır.</p><div class="bas"><span>Ürün</span><span>Alış</span><span>Satış</span></div>`;
   for(const k of[...PRODUCTS2,"peynir","zeytin"]){const al=DELI[k]?DELI[k].cost/2:koli(k)/KOLI,f=fiyat(k),m=f-al;
    h+=`<label class="urun"><span>${K[k][0]}<small class="${m<=0?"eksi":istek(k)<.5?"eksi":""}">${m<=0?"zararına":istek(k)<.5?"çok pahalı":"kâr "+(+m.toFixed(1))}</small></span><em>${+al.toFixed(1)}</em><input type="number" inputmode="numeric" min="1" max="9999" data-k="${k}" value="${f}"></label>`}
   h+=dug("sifir",0,"Önerilen fiyatlara dön",true,"tam")}
 else if(PNL==="banka"){const lim=krediLimit();h+=dug("sigorta",0,S.sigorta?`Sigortayı iptal et<br><small>haftalık ${para(sigortaUcreti())} ödüyorsun · yangına karşı korumalısın</small>`:`Yangın sigortası yaptır<br><small>haftalık ${para(sigortaUcreti())}</small>`,true,"tam"+(S.sigorta?" gri":""))+`<div class="ana"><small>Çekebileceğin kredi</small><strong>${para(lim)}</strong></div>`+
   sat("Teminat: binalar ve arsalar",para(binaDegeri()))+sat("Teminat: araçlar",para(aracDegeri()))+sat("Teminat: 20 haftalık kazanç",para(gunlukKazanc()*20))+sat("Kredi borcun",para(krediBorc()),krediBorc()?"eksi":"")+
   `<p>Teminatın %70'i kadar kredi alırsın. Taksit her hafta sonunda kasadan çıkar. 3 hafta üst üste ödeyemezsen banka en değerli malına el koyar.</p><h3>Vade</h3>`+
   Object.keys(VADE).map(v=>dug("vade",v,`${v} hafta · faiz %${Math.round(faizOran(v)*100)}`,true,+v===KVADE?"":"gri")).join(" ")+`<h3>Tutar</h3>`+krediYaz(lim,dug);
   const sec=[250000,500000,1000000,2000000,5000000,10000000].filter(n=>n<=lim);if(lim>0&&!sec.includes(lim))sec.push(lim);
   h+=sec.length?sec.map(n=>dug("kredi",n,`${para(n)} çek<br><small>haftalık taksit ${para(Math.ceil(n*(1+faizOran(KVADE))/KVADE))}</small>`,true,"tam")).join(""):`<p>Teminatın yetmiyor. Bina, araç al ya da işlerini büyüt.</p>`;
   if(S.kredi?.length)h+=`<h3>Açık kredilerin</h3>`+S.kredi.map((k,i)=>sat(`${para(k.ana)} · taksit ${para(k.taksit)}`,"kalan "+para(k.kalan))+dug("kapat_kredi",i,onT("kapat_kredi",i,`Erken kapat · ${para(kapama(k))}`),S.money>=kapama(k),onC("kapat_kredi",i,"tam"))).join("")}
 else if(PNL==="personel"){h+=sat("Toplam maaş, her hafta",para(maaslar()))+`<h3>Kaç kişi?</h3>`+[[1,"×1"],[5,"×5"],[10,"×10"],[20,"×20"],[50,"×50"],[100,"×100"],[0,"En çok"]].map(([q,t])=>dug("adet",q,t,true,ADET===q?"":"gri")).join(" ");
   for(const r in KADRO){const K_=KADRO[r],n=adet(r),max=azami(r),kA=r==="tezgahtar"?1:Math.max(0,Math.min(ADET||1e9,max-n,Math.floor(S.money/K_.ise))),kC=r==="tezgahtar"?1:Math.max(0,Math.min(ADET||1e9,n)),sart=K_.merkez&&!S.yapi?.merkez?"Holding Merkezi lazım":r==="mudur"&&isletme().length<2?"En az 2 işletme lazım":S.money<K_.ise?"Paran yetmiyor":"";
    h+=`<div class="kart arac"><div><b>${K_.ad}</b> ${n?`<i>${n} kişi</i>`:""}<small>${K_.is}${r==="tezgahtar"&&n?`<br><b>${ogrenme()}</b>`:""}<br>İşe alma ${para(K_.ise)} · maaş ${para(K_.maas)}</small>${n<max&&sart?`<small class="eksi">${sart}</small>`:""}</div><div>${dug("al",r,`İşe al${kA>1?" ×"+kA:""}`,n<max&&!sart&&!(r==="tezgahtar"&&S.work&&!S.work.yari))}${dug("cikar",r,onT("cikar",r,`Çıkar${kC>1?" ×"+kC:""}`),n>0,onC("cikar",r))}${r==="tezgahtar"?dug("yetki",0,S.yetki?"Yetkiyi al":"Yetki ver",!!(n&&tecrube()>=USTA)):""}</div></div>`}}
 else{h+=sat("Park yeri",`${aracSayisi()} / ${park()}`)+`<h3>Kaç araç?</h3>`+[[1,"×1"],[5,"×5"],[10,"×10"],[50,"×50"],[100,"×100"],[0,"En çok"]].map(([q,t])=>dug("adet",q,t,true,ADET===q?"":"gri")).join(" ")+`<p>Her nakliye garajı seviyesi 2 park yeri açar. Aynı anda birden fazla sefer için şoför gerekir.</p>`;
   for(const a in ARAC){const A=ARAC[a],n=S.fleet[a]||0,sart=aracSayisi()>=park()?`Park yeri dolu (${park()}): garaj aç ya da bir aracı bırak`:S.money<A.kira?`Kiralamak için ${para(A.kira)} lazım, kasanda ${para(S.money)}`:S.money<A.al?"Satın almaya paran yetmiyor, kiralayabilirsin":"";
    const L_=ADET||1e9,fk_=filo(a)-yoldaki(a),kAl=Math.max(0,Math.min(L_,park()-aracSayisi(),Math.floor(S.money/A.al))),kKi=Math.max(0,Math.min(L_,park()-aracSayisi(),Math.floor(S.money/A.kira))),kBi=S.kiralik[a]&&S.kiraGun?.[a]!==S.day?Math.max(0,Math.min(L_,S.kiralik[a],fk_)):0,kSat=Math.max(0,Math.min(L_,n,fk_));
    h+=`<div class="kart arac"><div><b>${A.ad}</b> ${n?`<i>${n} senin</i>`:""} ${S.kiralik[a]?`<i>${S.kiralik[a]} kirada</i>`:""}<small>${A.is}<br>Satın al ${para(A.al)} · haftalık bakım ${para(A.bakim)}<br>Kirala: haftalık ${para(A.kira)}</small>${ADET!==1?`<small>Seçili: alırsan ${kAl} araç = ${para(kAl*A.al)}${kSat?` · satarsan ${kSat} araç = +${para(kSat*A.al*.6)}`:""}</small>`:""}${sart?`<small class="eksi">${sart}</small>`:""}${S.kiralik[a]&&!(filo(a)>yoldaki(a)&&S.kiraGun?.[a]!==S.day)?`<small class="eksi">${S.kiraGun?.[a]===S.day?"Bu hafta kiraladın, haftaya bırakabilirsin.":"Araç seferde, dönünce bırakabilirsin."}</small>`:""}${n?(x_=>`<small class="${x_?"":"eksi"}">Elinde ${n} · seferde ${yoldaki(a)} · satılabilir ${x_}${x_?"":" (araç seferde, dönünce satabilirsin)"}</small>`)(Math.max(0,Math.min(n,filo(a)-yoldaki(a)))):""}</div><div>${dug("arac",a,ADET===1?"Satın al":`Al ×${kAl}`,kAl>0)}${dug("kirala",a,ADET===1?"Kirala":`Kirala ×${kKi}`,kKi>0,"gri")}${dug("birak",a,onT("birak",a,ADET===1?"Kirayı bitir":`Bitir ×${kBi}`),kBi>0,onC("birak",a))}${dug("sat",a,onT("sat",a,kSat>1?`Sat ×${kSat}`:"Sat "+para(A.al*.6)),kSat>0,onC("sat",a))}</div></div>`}}
 if(PNL==="finans")h+=`<h3>Oyun</h3>`+sat("Toplam oynama süresi",sureYaz(S.oynSn||0))+sat("Bu oturum",sureYaz(OYS))+dug("fps",0,S.fps===60?"Akıcılık: 60 kare (pil çok yer)":S.fps===30?"Akıcılık: 30 kare":"Akıcılık: Pil tasarrufu (20 kare)",true,"gri")+dug("kal",0,KAL==="yuksek"?"Görüntü: Keskin (pil çok yer)":"Görüntü: Normal (pil tasarrufu)",true,"gri")+slotBolumu(dug,onT,onC)+dug("bastan",0,"Sıfırdan başla (eskisi silinir)",true,"tam kirmizi");
 {const y_=el_.scrollTop;el_.innerHTML=h;el_.scrollTop=y_}}
let KRT=0,ADET=1;
const krediYaz=(lim,dug)=>lim<10000?"":`<div style="margin:6px 0 10px"><input id="krTutar" type="text" inputmode="numeric" autocomplete="off" placeholder="İstediğin tutarı yaz (en çok ${para(lim)})" value="${KRT?KRT.toLocaleString("tr-TR"):""}" style="width:100%;box-sizing:border-box;padding:13px;font-size:16px;border-radius:10px;border:1px solid #3a4756;background:#0f151b;color:#fff"><div id="krOn" style="font-size:12px;color:#9fb0c0;margin:6px 2px 8px">${krediOnizle(KRT,lim)}</div>`+dug("kredi_yaz",0,"Yazdığım tutarı çek",true,"tam")+`</div>`;
const krediOnizle=(n,lim)=>!n?"Tutarı yaz, haftalık taksiti burada görürsün.":n>lim?`Limitin ${para(lim)}, bunu aşamazsın.`:n<10000?"En az 10.000 TL.":`Haftalık taksit ${para(Math.ceil(n*(1+faizOran(KVADE))/KVADE))} · ${KVADE} hafta · toplam geri ödeme ${para(Math.round(n*(1+faizOran(KVADE))))}`;
document.getElementById("pn").addEventListener("input",e=>{if(e.target.id!=="krTutar")return;const n=+String(e.target.value).replace(/\D/g,"").slice(0,12)||0;KRT=n;e.target.value=n?n.toLocaleString("tr-TR"):"";document.getElementById("krOn").textContent=krediOnizle(n,krediLimit())});
document.getElementById("pn").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const{a,v}=b.dataset;DEF.neden=(b.textContent||"").trim().split("\n")[0].replace(/\s*·.*$/,"").slice(0,40)||null;
 if(a==="kapat"){panelKapa();return}
 if(a==="bastan"){sifirlaSor();return}
 if(a==="yapi_git"){const m=YAPILAR.find(q=>q.id===v);if(m){panelKapa();bolgeGit(m.g);yapiKart(m)}return}
 if(a==="yeni_sakla"){const n=slotBos();if(!n)return;panelKapa();card={t:"Yeni oyun başlasın mı?",lines:[`Şu anki oyunun Kayıt ${n}'e saklanır.`,"İstediğin zaman Finans > Oyun bölümünden dönersin."],btns:[{t:"Vazgeç",fn:()=>{}},{c:"#2b6f9c",t:"Evet, yeni oyun",fn:()=>{save();localStorage.setItem(SLOT(n),JSON.stringify(S));sifirla();return"yeni"}}]};return}
 if(a==="slot_yukle"){const k=slotOku(v);if(!k)return;save();localStorage.setItem(SLOT(v),JSON.stringify(S));S=k;save();location.reload();return}
 if(["cikar","kapat_kredi","birak","sat","slotsil"].includes(a)){if(!(ONAY&&ONAY.a===a&&ONAY.v==v&&Date.now()-onZ>350)){if(ONAY&&ONAY.a===a&&ONAY.v==v)return;ONAY={a,v};onZ=Date.now();setTimeout(()=>{ONAY=null;if(PNL)panelCiz()},3500);panelCiz();return}}else ONAY=null;
 if(a==="sekme"){PNL=v;document.getElementById("pnic").scrollTop=0}
 else if(a==="sifir")S.price={};
 else if(a==="vade")KVADE=+v;
 else if(a==="sigorta")S.sigorta=!S.sigorta;
 else if(a==="kredi")krediCek(+v);
 else if(a==="kredi_yaz"){const lim=krediLimit(),n=Math.floor(Math.min(KRT,lim)/10000)*10000;if(KRT<10000)S.news="En az 10.000 TL yaz.";else if(KRT>lim)S.news=`Limitin ${tl(lim)}. En fazla bu kadar çekebilirsin.`;else{krediCek(n);KRT=0}}
 else if(a==="kapat_kredi"){const k=S.kredi[+v];if(!k||S.money<kapama(k))return;S.money-=kapama(k);S.kredi.splice(+v,1)}
 else if(a==="al"){const K_=KADRO[v];if(S.money<K_.ise)return;if(v==="tezgahtar"){S.money-=K_.ise;devral();S.staff=true;if(C.phase==="city")startStaff()}else{const k=Math.min(ADET||1e9,azami(v)-adet(v),Math.floor(S.money/K_.ise));if(k<=0)return;S.money-=k*K_.ise;S.crew[v]=(S.crew[v]||0)+k;S.news=`${k} ${K_.ad.toLowerCase()} işe alındı`;yetkiliAl()}}
 else if(a==="yetki"){if(S.staff&&tecrube()>=USTA)S.yetki=!S.yetki}
 else if(a==="cikar"){if(v==="tezgahtar"){devral();S.tec=0;S.yetki=false;S.staff=false;if(C.phase==="city")startStaff()}else{const k=Math.min(ADET||1e9,S.crew[v]||0);S.crew[v]-=k;S.news=`${k} kişi çıkarıldı`}}
 else if(a==="fps"){S.fps=S.fps===60?20:S.fps===30?60:30;save()}else if(a==="kal"){save();try{localStorage.setItem("tezgah-kalite",KAL==="yuksek"?"normal":"yuksek")}catch(e){}location.reload();return}
 else if(a==="slotsil"){localStorage.removeItem(SLOT(v))}
 else if(a==="adet")ADET=+v;
 else if(a==="arac"){const k=Math.min(ADET||1e9,park()-aracSayisi(),Math.floor(S.money/ARAC[v].al));if(k<=0)return;S.money-=k*ARAC[v].al;S.fleet[v]=(S.fleet[v]||0)+k;S.news=`${k} ${ARAC[v].ad} satın alındı`}
 else if(a==="kirala"){const k=Math.min(ADET||1e9,park()-aracSayisi(),Math.floor(S.money/ARAC[v].kira));if(k<=0)return;S.money-=k*ARAC[v].kira;S.kiralik[v]=(S.kiralik[v]||0)+k;(S.kiraGun??={})[v]=S.day}
 else if(a==="birak"){const k=Math.min(ADET||1e9,S.kiralik[v]||0,filo(v)-yoldaki(v));if(k<=0||S.kiraGun?.[v]===S.day)return;S.kiralik[v]-=k}
 else if(a==="sat"){const k=Math.min(ADET||1e9,S.fleet[v]||0,filo(v)-yoldaki(v));if(k<=0)return;S.money+=ARAC[v].al*.6*k;S.fleet[v]-=k;S.news=`${k} ${ARAC[v].ad} satıldı`}
 beep(700,.08);save();panelCiz()});
document.getElementById("pn").addEventListener("change",e=>{const i=e.target.closest("input[data-k]");if(!i)return;const k=i.dataset.k,v=Math.round(+i.value);S.price??={};
 if(!v||v<1||v>9999||v===refF(k))delete S.price[k];else S.price[k]=v;save();const y=document.getElementById("pnic").scrollTop;panelCiz();document.getElementById("pnic").scrollTop=y});
/* çıkınca oyun durur ve kaydedilir; dönünce "Devam et" ile kaldığın yerden sürer */
function kaydet(){if(C.phase!=="city"||!S.name)return;if(cam){S.cam={x:cam.x,y:cam.y};S.zm=ZM;S.rot=ROT}save()}
function cik(){if(!S.name||C.phase==="name")return;durdu=true;drag=null;cut=null;pour=false;pan=null;kaydet()}
document.addEventListener("visibilitychange",()=>{if(document.hidden)cik()});
addEventListener("pagehide",cik);
setInterval(()=>{if(!durdu)kaydet()},3000);
{const donus=!!S.name;ROT=S.rot||0;if(S.cam)cam={...S.cam};start();if(donus&&!S.bankrupt)durdu=true}
requestAnimationFrame(loop);
