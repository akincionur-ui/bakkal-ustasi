/* ---------- gerçekçi çizim: bir kez çiz, sakla, her karede yapıştır ---------- */
const tohum=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const RES=DPR,SPR={};
function tuval(w,h,ciz){const c=document.createElement("canvas");c.width=Math.ceil(w*RES);c.height=Math.ceil(h*RES);const eski=x;x=c.getContext("2d");x.scale(RES,RES);ciz();x=eski;return c}
function sprite(key,w,h,ax,ay,ciz){return SPR[key]??={c:tuval(w,h,()=>{x.translate(ax,ay);ciz()}),w,h,ax,ay}}
const bas=(s,a,b)=>x.drawImage(s.c,a-s.ax,b-s.ay,s.w,s.h);
const grad=(x0,y0,x1,y1,c0,c1)=>{const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);return g};
const cizgi=(a,b,c,d,col,w=1)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
/* prizma: u yüz boyunca (0-1), v yukarı */
const YUZ=(w,side)=>(u,v)=>side?[w/2*u,w/4*(1-u)-v]:[-w/2+w/2*u,w/4*u-v];
const dortgen=(P,u0,u1,v0,v1,c)=>poly([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],c);
function golge(w,z){const s=Math.min(46,z*.75);for(const[k,al]of[[1.12,.07],[1,.1],[.86,.1]])poly([[-w/2*k,0],[0,w/4*k],[w/2*k+s,-w/8+s*.28],[s*.7,-w/4+s*.1]],`rgba(12,18,14,${al})`)}
function govde(w,z,c){const L=YUZ(w,0),R=YUZ(w,1);
 x.fillStyle=grad(0,-z,0,w/4,shade(c,.86),shade(c,.66));dortgen(L,0,1,0,z,x.fillStyle);
 dortgen(R,0,1,0,z,grad(0,-z,0,w/4,shade(c,1.14),shade(c,.92)));
 dortgen(L,0,1,0,3,"#0004");dortgen(R,0,1,0,3,"#0003");cizgi(0,w/4,0,w/4-z,"#ffffff30",.8)}
function pencereler(w,z,rnd01,taban=4){for(const side of[0,1]){const P=YUZ(w,side),kat=Math.floor((z-taban-3)/11),n=Math.max(2,Math.floor(w/18));
 for(let f=0;f<kat;f++){const v=taban+f*11;dortgen(P,0,1,v-.6,v,"#0002");
  for(let i=0;i<n;i++){const u=(i+.22)/n,du=.56/n,r=rnd01();dortgen(P,u-.012,u+du+.012,v+1.6,v+9.4,side?"#e9e4da":"#b8b2a8");
   dortgen(P,u,u+du,v+2.3,v+8.7,r<.18?(side?"#f1d79a":"#c9ae74"):side?(r<.6?"#6f8da3":"#547184"):(r<.6?"#4d6577":"#3a4f5f"));
   cizgi(...P(u+du/2,v+2.3),...P(u+du/2,v+8.7),"#ffffff55",.5);dortgen(P,u-.02,u+du+.02,v+1,v+1.8,"#0004")
   if(r>.82){dortgen(P,u-.05,u+du+.05,v,v+1.6,"#d8d2c6");for(let q=0;q<=3;q++)cizgi(...P(u-.04+q*(du+.08)/3,v+1.6),...P(u-.04+q*(du+.08)/3,v+4.6),"#2f353b",.5);cizgi(...P(u-.04,v+4.6),...P(u+du+.04,v+4.6),"#2f353b",.8)}}}}}
function duzCati(w,z,c,r){const h=w/2;diamond(0,-z,w+3,h+1.5,shade(c,1.2));diamond(0,-z+.3,w-5,h-2.5,"#6e6b66");diamond(0,-z+1,w-10,h-5,"#807c75");
 for(let i=0;i<3;i++){const a=(r()-.5)*w*.45,b=-z+(r()-.5)*h*.35;if(r()<.6){box(a,b,9,4.5,4,"#b9bcbf");el(a,b-4.4,2.4,1.1,"#55595e")}else{cizgi(a,b,a,b-5,"#444");box(a,b-4,7,3.5,6,"#d9dcdf")}}
 if(r()<.5)for(let i=0;i<3;i++)poly([[-w*.18+i*7,-z-1],[-w*.18+i*7+6,-z+2],[-w*.18+i*7+9,-z-3],[-w*.18+i*7+3,-z-6]],"#2c4a68")}
function kiremit(w,z,y,c="#a9553c"){const h=w/2,T=[0,-z-h/2],R=[w/2+2,-z],B=[0,-z+h/2+1],L=[-w/2-2,-z],A=[-w*.16,-z-y-w*.08],Z=[w*.16,-z-y+w*.08];
 poly([L,T,A],shade(c,.8));poly([T,R,Z,A],shade(c,.95));poly([L,A,Z,B],shade(c,.74));poly([B,Z,R],shade(c,1.18));
 for(let i=1;i<6;i++){const k=i/6,m=(p,q)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];cizgi(...m(L,A),...m(B,Z),"#0002",.7);cizgi(...m(B,Z),...m(R,Z),"#0002",.7)}
 cizgi(...A,...Z,shade(c,1.4),1.4);cizgi(...L,...B,"#0005",1);cizgi(...B,...R,"#0004",1);box(w*.14,-z-y*.55,7,3.5,8,"#c9bfb0")}
function vitrin(w,awn){const L=YUZ(w,0),R=YUZ(w,1);
 dortgen(R,.04,.96,0,16,"#2b3138");dortgen(R,.08,.6,3,14,grad(0,-14,w/2,0,"#cfe6f0","#5f7f92"));for(let i=0;i<4;i++)dortgen(R,.11+i*.12,.19+i*.12,3,7+i%2*2,["#b8533f","#c9a23f","#5d8a55","#4f6f9c"][i]);
 dortgen(R,.66,.92,0,14,"#3d2e24");dortgen(R,.69,.89,5,12,"#8fb0c0");
 dortgen(L,.1,.9,4,14,grad(-w/2,-14,0,0,"#8aa9ba","#3f5666"));for(let i=1;i<4;i++)cizgi(...L(i*.23,4),...L(i*.23,14),"#22282e",.8);
 const n=8;for(let i=0;i<n;i++){const a=R(i/n,19),b=R((i+1)/n,19),c=[b[0]+3,b[1]+8],d=[a[0]+3,a[1]+8];poly([a,b,c,d],i%2?"#e8e2d6":awn)}
 cizgi(...[R(0,19)[0]+3,R(0,19)[1]+8],...[R(1,19)[0]+3,R(1,19)[1]+8],"#0006",1)}
function besik(w,z,c){const h=w/2,y=w*.16,A=[-w/4,-z+h/4-y],Z=[w/4,-z-h/4-y];
 poly([[-w/2,-z],[0,-z-h/2],Z,A],shade(c,.85));poly([[-w/2,-z],[0,-z+h/2],A],shade(c,.6));poly([A,Z,[w/2,-z],[0,-z+h/2]],shade(c,1.15));
 for(let i=1;i<11;i++){const k=i/11;cizgi(A[0]+(Z[0]-A[0])*k,A[1]+(Z[1]-A[1])*k,w/2*k,-z+h/2*(1-k),"#0003",.8)}cizgi(...A,...Z,"#fff6",1.2)}
function agac(a,b,k,r){el(a+7*k,b+2,11*k,4.5*k,"#0c120e40");cizgi(a,b,a,b-9*k,"#5a4330",2.4*k);
 for(const[c,n,dy,R]of[["#2f4a32",7,13,8],["#40623f",9,15,6],["#587d4e",8,18,4.5],["#749663",5,20,2.8]])for(let i=0;i<n;i++)el(a+(r()-.55)*11*k,b-dy*k+(r()-.5)*9*k,R*k*(.6+r()*.4),R*k*(.55+r()*.35),c)}
