#!/usr/bin/env python3
"""Duman testi: oyunu açar, liman/gemi/zoom/döndürme/seviye ve rastgele dokunmayı dener.
Herhangi bir sayfa hatası ya da oyun içi __hata varsa başarısız olur. Kullanım: python3 tests/smoke.py"""
import os,random,sys
from playwright.sync_api import sync_playwright
YOL="file://"+os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","index.html")
sorun=[]
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':360,'height':640}); err=[]
    g.on('pageerror',lambda e:err.append(str(e.stack or e)[:300]))
    g.goto(YOL); g.wait_for_timeout(300)
    g.fill('#adi','Test'); g.click('#adok'); g.wait_for_timeout(300)
    hata=lambda:g.evaluate("window.__hata")
    def kontrol(ad):
        h=hata()
        if h or err: sorun.append((ad,h[:2],err[:2]))
    g.evaluate("()=>{S.h={boss:999,ihale:999,olay:999};S.money=900000000;S.lvl=40;card=null;fx=null;limanKur()}")
    # 1) liman seviyeleri x gemi tipleri x kargolar
    r=g.evaluate("""()=>{const o=[];for(let lv=1;lv<=5;lv++){S.port.lv=lv;for(const t of Object.keys(GEMI))for(const k of Object.keys(KARGO)){S.port.gemi=[{tip:t,yol:{mal:k,left:30,sure:60}}];try{binaDegeri();sermaye();draw()}catch(e){o.push(lv+t+k+' '+e.message)}}}return o.slice(0,3)}""")
    if r: sorun.append(("liman",r))
    # 2) 20 gemi (rıhtım sayısı)
    g.evaluate("()=>{S.port.lv=5;const k=Object.keys(GEMI);S.port.gemi=[];for(let i=0;i<20;i++)S.port.gemi.push({tip:k[i%k.length],yol:i%2?{mal:Object.keys(KARGO)[0],left:30,sure:60}:null})}")
    g.wait_for_timeout(800); kontrol("20 gemi")
    # 3) zoom ve döndürme
    for z in (.5,.8,1.3,1): 
        g.evaluate("(z)=>{ZM=z}",z); g.wait_for_timeout(200)
        for _ in range(4): g.evaluate("()=>{ROT=(ROT+1)%4;kamSinir()}"); g.wait_for_timeout(120)
    kontrol("zoom/dönme")
    # 4) seviyeler ve gün sonu
    for l in (1,10,30,60,100):
        g.evaluate("(l)=>{S.lvl=l;card=null;fx=null}",l); g.wait_for_timeout(250)
    g.evaluate("()=>{card=null;gunSonu();openPanel()}"); g.wait_for_timeout(300); kontrol("seviye/gün sonu")
    # 5) rastgele dokunma
    random.seed(11)
    for k in range(250):
        if k%6==0: g.evaluate("()=>{card=null}")
        bb=g.evaluate("()=>{const r=cv.getBoundingClientRect();return [r.x,r.y,r.width/360]}")
        g.mouse.click(bb[0]+random.randint(0,359)*bb[2],bb[1]+random.randint(90,600)*bb[2]); g.wait_for_timeout(25)
        if k%50==0: g.evaluate("()=>{cam.x+=(Math.random()-.5)*900;cam.y+=(Math.random()-.5)*900;kamSinir()}")
    kontrol("rastgele dokunma")
    b.close()
if sorun:
    for s in sorun: print("HATA:",s)
    sys.exit(1)
print("duman testi: TEMİZ")
