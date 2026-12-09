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
pyr:c=>{const it=[...c.items].reverse(),n=it.length;return `<div class="pyr">${it.map((x,i)=>`<div class="r"><div class="lv" style="--k:${(n-1-i)*9+6}%;background:${['var(--coral)','light-dark(#c84a7a,#e07aa3)','light-dark(#7a4fa3,#b99be0)','var(--slate)','light-dark(#2f7d6d,#4fae98)'][i]}"><span>${e(x.name)}</span></div><div class="pt">${e(x.point)}</div></div>`).join('')}</div>`},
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

