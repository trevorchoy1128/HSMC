import sys,os,json,subprocess,glob
from rapidocr import RapidOCR, OCRVersion
M="/tmp/dl/onnxocr/x/onnxocr/models/ppocrv5/"
e=RapidOCR(params={"Det.ocr_version":OCRVersion.PPOCRV5,"Rec.ocr_version":OCRVersion.PPOCRV5,
 "Det.model_path":M+"det/det.onnx","Rec.model_path":M+"rec/rec.onnx","Rec.rec_keys_path":M+"ppocrv5_dict.txt",
 "Global.use_cls":False,"Global.log_level":"error",
 "EngineConfig.onnxruntime.intra_op_num_threads":2})
jobs=[l.rstrip("\n").split("|") for l in open(sys.argv[1])]
for pdf,page,outd in jobs:
    o=os.path.join(outd,"p%03d"%int(page))
    if os.path.exists(o+".json"): continue
    subprocess.run(["pdftoppm","-r","220","-gray","-f",page,"-l",page,"-singlefile","-png",pdf,o],stderr=subprocess.DEVNULL)
    r=e(o+".png")
    res=[]
    if r.boxes is not None:
        for b,t,s in zip(r.boxes,r.txts,r.scores): res.append({"b":[[float(x) for x in p] for p in b],"t":t,"s":float(s)})
    json.dump(res,open(o+".json","w"),ensure_ascii=False)
    os.remove(o+".png")
    print(o,flush=True)
