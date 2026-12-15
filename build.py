#!/usr/bin/env python3
"""src/ parçalarını sırayla birleştirip index.html üretir (tek dosya oyun)."""
import glob,os
d=os.path.dirname(os.path.abspath(__file__))
parça=sorted(glob.glob(os.path.join(d,"src","*")))
out="".join(open(p,encoding="utf-8").read() for p in parça)
open(os.path.join(d,"index.html"),"w",encoding="utf-8").write(out)
print("index.html yazıldı:",len(out),"bayt,",len(parça),"parça")
