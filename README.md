# HMSC 教學網站（內部使用）

DSE 健康管理與社會關懷（HMSC）一站式教學網站：按主題做歷屆試題，加教學頁。只供本人學生內部使用，唔對外公開。

> 所有用字以歷屆試題為準，唔用主題冊或教育局文件嘅講法。統一講「歷屆試題」。

## 目錄結構

| 資料夾 | 內容 |
|---|---|
| `app/` | **定稿網站**（根目錄自動轉去 `app/`）：`index.html`（主題冊→概念：重點卡／歷屆試題 分頁）、`practice.html`（左右分屏做全條）、`card.js`（重點卡：一層一色＋記憶圖象）、`teach/<主題冊>.json`（重點卡內容）、`data.json`（由 `scripts/build_app_data.py` 生成）、`tokens.css`、`marks.js`。本地預覽：喺 repo 根目錄行 `python3 -m http.server`，開 `http://localhost:8000/app/` |
| `site/` | `app/` 用嘅題目資料同附圖：`data.json`（由 `scripts/build_site_data.py` 生成）、`figures/`（原卷圖表）、`figures-svg/`（重繪圖表） |
| `scripts/` | 建置腳本：`build_site_data.py` → `site/data.json`，`build_app_data.py` → `app/data.json` |
| `bank/` | 題庫：每年一個 `<年份>.json`、合併版 `bank_all.json`、概念索引 `_concept_index.json`，`figures/` 係題目附圖 |
| `concepts/` | 概念點清單（草稿 v1–v3）、`concepts_v3.json`、各主題冊概念點，`v3-batches/` 係分批處理嘅中間檔 |
| `past-papers-md/` | 2012–2025 歷屆試題 OCR 文字（卷一、卷二、評卷參考、考試報告），未校對 |
| `textbook-md/` | 19 本主題冊（1–14、15A–15E）文字版 |
| `ocr-scripts/` | OCR 用嘅腳本 |


## 版權

`past-papers-md/`、`bank/` 等載有香港考試及評核局歷屆試題、評卷參考同考試報告內容，`textbook-md/` 載有教育局主題冊內容，版權屬原機構。此 repo 只作教學用途，不作商業用途。
