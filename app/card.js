/* 重點卡 card body for the HMSC app. window.HMCard = { has(id), render(el,id,helpers) }.
   Content: app/teach/<booklet>.json. Wording comes only from 歷屆試題 / 評卷參考 / 考試報告. */
(function(){
const BOOK={1:[0,19]};            // booklet -> [first id, last id] with teaching content
const bookOf=id=>{for(const b in BOOK){const [a,z]=BOOK[b];if(id>=a&&id<=z)return b}return null};
const base=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/[^/]*$/,''):'';
const cache={};
const load=b=>cache[b]||(cache[b]=fetch(base+'teach/'+b+'.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}));
const SEC={'1.1':'生理成長和發展','1.2':'人的需要','1.3':'個人成長理論','1.4':'自我概念和人際關係','1.5':'影響自我概念和人際關係的因素','1.6':'影響個人發展的生活事件','1.7':'對生活事件的不同反應'};
let e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=n=>String(n).split('（')[0];
const COLS=['var(--d1)','var(--d2)','var(--d3)','var(--d4)','var(--d5)'];
const ghost=it=>it.paper_only===false;
const nm=it=>ghost(it)?e(it.name.replace(/[（）]/g,'').replace(/；?試卷未見名稱/,'').replace(/，約[^；]*/,'')):e(it.name);
const gtag=it=>ghost(it)?' <span class="tag">試卷未見名稱</span>':'';
/* diagram configs (wording from 歷屆試題 / 評卷參考) */
const CFG={
0:{t:'line',pins:{'嬰幼兒期':'東尼：十個月大（2017）','成年期':'阿祖：40歲（2014）','老年期':'亞華：68歲（2016）'}},
1:{t:'quad'},2:{t:'att'},3:{t:'quad'},4:{t:'pyr'},5:{t:'quad'},6:{t:'lad'},7:{t:'lad'},8:{t:'lad'},9:{t:'kohl'},10:{t:'cols'},
11:{t:'hub',c:'個人發展',items:[{name:'家庭關係',point:'以父母作為榜樣，能夠學習正確的社交舉止；樂意聽從父母給予的指導，更容易適應校園生活',src:'2013 評卷參考 卷二 1(d)'},{name:'手足關係',point:'社交發展：促進與人相處技巧／社交技巧／溝通技巧；情緒發展：學會控制情緒／合適地表達感受',src:'2015 評卷參考 卷一 3(a)'},{name:'朋輩關係',point:'促進與人相處／社交／溝通技巧；認識自己／瞭解別人；建立自信',src:'2024 評卷參考 卷一 4(c)'}]},
12:{t:'def'},13:{t:'rings'},14:{t:'g2'},15:{t:'cols'},16:{t:'cols'},17:{t:'flow'},18:{t:'flow'},
19:{t:'flow',items:[{name:'積極思維',point:'處理情緒：不斷自我鼓勵',src:'2015 評卷參考 卷二 2(d)'},{name:'建立抗逆能力',point:'認為現正為自己建立抗逆能力；對不同的困難建立抗逆力',src:'2015 評卷參考 卷二 2(d)、6'}]}
};
/* ---- diagrams: one blue ramp from --acc, neutral cards, fine rules ---- */
const RAMP=n=>Array.from({length:n},(_,i)=>`var(--r${Math.min(5,Math.round(1+i*4/Math.max(1,n-1)))})`);
const onC=v=>/--r[45]\)|--ink/.test(v)?'var(--on-c)':'var(--ink)';
const card=(it,i,cls='')=>`<div class="dc${ghost(it)?' ghost':''} ${cls}"><b>${nm(it)}${gtag(it)}</b>${it.point?`<p>${e(it.point)}</p>`:''}</div>`;
const R={
pyr:c=>{const it=[...c.items].reverse(),n=it.length,P=['var(--r2)','var(--r3)','var(--r4)','var(--r5)','color-mix(in srgb,var(--acc) 72%,var(--ink))'],col=it.map((_,i)=>P[Math.round(i*(P.length-1)/Math.max(1,n-1))]);
 return `<div class="pyr">${it.map((x,i)=>{const t=.16+.84*i/n,b=.16+.84*(i+1)/n,l=(1-t)/2*100,lb=(1-b)/2*100;
 return `<div class="pr"><div class="pz"><div class="ps" style="clip-path:polygon(${l}% 0,${100-l}% 0,${100-lb}% 100%,${lb}% 100%);background:${col[i]};color:${onC(col[i])}"><span>${n-i}</span></div></div><div class="pt"><b>${e(x.name)}</b><p>${e(x.point)}</p></div></div>`}).join('')}
 <p class="dnote">由下而上：較低層次的需求先獲得滿足，才會引發更高層次的需求</p></div>`},
lad:c=>{let k=0;return `<ol class="steps">${c.items.map(x=>{const g=ghost(x);if(!g)k++;return `<li class="${g?'ghost':''}"><span class="sn">${g?'':k}</span><div><b>${nm(x)}</b>${gtag(x)}${x.point?`<p>${e(x.point)}</p>`:''}</div></li>`}).join('')}</ol>`},
quad:c=>`<div class="grid g2c">${c.items.map((x,i)=>card(x,i)).join('')}</div>`,
cols:c=>`<div class="grid" style="--n:${Math.min(c.items.length,3)}">${c.items.map((x,i)=>card(x,i)).join('')}</div>`,
att:c=>`<div class="tw"><table class="dt"><thead><tr><th></th>${c.items.map(x=>`<th>${e(x.name)}</th>`).join('')}</tr></thead><tbody>
 <tr><th>照顧者對幼兒的行為</th>${c.items.map(x=>`<td>${e(x.point.split('；')[0]||'')}</td>`).join('')}</tr>
 <tr><th>幼兒對照顧者的反應</th>${c.items.map(x=>`<td>${e(x.point.split('；')[1]||'')}</td>`).join('')}</tr></tbody></table></div>`,
g2:c=>{const f=k=>c.items.find(x=>x.point.startsWith(k)),cell=(k,v)=>{const x=f(k);return `<div class="mc" style="background:var(--r${v});color:${v>=4?'var(--on-c)':'var(--ink)'}"><b>${e(x.name)}</b><p>${e(x.point.split('－').slice(1).join('－'))}</p></div>`};
 return `<div class="mx"><div class="ya"><span>高要求</span><i></i><span>低要求</span></div><div class="mg">${cell('高要求，多回應',5)}${cell('高要求，少回應',3)}${cell('低要求，多回應',2)}${cell('低要求，少回應',1)}</div><div></div><div class="xa"><span>多回應</span><i></i><span>少回應</span></div></div>`},
rings:c=>{const [a,b,d]=c.items;return `<div class="rg r3"><div class="rh"><b>${e(d.name)}</b><p>${e(d.point)}</p></div><div class="rg r2"><div class="rh"><b>${e(b.name)}</b><p>${e(b.point)}</p></div><div class="rg r1"><div class="rh"><b>${e(a.name)}</b><p>${e(a.point)}</p></div></div></div></div>`},
flow:c=>{const n=c.items.length;return `<ol class="flow" style="--n:${n}">${c.items.map((x,i)=>`<li class="${ghost(x)?'ghost':''}"><span class="sn">${i+1}</span><b>${nm(x)}</b>${x.point?`<p>${e(x.point)}</p>`:''}</li>`).join('')}</ol>`},
line:(c,g)=>`<ol class="life">${c.items.map((x,i)=>`<li style="--k:${i}"><span class="lb">${e(x.name)}</span>${g.pins[x.name]?`<span class="pin">${e(g.pins[x.name])}</span>`:''}<p>${e(x.point)}</p></li>`).join('')}</ol><p class="dnote">藍框：歷屆試題情境人物；下行：2014 卷一 7 的發展特徵例子</p>`,
hub:(c,g)=>`<div class="hub"><div class="hc"><span>${e(g.c)}</span></div><div class="grid hubg" style="--n:3">${g.items.map((x,i)=>card(x,i)).join('')}</div></div>`,
kohl:c=>{const I=c.items,L=[[0,[1,2]],[3,[4,5]],[6,[7,8]]];return `<div class="kl">${L.map(([l,s],j)=>`<div class="kv" style="--v:var(--r${[2,3,5][j]})"><div class="kh"><b>${e(I[l].name)}</b>${I[l].point?`<span>${e(I[l].point)}</span>`:''}</div><div class="grid" style="--n:2">${s.map(k=>card(I[k],0)).join('')}</div></div>`).join('')}</div>`},
def:c=>`<div class="eq"><div class="eqb"><b>個人</b></div><span class="eqo">習得</span><div class="eqb hi"><span class="no">1</span><b>合乎社會期望的價值、技能和行為</b></div><span class="eqo">以成為</span><div class="eqb hi"><span class="no">2</span><b>某一特定社會成員</b></div></div><div class="eqf">一個終身過程</div><p class="dnote">兩部分都要寫：考試報告指只有大約十分之一考生能把「社教化」與「成為某一特定社會成員」聯繫起來（2020）</p>`
};
const diag=c=>{const g=CFG[c.id]||{t:'cols'};const cc=g.items?{...c,items:g.items}:c;return (R[g.t]||R.cols)(cc,g)};


const first=s=>{s=String(s||'');const i=s.indexOf('。');return i>0&&i<s.length-1?s.slice(0,i+1):s};
const MODES={a:'置頂',b:'精簡',c:'最後'};
const getMode=()=>{const q=new URLSearchParams(location.search).get('ans');if(MODES[q])return q;try{const s=localStorage.getItem('hm-ans');if(MODES[s])return s}catch(_){}return 'b'};
const CSS=`
.hmwrap{container-type:inline-size}
.hmcard{--coral:var(--d1);--slate:var(--d2);--card:var(--paper);--soft:var(--bg);--mut:var(--mute);--coralsoft:color-mix(in srgb,var(--d1) 12%,transparent);--goldsoft:var(--gold-soft);--warn:var(--red)}
.hmcard .hc-sec{margin:0;font-size:14px;color:var(--mute)}
.hmcard h2.hc-t{font:700 clamp(26px,3.2vw,36px)/1.2 "Noto Serif TC",serif;margin:2px 0 8px;text-wrap:balance}
.hmcard .hc-intro{margin:0 0 6px;font-size:16.5px;max-width:62ch}
.hmcard .hc-alias{margin:0;font-size:13.5px;color:var(--mute)}
.hmcard .hc-body{display:grid;gap:18px;margin-top:18px}
.hmcard .hc-lab{font-size:13px;font-weight:700;color:var(--mute);margin:0 0 8px}
.hmcard .hc-dg{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:16px}
.hmcard .hc-ans{background:var(--gold-soft);border:1px solid color-mix(in srgb,var(--gold) 45%,var(--line));border-left:5px solid var(--gold);border-radius:12px;padding:16px 18px;align-self:start}
.hmcard .hc-ans .hc-lab{color:light-dark(#8a5a00,#f3c74f)}
.hmcard .def{font:500 clamp(17px,1.8vw,19px)/1.65 "Noto Serif TC",serif;margin:0}
.hmcard .src{font-size:13px;color:var(--mute);margin:4px 0 0}
.hmcard .how{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--line);font-size:15.5px}
.hmcard .tip{margin:10px 0 0;font-size:14.5px}
.hmcard .tip b{color:var(--red,#b42318)}
.hmcard details.more{margin-top:10px;font-size:14.5px}
.hmcard details.more summary{cursor:pointer;color:var(--acc);min-height:44px;display:flex;align-items:center}
.hmcard details.more ul{margin:0;padding-left:1.2em}.hmcard details.more li{margin:4px 0}
.hmcard .hc-sw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:16px;font-size:13.5px;color:var(--mute)}
.hmcard .hc-sw button{min-height:36px;padding:0 12px;border:1px solid var(--line);background:var(--paper);border-radius:999px;font-size:13.5px;cursor:pointer;color:var(--ink)}
.hmcard .hc-sw button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--paper)}
.hmcard .hc-strip{margin-top:14px;background:var(--gold-soft);border-left:5px solid var(--gold);border-radius:4px 12px 12px 4px;padding:12px 16px}
.hmcard .hc-strip .hc-lab{display:block;color:light-dark(#8a5a00,#f3c74f);margin-bottom:2px}
.hmcard details.hc-fold{border:1px solid var(--line);border-radius:12px;background:var(--paper)}
.hmcard details.hc-fold summary{cursor:pointer;padding:10px 16px;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--acc)}
.hmcard .hc-foldin{padding:0 16px 14px}.hmcard .hc-foldin .how{margin-top:0;padding-top:0;border:0}
.hmcard .hc-foldin ul{margin:10px 0 0;padding-left:1.2em;font-size:14.5px;color:var(--mute)}.hmcard .hc-foldin li{margin:4px 0}
.hmcard.m-c .hc-ans{order:2}
`+".hmcard{--r1:color-mix(in srgb,var(--acc) 10%,var(--paper));--r2:color-mix(in srgb,var(--acc) 24%,var(--paper));--r3:color-mix(in srgb,var(--acc) 45%,var(--paper));--r4:color-mix(in srgb,var(--acc) 72%,var(--paper));--r5:var(--acc)}\n.hmcard .dnote{margin:10px 0 0;font-size:13px;color:var(--mute)}\n.hmcard .tag{font-size:11.5px;color:var(--mute);border:1px dashed var(--line);border-radius:4px;padding:0 5px;margin-left:6px;white-space:nowrap;font-weight:400;vertical-align:1px}\n.hmcard .ghost{opacity:.55}\n.hmcard .pyr{display:grid}\n.hmcard .pr{display:grid;grid-template-columns:minmax(120px,42%) minmax(0,1fr);gap:14px;align-items:stretch}\n.hmcard .pz{position:relative;min-height:58px}\n.hmcard .ps{position:absolute;inset:0 0 2px;display:grid;place-items:center;font:700 15px/1 var(--serif)}\n.hmcard .pt{display:flex;flex-direction:column;justify-content:center;padding:6px 0;border-bottom:1px solid var(--line)}\n.hmcard .pr:last-of-type .pt{border-bottom:0}\n.hmcard .pt b{font:700 15.5px/1.3 var(--serif)}\n.hmcard .pt p{margin:2px 0 0;font-size:14px;line-height:1.45;color:var(--mute)}\n.hmcard ol.steps{list-style:none;margin:0;padding:0;position:relative}\n.hmcard ol.steps::before{content:\"\";position:absolute;left:15px;top:16px;bottom:16px;width:2px;background:var(--r2)}\n.hmcard ol.steps li{position:relative;display:grid;grid-template-columns:32px minmax(0,1fr);gap:12px;padding:6px 0}\n.hmcard .sn{width:32px;height:32px;border-radius:50%;background:var(--acc);color:var(--on-c);display:grid;place-items:center;font:700 14px/1 var(--serif);position:relative;z-index:1;box-shadow:0 0 0 4px var(--paper)}\n.hmcard li.ghost .sn{background:var(--paper);border:2px dashed var(--line)}\n.hmcard ol.steps b,.hmcard .dc b{font:700 15.5px/1.35 var(--serif)}\n.hmcard ol.steps p,.hmcard .dc p{margin:2px 0 0;font-size:14px;line-height:1.5;color:var(--mute)}\n.hmcard ol.steps li>div{padding-top:5px}\n.hmcard .grid{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:10px}\n.hmcard .g2c{--n:2}\n.hmcard .dc{background:var(--paper);border:1px solid var(--line);border-top:3px solid var(--acc);border-radius:8px;padding:10px 12px}\n.hmcard .dc.ghost{border-style:dashed;border-top-width:1px}\n.hmcard .tw{overflow-x:auto}\n.hmcard table.dt{border-collapse:collapse;width:100%;font-size:14px;line-height:1.5}\n.hmcard .dt th,.hmcard .dt td{border-bottom:1px solid var(--line);padding:9px 10px;text-align:left;vertical-align:top}\n.hmcard .dt thead th{font:700 15px/1.3 var(--serif);border-bottom:2px solid var(--acc)}\n.hmcard .dt tbody th{font-weight:500;color:var(--mute);font-size:13px;white-space:nowrap;width:1%}\n.hmcard .mx{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px}\n.hmcard .mg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;border-radius:10px;overflow:hidden}\n.hmcard .mc{padding:14px}\n.hmcard .mc b{font:700 16px/1.3 var(--serif)}.hmcard .mc p{margin:4px 0 0;font-size:14px;line-height:1.5;opacity:.9}\n.hmcard .ya{display:flex;flex-direction:column;align-items:center;font-size:12.5px;color:var(--mute);writing-mode:vertical-rl;gap:6px}\n.hmcard .xa{display:flex;align-items:center;font-size:12.5px;color:var(--mute);gap:8px}\n.hmcard .ya i,.hmcard .xa i{flex:1;background:var(--line)}.hmcard .ya i{width:1px}.hmcard .xa i{height:1px}\n.hmcard .rg{border-radius:14px;padding:12px 14px 14px}\n.hmcard .r3{background:var(--r1);border:1px solid var(--r2)}.hmcard .r2{background:var(--r2);margin-top:10px}.hmcard .r1{background:var(--r4);color:var(--on-c);margin-top:10px}\n.hmcard .rh b{font:700 15.5px/1.3 var(--serif)}.hmcard .rh p{margin:2px 0 0;font-size:14px;line-height:1.5;opacity:.85}\n.hmcard ol.flow{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:0;position:relative}\n.hmcard ol.flow li{position:relative;padding:0 8px;text-align:center}\n.hmcard ol.flow li::before{content:\"\";position:absolute;top:16px;left:-50%;width:100%;height:2px;background:var(--r3)}\n.hmcard ol.flow li:first-child::before{display:none}\n.hmcard ol.flow .sn{margin:0 auto 8px}\n.hmcard ol.flow b{display:block;font:700 15px/1.3 var(--serif)}\n.hmcard ol.flow p{margin:4px 0 0;font-size:13.5px;line-height:1.45;color:var(--mute)}\n.hmcard ol.life{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px}\n.hmcard ol.life .lb{display:block;background:color-mix(in srgb,var(--acc) calc(25% + var(--k) * 18%),var(--paper));color:var(--ink);font:700 14.5px/1.2 var(--serif);text-align:center;padding:11px 4px;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%,10px 50%)}\n.hmcard ol.life li:nth-child(n+4) .lb{color:var(--on-c)}\n.hmcard ol.life li:first-child .lb{clip-path:polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%)}\n.hmcard ol.life .pin{display:block;margin:8px 4px 0;font-size:12.5px;line-height:1.3;border:1px solid var(--acc);color:var(--acc);border-radius:6px;padding:3px 6px;text-align:center}\n.hmcard ol.life p{margin:6px 4px 0;font-size:13px;line-height:1.45;color:var(--mute)}\n.hmcard .hub{display:grid;gap:0}\n.hmcard .hc{display:flex;justify-content:center;position:relative;padding-bottom:18px}\n.hmcard .hc span{background:var(--acc);color:var(--on-c);font:700 15px/1 var(--serif);padding:10px 18px;border-radius:999px}\n.hmcard .hc::after{content:\"\";position:absolute;bottom:0;left:16.6%;right:16.6%;height:18px;border:2px solid var(--r3);border-bottom:0;border-radius:10px 10px 0 0}\n.hmcard .hc::before{content:\"\";position:absolute;bottom:0;left:50%;width:2px;height:18px;background:var(--r3)}\n.hmcard .kl{display:grid;gap:8px}\n.hmcard .kv{border-left:5px solid var(--v);background:var(--r1);border-radius:4px 10px 10px 4px;padding:10px 12px}\n.hmcard .kh{margin-bottom:8px}.hmcard .kh b{font:700 16px/1.3 var(--serif);margin-right:8px}.hmcard .kh span{font-size:13px;color:var(--mute)}\n.hmcard .kv .dc{border-top-width:1px}\n.hmcard .eq{display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n.hmcard .eqb{border:1px solid var(--line);background:var(--paper);border-radius:8px;padding:10px 12px;font:700 15px/1.4 var(--serif);flex:1 1 8em}\n.hmcard .eqb:first-child{flex:0 0 auto}\n.hmcard .eqb.hi{border-color:var(--acc);background:var(--r1)}\n.hmcard .eqo{font-size:13px;color:var(--mute)}\n.hmcard .no{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--acc);color:var(--on-c);font:700 12px/1 sans-serif;margin-right:6px;vertical-align:2px}\n.hmcard .eqf{margin-top:8px;text-align:center;font-size:14px;font-weight:700;color:var(--acc);border-top:2px solid var(--acc);padding-top:6px}\n@container (max-width:520px){.hmcard .grid{grid-template-columns:minmax(0,1fr)}.hmcard ol.flow{grid-template-columns:minmax(0,1fr);gap:4px}.hmcard ol.flow li{text-align:left;display:grid;grid-template-columns:32px minmax(0,1fr);column-gap:12px;padding:4px 0}.hmcard ol.flow li .sn{margin:0;grid-row:span 2}.hmcard ol.flow li::before{top:-50%;left:15px;width:2px;height:100%}.hmcard ol.life{grid-template-columns:minmax(0,1fr)}.hmcard ol.life li{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:4px 10px;align-items:start}.hmcard ol.life .lb{clip-path:none;border-radius:6px;grid-row:span 2}.hmcard ol.life .pin{margin:0;text-align:left;justify-self:start}.hmcard ol.life p{margin:0}.hmcard .pr{grid-template-columns:minmax(90px,36%) minmax(0,1fr)}.hmcard .hc::after,.hmcard .hc::before{display:none}.hmcard .hc{padding-bottom:10px}}\n";
const injectCSS=()=>{if(document.getElementById('hmcard-css'))return;const s=document.createElement('style');s.id='hmcard-css';s.textContent=CSS;document.head.appendChild(s)};
const ansHTML=c=>{const d=c.def&&c.def.text;return `<aside class="hc-ans"><p class="hc-lab">考試點答</p>
${d?`<p class="def">${e(c.def.text)}</p><p class="src">${e(c.def.src)}</p><p class="how"><b>答題句式：</b>${e(first(c.frame[0]))}</p>`:`<p class="def">${e(first(c.frame[0]))}</p>`}
${c.pit[0]?`<p class="tip"><b>常見錯誤：</b>${e(c.pit[0].t)}</p>`:''}
${(c.frame.length>1||c.pit.length>1||first(c.frame[0])!==c.frame[0])?`<details class="more"><summary>更多答題提示</summary><ul>${c.frame.map(f=>`<li>${e(f)}</li>`).join('')}${c.pit.slice(1).map(p=>`<li>常見錯誤：${e(p.t)}（${e(p.s)}）</li>`).join('')}</ul></details>`:''}</aside>`};
const stripHTML=c=>{const d=c.def&&c.def.text;return `<div class="hc-strip"><span class="hc-lab">考試點答</span><p class="def">${e(d?c.def.text:first(c.frame[0]))}</p>${d?`<p class="src">${e(c.def.src)}</p>`:''}</div>`};
const foldHTML=c=>{const d=c.def&&c.def.text;return `<details class="hc-fold"><summary>答題句式及常見錯誤</summary><div class="hc-foldin">${d?`<p class="how"><b>答題句式：</b>${e(first(c.frame[0]))}</p>`:''}${c.pit[0]?`<p class="tip"><b>常見錯誤：</b>${e(c.pit[0].t)}</p>`:''}<ul>${c.frame.slice(d?0:1).map(f=>`<li>${e(f)}</li>`).join('')}${c.pit.slice(1).map(p=>`<li>常見錯誤：${e(p.t)}（${e(p.s)}）</li>`).join('')}</ul></div></details>`};
function has(id){return bookOf(+id)!==null}
async function render(el,id,helpers){id=+id;if(helpers&&helpers.esc)e=helpers.esc;injectCSS();
 const b=bookOf(id);if(b===null)return false;
 let data;try{data=await load(b)}catch(err){el.innerHTML='<p>未能載入教學內容。</p>';return false}
 const c=data.concepts[id];if(!c)return false;
 const mode='c';const al=(c.aliases||[]).filter(Boolean).map(e).join('；');
 const dgHTML=`<section class="hc-dg"><p class="hc-lab">圖解</p>${diag({...c,id})}</section>`;
 el.innerHTML=`<div class="hmwrap"><div class="hmcard m-${mode}"><header><p class="hc-sec">${e(c.sec)} ${e(SEC[c.sec]||'')}</p><h2 class="hc-t">${e(short(c.name))}</h2>${c.intro?`<p class="hc-intro">${e(c.intro)}</p>`:''}</header>
 ${mode==='b'?stripHTML(c):''}<div class="hc-body">${mode==='a'?ansHTML(c)+dgHTML:mode==='b'?dgHTML+foldHTML(c):dgHTML+ansHTML(c)}</div></div></div>`;
 return true}
window.HMCard={has,render};
})();
