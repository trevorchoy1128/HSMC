#!/usr/bin/env python3
"""Build app/data.json for the unified HMSC site (app/).

Inputs : site/data.json (books, questions), concepts/concepts_v3.json (v3 concept names/desc/aliases)
Output : app/data.json
  books        [{id,title,sections}]                      (as in site/data.json)
  concepts     [{id,b,sec,name,desc,aliases}]             (name/desc/aliases from v3)
  questions    as in site/data.json, figure src rewritten to "../site/<src>" (relative to app/)
  conceptParts {conceptId: [[qid, partIndex], ...]}       newest year first, then 卷一 before 卷二, question no., part order

Run from anywhere:  python3 scripts/build_app_data.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
site = json.loads((ROOT / "site/data.json").read_text(encoding="utf-8"))
v3 = {c["id"]: c for c in json.loads((ROOT / "concepts/concepts_v3.json").read_text(encoding="utf-8"))}

concepts = []
for c in site["concepts"]:
    x = v3.get(c["id"], {}).get("v3", {})
    concepts.append({
        "id": c["id"], "b": c["b"], "sec": c["sec"],
        "name": x.get("name") or c["name"],
        "desc": x.get("desc", ""),
        "aliases": x.get("aliases") or [],
    })

questions = []
for q in site["questions"]:
    q = dict(q)
    q["figures"] = [dict(f, src="../site/" + f["src"]) for f in q.get("figures") or []]
    questions.append(q)

paper_no = lambda p: 1 if p == "卷一" else 2
order = sorted(questions, key=lambda q: (-q["year"], paper_no(q["paper"]), q["number"]))
known = {c["id"] for c in concepts}
concept_parts = {str(c["id"]): [] for c in concepts}
for q in order:
    for i, p in enumerate(q["parts"]):
        for cid in p.get("concepts") or []:
            if cid in known:
                concept_parts[str(cid)].append([q["id"], i])

out = {"books": site["books"], "concepts": concepts, "questions": questions, "conceptParts": concept_parts}
dst = ROOT / "app/data.json"
dst.parent.mkdir(exist_ok=True)
dst.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
n_links = sum(len(v) for v in concept_parts.values())
print(f"wrote {dst.relative_to(ROOT)}: {len(concepts)} concepts, {len(questions)} questions, {n_links} concept-part links, "
      f"{sum(1 for v in concept_parts.values() if not v)} concepts never examined, {dst.stat().st_size // 1024} KB")