function selvi(a,b,k){el(a+5,b+1,7*k,3*k,"#0c120e40");el(a,b-13*k,4.6*k,15*k,"#2c4630");el(a-1.2,b-15*k,2.4*k,11*k,"#47684a")}
function konteyner(a,b,c){box(a,b,22,11,10,c,shade(c,1.1));for(let i=1;i<6;i++){cizgi(a-11+i*1.85,b+i*.93,a-11+i*1.85,b+i*.93-10,"#0004",.6);cizgi(a+i*1.85,b+5.5-i*.93,a+i*1.85,b-4.5-i*.93,"#0003",.6)}}
/* bina türleri */
function bina(o){const w=o.w,z=o.z,key=[o.id,o.t||"",o.c,z,w,o.awn||"",o.gx,o.gy].join();
 return sprite(key,w+110,z+w+50,w/2+10,z+w/2+28,()=>{const r=tohum(((o.gx+90)*131+(o.gy+90)*977)*7+3);
  if(o.t==="ev"&&z-4>64){const y=z-4;kule(w*.7,y,o.c,r,4);return}
  if(o.t==="ev"){const y=z-4;golge(w*.7,y);govde(w*.7,y,o.c);pencereler(w*.7,y,r);kiremit(w*.7,y,13);return}
  if(o.t==="garaj"){diamond(0,0,w+12,w/2+6,"#8b8a86");golge(w*.6,z);x.save();x.translate(-10,-6);govde(w*.66,z,o.c);besik(w*.66,z,"#9aa4ac");const R=YUZ(w*.66,1);for(const u of[.1,.55]){dortgen(R,u,u+.34,0,15,"#3a4046");for(let v=3;v<15;v+=3)cizgi(...R(u,v),...R(u+.34,v),"#ffffff22",.6)}x.restore();
   aracCiz(14,14,.62,"#c99a2e");aracCiz(28,6,.62,"#6f7f8c");return}
  if(o.t==="liman"){diamond(0,0,w+16,w/2+8,"#8f8b82");golge(w*.7,z);x.save();x.translate(-6,-8);govde(w*.68,z-6,o.c);besik(w*.68,z-6,"#8e9aa3");const R=YUZ(w*.68,1);dortgen(R,.25,.75,0,14,"#33393f");x.restore();
   konteyner(-20,12,"#9a4a3e");konteyner(-2,21,"#3e688c");konteyner(-20,2,"#b08a36");konteyner(14,13,"#56775a");
   for(const q of[22,34]){cizgi(q,8,q,-38,"#c8922c",2.4)}cizgi(12,-38,46,-38,"#d9a23a",3);cizgi(28,-38,28,-18,"#333",.8);konteyner(28,-12,"#9a4a3e");return}
  if(z>64&&o.id!=="ev"&&o.t!=="depo"&&o.t!=="firin"){kule(w,z,o.c,r,24,()=>vitrin(w,o.awn||"#9c4239"));return}
  golge(w,z);govde(w,z,o.c);
  if(o.id==="ev"){pencereler(w,z,r);if(z<34)kiremit(w,z,11,["#a9553c","#8f4a37","#b5683f"][Math.floor(r()*3)]);else duzCati(w,z,o.c,r);if(z>110){cizgi(0,-z-6,0,-z-34,"#9aa4ac",2);el(0,-z-35,2.2,2.2,"#e04b3a")}
   const R=YUZ(w,1);dortgen(R,.42,.56,0,9,"#4a3628");return}
  if(o.t==="depo"){besik(w,z,"#96a0a6");const R=YUZ(w,1);dortgen(R,.15,.7,0,17,"#41474d");for(let v=3;v<17;v+=3)cizgi(...R(.15,v),...R(.7,v),"#ffffff22",.6);for(const[a,b]of[[26,16],[34,11],[28,8]])box(a,b,11,5.5,7,"#b3854f");return}
  pencereler(w,z,r,24);if(o.t==="firin"){kiremit(w,z,12);box(-w*.2,-z-4,9,4.5,14,"#8d5b45");for(let i=0;i<3;i++)el(-w*.2+i*4,-z-24-i*6,4+i*1.6,3+i,"#ffffff55")}else duzCati(w,z,o.c,r);
  if(z>110){cizgi(0,-z-6,0,-z-34,"#9aa4ac",2);el(0,-z-35,2.2,2.2,"#e04b3a")}vitrin(w,o.awn||"#9c4239")})}
function kule(w,z,c,r,taban,tabanFn){const T=z<=130?[[w,Math.round(z*.55)],[w*.8,z-Math.round(z*.55)]]:[[w,Math.round(z*.42)],[w*.82,Math.round(z*.31)],[w*.62,z-Math.round(z*.42)-Math.round(z*.31)]];
 golge(w,z);let acc=0;T.forEach(([tw,th],i)=>{x.save();x.translate(0,-acc);govde(tw,th,c);pencereler(tw,th,r,i?4:taban);
  if(i<T.length-1){diamond(0,-th,tw+3,tw/2+1.5,shade(c,1.2));diamond(0,-th,tw-7,tw/2-3.5,shade(c,.92));for(const[u,v]of[[-tw*.2,-th],[tw*.18,-th+2]])box(u,v,7,3.5,3,"#b9bcbf")}else duzCati(tw,th,c,r);x.restore();if(i===0&&tabanFn)tabanFn();acc+=th});
 if(z>110){cizgi(0,-acc-6,0,-acc-34,"#9aa4ac",2);el(0,-acc-35,2.2,2.2,"#e04b3a")}}
function aracCiz(a,b,k,c,yon=1){const P=(dx,dy)=>[a+dx*k*yon,b+dy*k];el(a+4*k,b+9*k,26*k,9*k,"#0c120e40");
 const kutu=(dx,dy,w,h,z,col)=>{const[p,q]=P(dx,dy),L=[p-w/2*k,q],B=[p+0,q+h/2*k],R=[p+w/2*k,q],T=[p,q-h/2*k],Z=z*k,U=v=>[v[0],v[1]-Z];
  poly([L,B,U(B),U(L)],shade(col,.7));poly([B,R,U(R),U(B)],shade(col,1));poly([U(L),U(B),U(R),U(T)],shade(col,1.18))};
 for(const[dx,dy]of[[-14,2],[2,10],[12,15]]){el(...P(dx,dy),4.4*k,4.8*k,"#16181b");el(...P(dx,dy),1.8*k,2*k,"#8b9095")}
 kutu(-7,-3,34,17,19,"#dedad0");kutu(14,8,19,10,13,c);const[p,q]=P(14,8);poly([[p-7*k,q-7*k],[p,q-3.6*k],[p,q-9.6*k],[p-7*k,q-13*k]],"#31465a");poly([[p+1*k,q-3.6*k],[p+8*k,q-7*k],[p+8*k,q-12.6*k],[p+1*k,q-9.4*k]],"#5d7a92")}
const truck=(a,b,k,c)=>aracCiz(a,b,k*1.25,c);
/* zemin: büyük harita, görünen parçalar çizilip saklanır */
const PB=384,ZC=new Map();
function karo(i,j){const key=ROT+"|"+i+","+j;let c=ZC.get(key);if(c){ZC.delete(key);ZC.set(key,c);return c}
 c=tuval(PB,PB,()=>{const eski=cam;cam={x:-i*PB,y:-j*PB};x.fillStyle="#647152";x.fillRect(0,0,PB,PB);
  const s0=Math.floor((j*PB-40)/(TH/2)),s1=Math.ceil(((j+1)*PB+40)/(TH/2)),d0=Math.floor((i*PB-60)/(TW/2)),d1=Math.ceil(((i+1)*PB+60)/(TW/2));
  for(let s_=s0;s_<=s1;s_++)for(let d=d0;d<=d1;d++){if((s_+d)%2)continue;const[gx,gy]=dun((s_+d)/2,(s_-d)/2),{a,b}=iso(gx,gy),r=tohum(((gx+90)*131+(gy+90)*977)*13+7);r();r();
   if(sea(gx,gy)){diamond(a,b,TW+1.5,TH+1,gx>8?"#2f627c":"#3c7189")}
   else if(road(gx,gy)){diamond(a,b,TW+1.5,TH+1,"#a8a59c");const P=(u,v)=>{[u,v]=RL(u,v);return[a+(u-v)*TW/2,b+(u+v)*TH/2]},yx=her(gx,3),yy=her(gy,3);
    if(yx&&yy){poly([P(-.5,-.34),P(.5,-.34),P(.5,.34),P(-.5,.34)],"#4a4e54");poly([P(-.34,-.5),P(.34,-.5),P(.34,.5),P(-.34,.5)],"#4a4e54")}
    else{const boy=yy,Q=(t,n)=>boy?P(t,n):P(n,t),v_=boy?gx:gy;poly([Q(-.5,-.34),Q(.5,-.34),Q(.5,.34),Q(-.5,.34)],"#4a4e54");
     cizgi(...Q(-.5,-.34),...Q(.5,-.34),"#d8d5cc",1.2);cizgi(...Q(-.5,.34),...Q(.5,.34),"#77746d",1.6);for(const t of[-.34,.14])cizgi(...Q(t,0),...Q(t+.2,0),"#e3dfd0",1.3);
     for(let t=-.5;t<.5;t+=.25){cizgi(...Q(t,-.5),...Q(t,-.34),"#0001",.6);cizgi(...Q(t,.34),...Q(t,.5),"#0001",.6)}
     if(her(v_,2)||her(v_,4)){const t0=her(v_,2)?.22:-.38;for(let n=-.28;n<.3;n+=.12)poly([Q(t0,n),Q(t0+.16,n),Q(t0+.16,n+.06),Q(t0,n+.06)],"#d9d6cc")}}}
   else{const bl=bolgeAl(gx,gy);diamond(a,b,TW+1.5,TH+1,bl?SEHIRLER[bl].zemin[Math.abs(gx+gy)%2]:["#68765a","#6d7b5e","#647355"][Math.abs(gx*3+gy*7)%3]);
    for(let k=0;k<22;k++){const u=r()-.5,v=r()-.5;el(a+(u-v)*TW/2,b+(u+v)*TH/2,1+r()*2.6,.6+r()*1.2,bl?"#00000018":["#57664a55","#7f8c6b55","#8a825f44"][k%3])}
    if(sea(gx+1,gy)){const P=(u,v)=>{[u,v]=RL(u,v);return[a+(u-v)*TW/2,b+(u+v)*TH/2]};poly([P(.12,-.5),P(.5,-.5),P(.5,.5),P(.12,.5)],"#9d978a");cizgi(...P(.5,-.5),...P(.5,.5),"#d5cfbf",2.5);for(let v=-.4;v<.5;v+=.3){const q=P(.4,v);el(q[0],q[1],2,1.4,"#4b4f55")}}}}
  cam=eski});
 ZC.set(key,c);if(ZC.size>18)ZC.delete(ZC.keys().next().value);return c}
