# Brief: draft concept points for one HMSC 主題冊

Context: a teacher is building an internal by-topic question bank for DSE 健康管理與社會關懷 (HMSC, Chinese version). Questions will be tagged on three levels:
1. 主題冊 (19 EDB booklets: 1–14, 15A–15E)
2. 章節 = the sections in that booklet's 目錄 (e.g. 1.2 人的需要)
3. 概念點 = named theories, models, definitions, classifications and frameworks that exam questions actually name or require, e.g. 馬斯洛需求層次理論, 艾里克森心理社會發展階段, 第一/二/三級疾病預防, 健康信念模式. Not broad words like 「壓力」 or 「健康」 on their own; aim for roughly 5–15 per booklet, more only if the exams really test them.

## Inputs (read-only)
- Your booklet: /mnt/project-files/hmsc/textbook-md/主題冊 <X>.md (text extracted from PDF; a few lines from some fonts are garbled symbols, ignore them or, if a 目錄 line is garbled, render that page to look at it: `pdftoppm -r 80 -f <page> -l <page> -singlefile -png "<pdf>" /tmp/<you>/pg` then view the PNG. PDFs are in /mnt/user-data/uploads/CWK/TextBook/).
- Past papers 2012–2025, OCR'd, one file per year: /mnt/project-files/hmsc/past-papers-md/DSE <year> HMSC.md. Pages are headed `## 第 N 頁 · 卷一 試題` / `卷二 試題` / `評卷參考` / `考試報告` (2020 file: `## 卷一 試題 · 第 N 頁`). OCR is unproofread, so search with short keywords and variants (e.g. 馬斯洛, 需求層次). Use grep; do not read whole year files.
- Curriculum guide text (optional): /tmp/w/guide.txt.

## Task
1. List the booklet's 章節 from its 目錄 (number + title, plus sub-headings A/B/C if present).
2. Under each 章節, propose 概念點. For each: name (Traditional Chinese, as the booklet/exam words it), one-line explanation, and the past-paper questions that test it, as `2015 卷二 3(b)` (year, paper, question + part). Find them by grepping the 試題 pages; use the 評卷參考 pages to confirm what the question tests. Give a count.
3. Flag anything you are unsure of with 「（推測）」. Note concepts that clearly also belong to another booklet (e.g. 馬斯洛 used in a 安老政策 question) in a 「跨主題冊」 column.
4. Separately list any frequently examined concepts you found in exam questions that you think belong to your booklet but are not named in the booklet text.

## Output
Write ONE file: /mnt/project-files/hmsc/concepts/主題冊 <X>.md, Traditional Chinese, this shape:

```
# 主題冊 <X> <title>

## 章節
- <X>.1 ... (A. ... B. ...)

## 概念點
| 章節 | 概念點 | 簡介 | 考過 | 次數 | 跨主題冊 | 備註 |
|---|---|---|---|---|---|---|
| <X>.2 | 馬斯洛需求層次理論 | ... | 2012 卷二 3(b); 2016 卷一 1 | 2 | 15A | |

## 試題常考但主題冊未有明寫
...
```

Rules: /mnt/project-files is a network mount: write only your one output file there, keep scratch in /tmp/<your-name>/, never search the whole /mnt/project-files tree, and re-read your file ~10 seconds after writing to confirm it saved. Don't touch other files. Reply with a 3-line summary (章節 count, 概念點 count, anything odd).
