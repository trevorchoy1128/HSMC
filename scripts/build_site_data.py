"""Rebuild site/data.json and site/figures/ from bank/bank_all.json and concepts/concepts_v3.json.
Run from the repo root: python3 scripts/build_site_data.py  (needs ImageMagick `convert` for figures)."""
import json, re, os, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
b = json.load(open(R + "bank/bank_all.json"))
cs = json.load(open(R + "concepts/concepts_v3.json"))
B = "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15A 15B 15C 15D 15E".split()
books = []
for k in B:
    t = open(R + f"concepts/主題冊 {k}.md").read()
    title = t.splitlines()[0].lstrip("# ").replace(f"主題冊 {k}", "").strip(" -－")
    m = re.search(r"## 章節\n(.*?)\n## ", t, re.S)
    secs = [s.lstrip("- ").strip() for s in m.group(1).strip().splitlines() if s.strip()] if m else []
    books.append({"id": k, "title": title, "sections": secs})
con = [{"id": c["id"], "b": c["b"], "sec": c["sec"], "name": c["v3"]["name"]} for c in cs]
os.makedirs(R + "site/figures", exist_ok=True)
qs = []
for q in b["questions"]:
    qq = {k: q.get(k) for k in ("id", "year", "paper", "section", "number", "stem", "total_marks")}
    rep = q.get("report") or q.get("report_overall") or q.get("report_question") or ""
    qq["report"] = rep if isinstance(rep, str) else json.dumps(rep, ensure_ascii=False)
    qq["parts"] = [{k: p.get(k) for k in ("label", "text", "marks", "answer", "report", "concepts")} for p in q["parts"]]
    imgs = []
    for f in q.get("figures") or []:
        y, pg = q["year"], f.get("page")
        src = R + (f"bank/figures/{y}-2020卷一-p{pg}.png" if y == 2020 else f"bank/figures/{y}-p{pg}.png")
        name = f"{y}-p{pg}.jpg"
        if os.path.exists(src):
            if not os.path.exists(R + "site/figures/" + name):
                subprocess.run(["convert", src, "-resize", "1000x", "-quality", "72", R + "site/figures/" + name])
            if not any(i["src"].endswith(name) for i in imgs):
                imgs.append({"src": "figures/" + name, "desc": f.get("desc", "")})
    qq["figures"] = imgs
    qs.append(qq)
json.dump({"books": books, "concepts": con, "questions": qs}, open(R + "site/data.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(qs), "questions")
