# Brief: rewrite concept points in past-paper wording

The teacher's rule: ALL wording must follow the HKDSE past papers (試題, 評卷參考, 考試報告). Not the EDB 主題冊, not EDB curriculum documents. Booklet wording may survive only as an alias.

Input: /mnt/project-files/hmsc/concepts/v3-batches/in_<N>.json, a list of concept points. Each has id, b (booklet), sec (section), name, desc, refs (past-paper questions that test it, e.g. "2015 卷二 3(b)"), note.

Past papers (OCR text, unproofread): /mnt/project-files/hmsc/past-papers-md/DSE <year> HMSC.md. Pages headed `## 第 N 頁 · 卷一 試題` / `卷二 試題` / `評卷參考` / `考試報告` (2020 file: `## 卷一 試題 · 第 N 頁`). Use grep with short keywords and OCR variants; do not read whole files.

For EACH concept:
1. Look at the cited questions and their 評卷參考 entries (and 考試報告 if useful). Find how the papers word this concept: the term in the question stem, and the terms/list items in the marking scheme.
2. `name`: the past-paper term. If the papers word it in more than one way, pick the most frequent / most recent one and list the others in `aliases`. Keep list items in brackets in the papers' wording too, e.g. 社會心理發展階段 items as the marking scheme writes them.
3. `aliases`: other past-paper variants, then booklet wording marked 「（主題冊）」.
4. `desc`: one line, rewritten using only past-paper wording (from the marking scheme where possible). If the booklet content contradicts the papers (numbering, definitions, cut-offs, outdated facts), follow the papers and say so in `note`.
5. `evidence`: one short quote (≤40 chars) from a paper and its source, e.g. "2021 評卷參考 卷一 1(c)：自我認同對角色混淆".
6. If you cannot find the concept's wording in any paper at all, keep the name, set `evidence` to "未搵到", and say so in `note`. If a cited ref looks wrong, fix `refs` and say so in `note`.

Output: write /mnt/project-files/hmsc/concepts/v3-batches/out_<N>.json — a JSON list with, for every input id, {"id","name","aliases":[...],"desc","refs","evidence","note"}. Traditional Chinese (Hong Kong forms). Must parse as JSON.

Rules: /mnt/project-files is a network mount; write only your output file there, scratch in /tmp/<your-name>/, never search the whole /mnt/project-files tree, re-read your output ~10 s after writing and check it parses with `python3 -c "import json;json.load(open(...))"`. Reply with 3 lines: how many renamed, how many unchanged, how many 未搵到.
