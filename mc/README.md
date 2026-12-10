# MC 操練題目（來源）

- `<主題冊>.json`：每題 `cid`（概念 id，同 concepts_v3）、`item`（正確答案）、`kind`（練習／改編）、`src_q`（改編自邊條歷屆試題）、`stem`、`q`、`options`、`answer`、`why`／`trap`（只用評卷參考字眼）、`why_src`。
- 寫法：按歷屆試題情境寫法編寫；每題再由另一個 AI 獨立盲做一次，答案唔一致或有歧義嘅已改寫或刪除。
- 改完跑 `python3 scripts/build_mc_data.py`，生成 `app/mc/<主題冊>.json` 同 `app/mc/index.json`（加入重點卡同款顏色同圖示）。