function zeminCiz(now){x.fillStyle="#647152";x.fillRect(-400,-700,1160,2040);const X0=180-180/ZM,X1=180+180/ZM,Y0=320-320/ZM,Y1=320+320/ZM;
 for(let i=Math.floor((X0-cam.x)/PB);i<=Math.floor((X1-cam.x)/PB);i++)for(let j=Math.floor((Y0-cam.y)/PB);j<=Math.floor((Y1-cam.y)/PB);j++)
  x.drawImage(karo(i,j),Math.round((cam.x+i*PB)*RES)/RES,Math.round((cam.y+j*PB)*RES)/RES,PB+.5,PB+.5);
 for(let gx=7;gx<13;gx++)for(let gy=-16;gy<26;gy++){if(!sea(gx,gy))continue;const{a,b}=iso(gx,gy);if(a<X0-40||a>X1+40||b<Y0-20||b>Y1+20)continue;for(let i=0;i<3;i++){const w=Math.sin(now*1.3+gx*2+gy+i*2);rr(a-22+i*16+w*4,b-7+i*6,9+w*3,1,`rgba(220,240,250,${.16+w*.1})`,0)}}}
function things(){const L=[],used=new Set();const gorunur=(gx,gy)=>{const{a,b}=iso(gx,gy);const E_=1/ZM-1;return a>-170-180*E_&&a<530+180*E_&&b>-60-320*E_&&b<820+320*E_};
 const add=(g,o)=>{used.add(g[0]+","+g[1]);if(gorunur(...g))L.push({gx:g[0],gy:g[1],...o})};
 add([2,2],{id:"mine",ad:S.name||"Bakkal",c:S.up.market?"#3f7d6b":"#c2915c",z:S.up.market?46:32,w:70,awn:S.up.market?"#c9992f":"#9c4239",me:true});
 for(const k of acikArsa()){if(S.merkezG&&ARSALAR[k][0]===S.merkezG[0]&&ARSALAR[k][1]===S.merkezG[1])continue;const p=S.plots?.[k];if(p){const T=TIP[p.t],G=grupBul(k);if(G.length>1){const lv=Math.max(...G.map(j=>S.plots[j].lv));
    add(ARSALAR[k],{id:"plot",k,t:p.t,dev:true,tab:S.plots[G.slice().sort()[0]].tab||0,adT:S.plots[G.slice().sort()[0]].ad,c:T.c,awn:T.awn,w:84,z:T.z+12+8*Math.min(3,G.length-1)+(lv-1)*8,me:true,grup:G,bos:G.some(j=>malli(S.plots[j])&&!stokGun(S.plots[j]))});continue}
   add(ARSALAR[k],{id:"plot",k,t:p.t,tab:p.tab||(p.neon?4:0),adT:p.ad||T.ad,ad:`${p.ad||T.ad}${p.lv>1?" "+p.lv:""}${malli(p)&&!stokGun(p)?" · MAL YOK":""}`,c:T.c,z:T.z+(p.lv-1)*(p.t==="ev"?15:12),w:70,awn:T.awn,me:true})}
   else if(S.rb?.[k]){const b=S.rb[k],r=S.rk2[b.r],T=TIP[b.t];add(ARSALAR[k],{id:"plot",k,t:b.t,ad:`${r.ad.split(" ")[0]} · ${T.ad}${b.lv>1?" "+b.lv:""}`,c:r.c,awn:shade(r.c,.7),z:T.z+(b.lv-1)*15,w:70,rc:r.c})}
   else add(ARSALAR[k],S.taken?.[k]?(S.taken[k]==="d"?{id:"plot",k,ad:"Demir",c:"#6a3a40",z:42,w:68,awn:"#2c1a1d"}:{id:"plot",k,ad:S.taken[k]==="r"?"Rakip":S.taken[k],c:["#7b6f78","#6f7f8c","#8a7a62","#6c7f73","#85707f"][S.taken[k].length%5],z:24+(S.taken[k].length%3)*8,w:66}):S.ihaleYer?.k===k&&S.ihaleYer.tip?{id:"plot",k,t:S.ihaleYer.tip,ad:"İHALE · "+TIP[S.ihaleYer.tip].ad,c:TIP[S.ihaleYer.tip].c,awn:TIP[S.ihaleYer.tip].awn,z:TIP[S.ihaleYer.tip].z+12,w:70}:{id:"plot",k,lot:true})}
 for(const a of avmListe())if(S.avm?.[a.id])add(a.g,{id:"avm",av:a.id,ad:`${S.name||""} AVM`,c:"#d8d2c4",z:40+S.avm[a.id].lv*16,w:150,me:true});
 add(LG,{id:S.port?"port":"portyeri",z:S.port?60:20,me:true});
 for(const m of YAPILAR){if(m.id==="merkez"){if(S.yapi?.merkez&&S.merkezG)add(S.merkezG,{id:"yapi",m,z:360,ad:m.ad,me:true});continue}add(m.g,yapiVar(m)?{id:"yapi",m,z:m.id==="hastane"?84:50,ad:m.ad,me:true}:{id:"yapiyeri",m,z:20})}
 for(const m of SEMTLER)if(!semtAcik(m.id)){[...m.arsa].forEach(k=>add(ARSALAR[k],{id:"kilit",lot:true,sm:m}));add(m.tabela,{id:"tabela",lot:true,sm:m})}
 for(const r of RIVALS)if(!S.yikik?.[r.ad]&&!(S.ozel?.["Z"+r.g[0]+"_"+r.g[1]]&&!rakipAcik(r))&&(!r.semt||semtAcik(r.semt)))add(r.g,S.alinan?.[r.ad]?{id:"rakip",ad:r.ad+" · senin"+((S.alinanLv?.[r.ad]||1)>1?" "+S.alinanLv[r.ad]+" kat":""),c:r.c,z:(r.gun>1?44:32)+((S.alinanLv?.[r.ad]||1)-1)*14,w:70,awn:shade(r.c,.75),r,me:true}:rakipAcik(r)?{id:"rakip",ad:r.ad,c:r.c,z:r.gun>1?44:32,w:70,awn:shade(r.c,.75),r}:{id:"bos",lot:true,r});
 for(const a of avmListe())if(S.avm?.[a.id])for(const k of a.arsa)used.add(ARSALAR[k].join());

 for(const m of YAPILAR)for(const g of m.kare||[])used.add(g.join());
 for(const id in SEHIRLER){const H=SEHIRLER[id],acik=sehirAcik(id);
  H.ys.forEach((gy,j)=>H.xs.forEach((gx,i)=>{if(acik){const t_=S.sehir?.[id]?.[j*3+i];add([gx,gy],{id:"parsel",sid:id,n:j*3+i,v:t_,z:t_==null?14:H.tur[t_].z,lot:false})}else if(i!==1||j!==1)add([gx,gy],{id:"kilit",lot:true,sm:sehirKilit(id)})}));
  if(!acik)add([H.xs[1],H.ys[1]],{id:"tabela",lot:true,sm:sehirKilit(id)})}
 for(let gx=-16;gx<8;gx++)for(let gy=-15;gy<23;gy++){if(used.has(gx+","+gy)||road(gx,gy)||sea(gx,gy)||!gorunur(gx,gy))continue;const h=((gx*7+gy*13+1100)%11),bl=bolgeAl(gx,gy);
  if(bl){if(h<3)add([gx,gy],{id:"park"});continue}
  if(h<5)add([gx,gy],{id:"ev",...(S.evler?.[gx+","+gy]?{ad:"Senin",me:true}:{}),c:["#c9bca8","#a9b4bc","#bda794","#b2a8b6","#afb7a7"][(gx*3+gy*5+500)%5],z:[[1,1],[1,0],[0,1]].some(([i,j])=>used.has((gx-i)+","+(gy-j)))?16:20+(h*11)%42,w:56});else if(h<8)add([gx,gy],{id:"park"})}
 DOLU=new Set([...used,"2,2"]);
 for(const o of L)if(o.id==="park")DOLU.delete(o.gx+","+o.gy);
 return L.sort((p,q)=>dz(p.gx,p.gy)-dz(q.gx,q.gy)||p.gx-q.gx)}
