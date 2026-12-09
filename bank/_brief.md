# Brief: split one year's HKDSE HMSC papers into a question bank

A teacher is building an internal practice website for DSE 健康管理與社會關懷 (Chinese). Students pick a concept, see every 歷屆試題 question on it, type an answer, then reveal the 評卷參考 and 考試報告 comments. Your job: turn ONE year into structured data.

Rules from the teacher: all wording follows the past papers. Say 「歷屆試題」, never 「真題」.

## Inputs (read-only)
- OCR text for your year: /mnt/project-files/hmsc/past-papers-md/DSE <YEAR> HMSC.md. Pages headed `## 第 N 頁 · 卷一 試題` / `卷二 試題` / `評卷參考` / `考試報告` (2020: `## 卷一 試題 · 第 N 頁`; 2020 page numbers restart in each of its four source PDFs). OCR is unproofread: table cells may be split with 「｜」, a few characters are wrong, question numbers/part letters sometimes dropped.
- Original scans, to check anything unclear: /mnt/user-data/uploads/CWK/Past Paper/ (yearly file 「文憑試 DSE 健康管理與社會關懷 HMSC <YEAR> 歷屆試題 Past Paper.pdf」; 2020 has four files: 2020 試題答題 卷一.pdf, 2020 試題答題 卷二.pdf, 2020 評卷參考.pdf, 2020 考評報告.pdf). Render a page with `pdftoppm -r 110 -f P -l P -singlefile -png "<pdf>" /tmp/<you>/p` and view the PNG. Page N in the md = page N of that PDF.
- Concept list and which questions earlier work linked to which concept: /mnt/project-files/hmsc/bank/_concept_index.json (`concepts`: id, booklet, section, name; `by_question`: "2015 卷二 3" -> [{id,name,parts}]).

## Task
For every question in 卷一 and 卷二 of your year:
1. Question text: the stem/context (資料, scenario) and each part (a)(b)… with its marks. Fix obvious OCR errors from context; when unsure, look at the scan. Keep tables as Markdown tables. If the question relies on a figure/chart/photo/table you cannot reproduce faithfully as text, record the page and describe it in `figures` (a later step will crop images).
2. For each part, the matching 評卷參考 content (suggested answer, marks breakdown, 說明), cleaned into readable Markdown bullet lists. Keep 「（或其他合理答案）」 etc. as written.
3. For each part (or whole question), the 考試報告 comment on candidate performance, if any (paper-level general comments go in the paper's `report_general`).
4. Concept tags: use `by_question` as a starting point, check it against the question, add/remove ids where clearly right, using only ids from `concepts`. Tag at part level.
5. Question type: 卷一 甲部 短答題 / 卷一 乙部 結構題 (or whatever the paper calls its sections, e.g. 資料回應題), 卷二 甲部 / 乙部 議論題 etc. Use the paper's own section names. Note "選答" when candidates choose N of M.

## Output
Write /mnt/project-files/hmsc/bank/<YEAR>.json:
```
{"year":2015,
 "papers":[{"paper":"卷一","sections":[{"name":"甲部：短答題","instructions":"全部試題均須作答。","total_marks":32}],"report_general":"..."}, ...],
 "questions":[
  {"id":"2015-1-1","year":2015,"paper":"卷一","section":"甲部：短答題","number":1,
   "stem":"markdown or empty","figures":[{"page":5,"pdf":"<file name>","desc":"..."}],
   "parts":[{"label":"a","text":"...","marks":2,"answer":"markdown from 評卷參考","report":"考試報告 comment or empty","concepts":[4,6]}],
   "total_marks":5,"source_pages":{"question":[5],"answer":[36],"report":[51]},
   "notes":"anything uncertain"}]}
```
Questions without parts: one part with label "". Must parse as JSON.

Rules: /mnt/project-files is a network mount: write only your one output file there, keep scratch in /tmp/<your-name>/, never search the whole /mnt/project-files tree, re-read the output ~10 s after writing and check `python3 -c "import json;json.load(open(...))"`. Reply with: number of questions and parts, how many parts have no answer or no concept tag, figures count, and anything odd.
