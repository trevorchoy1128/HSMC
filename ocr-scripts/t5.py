import sys,time
from rapidocr import RapidOCR, OCRVersion
M="/tmp/dl/onnxocr/x/onnxocr/models/ppocrv5/"
e=RapidOCR(params={"Det.ocr_version":OCRVersion.PPOCRV5,"Rec.ocr_version":OCRVersion.PPOCRV5,
 "Det.model_path":M+"det/det.onnx","Rec.model_path":M+"rec/rec.onnx","Rec.rec_keys_path":M+"ppocrv5_dict.txt",
 "Global.use_cls":False,"Global.log_level":"error"})
for f in sys.argv[1:]:
  t=time.time(); r=e(f); print(f, time.time()-t, file=sys.stderr)
  for b,txt,s in zip(r.boxes,r.txts,r.scores): print(int(b[0][1]),int(b[0][0]),round(float(s),2),txt)