function avmBina(o){const w=o.w,z=o.z;return sprite(["avm",o.av,z].join(),w+120,z+w+60,w/2+60,z+w/2+30,()=>{const r=tohum(311);
 diamond(0,0,168,84,"#a9a69d");golge(w,z);govde(w,z,o.c);
 for(const yan of[0,1]){const P=YUZ(w,yan);for(let v=22;v<z-6;v+=16){dortgen(P,.04,.96,v,v+11,yan?"#6fa3bd":"#4f7f98");for(let i=1;i<9;i++)cizgi(...P(.04+i*.102,v),...P(.04+i*.102,v+11),"#e9e4da",.9)}
  dortgen(P,.04,.96,2,16,"#2b3138");for(let i=0;i<5;i++)dortgen(P,.08+i*.18,.21+i*.18,3,13,i%2?"#f2d58a":"#cfe6f0");dortgen(P,.02,.98,17,20,yan?"#9c4239":"#7d332c")}
 duzCati(w,z,o.c,r);el(0,-z-4,28,13,"#41586a");el(0,-z-9,21,11,"#8fc3da");el(-6,-z-12,8,4,"#e6f6fc88");
 aracCiz(-70,14,.55,"#9a4a3e");aracCiz(62,20,.55,"#3e688c",-1);aracCiz(2,34,.55,"#c99a2e")})}
function gemiCiz(a,b,tip){const k={silep:.75,konteyner:1,dev:1.25,mega:1.5}[tip],c=GEMI[tip].c,P=(u,v)=>[a+(u-v)*k,b+(u+v)*k*.5];
 el(a,b+8*k,44*k,16*k,"#0c203044");
 const g=[P(-34,-10),P(22,-10),P(38,0),P(22,10),P(-34,10)],U=(q,h)=>[q[0],q[1]-h*k];
 poly([g[4],g[3],U(g[3],11),U(g[4],11)],shade(c,.75));poly([g[3],g[2],U(g[2],11),U(g[3],11)],shade(c,1));poly([g[0],g[4],U(g[4],11),U(g[0],11)],shade(c,.6));poly(g.map(q=>U(q,11)),"#b9b4a8");
 const n=tip==="silep"?2:tip==="konteyner"?3:4;for(let i=0;i<n;i++){const q=P(-14+i*(32/n),0);box(q[0],q[1]-11*k,11*k,7*k,(7+(i%2)*4)*k,["#9a4a3e","#3e688c","#b08a36","#56775a"][i],"#d9d5cb")}
 const q=P(-27,0);box(q[0],q[1]-11*k,11*k,8*k,17*k,"#e4e0d6","#f4f1e9");cizgi(q[0],q[1]-28*k,q[0],q[1]-38*k,"#3a4046",2)}
function limanCiz(a,b){diamond(a,b,150,78,"#8f8b82");diamond(a,b-4,142,72,"#a9a59b");
 box(a-30,b-4,30,16,18,"#86705c","#96a0a6");for(const[u,v,c]of[[4,-18,"#9a4a3e"],[24,-9,"#3e688c"],[6,2,"#b08a36"],[-14,14,"#56775a"],[30,6,"#9a4a3e"]])box(a+u,b+v,18,10,9,c,shade(c,1.15));
 for(const u of[22,46]){cizgi(a+u,b+14,a+u,b-44,"#c8922c",3);cizgi(a+u-10,b+14,a+u,b-10,"#c8922c",1.5);cizgi(a+u-18,b-44,a+u+30,b-44,"#e3aa40",3.5);cizgi(a+u+22,b-44,a+u+22,b-20,"#333",.8);box(a+u+22,b-14,14,8,7,"#3e688c","#5d8ab0")}}
const RIHTIM=[[9.4,5],[9.4,7.2],[10.2,3.8],[10.2,8.4],[11,6]];for(let i=5;i<24;i++){const j=i-5;RIHTIM.push([11.8+(j%3)*.8,3.4+Math.floor(j/3)*.95])}
function gemiler(){return(S.port?.gemi||[]).map((g,i)=>{const k=g.yol?1-g.yol.left/g.yol.sure:0,[gx,gy]=RIHTIM[i]||RIHTIM[i%RIHTIM.length],uz=g.yol?Math.sin(k*Math.PI)*5:0;return{g,gx:gx+uz,gy:gy+uz*.15*(i%2?1:-1)}})}
/* birleşik binanın bir parçası: karoyu tam doldurur, komşusuyla bitişik görünür */
function devBina(o){const z=o.z,w=84;return sprite(["dev",o.t,z,o.gx,o.gy].join(),w+40,z+w+30,w/2+20,z+w/2+8,()=>{const r=tohum(((o.gx+90)*131+(o.gy+90)*977)*7+5);
 if(z>64){kule(w,z,o.c,r,24,()=>vitrin(w,o.awn||"#9c4239"));return}
 govde(w,z,o.c);pencereler(w,z,r,24);vitrin(w,o.awn||"#9c4239");
 diamond(0,-z,w+1,w/2+.5,shade(o.c,1.18));diamond(0,-z,w-16,w/2-8,"#77746d");
 box(-10,-z-1,16,8,7,"#8e9aa3","#b4bec6");el(14,-z+4,11,5,"#41586a");el(14,-z+1,8,4,"#8fc3da")})}
function devTabela(o){const G=o.grup;let gx=0,gy=0;for(const j of G){gx+=ARSALAR[j][0];gy+=ARSALAR[j][1]}const{a,b}=iso(gx/G.length,gy/G.length);
 if(o.tab>0&&o.adT)tabelaCiz(o.adT,a,b-o.z-30,o.tab);else sign(o.adT?`${o.adT} ×${G.length}`:`${devAd(o.t)} ×${G.length}${o.bos?" · MAL YOK":""}`,a,b-o.z-30,"#8a6a2eee","#fff")}
function drawThing(o){const{a,b}=iso(o.gx,o.gy);if(a<-120||a>480||b<-20||b>760)return;
 if(o.id==="port"){limanCiz(a,b);limanEk(a,b,S.port?.lv||1);sign(`${S.name||""} Limanı${(S.port?.lv||1)>1?" · Sv "+S.port.lv:""}`,a,b-70,"#1f5c48ee");return}
 if(o.id==="portyeri"){cizgi(a,b-2,a,b-24,"#3f352a",2);sign("LİMAN YERİ",a,b-30,"#8a6a2eee","#fff");return}
 if(o.id==="yapi"){bas(yapiSprite(o.m),a,b);sign(o.m.id==="merkez"?`${S.name||""} Holding`:o.m.ad,a,b-(o.m.id==="merkez"?450:o.m.kare?66:o.z+10),"#1f5c48ee");return}
 if(o.id==="yapiyeri"){const w=o.m.kare?150:70;diamond(a,b,w,w/2,"#8d806966");cizgi(a,b-2,a,b-22,"#3f352a",2);sign(yapiAcik(o.m)?`${o.m.ad} · kurulabilir`:`${o.m.ad} · KİLİTLİ`,a,b-28,yapiAcik(o.m)?"#8a6a2eee":"#2b323cee",yapiAcik(o.m)?"#fff":"#aab4bf");return}
 if(o.id==="parsel"){const H=SEHIRLER[o.sid];diamond(a,b,74,37,"#00000022");diamond(a,b-1,68,34,H.zemin[0]);
  if(o.v==null){cizgi(a,b,a,b-18,"#3f352a",2);sign("BOŞ",a,b-22,"#1c242dee","#e0bd75")}else{bas(dunyaBina(o.sid,o.v),a,b);sign(H.tur[o.v].ad+((S.sehirLv?.[o.sid]?.[o.n]||1)>1?" · "+S.sehirLv[o.sid][o.n]+". sv":""),a,b-o.z-28,"#1f5c48ee")}return}
 if(o.id==="park"){bas(sprite("park"+((o.gx*3+o.gy+300)%4),110,80,55,56,()=>{const r=tohum(((o.gx*3+o.gy+300)%4)*91+17);selvi(-20,2,1);agac(-4,-7,1,r);agac(14,4,1.15,r);agac(-12,11,.85,r)}),a,b);return}
 if(o.lot){bas(sprite("arsa"+o.id,90,60,45,30,()=>{const r=tohum(77);diamond(0,0,68,34,"#8d8069");for(let i=0;i<70;i++){const u=r()-.5,v=r()-.5;el((u-v)*32,(u+v)*16,.8+r()*1.8,.5+r(),["#6f6350","#a39578","#5f6b47"][i%3])}
   for(let i=0;i<=6;i++){const k=i/6;for(const[p,q]of[[-34+34*k,17*k],[34*k,17-17*k]]){cizgi(p,q,p,q-6,"#cfc6b2",1.2)}}cizgi(-34,-4,0,13,"#cfc6b2",.8);cizgi(0,13,34,-4,"#cfc6b2",.8)}),a,b);
   if(o.id==="kilit"){diamond(a,b,68,34,"#14181ecc");rr(a-6,b-7,12,10,"#d6ab5c",2);x.strokeStyle="#d6ab5c";x.lineWidth=2;x.beginPath();x.arc(a,b-7,4,Math.PI,0);x.stroke()}
   else if(o.id==="tabela"){cizgi(a,b-2,a,b-24,"#3f352a",2);sign(`${o.sm.ad.toLocaleUpperCase("tr-TR")} · ${o.sm.kisa}`,a,b-30,"#8a6a2eee","#fff")}
   else if(o.id!=="bos"){cizgi(a,b-2,a,b-13,"#3f352a",1.5);sign(ozelMi(o.k)?"SENİN ARSAN":"BOŞ",a,b-17,ozelMi(o.k)?"#1f5c48cc":"#1c242dcc",ozelMi(o.k)?"#fff":"#e0bd75",6.5)}return}
 bas(o.id==="avm"?avmBina(o):o.dev?devBina(o):bina(o),a,b);
 if(o.ad&&o.tab>0)tabelaCiz(o.adT||o.ad,a,b-o.z-(o.t==="garaj"||o.t==="depo"?26:30),o.tab);else if(o.ad)sign(o.ad,a,b-o.z-(o.t==="garaj"||o.t==="depo"?26:30),o.id==="mine"?"#8a6a2eee":o.me?"#1f5c48ee":o.rc||"#6e3432ee")}
