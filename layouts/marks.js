/* Turns mark tokens in 評卷參考 (〔1分〕〔任答2項〕〔最多6分〕) into visible badges. Load after marked.min.js. */
(function(){
  var css='.hm-mk{display:inline-block;min-width:2.6em;text-align:center;background:#c62828;color:#fff;border-radius:999px;padding:0 .5em;margin-right:.4em;font-size:.82em;font-weight:700;line-height:1.55;vertical-align:.08em;white-space:nowrap}'+
  '.hm-any,.hm-cap{display:inline-block;border:1.5px solid #c62828;color:#c62828;border-radius:6px;padding:0 .4em;margin:0 .3em;font-size:.8em;font-weight:700;line-height:1.45;white-space:nowrap}.hm-cap{border-style:dashed}'+
  '@media (prefers-color-scheme:dark){.hm-any,.hm-cap{color:#ff8a80;border-color:#ff8a80}}:root[data-theme=dark] .hm-any,:root[data-theme=dark] .hm-cap{color:#ff8a80;border-color:#ff8a80}:root[data-theme=light] .hm-any,:root[data-theme=light] .hm-cap{color:#c62828;border-color:#c62828}';
  css+='button.hm-mk{border:0;font-family:inherit;cursor:pointer;position:relative;background:var(--paper,#fff);color:var(--red,#c62828);box-shadow:inset 0 0 0 1.5px #c62828}'+
  'button.hm-mk[aria-pressed=true]{background:#c62828;color:#fff}button.hm-mk[aria-pressed=true]::before{content:"✓ "}'+
  'button.hm-mk:focus-visible{outline:2px solid #1f5fbf;outline-offset:2px}'+
  '.hm-score{display:flex;align-items:center;gap:.5em;flex-wrap:wrap;padding:.5em .7em;border:1.5px solid #c62828;border-radius:10px;font-weight:600}'+
  '.hm-score .hm-n{font-size:1.25em;color:#c62828;min-width:3.2em;text-align:center}.hm-score button{min-width:40px;min-height:40px;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer}'+
  '.hm-score small{font-weight:400;opacity:.75;flex-basis:100%}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  window.hmscMarks=function(h){return String(h)
    .replace(/〔(\d+(?:\.\d+)?)分〕/g,'<button type="button" class="hm-mk" data-v="$1" aria-pressed="false" title="呢句攞 $1 分：答中就撳一下剔低">$1分</button>')
    .replace(/〔任答(\d+)([項組])〕/g,'<span class="hm-any" title="下面只需答 $1 $2">任答 $1 $2</span>')
    .replace(/〔最多(\d+)分〕/g,'<span class="hm-cap" title="呢部分最多 $1 分">最多 $1 分</span>');};
  /* Self-marking: hmscScorer(schemeEl, scoreHostEl, maxMarks, state, onChange)
     - every 〔N分〕 badge inside schemeEl becomes a toggle; ticked badges add up (capped at maxMarks)
     - −/+ buttons let the student adjust the total by hand (e.g. partly-right answer)
     - state = {ticks:[indices], score:number|null} is kept by the caller (same object passed back each render) */
  window.hmscScorer=function(scheme,host,max,state,onChange){
    state.ticks=state.ticks||[];
    var bs=[].slice.call(scheme.querySelectorAll('button.hm-mk'));
    function auto(){var t=0;state.ticks.forEach(function(i){if(bs[i])t+=+bs[i].dataset.v});return Math.min(t,max)}
    function cur(){return state.score==null?auto():state.score}
    function paint(){bs.forEach(function(b,i){b.setAttribute('aria-pressed',state.ticks.indexOf(i)>=0)});
      host.innerHTML='<div class="hm-score" role="group" aria-label="自己俾分"><span>自己俾分</span><button type="button" data-d="-1" aria-label="減 1 分">−</button><span class="hm-n" aria-live="polite">'+cur()+' / '+max+'</span><button type="button" data-d="1" aria-label="加 1 分">＋</button><small>'+(bs.length?'對住評卷參考，你答中邊句就撳嗰句前面嘅紅色分數剔低；有需要再用 −／＋ 調整。':'用 −／＋ 俾分。')+'</small></div>';
      host.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){state.score=Math.max(0,Math.min(max,cur()+ +x.dataset.d));paint();onChange&&onChange(cur())}});}
    bs.forEach(function(b,i){b.onclick=function(){var k=state.ticks.indexOf(i);if(k>=0)state.ticks.splice(k,1);else state.ticks.push(i);state.score=null;paint();onChange&&onChange(cur())}});
    paint();return cur;
  };
  function wrap(){if(!window.marked||marked.__hm)return;var p=marked.parse.bind(marked);marked.parse=function(){var r=p.apply(null,arguments);return typeof r==='string'?hmscMarks(r):r};marked.__hm=1}
  wrap();
})();
