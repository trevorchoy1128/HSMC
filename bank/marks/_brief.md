# Brief: mark where each mark (分) is awarded in the 評卷參考

Teacher's requirement: 「評分標準需要可以清晰顯示A分的位置是在哪裏」 — when a student reveals the 評卷參考 for a part,
it must be obvious which line / phrase earns each mark.

Input: /home/user/hsmc/bank/marks/_in_<year>.json  = { "<qid>#<partIndex>": {label, marks, text, answer(markdown from 評卷參考)} }
If unsure about a scheme, the OCR'd paper is /mnt/project-files/hmsc/past-papers-md/DSE <year> HMSC.md (評卷參考 pages).

Output: /home/user/hsmc/bank/marks/<year>.json = { "<qid>#<partIndex>": "<annotated answer markdown>" | null }

How to annotate:
- Insert mark tokens of the exact form 〔N分〕 (full-width brackets, N = 1, 2, 0.5 …) into the answer markdown at the START of the line
  (after the "- " bullet marker / after indentation) whose content earns that mark. Example:
    "- 相對貧窮\n  - 個人缺乏資源…"  with （1+1分） becomes  "- 〔1分〕相對貧窮\n  - 〔1分〕個人缺乏資源…"
- For "下列任何兩項（2×1分）" lists: put 〔1分〕 on EVERY alternative bullet, and on the heading line insert, right after the existing
  mark text, the token 〔任答2項〕 (form 〔任答N項〕) so students know only N of them count.
- Point + explanation schemes (e.g. 每項因素可得1分及相關的解釋可得1分): tag the factor line 〔1分〕 and its explanation line 〔1分〕.
- "最多N分" caps: add 〔最多N分〕 on the heading line.
- If a single line holds two mark-earning phrases, you may put the token right BEFORE each phrase inside the line.
- NEVER change, add, delete or reorder any other character. Removing every 〔…〕 token you added must give back the original
  answer exactly (a checker will verify this). Do not invent wording.
- Total of tokens should be consistent with `marks` (alternatives in 任答 lists count once per required item).
- Level-marked essays (卷二 議論題 / 論述題 with 等級描述, 內容分 + 有效傳意) and answers that are just a reference to general criteria:
  output null. Also null if the answer is empty.
- If the answer has no mark annotations at all but the split is obvious (e.g. 2 marks, 2 bullets), tag each bullet 〔1分〕.
  If genuinely ambiguous, still make your best reading and list the key in your report.

Validate before finishing: write a tiny script that, for each key, strips /〔[^〕]*〕/ from your output and compares with the input
answer (exact string). Fix all mismatches. Report: counts annotated / null / ambiguous (list ambiguous keys briefly).
Do not touch any other file.
