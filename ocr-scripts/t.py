import sys,time
from rapidocr_onnxruntime import RapidOCR
e=RapidOCR()
t=time.time()
r,_=e(sys.argv[1])
print(time.time()-t)
for b,txt,s in r: print(int(b[0][1]),int(b[0][0]),s,txt)
