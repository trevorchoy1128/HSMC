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
const box=(it,i)=>`<div class="box${ghost(it)?' ghost':''}" style="--c:${COLS[i%COLS.length]}"><b>${nm(it)}${gtag(it)}</b>${it.point?`<p>${e(it.point)}</p>`:''}</div>`;
const R={
pyr:c=>{const it=[...c.items].reverse(),n=it.length;return `<div class="pyr">${it.map((x,i)=>`<div class="r"><div class="lv" style="--k:${(n-1-i)*9+6}%;background:${['var(--d1)','var(--d5)','var(--d4)','var(--d2)','var(--d3)'][i]}"><span>${e(x.name)}</span></div><div class="pt">${e(x.point)}</div></div>`).join('')}</div>`},
lad:c=>{const n=c.items.length;return `<div class="lad" style="--step:${n>5?'3.2%':'6%'}">${c.items.map((x,i)=>`<div class="st${ghost(x)?' ghost':''}" style="--i:${i}"><span class="n">${i+1}</span><div><b>${nm(x)}</b>${gtag(x)}${x.point?`<p>${e(x.point)}</p>`:''}</div></div>`).join('')}</div>`},
quad:c=>`<div class="quad">${c.items.map(box).join('')}</div>`,
cols:c=>`<div class="cols" style="--n:${Math.min(c.items.length,3)}">${c.items.map(box).join('')}</div>`,
att:c=>`<div class="cols att" style="--n:3">${c.items.map((x,i)=>{const p=x.point.split('；');return `<div class="box" style="--c:${COLS[i]}"><b>${e(x.name)}</b><span class="rl">照顧者對幼兒的行為</span><p>${e(p[0]||'')}</p><span class="rl">幼兒對照顧者的反應</span><p>${e(p[1]||'')}</p></div>`}).join('')}</div>`,
g2:c=>{const f=k=>c.items.find(x=>x.point.startsWith(k)),cell=(k,i)=>{const x=f(k);return `<div class="box" style="--c:${COLS[i]}"><b>${e(x.name)}</b><p>${e(x.point.split('－').slice(1).join('－'))}</p></div>`};return `<div class="g2"><span></span><div class="ax">多回應</div><div class="ax">少回應</div><div class="ax v">高要求</div>${cell('高要求，多回應',0)}${cell('高要求，少回應',1)}<div class="ax v">低要求</div>${cell('低要求，多回應',2)}${cell('低要求，少回應',3)}</div>`},
rings:c=>{const [a,b,d]=c.items;return `<div class="rings"><b>${e(d.name)}</b><p>${e(d.point)}</p><div class="rings"><b>${e(b.name)}</b><p>${e(b.point)}</p><div class="rings"><b>${e(a.name)}</b><p>${e(a.point)}</p></div></div></div>`},
flow:c=>`<div class="flow">${c.items.map((x,i)=>(i?'<span class="ar" aria-hidden="true">→</span>':'')+box(x,i)).join('')}</div>`,
line:(c,g)=>`<div class="tl">${c.items.map(x=>`<div class="s">${g.pins[x.name]?`<span class="pin">${e(g.pins[x.name])}</span>`:''}<div class="d"></div><b>${e(x.name)}</b><p>${e(x.point)}</p></div>`).join('')}</div><p class="src" style="margin-top:10px">黃框：歷屆試題情境人物；下面一行：2014 卷一 7 的發展特徵例子</p>`,
hub:(c,g)=>`<div class="hub"><span class="c">${e(g.c)}</span><div class="cols" style="--n:3">${g.items.map(box).join('')}</div></div>`,
kohl:c=>{const I=c.items,L=[[0,[1,2]],[3,[4,5]],[6,[7,8]]];return `<div class="kl">${L.map(([l,s])=>`<div class="lvl"><b>${e(I[l].name)}</b>${I[l].point?`<p class="src" style="margin:0 0 6px">${e(I[l].point)}</p>`:''}<div class="cols" style="--n:2">${s.map((k,j)=>box(I[k],j+1)).join('')}</div></div>`).join('')}</div>`},
def:c=>`<div class="def2"><div class="flow"><div class="box" style="--c:var(--slate)"><b>個人</b></div><span class="ar">→</span><div class="box" style="--c:var(--gold)"><b><span class="no">1</span>習得合乎社會期望的價值、技能和行為</b></div><span class="ar">→</span><div class="box" style="--c:var(--coral)"><b><span class="no">2</span>以成為某一特定社會成員</b></div></div><div class="life">一個終身過程</div><p class="src" style="margin:0">兩部分都要寫：考試報告指只有大約十分之一考生能把「社教化」與「成為某一特定社會成員」聯繫起來（2020）</p></div>`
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
.hmcard .box{background:var(--paper)}
`+"/* diagrams */\n.pyr{display:grid;gap:5px}\n.pyr .r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:12px;align-items:center}\n.pyr .lv{height:46px;display:grid;place-items:center;color:#fff;font-weight:700;font-size:15px;clip-path:polygon(var(--k) 0,calc(100% - var(--k)) 0,100% 100%,0 100%);text-align:center;line-height:1.2;padding:0 6px}\n.pyr .lv span{max-width:100%}\n.pyr .pt{font-size:14px;line-height:1.45}\n.lad{display:flex;flex-direction:column-reverse;gap:6px}\n.lad .st{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;align-items:start;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin-left:calc(var(--i) * var(--step))}\n.lad .n{width:28px;height:28px;border-radius:50%;background:var(--coral);color:#fff;display:grid;place-items:center;font-weight:900;font-size:14px}\n.lad b{font-size:15.5px}.lad p{margin:2px 0 0;font-size:14px;line-height:1.45;color:var(--mut)}\n.ghost{opacity:.6;border-style:dashed!important;background:transparent!important}.ghost .n{background:var(--mut)!important}\n.tag{font-size:12px;color:var(--mut);border:1px dashed var(--mut);border-radius:5px;padding:0 5px;white-space:nowrap}\n.quad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.box{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;border-top:5px solid var(--c,var(--coral))}\n.box b{display:block;font-size:16px;margin-bottom:2px}.box p{margin:0;font-size:14px;line-height:1.5}\n.cols{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px}\n.att .rl{font-size:12.5px;color:var(--mut);margin-top:6px;display:block}\n.g2{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch}\n.g2 .ax{font-size:13px;font-weight:700;color:var(--slate);display:grid;place-items:center;text-align:center}\n.g2 .ax.v{writing-mode:vertical-rl;letter-spacing:.1em}\n.g2 .box{border-top-width:5px}\n.rings{border-radius:20px;padding:12px;background:color-mix(in srgb,var(--slate) 12%,transparent);border:2px solid var(--slate)}\n.rings .rings{margin-top:10px;background:color-mix(in srgb,var(--gold) 18%,transparent);border-color:var(--gold)}\n.rings .rings .rings{background:color-mix(in srgb,var(--coral) 16%,transparent);border-color:var(--coral)}\n.rings b{font-size:16px}.rings p{margin:2px 0 0;font-size:14px;line-height:1.45}\n.flow{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch}\n.flow .box{flex:1 1 9em}\n.flow .ar{align-self:center;color:var(--coral);font-weight:900;font-size:20px}\n.def2{display:grid;gap:8px}\n.def2 .life{background:var(--slate);color:var(--bg);border-radius:10px;padding:8px 12px;font-weight:700;text-align:center}\n.no{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--gold);color:#1b1a1f;font-size:12px;font-weight:900;margin-right:4px;vertical-align:1px}\n.tl{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding-top:58px}\n.tl::before{content:\"\";position:absolute;left:4%;right:2%;top:79px;height:4px;background:var(--slate);border-radius:2px}\n.tl .s{position:relative;text-align:center}\n.tl .d{width:18px;height:18px;border-radius:50%;background:var(--coral);border:3px solid var(--soft);margin:12px auto 6px;position:relative}\n.tl b{font-size:15px;display:block}.tl p{margin:2px 0 0;font-size:13px;line-height:1.4;color:var(--mut)}\n.tl .pin{position:absolute;bottom:calc(100% - 8px);left:50%;transform:translateX(-50%);background:var(--card);border:1px solid var(--gold);border-radius:8px;font-size:12.5px;line-height:1.3;padding:3px 6px;width:max-content;max-width:9em}\n.hub{display:grid;gap:10px}\n.hub .c{justify-self:center;background:var(--slate);color:var(--bg);font-weight:900;border-radius:999px;padding:8px 20px}\n.kl{display:grid;gap:8px}\n.kl .lvl{border-radius:12px;padding:10px;border:1px solid var(--line);background:var(--card)}\n.kl .lvl>b{display:block;margin-bottom:6px;color:var(--coral)}\n";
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
 const mode=getMode();const al=(c.aliases||[]).filter(Boolean).map(e).join('；');
 const dgHTML=`<section class="hc-dg"><p class="hc-lab">圖解</p>${diag({...c,id})}</section>`;
 el.innerHTML=`<div class="hmwrap"><div class="hmcard m-${mode}"><header><p class="hc-sec">${e(c.sec)} ${e(SEC[c.sec]||'')}</p><h2 class="hc-t">${e(short(c.name))}</h2>${c.intro?`<p class="hc-intro">${e(c.intro)}</p>`:''}</header>
 ${mode==='b'?stripHTML(c):''}<div class="hc-body">${mode==='a'?ansHTML(c)+dgHTML:mode==='b'?dgHTML+foldHTML(c):dgHTML+ansHTML(c)}</div>
 <div class="hc-sw" role="group" aria-label="考試點答位置">考試點答位置（樣本比較用）：${Object.entries(MODES).map(([k,v])=>`<button data-m="${k}" aria-pressed="${k===mode}">${v}</button>`).join('')}</div></div></div>`;
 el.querySelectorAll('.hc-sw button').forEach(bt=>bt.addEventListener('click',()=>{try{localStorage.setItem('hm-ans',bt.dataset.m)}catch(_){}const u=new URL(location.href);u.searchParams.delete('ans');history.replaceState(null,'',u);render(el,id,helpers)}));
 return true}
window.HMCard={has,render};
})();