const GO={a:118,b:580,w:124,h:52},JOB={a:8,b:580,w:104,h:52},HELP={a:248,b:580,w:104,h:52},PEN={a:292,b:12,w:58,h:26};
function drawCity(){semtKontrol();const now=performance.now()/1000,sh=share();cam??={x:180,y:246};
 x.save();x.translate(180,320);x.scale(ZM,ZM);x.translate(-180,-320);
  {zeminCiz(now);
 {const p=iso(9,1.5+Math.sin(now*.12)*1.5);el(p.a,p.b+6,34,9,"#0002");poly([[p.a-30,p.b-4],[p.a+30,p.b+8],[p.a+22,p.b+18],[p.a-26,p.b+6]],"#6b332f");box(p.a-6,p.b-4,26,13,9,"#345f85");box(p.a+12,p.b+2,18,9,15,"#d9d5cb")}
 const mover=[];bossGun(BS.t0==null?0:Math.min(.1,now-BS.t0));BS.t0=now;mover.push({s:dz(BS.gx,BS.gy)+.35,d:()=>bossCiz(now)});
 {const TR=S.trips||[],nT=TR.length,N=Math.min(5,2+Math.min(3,nT)),YOL=[["h",3],["v",-3],["h",-9],["v",3],["h",-3],["v",-9],["h",-15],["v",-15]],RENK=["#7d8a94","#3d6689","#4e6d57"];
 for(let i=0;i<N;i++){const yl=YOL[(i*3+Math.floor(now/90))%YOL.length],ters=i%2,k0=(now*(.018+.004*i)+i*.37)%1,k=ters?1-k0:k0,sap=ters?.17:-.17,tr=i>=2?TR[Math.floor((i-2)*nT/Math.max(1,N-2))]:null;
  const gx=yl[0]==="h"?-15+k*21+0:yl[1]+sap,gy=yl[0]==="h"?yl[1]+sap:-15+k*26,p=iso(gx,gy);
  mover.push({s:dz(gx,gy)+.2,d:()=>{truck(p.a,p.b,tr?(tr.arac==="araba"?.6:tr.arac==="kamyon"?1:.8):.5,tr?(ARAC[tr.arac]?.c||"#d9a12b"):RENK[i%3]);if(i===2&&nT>0){rr(p.a-34,p.b-34,68,14,"#1c242dee",7);tx(`${nT} sefer yolda`,p.a,p.b-27,9,"#e0bd75")}}})}}
 for(let i=0;i<8;i++){const k=(now*.05+i/8)%1,me=i<Math.round(sh*.08),tg=me||!activeRivals().length?[2,2]:activeRivals()[i%activeRivals().length].g,sx=(i*5)%7,gx=sx+(tg[0]-sx)*k,gy=3+(tg[1]-3)*Math.max(0,k*3-2)*.7,p=iso(gx,gy);
  mover.push({s:dz(gx,gy)+.3,d:()=>{el(p.a,p.b+1,4,2,"#0003");rr(p.a-3,p.b-9,6,10,me?"#9c4239":"#34537a",2);el(p.a,p.b-12,3,3,"#b98a68")}})}
 for(const q of gemiler()){const p=iso(q.gx,q.gy);mover.push({s:dz(q.gx,q.gy),d:()=>{gemiCiz(p.a,p.b,q.g.tip);if(q.g.yol){rr(p.a-20,p.b-52,40,13,"#1c242dee",6);tx(`${Math.ceil(q.g.yol.left)} sn`,p.a,p.b-45,9,"#e0bd75")}}})}
 const T_=things();mover.push(...bolgeTabelalari());for(const o of T_)if(o.dev&&o.k===o.grup.slice().sort()[0])mover.push({s:999,d:()=>devTabela(o)});
 [...T_.map(o=>({s:dz(o.gx,o.gy),d:()=>drawThing(o)})),...mover].sort((p,q)=>p.s-q.s).forEach(m=>m.d());
 {const g=gece();if(g>0){x.fillStyle=`rgba(6,12,38,${.62*g})`;x.fillRect(-400,-700,1160,2040);
  x.save();x.globalCompositeOperation="lighter";
  const isik=(a,b,rad,renk)=>{const gr=x.createRadialGradient(a,b,0,a,b,rad);gr.addColorStop(0,`rgba(${renk},${.55*g})`);gr.addColorStop(1,`rgba(${renk},0)`);x.fillStyle=gr;x.fillRect(a-rad,b-rad,rad*2,rad*2)};
  for(const o of things()){if(o.lot||o.id==="bos"||o.id==="park"||o.id==="portyeri"||o.id==="yapiyeri"||o.id==="kilit"||o.id==="tabela"||o.id==="parsel"&&o.v==null)continue;const c=iso(o.gx,o.gy);isik(c.a-9,c.b-8,13,"255,200,110");isik(c.a+11,c.b-12,13,"255,200,110");if(o.me||o.id==="mine"||o.id==="rakip")isik(c.a,c.b+4,30,"255,180,90")}
  for(const o of things())if(o.tab>=3){const c=iso(o.gx,o.gy);isik(c.a,c.b-o.z-30,28+o.tab*9,["","","","80,200,255","255,90,190","255,200,90","255,120,255"][o.tab])}
  x.restore()}}}
 x.restore();
 {const q=risk().d;if(q){rr(RBTN.a,RBTN.b,RBTN.w,RBTN.h,q===2?"#b3261e":"#8a6a2e",8);tx(q===2?"Risk: Yüksek":"Risk: Orta",RBTN.a+RBTN.w/2,RBTN.b+15,11,"#fff")}}
 rr(ROTB.a,ROTB.b,ROTB.w,ROTB.h,"#1a222bee",8);tx("⟳ Çevir",ROTB.a+ROTB.w/2,ROTB.b+14,11,"#9cc4ff");
 rr(MBTN.a,MBTN.b,MBTN.w,MBTN.h,"#1a222bee",8);tx(muzikAcik?"♪ Açık":"♪ Kapalı",MBTN.a+MBTN.w/2,MBTN.b+14,11,muzikAcik?"#e0bd75":"#8f9ba7");
 rr(HBTN.a,HBTN.b,HBTN.w,HBTN.h,"#8a6427",8);tx("Harita",HBTN.a+HBTN.w/2,HBTN.b+15,12,"#fff");if(S.kriz>0){rr(130,164,100,22,"#b3261e",8);tx(`KRİZ · ${S.kriz} gün`,180,175,11,"#fff")}
 {const m=siradaki();if(m){rr(SBTN.a,SBTN.b,SBTN.w,SBTN.h,"#1a222bee",8);fit(yapiAcik(m)?`Sırada: ${m.ad} · kur`:`Sırada: ${m.ad} · ${sartDurum(m)}`,SBTN.a+SBTN.w/2,SBTN.b+15,SBTN.w-10,10,"#e0bd75")}}
 rr(6,6,348,74,"#1a222bf2",8);{const l=seviye();rr(244,9,42,22,"#e0bd75",8);tx(`Sv ${l}`,265,20,13,"#1a222b")}fit(S.name||"",172,20,120,16,"#fff");tx(`${unvan().toUpperCase()}${S.sehirAd?" · "+S.sehirAd.toUpperCase():""} · v${SURUM}`,172,37,9,"#8f9ba7");rr(PEN.a,PEN.b,PEN.w,20,"#24705a",6);tx("Panel",PEN.a+29,PEN.b+10,11,"#fff");
 tx(`${label(S.day)} · ${saatYazi(anlik())}${calisan()?` · ${calisan()} çalışan`:""}`,16,53,11,"#c9d2dc","left");tx(`${tl(S.money||0)}`,344,53,15,S.money<0?"#ff8a7a":"#e0bd75","right");
 {const l=seviye(),a=XPGEREK(l),b=XPGEREK(l+1),p=clamp((xpPuan()-a)/(b-a),0,1);rr(16,62,328,12,"#2a3340",5);rr(16,62,Math.max(10,328*p),12,"#c99a3e",5);tx(p>=1&&dkKalan(l+1)?`Sv ${l+1}'e ${Math.ceil(dkKalan(l+1))} dk oyun kaldı`:`Sv ${l+1}'e %${Math.floor(p*100)}`,180,68,8,"#fff")}
 if(S.bossAktif){rr(12,83,336,17,"#1a222bee",6);tx(`Sen ${benimSayi()}`,20,91.5,10,"#7fe0b4","left");tx(S.kazandi?"ŞEHİR SENİN":`ŞEHİR YARIŞI · hedef ${YARIS}`,180,91.5,9,"#e0bd75");tx(`Demir ${demirSayi()}`,340,91.5,10,"#ff9a8a","right")}
 if(S.rk2){rr(12,83,336,17,"#1a222bee",6);tx(`Sen ${benimSayi()}`,20,91.5,10,"#7fe0b4","left");tx(`Kartal ${rkBina(0).length}`,180,91.5,10,"#8cc4ff");tx(`Aslan ${rkBina(1).length} ›`,340,91.5,10,"#ff9a8a","right")}
 if(S.news){const ny=S.bossAktif||S.rk2?103:85;rr(12,ny,336,20,"#1a222bee",8);fit(S.news,180,ny+10,318,11,"#f0a097")}
 rr(0,572,360,68,"#1a222bf2",0);
 const w=S.work;
 [[JOB,"#8a6427","Nakliye",S.trips?.length?`dönüş ${Math.ceil(Math.min(...S.trips.map(q=>q.left)))} sn`:"sefer yolla"],[GO,"#24705a",S.staff?"Dükkân":"Tezgâha geç",S.staff?"yönet":w&&!w.yari?"çırak satışta":`${Math.round(vSure())} sn = 3 saat`],[HELP,"#3d5f86","Eleman",S.staff?"çalışıyor":"eleman al"]].forEach(([r,c,t1,t2])=>{rr(r.a,r.b,r.w,r.h,c,8);tx(t1,r.a+r.w/2,r.b+20,13,"#fff");tx(t2,r.a+r.w/2,r.b+38,10,"#ffffffbb")});
 if(rafBos()){rr(DOLDUR.a,DOLDUR.b,DOLDUR.w,DOLDUR.h,"#b3261e",10);tx(`RAFLAR AZALDI${malsiz().length?` · ${malsiz().length} dükkân malsız`:""} · detay`,180,DOLDUR.b+DOLDUR.h/2,12,"#fff")}
 rehberCiz();
 if(w){rr(12,544,336,22,"#1a222bee",8);rr(16,548,Math.max(12,328*clamp(1-w.left/(w.sure||SURE),0,1)),14,"#24705a",6);fit(`${w.staff?"Eleman":w.yari?"Elemansız satış":"Çırak"}: ${w.ok} müşteri · bugünkü ciro ${tl(S.gun.sales+w.sales)}`,180,555,316,10,"#fff")}
 if(msgT>0){rr(20,518,320,22,"#e9edf1",8);fit(msg,180,529,306,11,"#15191e")}
 if(MC)mcCiz();if(card)drawCard();fxCiz()}
