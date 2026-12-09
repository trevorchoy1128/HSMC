/* Turns mark tokens in 評卷參考 (〔1分〕〔任答2項〕〔最多6分〕) into visible badges. Load after marked.min.js. */
(function(){
  var css='.hm-mk{display:inline-block;min-width:2.6em;text-align:center;background:#c62828;color:#fff;border-radius:999px;padding:0 .5em;margin-right:.4em;font-size:.82em;font-weight:700;line-height:1.55;vertical-align:.08em;white-space:nowrap}'+
  '.hm-any,.hm-cap{display:inline-block;border:1.5px solid #c62828;color:#c62828;border-radius:6px;padding:0 .4em;margin:0 .3em;font-size:.8em;font-weight:700;line-height:1.45;white-space:nowrap}.hm-cap{border-style:dashed}'+
  '@media (prefers-color-scheme:dark){.hm-any,.hm-cap{color:#ff8a80;border-color:#ff8a80}}:root[data-theme=dark] .hm-any,:root[data-theme=dark] .hm-cap{color:#ff8a80;border-color:#ff8a80}:root[data-theme=light] .hm-any,:root[data-theme=light] .hm-cap{color:#c62828;border-color:#c62828}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  window.hmscMarks=function(h){return String(h)
    .replace(/〔(\d+(?:\.\d+)?)分〕/g,'<span class="hm-mk" title="呢句攞 $1 分">$1分</span>')
    .replace(/〔任答(\d+)([項組])〕/g,'<span class="hm-any" title="下面只需答 $1 $2">任答 $1 $2</span>')
    .replace(/〔最多(\d+)分〕/g,'<span class="hm-cap" title="呢部分最多 $1 分">最多 $1 分</span>');};
  function wrap(){if(!window.marked||marked.__hm)return;var p=marked.parse.bind(marked);marked.parse=function(){var r=p.apply(null,arguments);return typeof r==='string'?hmscMarks(r):r};marked.__hm=1}
  wrap();
})();
