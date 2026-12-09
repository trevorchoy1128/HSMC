import sys,os,json,re,glob
from opencc import OpenCC
CC=OpenCC("s2hk")
NOISE=[re.compile(p) for p in [r"^寫?於?邊界以外的答案", r"請在此貼上電腦條碼", r"^香港.?共.?書館$", r"PUBLIC|LIBRAR|HONG ?KONG", r"將不予評閱", r"以外的答案", r"不予評"]]
FOOT=re.compile(r"(20\d\d)\s*-?\s*DSE\s*-?\s*HMSC\s*(\d)\s*-\s*\d+")
def lines_of(boxes,W):
    items=[]
    for d in boxes:
        xs=[p[0] for p in d["b"]]; ys=[p[1] for p in d["b"]]
        x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys); w,h=x1-x0,y1-y0
        t=CC.convert(d["t"].strip())
        if not t: continue
        xc=(x0+x1)/2
        if (xc<0.07*W or xc>0.93*W) and (h>1.8*w or len(t)<=2): continue   # vertical margin text
        if any(n.search(t) for n in NOISE): continue
        if d["s"]<0.6 and len(t)<=2: continue
        if re.fullmatch(r"[A-Z ]{3,14}",t) and set(t.replace(" ",""))<=set("HONGKPUBLICRARIESY"): continue
        items.append(dict(x0=x0,x1=x1,yc=(y0+y1)/2,h=h if h<2*max(w,1) else w,t=t))
    items.sort(key=lambda i:i["yc"])
    lines=[]
    for it in items:
        if lines and abs(it["yc"]-lines[-1]["yc"])<0.55*min(it["h"],lines[-1]["h"]):
            L=lines[-1]; L["items"].append(it)
        else:
            lines.append(dict(yc=it["yc"],h=it["h"],items=[it]))
    out=[]
    for L in lines:
        its=sorted(L["items"],key=lambda i:i["x0"]); s=""; prev=None
        for i in its:
            if prev is None: s=i["t"]
            else:
                gap=i["x0"]-prev["x1"]
                s+= (" ｜ " if gap>2.5*L["h"] else " ") + i["t"]
            prev=i
        out.append((min(i["x0"] for i in its),s))
    return out
ORDER=["封面／前言","卷一 試題","卷二 試題","評卷參考","考試報告"]
def kind(text,state):
    m=FOOT.search(text); head=text[:200]
    cand=state
    if m: cand="卷"+("一" if m.group(2)=="1" else "二")+" 試題"
    elif "評卷參考" in head or "建議答案" in head: cand="評卷參考"
    elif re.search(r"考試報告|一般表現|考生表現|一般評論",head) and state=="評卷參考": cand="考試報告"
    if state=="封面／前言" and cand in ("評卷參考","考試報告"): return state
    return cand if ORDER.index(cand)>=ORDER.index(state) else state
def main(src,dst,title,start="封面／前言"):
    pages=sorted(glob.glob(os.path.join(src,"p*.json")))
    md=[f"# {title}\n","> 由掃描檔 OCR 自動轉換（PP-OCRv5），未經人手校對，可能有錯字或表格錯位。「｜」表示同一行內相隔較遠嘅文字（多數係表格欄位）。\n"]
    state=start
    for p in pages:
        boxes=json.load(open(p)); n=int(os.path.basename(p)[1:4])
        W=max([max(q[0] for q in d["b"]) for d in boxes]+[1500])*1.03
        raw="\n".join(d["t"] for d in boxes)
        state=kind(raw,state)
        ls=lines_of(boxes,W)
        ls=[(x,s) for x,s in ls if not FOOT.search(s) and not re.fullmatch(r"\d{1,3}",s)]
        md.append(f"\n---\n\n## 第 {n} 頁 · {state}\n")
        if not ls: md.append("\n（空白頁或冇文字）\n"); continue
        md.append("\n"+"\n".join(s for x,s in ls)+"\n")
    open(dst,"w").write("".join(md))
if __name__=="__main__": main(*sys.argv[1:])