/* dokunma: sürükleyince harita kayar */
function cityTap(p){
 if(MC){if(MC.t>=MC.dur)MC=null;else MC.t=MC.dur;return}
 if(card&&!fx?.blok){if(!card.sure&&(cardTall()||card.btns.length>5)&&inr(p,KX)){card=null;CSC=null;beep(400,.1);return}if(cardTall()){CSC={y:p.y,sy:card.sy||0,p,moved:false};return}}
 cityTap_(p)}
cv.addEventListener("pointermove",e=>{if(!CSC||!card)return;const p=pos(e);if(Math.abs(p.y-CSC.y)>6)CSC.moved=true;if(CSC.moved){const mx=cardTop().h-632;card.sy=clamp(CSC.sy-(p.y-CSC.y),0,Math.max(0,mx))}});
const cscSon=()=>{const q=CSC;CSC=null;if(q&&!q.moved&&card)cityTap_(q.p)};cv.addEventListener("pointerup",cscSon);cv.addEventListener("pointercancel",()=>{CSC=null});
function cityTap_(p){
 if(fx?.blok){if(fx.t>.9)fx=null;return}
 if(card){const i=card.btns.findIndex((q,i)=>inr(p,B(i)));if(i<0)return;const q=card.btns[i];if(q.ok===false){beep(150,.2);return}const old=card;card=null;DEF.neden=String(q.t||"").replace(/\s*·.*$/,"").slice(0,40);const r=q.fn();beep(700,.1);
  if(r==="yeni"){save();askName();return}save();if(r==="ad")askName();else if(r==="yine")isletmeKart(old.k);else if(r==="nakliye")nakliyeKart();else if(r==="dukkan")dukkanKart();else if(r==="yeni-kart"){}
  return}
 let akt=null;
 if(rafBos()&&inr(p,DOLDUR))akt=()=>raflarKart();
 else if(rehberAdim()&&inr(p,RHB))akt=()=>rehberKart();
 else if(S.rk2&&inr(p,{a:12,b:80,w:336,h:22}))akt=()=>yarisKart();
 else if(inr(p,GO))akt=()=>{if(S.work&&!S.work.yari&&!S.work.staff)say("Dükkân çırakta.");else if(S.staff)dukkanKart();else{devral();morning()}};
 else if(inr(p,JOB))akt=()=>nakliyeKart();
 else if(inr(p,HELP))akt=()=>elemanKart();
 else if(inr(p,PEN))akt=()=>openPanel();
 else if(inr(p,HBTN))akt=()=>haritaKart();
 else if(inr(p,MBTN))akt=()=>muzikDegis();
 else if(inr(p,ROTB))akt=()=>donder(1);
 else if(inr(p,ISIM))akt=()=>{if(S.yapi?.merkez&&S.merkezG){bolgeGit(S.merkezG);S.news="Holding Merkezi"}else yapiKart(YAPILAR.find(q=>q.id==="merkez"))};
 else if(siradaki()&&inr(p,SBTN))akt=()=>{const m=siradaki();yapiGoster(m);yapiKart(m)};
 else if(risk().d&&inr(p,RBTN))akt=()=>riskKart();
 if(!akt&&(p.y<(S.rk2?102:84)||p.y>572))return;
 pan={x:p.x,y:p.y,cx:cam.x,cy:cam.y,moved:false,akt}}
