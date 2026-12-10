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
const hc=(i,it)=>it&&ghost(it)?' hg':' h'+(((it&&it._ci!=null)?it._ci:i)%6);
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
/* ---- diagrams v3: animated + interactive. Blue ramp from --acc; entrance stagger via --d; [data-i] parts drive a detail panel ---- */
const P5=['var(--r2)','var(--r3)','var(--r4)','var(--r5)','var(--r6)'];
const pick=(n,i)=>P5[Math.round(i*(P5.length-1)/Math.max(1,n-1))];
const dark=v=>/r[456]/.test(v);
const det=(items,sel)=>`<div class="ixd" aria-live="polite">${items.map((x,i)=>`<div class="ixp${i===sel?' on':''}" data-p="${i}"><b>${nm(x)}${gtag(x)}</b>${x.point?`<p>${e(x.point)}</p>`:''}${x.src?`<span class="isrc">${e(x.src)}</span>`:''}</div>`).join('')}</div>`;
const play=lab=>`<button type="button" class="ixplay" data-play>▶ ${lab}</button>`;
const card=(it,i)=>`<div class="dc anim${ghost(it)?' ghost':''}${hc(i,it)}" data-i="${i}" style="--d:${i}" tabindex="0"><b>${nm(it)}${gtag(it)}</b>${it.point?`<p>${e(it.point)}</p>`:''}</div>`;
const R={
pyr:c=>{const it=c.items,n=it.length,W=520,H=360,G=6,top=0,dx=0,dy=0,wt=i=>i===0?1.8:1,tw=Array.from({length:n},(_,i)=>wt(i)).reduce((a,b)=>a+b,0),hh=i=>(H-G*(n-1))*wt(i)/tw,yAt=i=>{let y=0;for(let j=0;j<i;j++)y+=hh(j)+G;return y};
 const wAt=y=>W*(top+(1-top)*y/H),x0=y=>(W-wAt(y))/2;
 const PC=['color-mix(in srgb,var(--acc) 38%,var(--paper))','color-mix(in srgb,var(--acc) 58%,var(--paper))','color-mix(in srgb,var(--acc) 82%,var(--paper))','var(--acc)','color-mix(in srgb,var(--acc) 72%,#071233)'];
 const uid='p'+c.id;const defs=`<linearGradient id="${uid}sh" x1="0" x2="1" y1="0" y2=".6"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>`;
 const tiers=it.map((x,k)=>{const i=n-1-k,y0=yAt(i)+(i?3:0),y1=yAt(i)+hh(i)-3,a=x0(y0),b=x0(y1),col=PC[Math.round(i*(PC.length-1)/Math.max(1,n-1))],t=i<2?'var(--ink)':'#fff';
  return `<g class="tier anim${hc(k)}" data-i="${k}" style="--d:${k}" tabindex="0" role="button" aria-label="${e(x.name)}">
  <polygon class="face" points="${a},${y0} ${W-a},${y0} ${W-b},${y1} ${b},${y1}" style="fill:var(--c);stroke:var(--c)"/>
  <polygon class="edge" points="${a},${y0} ${W-a},${y0} ${W-b},${y1} ${b},${y1}"/>
  <text x="${W/2}" y="${i===0?y0+(y1-y0)*.68:(y0+y1)/2}" class="${i===0?'tp':''}" style="fill:var(--co)">${e(x.name)}</text></g>`}).join('');
 return `<div class="ix ix-pt" data-n="${n}"><svg class="pysvg" viewBox="-10 -14 ${W+20} ${H+40}"><defs>${defs}</defs><ellipse cx="${W/2}" cy="${H+12}" rx="${W*.44}" ry="9" class="gsh"/>${tiers}</svg>
 <p class="dnote">由下而上：基本需求必先獲得滿足，才會引發更高層次的需求</p></div>`},
steps:c=>{let k=0;const it=c.items;return `<div class="ix"><ol class="stp">${it.map((x,i)=>{const g=ghost(x);if(!g)k++;return `<li class="anim${g?' ghost':''}${hc(i,x)}" data-i="${i}" style="--d:${i}" tabindex="0"><span class="sn">${g?'':k}</span><div><b>${nm(x)}</b>${gtag(x)}${x.point?`<p>${e(x.point)}</p>`:''}</div></li>`}).join('')}</ol>
 </div>`},
quad:c=>`<div class="ix"><div class="grid g2c">${c.items.map(card).join('')}</div></div>`,
cols:c=>`<div class="ix"><div class="grid" style="--n:${Math.min(c.items.length,3)}">${c.items.map(card).join('')}</div></div>`,
att:c=>`<div class="ix"><table class="cmp anim"><thead><tr><th>類型</th><th>照顧者</th><th>幼兒</th></tr></thead><tbody>${c.items.map((x,i)=>{const p=x.point.split('；');return `<tr class="${hc(i)}" data-i="${i}" tabindex="0"><th><b>${e(x.name)}</b></th><td>${e(p[0]||'')}</td><td>${e(p[1]||'')}</td></tr>`}).join('')}</tbody></table></div>`,
g2:c=>{const order=['高要求，多回應','高要求，少回應','低要求，多回應','低要求，少回應'],tone=[5,3,3,1];const xs=order.map(k=>c.items.find(x=>x.point.startsWith(k)));
 return `<div class="ix ix-pt"><div class="mx"><div class="ya"><span>要求高</span><i></i><span>要求低</span></div><div class="mg">${xs.map((x,i)=>`<div class="mc anim${hc(c.items.indexOf(x))}" data-i="${c.items.indexOf(x)}" style="--d:${i}" tabindex="0"><b>${e(x.name)}</b><span>${e(order[i].replace('，','・'))}</span></div>`).join('')}</div><div></div><div class="xa"><span>回應多</span><i></i><span>回應少</span></div></div>
 </div>`},
rings:c=>{const [a,b,d]=c.items,L=[d,b,a],R0=[150,100,52],ty=[36,86,166],col=['var(--r2)','var(--r3)','var(--r5)'];
 return `<div class="ix ix-pt"><svg class="rgsvg" viewBox="0 0 320 320" role="img" aria-label="${e(short(c.name))}">${L.map((x,i)=>`<g class="ring anim${hc(2-i)}" data-i="${2-i}" style="--d:${2-i}" tabindex="0"><circle cx="160" cy="160" r="${R0[i]}" style="fill:var(--c)"/><text x="160" y="${ty[i]}" style="fill:var(--co)">${e(x.name)}</text></g>`).join('')}</svg>
 </div>`},
line:(c,g)=>`<div class="ix"><ol class="life">${c.items.map((x,i)=>`<li class="anim${hc(i)}" data-i="${i}" style="--d:${i};--k:${i}" tabindex="0"><span class="lb">${e(x.name)}</span>${g.pins[x.name]?`<span class="pin">${e(g.pins[x.name])}</span>`:''}<p>${e(x.point)}</p></li>`).join('')}</ol><p class="dnote"><span class="pinkey">框</span> 歷屆試題情境人物</p></div>`,
hub:(c,g)=>`<div class="ix"><div class="hub"><div class="hc anim" style="--d:0"><span>${e(g.c)}</span></div><div class="grid hubg" style="--n:3">${g.items.map((x,i)=>card(x,i)).join('')}</div></div></div>`,
kohl:c=>{const I=c.items,L=[[0,[1,2]],[3,[4,5]],[6,[7,8]]];return `<div class="ix"><div class="stair">${L.map(([l,s],j)=>`<div class="lv anim${hc(j)}" data-i="${j}" data-g="${[l,...s].join(',')}" style="--d:${j};--h:${j}" tabindex="0"><div class="lvh"><span class="sn">${j+1}</span><b>${e(I[l].name)}</b></div>${I[l].point?`<p class="lvp">${e(I[l].point)}</p>`:''}${s.map(k=>`<div class="lvs${ghost(I[k])?' ghost':''}"><b>${nm(I[k])}</b>${gtag(I[k])}${I[k].point?`<p>${e(I[k].point)}</p>`:''}</div>`).join('')}</div>`).join('')}</div></div>`},
def:c=>`<div class="ix"><div class="eq"><div class="eqb anim" style="--d:0"><b>個人</b></div><span class="eqo anim" style="--d:1">習得 →</span><div class="eqb hi anim" style="--d:2"><span class="no">1</span><b>合乎社會期望的價值、技能和行為</b></div><span class="eqo anim" style="--d:3">以成為 →</span><div class="eqb hi anim" style="--d:4"><span class="no">2</span><b>某一特定社會成員</b></div></div><div class="eqf anim" style="--d:5">一個終身過程</div><p class="dnote">兩部分都要寫：考試報告指只有大約十分之一考生能把「社教化」與「成為某一特定社會成員」聯繫起來（2020）</p></div>`
};
R.lad=R.steps;R.flow=R.steps;
const diag=c=>{const g=CFG[c.id]||{t:'cols'};let k=0;const src=g.items||c.items||[];const cc={...c,items:src.map(x=>ghost(x)?{...x}:{...x,_ci:k++})};return (R[g.t]||R.cols)(cc,g)};
const paintNames=(box,items)=>{if(!box||!items.length)return;const map=[];let ci=0;items.forEach(it=>{if(ghost(it))return;const c0=ci++;keysOf(it.name).forEach(k=>{if(k.length>=2)map.push([k,c0])})});if(!map.length)return;map.sort((a,b)=>b[0].length-a[0].length);
 const re=new RegExp(map.map(m=>m[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const t=n.nodeValue;if(!re.test(t))return;re.lastIndex=0;const f=document.createDocumentFragment();let last=0;t.replace(re,(m,off)=>{f.appendChild(document.createTextNode(t.slice(last,off)));const sp=document.createElement('span');const i=map.find(x=>x[0]===m)[1];sp.className='nmk'+hc(i);sp.textContent=m;f.appendChild(sp);last=off+m.length;return m});f.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(f,n)})};
/* 歷屆試題 evidence per item: parts of this concept whose 評卷參考 mentions the item name */
const keysOf=n=>String(n).split(/[／/]/).flatMap(x=>{const m=x.match(/^(.*?)（(.*?)）/);return m?[m[1],m[2]]:[x]}).map(x=>x.trim()).filter(x=>x&&!/試卷未見/.test(x));
const clean=t=>String(t||'').replace(/〔[^〕]*〕|\*\*/g,'');
const evidence=(items,id,D)=>{if(!D||!D.conceptParts)return items.map(()=>[]);const Q={};(D.questions||[]).forEach(q=>Q[q.id]=q);const ps=(D.conceptParts[id]||D.conceptParts[String(id)]||[]);
 return items.map(it=>{const ks=keysOf(it.name);if(!ks.length)return[];const out=[];
  ps.forEach(([qid,pi])=>{const q=Q[qid],p=q&&q.parts[pi];if(!p)return;const lines=clean(p.answer).split(/\n+/).map(l=>l.replace(/^\s*[-•]\s*/,'').trim()).filter(l=>l&&ks.some(k=>l.includes(k)));
   const inQ=ks.some(k=>(p.text||'').includes(k));if(!lines.length&&!inQ)return;out.push({q,p,lines:lines.slice(0,2),inQ,ks})});return out})};
const mark=(t,ks)=>{let h=e(t);ks.forEach(k=>{const ek=e(k);h=h.split(ek).join('<mark>'+ek+'</mark>')});return h};
const cut=t=>t.length>110?t.slice(0,108)+'…':t;
const qlab=(q,p)=>`${q.year} ${q.paper} 第${q.number}題${p.label?'('+p.label+')':''}`;
const evHTML=(it,list,H,cid,showPt)=>{const pt=showPt&&it.point?String(it.point).split('－').slice(-1)[0]:'';
 return `<div class="evh"><b>${nm(it)}</b><span>${list.length} 條分題考過</span></div>${pt?`<p class="evpt">${e(pt)}</p>`:''}<ol class="evl">${list.slice(0,4).map(x=>`<li><div class="evq">${e(qlab(x.q,x.p))}<span>${x.p.marks?x.p.marks+'分':''}</span></div>${(!x.lines.length||x.lines.every(l=>l.length<16))?`<p class="eva"><span class="evk">題目</span>${mark(cut(clean((x.p.text&&x.p.text.length>8?x.p.text:(x.q.stem||'')+' '+(x.p.text||'')).trim())),x.ks)}</p>`:''}${x.lines.length?x.lines.map(l=>`<p class="eva"><span class="evk">評卷參考</span>${mark(cut(l),x.ks)}</p>`).join(''):''}${H&&H.practiceHref?`<a class="evgo" href="${e(H.practiceHref(x.q.id,x.p.label,cid))}">做呢題 →</a>`:''}</li>`).join('')}</ol>${list.length>4?`<p class="evmore">另有 ${list.length-4} 條，見「歷屆試題」分頁</p>`:''}`};
/* wire up: entrance when visible; a part is clickable only when 歷屆試題 used it — click shows how it was examined and answered */
const wire=(root,items,EV,H,cid)=>{root.querySelectorAll('.ix').forEach(ix=>{
 const parts=[...ix.querySelectorAll('[data-i]')];const pan=document.createElement('div');pan.className='evp';pan.hidden=true;pan.setAttribute('aria-live','polite');
 const showPt=ix.classList.contains('ix-pt');const idx=p=>(p.dataset.g||p.dataset.i).split(',').map(Number);
 const listOf=p=>{const seen=new Set(),o=[];idx(p).forEach(i=>(EV[i]||[]).forEach(x=>{const k=x.q.id+'|'+x.p.label;if(!seen.has(k)){seen.add(k);o.push(x)}}));return o};
 let cur=null;let any=false;
 parts.forEach(p=>{const L=listOf(p);if(!L.length){p.classList.add('noev');p.removeAttribute('tabindex');p.removeAttribute('role');return}any=true;
  p.setAttribute('aria-label',(items[idx(p)[0]]||{}).name+'：'+L.length+' 條歷屆試題');
  if(p.namespaceURI!=='http://www.w3.org/2000/svg'){const b=document.createElement('span');b.className='evn';b.textContent=L.length+'題';(p.querySelector('.lb,b')||p).appendChild(b)}
  const go=()=>{if(cur===p){p.classList.remove('on');ix.classList.remove('has-on');pan.hidden=true;cur=null;return}parts.forEach(q=>q.classList.toggle('on',q===p));ix.classList.add('has-on');cur=p;pan.className='evp '+((p.getAttribute('class')||'').match(/\bh[0-5g]\b/)||[''])[0];pan.innerHTML=evHTML(items[idx(p)[0]],L,H,cid,showPt);pan.hidden=false};
  p.addEventListener('click',ev=>{if(ev.target.closest('a'))return;go()});p.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}})});
 if(any){const h=document.createElement('p');h.className='evhint';h.innerHTML='<span class="evn">N題</span> 撳有題數嘅項目，睇佢喺歷屆試題點考、評卷參考點答';ix.appendChild(h);ix.appendChild(pan);if(showPt){const f=parts.filter(p=>!p.classList.contains('noev')).sort((a,b)=>idx(a)[0]-idx(b)[0])[0];if(f)f.dispatchEvent(new MouseEvent('click',{bubbles:true}))}}
 const go=()=>ix.classList.add('in');
 if(!('IntersectionObserver' in window)){go();return}
 const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){go();io.disconnect()}},{threshold:.15});io.observe(ix);
})};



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
`+".hmcard{--r1:color-mix(in srgb,var(--acc) 9%,var(--paper));--r2:color-mix(in srgb,var(--acc) 22%,var(--paper));--r3:color-mix(in srgb,var(--acc) 42%,var(--paper));--r4:color-mix(in srgb,var(--acc) 68%,var(--paper));--r5:var(--acc);--r6:color-mix(in srgb,var(--acc) 70%,var(--ink));--ease:cubic-bezier(.2,.8,.2,1)}\n.hmcard .dnote{margin:10px 0 0;font-size:13px;color:var(--mute)}\n.hmcard .tag{font-size:11.5px;color:var(--mute);border:1px dashed var(--line);border-radius:4px;padding:0 5px;margin-left:6px;white-space:nowrap;font-weight:400;vertical-align:1px}\n.hmcard .ghost{opacity:.55}\n/* entrance */\n.hmcard .anim{opacity:0;transform:translateY(14px);transition:opacity .5s var(--ease),transform .6s var(--ease);transition-delay:calc(var(--d,0) * 110ms)}\n.hmcard .ix.in .anim{opacity:1;transform:none}\n.hmcard .ix.in .ghost.anim{opacity:.55}\n/* selection */\n.hmcard [data-i]{cursor:pointer;outline:none}\n.hmcard [data-i]:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:8px}\n.hmcard .ixbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}\n.hmcard .ixhint{font-size:13px;color:var(--mute)}\n.hmcard .ixplay{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--acc);background:var(--paper);color:var(--acc);font-size:14px;font-weight:700}\n.hmcard .ixplay:hover{background:var(--acc-soft)}\n.hmcard .ixplay.run{background:var(--acc);color:var(--on-c)}\n.hmcard .ixd{position:relative;margin-top:10px;min-height:76px}\n.hmcard .ixp{display:none;background:var(--acc-soft);border-radius:10px;padding:12px 14px;border-left:4px solid var(--acc)}\n.hmcard .ixp.on{display:block;animation:hm-pop .35s var(--ease)}\n.hmcard .ixp b{font:700 16.5px/1.3 var(--serif)}.hmcard .ixp p{margin:4px 0 0;font-size:15px;line-height:1.55}\n.hmcard .isrc{display:block;margin-top:4px;font-size:12.5px;color:var(--mute)}\n@keyframes hm-pop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n/* pyramid */\n.hmcard .pysvg{display:block;width:100%;max-width:560px;margin:0 auto;height:auto;overflow:visible}\n.hmcard .tier{transform-box:fill-box;transform-origin:50% 100%}\n.hmcard .pysvg .tier.anim{transform:translateY(40px) scale(.96)}\n.hmcard .ix.in .pysvg .tier.anim{transform:none}\n.hmcard .tier text{font:700 17px/1 var(--serif);text-anchor:middle;dominant-baseline:central;pointer-events:none}\n.hmcard .tier .face{transition:filter .25s}\n.hmcard .tier:hover .face{filter:brightness(1.06)}\n\n.hmcard .ix.in.has-on .tier.on{transform:translateY(-6px)}\n.hmcard .tier .edge{fill:none;stroke:transparent;stroke-width:3;stroke-linejoin:round}.hmcard .tier.on .edge{stroke:var(--gold)}.hmcard .tier.on{filter:drop-shadow(0 8px 10px rgba(16,24,40,.25))}.hmcard .gsh{fill:var(--ink);opacity:.08}\n/* steps */\n.hmcard ol.stp{list-style:none;margin:0;padding:0;position:relative}\n.hmcard ol.stp::before{content:\"\";position:absolute;left:17px;top:18px;bottom:18px;width:2px;background:var(--r2);transform-origin:top;transform:scaleY(0);transition:transform 1s var(--ease) .1s}\n.hmcard .ix.in ol.stp::before{transform:none}\n.hmcard ol.stp li{position:relative;display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;padding:7px 8px 7px 0;border-radius:10px;transition:background .25s,opacity .5s var(--ease),transform .6s var(--ease)}\n.hmcard ol.stp li>div{padding-top:6px}\n.hmcard .sn{width:36px;height:36px;border-radius:50%;background:var(--paper);border:2px solid var(--acc);color:var(--acc);display:grid;place-items:center;font:700 15px/1 var(--serif);position:relative;z-index:1;transition:background .25s,color .25s,transform .25s}\n.hmcard li.ghost .sn{border-style:dashed;border-color:var(--line)}\n.hmcard ol.stp li.on{background:var(--acc-soft)}\n.hmcard ol.stp li.on .sn,.hmcard ol.stp li:hover .sn{background:var(--acc);color:var(--on-c);transform:scale(1.08)}\n.hmcard ol.stp b,.hmcard .dc b,.hmcard .lvs b{font:700 16px/1.35 var(--serif)}\n.hmcard ol.stp p,.hmcard .dc p,.hmcard .lvs p{margin:3px 0 0;font-size:14.5px;line-height:1.5;color:var(--mute)}\n/* cards */\n.hmcard .grid{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:10px}\n.hmcard .g2c{--n:2}\n.hmcard .dc{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:12px 14px;box-shadow:0 1px 2px rgba(16,24,40,.05);transition:border-color .2s,box-shadow .2s,opacity .5s var(--ease),transform .6s var(--ease)}\n.hmcard .dc:hover,.hmcard .dc.on{border-color:var(--acc);box-shadow:0 6px 18px -8px color-mix(in srgb,var(--acc) 60%,transparent)}\n.hmcard .dc.on{background:var(--acc-soft)}\n.hmcard .dc.ghost{border-style:dashed}\n.hmcard .att .al{display:block;margin-top:8px;font-size:12px;font-weight:700;color:var(--acc)}\n.hmcard .att .aa{display:block;text-align:center;color:var(--r3);font-weight:700}\n/* matrix */\n.hmcard .mx{display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px}\n.hmcard .mg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}\n.hmcard .mc{border-radius:12px;padding:16px 14px;min-height:88px;display:flex;flex-direction:column;justify-content:center;transition:transform .25s var(--ease),box-shadow .25s,opacity .5s var(--ease)}\n.hmcard .mc b{font:700 18px/1.3 var(--serif)}.hmcard .mc span{font-size:13px;opacity:.85;margin-top:2px}\n.hmcard .mc:hover{transform:translateY(-2px)}\n.hmcard .mc.on{box-shadow:0 0 0 3px var(--paper),0 0 0 5px var(--acc)}\n.hmcard .ya{display:flex;flex-direction:column;align-items:center;font-size:12.5px;color:var(--mute);writing-mode:vertical-rl;gap:6px}\n.hmcard .xa{display:flex;align-items:center;font-size:12.5px;color:var(--mute);gap:8px}\n.hmcard .ya i,.hmcard .xa i{flex:1;background:var(--line)}.hmcard .ya i{width:1px}.hmcard .xa i{height:1px}\n/* rings */\n.hmcard .rgsvg{display:block;width:100%;max-width:340px;margin:0 auto;height:auto}\n.hmcard .ring{transform-box:view-box;transform-origin:160px 160px}\n.hmcard .rgsvg .ring.anim{transform:scale(.6)}\n.hmcard .ix.in .rgsvg .ring.anim{transform:none}\n.hmcard .ring text{font:700 15px/1 var(--serif);text-anchor:middle;dominant-baseline:central;pointer-events:none}\n.hmcard .ring circle{stroke:var(--paper);stroke-width:3;transition:filter .2s}\n.hmcard .ring:hover circle{filter:brightness(1.05)}\n.hmcard .ring.on circle{stroke:var(--ink);stroke-width:2.5}\n/* life */\n.hmcard ol.life{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}\n.hmcard ol.life li{border-radius:8px;transition:background .25s,opacity .5s var(--ease),transform .6s var(--ease);padding-bottom:6px}\n.hmcard ol.life li.on{background:var(--acc-soft)}\n.hmcard ol.life .lb{display:block;background:color-mix(in srgb,var(--acc) calc(22% + var(--k) * 19%),var(--paper));color:var(--ink);font:700 15px/1.2 var(--serif);text-align:center;padding:12px 4px;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%,12px 50%)}\n.hmcard ol.life li:nth-child(n+4) .lb{color:var(--on-c)}\n.hmcard ol.life li:first-child .lb{clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%)}\n.hmcard ol.life .pin{display:block;margin:8px 4px 0;font-size:12.5px;line-height:1.3;border:1px solid var(--acc);color:var(--acc);border-radius:6px;padding:3px 6px;text-align:center;background:var(--paper)}\n.hmcard ol.life p{margin:6px 6px 0;font-size:13px;line-height:1.45;color:var(--mute)}\n/* hub */\n.hmcard .hc{display:flex;justify-content:center;position:relative;padding-bottom:20px}\n.hmcard .hc span{background:var(--acc);color:var(--on-c);font:700 16px/1 var(--serif);padding:12px 22px;border-radius:999px;box-shadow:0 8px 20px -10px var(--acc)}\n.hmcard .hc::after{content:\"\";position:absolute;bottom:0;left:16.6%;right:16.6%;height:20px;border:2px solid var(--r3);border-bottom:0;border-radius:12px 12px 0 0}\n.hmcard .hc::before{content:\"\";position:absolute;bottom:0;left:50%;width:2px;height:20px;background:var(--r3)}\n/* staircase */\n.hmcard .stair{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end}\n.hmcard .lv{background:var(--r1);border:1px solid var(--r2);border-radius:12px;padding:12px;margin-top:calc((2 - var(--h)) * 34px);transition:background .25s,border-color .25s,opacity .5s var(--ease),transform .6s var(--ease)}\n.hmcard .lv.on{background:var(--acc-soft);border-color:var(--acc)}\n.hmcard .lvh{display:flex;align-items:center;gap:8px}.hmcard .lvh b{font:700 16.5px/1.3 var(--serif)}\n.hmcard .lvh .sn{width:30px;height:30px;font-size:13px}\n.hmcard .lvp{margin:6px 0 0;font-size:13px;color:var(--mute)}\n.hmcard .lvs{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:8px 10px;margin-top:8px}\n.hmcard .lvs.ghost{border-style:dashed}\n/* definition */\n.hmcard .eq{display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n.hmcard .eqb{border:1px solid var(--line);background:var(--paper);border-radius:10px;padding:12px 14px;font:700 15.5px/1.4 var(--serif);flex:1 1 8em}\n.hmcard .eqb:first-child{flex:0 0 auto}\n.hmcard .eqb.hi{border-color:var(--acc);background:var(--acc-soft)}\n.hmcard .eqo{font-size:13px;color:var(--mute)}\n.hmcard .no{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--acc);color:var(--on-c);font:700 12px/1 sans-serif;margin-right:6px;vertical-align:2px}\n.hmcard .eqf{margin-top:10px;text-align:center;font-size:14px;font-weight:700;color:var(--acc);border-top:2px solid var(--acc);padding-top:8px}\n@container (max-width:560px){.hmcard .grid,.hmcard .stair{grid-template-columns:minmax(0,1fr)}.hmcard .lv{margin-top:0;margin-left:calc(var(--h) * 14px)}.hmcard ol.life{grid-template-columns:minmax(0,1fr)}.hmcard ol.life li{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:4px 10px;align-items:start;padding:4px}.hmcard ol.life .lb{clip-path:none;border-radius:6px;grid-row:span 2}.hmcard ol.life .pin{margin:0;text-align:left;justify-self:start}.hmcard ol.life p{margin:0}.hmcard .hc::after,.hmcard .hc::before{display:none}.hmcard .hc{padding-bottom:10px}}\n@media(prefers-reduced-motion:reduce){.hmcard .anim,.hmcard .pysvg .tier.anim,.hmcard .rgsvg .ring.anim{opacity:1!important;transform:none!important;transition:none!important}.hmcard ol.stp::before{transform:none;transition:none}.hmcard .ixp.on{animation:none}}\n"+"\n/* ===== polish pass ===== */\n.hmcard{--soft-shadow:0 1px 2px rgb(15 23 42/.06),0 18px 40px -24px rgb(15 23 42/.28)}\n.hmcard header{padding-bottom:22px;border-bottom:1px solid var(--line)}\n.hmcard .hc-sec{display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:999px;background:var(--acc-soft);color:var(--acc);font-size:13px;font-weight:700}\n.hmcard h2.hc-t{font:700 clamp(30px,3.6vw,44px)/1.15 var(--serif);letter-spacing:-.015em;margin:14px 0 10px}\n.hmcard .hc-intro{font-size:17px;line-height:1.8;color:var(--mute);max-width:38em}\n.hmcard .hc-body{gap:30px;margin-top:28px}\n.hmcard .hc-dg{background:none;border:0;padding:0}\n.hmcard .hc-dg>.hc-lab{display:none}\n.hmcard .hc-ans{background:var(--paper);border:1px solid var(--line);border-left:1px solid var(--line);border-radius:18px;padding:24px 26px;box-shadow:var(--soft-shadow);position:relative;overflow:hidden}\n.hmcard .hc-ans::before{content:\"\";position:absolute;inset:0 0 auto 0;height:4px;background:linear-gradient(90deg,var(--gold),color-mix(in srgb,var(--gold) 30%,transparent))}\n.hmcard .hc-ans .hc-lab{display:flex;align-items:center;gap:8px;font-size:13px;letter-spacing:.04em;color:light-dark(#8a5a00,#f3c74f);margin-bottom:12px}\n.hmcard .hc-ico{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--gold-soft);font-size:13px}\n.hmcard .hc-ans .def{font:500 clamp(18px,2vw,21px)/1.75 var(--serif);color:var(--ink)}\n.hmcard .hc-ans .src{margin-top:8px;font-size:12.5px}\n.hmcard .hc-ans .how{border-top:1px solid var(--line);margin-top:18px;padding-top:16px;font-size:15.5px;line-height:1.75}\n.hmcard .hc-ans .how b,.hmcard .hc-ans .tip b{display:inline-block;font-size:12.5px;font-weight:700;border-radius:6px;padding:1px 8px;margin-right:8px;vertical-align:1px}\n.hmcard .hc-ans .how b{background:var(--acc-soft);color:var(--acc)}\n.hmcard .hc-ans .tip{font-size:15px;line-height:1.7;margin-top:12px}\n.hmcard .hc-ans .tip b{background:color-mix(in srgb,var(--red) 12%,transparent);color:var(--red)}\n.hmcard details.more summary{font-size:14px;font-weight:700}\n.hmcard .tier .face{stroke-width:7;stroke-linejoin:round}.hmcard .tier .shade{pointer-events:none}\n.hmcard .tier text{font:700 18px/1 var(--serif);letter-spacing:.02em}\n.hmcard .tier.on .edge{stroke:var(--gold);stroke-width:2.5}\n.hmcard .tier.on{filter:drop-shadow(0 10px 14px rgb(15 23 42/.28))}\n.hmcard .gsh{fill:var(--ink);opacity:.07}\n.hmcard .ixbar{margin-top:16px}\n.hmcard .ixhint{font-size:13px}\n.hmcard .ixplay{min-height:38px;padding:0 16px 0 12px;border:1px solid var(--line);color:var(--ink);font-weight:500;display:inline-flex;align-items:center;gap:6px}\n.hmcard .ixplay:hover{border-color:var(--acc);color:var(--acc);background:var(--paper)}\n.hmcard .ixplay.run{background:var(--ink);border-color:var(--ink);color:var(--paper)}\n.hmcard .ixp{background:var(--paper);border:1px solid var(--line);border-left:1px solid var(--line);border-radius:14px;padding:16px 18px;box-shadow:var(--soft-shadow)}\n.hmcard .ixp b{font-size:17px}\n.hmcard .ixp p{font-size:15.5px;color:var(--ink)}\n.hmcard ol.stp::before{left:19px;background:var(--line)}\n.hmcard ol.stp li{gap:16px;padding:10px 12px 10px 2px;grid-template-columns:36px minmax(0,1fr)}\n.hmcard ol.stp li:hover{background:var(--r1)}\n.hmcard .sn{border:0;background:var(--acc-soft);color:var(--acc);box-shadow:0 0 0 5px var(--paper)}\n.hmcard ol.stp li.on{background:var(--acc-soft)}\n.hmcard ol.stp li.on .sn{box-shadow:0 0 0 5px var(--acc-soft)}\n.hmcard .dc{border:0;background:var(--r1);box-shadow:none;border-radius:14px;padding:14px 16px}\n.hmcard .dc:hover{box-shadow:none;background:var(--acc-soft)}\n.hmcard .dc.on{background:var(--paper);box-shadow:0 0 0 2px var(--acc),var(--soft-shadow)}\n.hmcard .dc.ghost{background:none;border:1px dashed var(--line)}\n.hmcard .mc{border-radius:16px;padding:18px 16px;min-height:96px}\n.hmcard .mc.on{box-shadow:0 0 0 3px var(--paper),0 0 0 5px var(--gold)}\n.hmcard .lv{background:var(--r1);border:0;border-radius:16px}\n.hmcard .lvs{border:0;box-shadow:0 1px 2px rgb(15 23 42/.06)}\n.hmcard ol.life .pin{border-color:color-mix(in srgb,var(--acc) 40%,transparent);background:var(--acc-soft)}\n.hmcard .eqb{border:0;background:var(--r1);border-radius:12px}\n.hmcard .eqb.hi{background:var(--acc-soft);box-shadow:inset 0 0 0 1.5px var(--acc)}\n.hmcard .dnote{font-size:12.5px}\n";
const CSS2=`
/* ===== 一層一色：紅橙黃綠藍紫 — each item keeps its colour everywhere on the card ===== */
.hmcard{--h0:#e53935;--h1:#f57c00;--h2:#fbc02d;--h3:#2e9e4f;--h4:#1e7be0;--h5:#8e24aa}
.hmcard .h0{--c:var(--h0);--co:#fff;--ct:light-dark(#c62828,#ff8a80)}
.hmcard .h1{--c:var(--h1);--co:#fff;--ct:light-dark(#d84315,#ffab70)}
.hmcard .h2{--c:var(--h2);--co:#1f1a00;--ct:light-dark(#8d6e00,#ffe066)}
.hmcard .h3{--c:var(--h3);--co:#fff;--ct:light-dark(#1b7a3a,#7ee29b)}
.hmcard .h4{--c:var(--h4);--co:#fff;--ct:light-dark(#1559b8,#8cc4ff)}
.hmcard .h5{--c:var(--h5);--co:#fff;--ct:light-dark(#7b1fa2,#e0a3f5)}
.hmcard .hg{--c:var(--line);--co:var(--mute);--ct:var(--mute)}
.hmcard [class*=" h"]{--cs:color-mix(in srgb,var(--c) 15%,var(--paper))}
.hmcard .tier.on .edge{stroke:var(--ink)}
.hmcard ol.stp li .sn{background:var(--c);color:var(--co);box-shadow:0 0 0 5px var(--paper)}
.hmcard ol.stp li b{color:var(--ct)}
.hmcard ol.stp li.on,.hmcard ol.stp li:not(.noev):hover{background:var(--cs)}
.hmcard ol.stp li.on .sn{box-shadow:0 0 0 5px var(--cs)}
.hmcard ol.stp li.ghost .sn{background:var(--paper);border:2px dashed var(--line)}
.hmcard .dc{background:var(--cs);border-left:6px solid var(--c);border-radius:12px}
.hmcard .dc b{color:var(--ct)}
.hmcard .dc:not(.noev):hover{background:color-mix(in srgb,var(--c) 24%,var(--paper))}
.hmcard .dc.on{background:var(--paper);box-shadow:0 0 0 2px var(--c),var(--soft-shadow)}
.hmcard .dc.ghost{background:none;border:1px dashed var(--line);border-left-width:6px}
.hmcard .cmp tbody tr{box-shadow:inset 6px 0 0 var(--c)}.hmcard .cmp tbody th{padding-left:20px}
.hmcard .cmp tbody th b{color:var(--ct)}
.hmcard .cmp tbody tr:not(.noev):hover,.hmcard .cmp tbody tr.on{background:var(--cs)}
.hmcard .mc{background:var(--c);color:var(--co)}
.hmcard .mc.on{box-shadow:0 0 0 3px var(--paper),0 0 0 5px var(--ink)}
.hmcard .ring.on circle{stroke:var(--ink)}
.hmcard ol.life .lb,.hmcard ol.life li:nth-child(n+4) .lb{background:var(--c);color:var(--co)}
.hmcard ol.life li.on{background:var(--cs)}
.hmcard ol.life .pin{border-color:var(--c);color:var(--ct);background:var(--paper)}
.hmcard .lv{background:var(--cs);border-top:6px solid var(--c)}
.hmcard .lv.on{background:var(--cs);box-shadow:0 0 0 2px var(--c)}
.hmcard .lvh .sn{background:var(--c);color:var(--co)}.hmcard .lvh b{color:var(--ct)}
.hmcard .evp{border-top:5px solid var(--c,var(--line))}.hmcard .evh b{color:var(--ct,var(--ink))}
.hmcard .evn{color:var(--ct,var(--acc))}
.hmcard .tier text.tp{font-size:16px}@container (max-width:560px){.hmcard .tier text{font-size:25px}.hmcard .tier text.tp{font-size:16px}}
.hmcard .nmk{font-weight:700;color:var(--ct)}

/* ===== evidence (歷屆試題) panel + table ===== */
.hmcard .noev{cursor:default}
.hmcard .evn{display:inline-block;margin-left:6px;font:600 11px/1 system-ui,sans-serif;padding:3px 6px;border-radius:999px;background:var(--paper);color:var(--acc);box-shadow:inset 0 0 0 1px currentColor;vertical-align:2px;white-space:nowrap}
.hmcard .evhint{margin:14px 0 0;font-size:13px;color:var(--mute)}.hmcard .evhint .evn{margin:0 4px 0 0}
.hmcard .evp{margin-top:12px;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px 18px;box-shadow:var(--soft-shadow);animation:hm-pop .3s var(--ease)}
.hmcard .evh{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.hmcard .evh b{font:700 18px/1.3 var(--serif)}.hmcard .evh span{font-size:13px;color:var(--mute)}
.hmcard .evpt{margin:6px 0 0;font-size:15px;line-height:1.6}
.hmcard ol.evl{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}
.hmcard ol.evl li{border-top:1px solid var(--line);padding-top:10px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:start}
.hmcard .evq{grid-column:1;font-size:13px;font-weight:700;color:var(--mute)}.hmcard .evq span{font-weight:400;margin-left:8px}
.hmcard .eva{grid-column:1;margin:2px 0 0;font-size:15px;line-height:1.6}
.hmcard .evk{font-size:11.5px;color:var(--mute);border:1px solid var(--line);border-radius:4px;padding:0 5px;margin-right:6px;vertical-align:1px}
.hmcard .eva mark{background:var(--gold-soft);color:inherit;padding:0 2px;border-radius:3px}
.hmcard .evgo{grid-column:2;grid-row:1/span 3;align-self:center;font-size:14px;font-weight:700;color:var(--acc);text-decoration:none;white-space:nowrap}
.hmcard .evgo:hover{text-decoration:underline}
.hmcard .evmore{margin:8px 0 0;font-size:13px;color:var(--mute)}
.hmcard .pinkey{display:inline-block;border:1px solid var(--acc);color:var(--acc);border-radius:4px;padding:0 5px;font-size:11.5px}
.hmcard table.cmp{width:100%;border-collapse:collapse;font-size:15.5px;line-height:1.6}
.hmcard .cmp th,.hmcard .cmp td{text-align:left;vertical-align:top;padding:12px 14px;border-bottom:1px solid var(--line)}
.hmcard .cmp thead th{font-size:13px;color:var(--mute);font-weight:600;border-bottom:2px solid var(--ink)}
.hmcard .cmp tbody th{width:12em}.hmcard .cmp tbody th b{font:700 16.5px/1.35 var(--serif)}
.hmcard .cmp tbody tr:not(.noev){cursor:pointer}.hmcard .cmp tbody tr:not(.noev):hover,.hmcard .cmp tbody tr.on{background:var(--acc-soft)}
@container (max-width:560px){.hmcard .cmp thead{display:none}.hmcard .cmp tr{display:block;padding:8px 0;border-bottom:1px solid var(--line)}.hmcard .cmp th,.hmcard .cmp td{display:block;border:0;padding:4px 6px;width:auto}.hmcard .cmp td:nth-of-type(1)::before{content:"照顧者：";font-weight:700}.hmcard .cmp td:nth-of-type(2)::before{content:"幼兒：";font-weight:700}}
@container (min-width:900px){.hmcard .ix.ix-pt{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);column-gap:36px;align-items:start}.hmcard .ix-pt>svg,.hmcard .ix-pt>.mx{grid-column:1;grid-row:1/span 3}.hmcard .ix-pt>.evhint,.hmcard .ix-pt>.evp{grid-column:2}.hmcard .ix-pt>.evhint{margin-top:0;grid-row:1}.hmcard .ix-pt>.evp{grid-row:2;margin-top:12px}.hmcard .ix-pt>.dnote{grid-column:1}}
`;
const injectCSS=()=>{if(document.getElementById('hmcard-css'))return;const s=document.createElement('style');s.id='hmcard-css';s.textContent=CSS+CSS2;document.head.appendChild(s)};
const ansHTML=c=>{const d=c.def&&c.def.text;return `<aside class="hc-ans"><p class="hc-lab"><span class="hc-ico" aria-hidden="true">✎</span>考試點答</p>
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
 const items=(CFG[id]&&CFG[id].items)||c.items||[];
 paintNames(el.querySelector('.hc-ans'),items);paintNames(el.querySelector('.hc-intro'),items);
 wire(el,items,evidence(items,id,helpers&&helpers.data),helpers,id);
 return true}
window.HMCard={has,render};
})();
