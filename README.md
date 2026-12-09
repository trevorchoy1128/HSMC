# HMSC 教學網站（內部使用）

DSE 健康管理與社會關懷（HMSC）一站式教學網站：按主題做歷屆試題，加教學頁。只供本人學生內部使用，唔對外公開。

> 所有用字以歷屆試題為準，唔用主題冊或教育局文件嘅講法。統一講「歷屆試題」。

## 目錄結構

| 資料夾 | 內容 |
|---|---|
| `site/` | 練習網站（`index.html` + `data1.json`）。需經本地伺服器開，例如 `python3 -m http.server`，再開 `site/index.html` |
| `bank/` | 題庫：每年一個 `<年份>.json`、合併版 `bank_all.json`、概念索引 `_concept_index.json`，`figures/` 係題目附圖 |
| `concepts/` | 概念點清單（草稿 v1–v3）、`concepts_v3.json`、各主題冊概念點，`v3-batches/` 係分批處理嘅中間檔 |
| `teaching/` | 教學頁範本同主題冊 1 樣本（`diag.css`、`diag.js`、`teaching-page-template.html`） |
| `past-papers-md/` | 2012–2025 歷屆試題 OCR 文字（卷一、卷二、評卷參考、考試報告），未校對 |
| `textbook-md/` | 19 本主題冊（1–14、15A–15E）文字版 |
| `ocr-scripts/` | OCR 用嘅腳本 |

`_brief.md` 係當初分工處理資料時用嘅說明。

## 版權

`past-papers-md/`、`bank/` 等載有香港考試及評核局歷屆試題、評卷參考同考試報告內容，`textbook-md/` 載有教育局主題冊內容，版權屬原機構。此 repo 只作私人教學用途，請保持 private。