const ptr=new Map();let twist=null;
cv.addEventListener("pointerdown",e=>{ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===2&&C.phase==="city"){const[a_,b_]=[...ptr.values()];twist={a0:Math.atan2(b_.y-a_.y,b_.x-a_.x),done:false,d0:Math.hypot(b_.x-a_.x,b_.y-a_.y),z0:ZM};pan=null}});
cv.addEventListener("pointermove",e=>{if(ptr.has(e.pointerId))ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(twist&&ptr.size>=2){const[a_,b_]=[...ptr.values()];if(twist.d0>20)ZM=clamp(twist.z0*Math.hypot(b_.x-a_.x,b_.y-a_.y)/twist.d0,.5,1.3);}if(twist&&ptr.size>=2&&!twist.done){const[a_,b_]=[...ptr.values()];let d_=Math.atan2(b_.y-a_.y,b_.x-a_.x)-twist.a0;while(d_>Math.PI)d_-=2*Math.PI;while(d_<-Math.PI)d_+=2*Math.PI;if(Math.abs(d_)>.5){twist.done=true;donder(d_>0?1:-1)}}});
const ptrSon=e=>{ptr.delete(e.pointerId);if(ptr.size<2)twist=null};cv.addEventListener("pointerup",ptrSon);cv.addEventListener("pointercancel",ptrSon);
cv.addEventListener("pointermove",e=>{if(!pan||C.phase!=="city")return;const p=pos(e),dx=(p.x-pan.x)/ZM,dy=(p.y-pan.y)/ZM;if(Math.hypot(dx*ZM,dy*ZM)>8)pan.moved=true;if(pan.moved){cam.x=pan.cx+dx;cam.y=pan.cy+dy;kamSinir()}});
cv.addEventListener("pointerup",e=>{const q=pan;pan=null;if(!q||q.moved||C.phase!=="city"||card)return;if(q.akt){q.akt();return}const p=(p0=>({x:180+(p0.x-180)/ZM,y:320+(p0.y-320)/ZM}))(pos(e));
 {const b_=iso(BS.gx,BS.gy);if(Math.abs(p.x-b_.a)<16&&p.y>b_.b-46&&p.y<b_.b+6){bossKart();return}}
 let hit=things().filter(o=>{if(o.id==="bos")return false;if(o.id==="park")return false;const c=iso(o.gx,o.gy);if(o.id==="yapi"||o.id==="yapiyeri"){const big=!!o.m.kare;return Math.abs(p.x-c.a)<(big?75:44)&&p.y>c.b-(big?60:o.z+20)&&p.y<c.b+(big?36:22)}if(o.id==="port"||o.id==="portyeri")return Math.abs(p.x-c.a)<(o.id==="port"?75:40)&&p.y>c.b-70&&p.y<c.b+38;if(o.id==="avm")return Math.abs(p.x-c.a)<75&&p.y>c.b-o.z-30&&p.y<c.b+36;return Math.abs(p.x-c.a)<(o.lot?44:40)&&p.y>c.b-(o.z||14)-(o.id==="ev"?18:38)&&p.y<c.b+26}).sort((a,b)=>oncelik(a)-oncelik(b)).pop();
 /* boş büyük yapı yeri yalnız kendi karosu ya da tabelasıyla seçilir */
 if(hit?.id==="yapiyeri"&&!hit.m.kare){const d=(p.x-cam.x)/(TW/2),u=(p.y-cam.y)/(TH/2),c=iso(hit.gx,hit.gy);
  if(!((vv=>Math.round((u+d)/2)===vv[0]&&Math.round((u-d)/2)===vv[1])(gor(hit.gx,hit.gy)))&&!(Math.abs(p.x-c.a)<36&&p.y>c.b-40&&p.y<c.b-18)){const q=things().filter(o=>o.id==="ev"&&Math.abs(p.x-iso(o.gx,o.gy).a)<36&&p.y>iso(o.gx,o.gy).b-o.z-14&&p.y<iso(o.gx,o.gy).b+20).pop();hit=q}}
 {const d_=(p.x-cam.x)/(TW/2),u_=(p.y-cam.y)/(TH/2),r0=Math.round((u_+d_)/2),r1=Math.round((u_-d_)/2);
  const ct=things().find(o=>o.id==="plot"&&o.k&&!S.plots[o.k]&&ozelMi(o.k)&&(v=>v[0]===r0&&v[1]===r1)(gor(o.gx,o.gy)));if(ct&&(!hit||hit.id==="plot"||hit.id==="park"||iso(ct.gx,ct.gy).b>iso(hit.gx,hit.gy).b))hit=ct
  const bo=ct?null:things().find(o=>o.id==="bos"&&o.r&&(v=>v[0]===r0&&v[1]===r1)(gor(o.gx,o.gy)));if(bo&&(!hit||hit.id==="plot"||hit.id==="park"||iso(bo.gx,bo.gy).b>iso(hit.gx,hit.gy).b)){rezervKart(bo.r);return}}
 {const bk=bosKaro(p);if(bk&&(!hit||hit.id==="park"||(hit.id==="ev"&&p.y>iso(hit.gx,hit.gy).b+6)||(hit.id==="plot"&&(!S.plots[hit.k]||iso(bk[0],bk[1]).b>iso(hit.gx,hit.gy).b)))){araziKart(...bk);return}}
 if(!hit)return;if(hit.id==="tabela"||hit.id==="kilit")kilitKart(hit.sm);else if(hit.id==="mine")dukkanKart();else if(hit.id==="avm")avmKart(hit.av);else if(hit.id==="yapi"||hit.id==="yapiyeri")yapiKart(hit.m);else if(hit.id==="parsel")parselKart(hit.sid,hit.n);else if(hit.id==="port")limanKart();else if(hit.id==="portyeri")card={t:"Liman yeri",lines:isletme("liman").length?["Antreponu açtın, limanı kurabilirsin."]:["Önce kıyıdaki arsaya Liman antreposu kur.",`Sonra büyük liman: ${tl(LIMAN_BEDEL)}.`],btns:[...(isletme("liman").length?[{c:"#8a6427",t:`Büyük liman kur · ${tl(LIMAN_BEDEL)}`,sub:need(LIMAN_BEDEL)||"Gemi alabilirsin",ok:S.money>=LIMAN_BEDEL,fn:()=>{limanKur()}}]:[]),close]};else if(hit.id==="ev")evKart(hit);else if(hit.id==="rakip"){if(S.alinan[hit.r.ad])alinanKart(hit.r);else rakipKart(hit.r.ad)}
 else if(S.plots[hit.k])isletmeKart(hit.k);else arsaKart(hit.k)});

/* patron: haritada gezer, ekibe seslenir */
const BS={gx:3,gy:3,yol:[],bekle:2,say:"",hedef:null,t0:null};
function bossYol(){const ks=Object.keys(S.plots||{}).filter(k=>ARSALAR[k]&&!kapaliMi(k));let tx,ty;
 if(ks.length&&Math.random()<.85){const k=ks[rnd(ks.length)],g=ARSALAR[k];BS.hedef=k;tx=clamp(3+6*Math.round((g[0]-3)/6),-15,3);ty=clamp(g[1],-15,21)}
 else{BS.hedef=null;tx=3-6*rnd(3);ty=3+6*(rnd(4)-1)}
 const y3=clamp(3+6*Math.round((BS.gy-3)/6),-15,21),onH=(BS.gy-3)%6===0,pts=[];
 if(!onH){pts.push([BS.gx,y3]);pts.push([tx,y3])}else pts.push([tx,BS.gy]);
 pts.push([tx,ty]);BS.yol=pts.filter(q=>Math.hypot(q[0]-BS.gx,q[1]-BS.gy)>.01||true)}
function bossKonus(){const p=BS.hedef&&S.plots[BS.hedef];let L=["Hep birlikte büyüyoruz!","Ekip, bu şehri biz kuracağız!","Maaşlar zamanında, moral yüksek!","Çalışan arkadaşlar, aferin size!"];
 if(S.money<0)L=["Kasa ekside, dikkatli olalım ekip!"];
 else if(p&&TIP[p.t]){if(TIP[p.t].g&&malli(p)&&!stokGun(p))L=["Raflar boş, mal alınsın hemen!"];else if(TUR.includes(p.t))L=sezon()>1.3?["Sezon çok iyi, turist akını var!"]:sezon()<.7?["Kış geldi, dişimizi sıkacağız."]:["Sahile turist geliyor, hazır olun!"];else L=[`${TIP[p.t].ad} ekibi, ciroyu patlatıyoruz!`,"Müşteriye güleryüz, ekip!"]}
 BS.say=L[rnd(L.length)];BS.bekle=3.6}
function bossGun(dt){if(C.phase!=="city"||!dt)return;if(BS.bekle>0){BS.bekle-=dt;if(BS.bekle<=0)BS.say="";return}
 if(!BS.yol.length){bossYol();return}
 const[w0,w1]=BS.yol[0],dx=w0-BS.gx,dy=w1-BS.gy,d=Math.hypot(dx,dy),st=.9*dt;
 if(d<=st){BS.gx=w0;BS.gy=w1;BS.yol.shift();if(!BS.yol.length)bossKonus()}else{BS.gx+=dx/d*st;BS.gy+=dy/d*st}}
function bossCiz(now){const p=iso(BS.gx,BS.gy),yur=BS.bekle<=0,sw=yur?Math.sin(now*9)*2.4:0,st=(S.patron??0)%4;
 const[c1,c2,c3]=[["#1f2933","#c23a32","#d9d2c0"],["#2f6f8f","#e8e2d0","#3b4a5a"],["#8a6b4a","#f2efe6","#4a3f35"],["#7a2f5a","#e8d8e0","#2a2a33"]][st];
 x.save();x.translate(p.a,p.b);x.scale(1.3,1.3);x.translate(-p.a,-p.b);el(p.a,p.b+1,8,3,"#0004");rr(p.a-4.5+sw*.3,p.b-9,4,9,c3,1);rr(p.a+.5-sw*.3,p.b-9,4,9,c3,1);
 rr(p.a-6,p.b-22,12,14,c1,3);if(st===2)rr(p.a-4.5,p.b-17,9,9,c2,2);else rr(p.a-1,p.b-21,2.4,10,c2,1);
 rr(p.a-9,p.b-21+sw*.2,3,10,c1,1.5);if(yur)rr(p.a+6,p.b-21-sw*.2,3,10,c1,1.5);else rr(p.a+6.5,p.b-31+Math.sin(now*10)*2,3,10,c1,1.5);
 el(p.a,p.b-27,4.8,5,"#d9ad88");el(p.a,p.b-30,5,2.8,st===3?"#4a2a22":"#2b2320");x.restore();
 if(BS.bekle>0&&BS.say){const w=Math.min(200,BS.say.length*5.1+18),bx=p.a;rr(bx-w/2,p.b-68,w,20,"#fffffff2",9);poly([[bx-4,p.b-49],[bx+4,p.b-49],[bx,p.b-43]],"#fffffff2");fit(BS.say,bx,p.b-58,w-10,9,"#1d2630")}}
function bossKart(){card={t:`${S.name||"Patron"} · Patron`,lines:[`${S.sehirAd||"Şehir"} · Seviye ${seviye()}`,`Ekipte ${calisan().toLocaleString("tr-TR")} kişi çalışıyor`,BS.say||"Şehri geziyor, ekibi dinliyor."],btns:[{t:"Yanına git",fn:()=>{bolgeGit([BS.gx,BS.gy])}},close]};beep(520,.1)}

/* canlı maç: sahada iki takım, top, goller, tribünde bölünen renkler */
const MCP=["#d9a12b","#c23a32","#2f7fb8","#3f9a5b","#8a4fb0","#e8e2d0","#e86f2c","#2cb5b0"];
const MCF=[[.5,.95],[.15,.78],[.38,.8],[.62,.8],[.85,.78],[.15,.6],[.38,.62],[.62,.62],[.85,.6],[.38,.42],[.62,.42]];
function mcBaslat(d){const dk=()=>2+rnd(87),ev=[];for(let i=0;i<d.a;i++)ev.push({dk:dk(),k:0,gol:1});for(let i=0;i<d.b;i++)ev.push({dk:dk(),k:1,gol:1});
 for(let i=0,n=3+rnd(3);i<n;i++)ev.push({dk:dk(),k:rnd(2),sans:1});ev.push({dk:dk(),k:rnd(2),kart:1});ev.sort((p,q)=>p.dk-q.dk);
 const hash=s=>[...s].reduce((t,c)=>(t*31+c.charCodeAt(0))>>>0,7),c1=hash(d.ad)%8;let c2=hash(d.opp)%8;const GR=[0,1,2,3,4,5,0,2];while(GR[c2]===GR[c1])c2=(c2+1)%8;
 return{...d,t:0,dur:18,ev,i:0,sa:0,sb:0,fl:0,top:{x:.5,y:.5},hdf:{x:.5,y:.5},hT:0,yaz:"Hakem düdüğü çaldı, maç başladı!",yT:3,c:[MCP[c1],MCP[c2]],p:[],gT:0,yari:false,son:false}}
function mcGuncelle(d){const M=MC;M.t+=d;M.fl=Math.max(0,M.fl-d);M.yT-=d;M.gT=Math.max(0,M.gT-d);M.hT-=d;const dk=Math.min(90,M.t/M.dur*90);
 while(M.i<M.ev.length&&dk>=M.ev[M.i].dk){const e=M.ev[M.i++],ad=e.k?M.opp:M.ad,hx=.5+(Math.random()-.5)*.2;
  if(e.gol){e.k?M.sb++:M.sa++;M.hdf={x:hx,y:e.k?1.02:-.02};M.hT=2;M.fl=1.2;M.gT=1.8;M.yaz=`GOL! ${e.dk}' · ${ad}`;M.yT=3;e.k=e.k;
   for(let q=0;q<40;q++)M.p.push({x:180+(Math.random()-.5)*60,y:330,vx:(Math.random()-.5)*260,vy:-Math.random()*320-60,r:2+Math.random()*4,c:M.c[e.k]});[523,659,784,1047].forEach((f,j)=>setTimeout(()=>beep(f,.15),j*110))}
  else if(e.sans){M.hdf={x:hx,y:e.k?.9:.1};M.hT=1;M.yaz=`${e.dk}' ${ad} şut çekti: ${["direkten döndü!","kaleci çıkardı!","auta gitti!","az farkla dışarı!"][rnd(4)]}`;M.yT=3;beep(330,.1)}
  else{M.yaz=`${e.dk}' Sarı kart! ${ad} oyuncusu uyarıldı`;M.yT=3;beep(250,.15)}}
 if(!M.yari&&dk>=45){M.yari=true;M.yaz=`İlk yarı bitti: ${M.sa}-${M.sb}`;M.yT=2.5}
 if(!M.son&&M.t>=M.dur){M.son=true;M.yaz=`Düdük! Maç bitti: ${M.sa}-${M.sb}`;M.yT=3;beep(700,.3)}
 if(M.hT<=0&&M.gT<=0){const nx=M.ev[M.i],yak=nx&&nx.dk-dk<4,k=yak?nx.k:rnd(2);M.hdf={x:.15+Math.random()*.7,y:yak?(k?.5+Math.random()*.4:.1+Math.random()*.4):.1+Math.random()*.8};M.hT=.8+Math.random()*.6}
 const f=Math.min(1,d*(M.gT>0?5:3.2));M.top.x+=(M.hdf.x-M.top.x)*f;M.top.y+=(M.hdf.y-M.top.y)*f;
 for(const q of M.p){q.vy+=500*d;q.x+=q.vx*d;q.y+=q.vy*d}M.p=M.p.filter(q=>q.y<640);
 if(M.t>=M.dur+2)MC=null}
function mcCiz(){const M=MC,dk=Math.min(90,Math.floor(M.t/M.dur*90)),X0=30,Y0=150,W=300,H=370,px=n=>X0+n*W,py=n=>Y0+n*H,son=M.ev[M.i-1];
 x.fillStyle="#0b1118";x.fillRect(0,0,360,640);x.fillStyle=M.c[0]+"26";x.fillRect(0,0,180,640);x.fillStyle=M.c[1]+"26";x.fillRect(180,0,180,640);
 for(let s=0;s<2;s++){const sx=s?332:0;x.fillStyle=M.c[s]+"55";x.fillRect(sx,Y0,28,H);const cheer=M.fl>0&&son&&son.gol&&son.k===s;
  for(let r=0;r<26;r++)for(let c=0;c<3;c++){const j=cheer?Math.abs(Math.sin(M.t*14+r+c))*5:Math.sin(M.t*3+r*1.7+c)*1;x.fillStyle=M.c[s];x.fillRect(sx+4+c*8,Y0+6+r*14-j,5,6)}}
 for(let i=0;i<8;i++){x.fillStyle=i%2?"#2f7a3f":"#348646";x.fillRect(X0,Y0+i*H/8,W,H/8+1)}
 x.strokeStyle="#ffffffcc";x.lineWidth=2;x.strokeRect(X0,Y0,W,H);x.beginPath();x.moveTo(X0,py(.5));x.lineTo(X0+W,py(.5));x.stroke();x.beginPath();x.arc(px(.5),py(.5),34,0,7);x.stroke();
 x.strokeRect(px(.25),Y0,W*.5,H*.16);x.strokeRect(px(.25),py(.84),W*.5,H*.16);x.fillStyle="#fff";x.fillRect(px(.4),Y0-6,W*.2,6);x.fillRect(px(.4),Y0+H,W*.2,6);
 const t=M.t;for(let k=0;k<2;k++)MCF.forEach(([bx,by],i)=>{const yy=k?1-by:by,f=i===0?.06:.3,nx=bx+(M.top.x-bx)*f+Math.sin(t*2.3+i*1.7+k)*.014,ny=yy+(M.top.y-yy)*f+Math.cos(t*2.1+i*1.3+k)*.012;
  el(px(nx),py(ny)+1.5,6,5.5,"#0007");el(px(nx),py(ny),5.5,5.5,i===0?(k?"#e8e2d0":"#7fe0b4"):M.c[k]);el(px(nx),py(ny)-1.6,2.4,2.4,"#f2d3b3")});
 el(px(M.top.x)+1,py(M.top.y)+3,4,2,"#0008");el(px(M.top.x),py(M.top.y),4.2,4.2,"#fff");
 rr(20,52,320,64,"#161e27",10);rr(28,60,6,48,M.c[0],3);rr(326,60,6,48,M.c[1],3);fit(M.ad,100,76,128,12,"#fff");fit(M.opp,260,76,128,12,"#fff");
 tx(`${M.sa} - ${M.sb}`,180,82,30,"#e0bd75");tx(`${dk}'`,180,106,12,"#9fb0c0");fit(`${M.seyirci.toLocaleString("tr-TR")} seyirci · lig ${M.sira}. sıra`,180,132,300,10,"#9fb0c0");
 rr(20,548,320,44,"#161e27",10);fit(M.yaz,180,570,300,13,"#fff");tx(M.t>=M.dur?"Dokun: sonuç":"Dokun: maçı geç",180,616,10,"#6b7a89");
 for(const q of M.p){x.fillStyle=q.c;x.fillRect(q.x,q.y,q.r*1.6,q.r)}
 if(M.gT>0){x.save();x.translate(180,330);const sc=1+Math.sin(M.gT*6)*.08;x.scale(sc,sc);x.font="bold 54px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.lineWidth=7;x.strokeStyle="#000";x.strokeText("GOOOL!",0,0);x.fillStyle="#ffdf6b";x.fillText("GOOOL!",0,0);x.restore()}
 if(M.fl>0){x.fillStyle=`rgba(255,255,255,${M.fl*.22})`;x.fillRect(0,0,360,640)}}
