/* 馬斯洛 card used by all 10 colour / memory samples. Wording from 歷屆試題・評卷參考・考試報告 only. */
(function(){
const ICON={
phy:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7.5c0-1.2 1.2-1.5 1.2-3M12 7.5c0-1.2 1.2-1.5 1.2-3M16 7.5c0-1.2 1.2-1.5 1.2-3"/>',
saf:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
lov:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
est:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.2a3 3 0 0 0 3 4.3M16 5.5h2.8a3 3 0 0 1-3 4.3M12 13v4M8.5 20h7"/>',
sel:'<path d="M2.5 20 9.5 8.5l4 6 2-3 6 8.5z"/><path d="M9.5 8.5V3l4.5 1.6-4.5 1.6"/>'};
const icon=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
/* bottom → top */
const T=[
{k:'phy',n:'生理需求',ini:'生',d:'生存的基本需求，例如食物、水、氧氣和睡眠',kw:['生存的基本需求','食物、水、氧氣和睡眠']},
{k:'saf',n:'安全需求',ini:'安',d:'長遠生存的需求，例如一個安全、熟悉及可預測的環境和免於恐懼、疾病和危險',kw:['長遠生存的需求','安全、熟悉及可預測的環境','免於恐懼、疾病和危險']},
{k:'lov',n:'愛與隸屬需求',ini:'愛',d:'歸屬、獲接納、愛與被愛的需求',kw:['歸屬','獲接納','愛與被愛']},
{k:'est',n:'尊重需求',ini:'尊',d:'價值感、效能感、獲其他人認同和尊重的需求',kw:['價值感','效能感','獲其他人認同和尊重']},
{k:'sel',n:'自我實現需求',ini:'自',d:'實現個人的潛能和具有意義的目標的需求',kw:['實現個人的潛能','具有意義的目標']}];
const M=[ /* 2020 評卷參考 卷二 7(d) */
['綜合社會保障援助計劃／高齡津貼','讓長者得以應付日常食物開支',0],
['護理安老院／護養院','為體弱的長者提供住宿和健康護理',1],
['綜合家居照顧服務','讓長者按他們的意願在家安老',2],
['長者學苑／老有所為活動計劃','實踐長者的自我價值',3],
['長者學苑／老有所為活動計劃','讓長者發揮潛能',4]];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kw=(s,list,cls='k')=>{let h=esc(s);list.forEach(w=>{h=h.split(esc(w)).join(`<span class="${cls}">${esc(w)}</span>`)});return h};
const BW=[100,82,64,46,28]; /* bottom width of each tier, % */
function pyramid(o){
 return `<div class="pyr${o.reveal?' reveal':''}">${T.map((t,i)=>i).reverse().map(i=>{const t=T[i],wb=BW[i],wt=i===4?0:BW[i+1],L=(100-wt)/2,Lb=(100-wb)/2;
  const shape=`polygon(${L}% 0,${100-L}% 0,${100-Lb}% 100%,${Lb}% 100%)`;
  const name=o.reveal?'':`<b class="tn">${esc(t.n)}</b>`;
  return `<div class="row r${i}" style="--i:${i}"><div class="cell"><div class="tier t${i}" style="clip-path:${shape}">${o.initials?`<span class="ini">${t.ini}</span>`:''}${icon(t.k)}${name}</div></div>
  <div class="desc">${o.initials?`<span class="dini c${i}">${t.ini}</span>`:''}<p>${o.reveal?`<button class="cover dn" data-n="${esc(t.n)}" aria-label="揭開第${i+1}層">？</button>`:`<b class="dn c${i}">${esc(t.n)}</b>`}${kw(t.d,t.kw)}</p></div></div>`}).join('')}
 ${o.side?`<div class="side"><span>愈多源於社交需求</span><i></i><span>愈多源於生物需求</span></div>`:''}</div>`}
function render(o){o=o||{};
 const root=document.getElementById('card');
 root.innerHTML=`
<p class="sec">1.2 人的需要</p>
<h1>馬斯洛的需求層次理論</h1>
<div class="legend">${(o.legend||[['k','得分字眼'],['s','情境線索'],['x','常見錯誤']]).map(([c,t])=>`<span><i class="sw ${c}"></i>${t}</span>`).join('')}${o.legendNote?`<span class="ln">${o.legendNote}</span>`:''}</div>
<section class="blk"><h2>${o.reveal?'自測：先估每層叫咩，再撳「？」揭開':'五層需求（由下而上）'}</h2>${pyramid(o)}
<p class="note">${kw('基本需求必先獲得滿足，才會引發更高層次的需求',['基本需求必先獲得滿足'])}<span class="src">2020 評卷參考 卷二 7(c)</span></p>${o.reveal?'<p class="score" id="score">已揭 0／5</p>':''}</section>
<section class="blk two"><div><h2>最易混淆：生理需求 vs 安全需求</h2>
<div class="vs"><div class="v t0b"><b class="dn c0">生理需求</b><p>${kw('生存的基本需求，例如食物、水、氧氣和睡眠',['基本'])}</p></div><div class="v t1b"><b class="dn c1">安全需求</b><p>${kw('長遠生存的需求，例如工作保障、住所',['長遠'])}</p></div></div>
<p class="pit"><span class="xl">常見錯誤</span>大多數考生混淆「生理需求」和「安全需求」；僅抄錄情境中人物的說話作為解釋<span class="src">2021 考試報告</span></p></div>
<div><h2>歷屆試題情境：2021 卷二 1(c)</h2>
<blockquote>彼得的父親：「若我未有按時完成工作，我的老闆會責備我。我甚至會<span class="s">失去工作</span>，那時我們將<span class="s">無家可歸</span>！」</blockquote>
<p class="ans"><span class="al">評卷參考</span><b class="${o.tierAns?'dn c1':'k'}">安全需求</b>（1分）＋ 解釋：彼得的父親關注${kw('長遠生存的需求',['長遠生存的需求'])}，例如：他需要工作保障（擔心<span class="s">失去工作</span>），亦需要住所（擔心<span class="s">無家可歸</span>）（1分）</p></div></section>
<section class="blk"><h2>措施對應需求：2020 卷二 7(d)</h2><ul class="meas">${M.map(([a,b,i])=>`<li class="m${i}"><span class="mi c${i}">${icon(T[i].k)}</span><span class="mt"><b>${esc(a)}</b>${esc(b)}</span><span class="mn">${o.reveal?`<button class="cover sm" data-n="${T[i].n}">？</button>`:`<b class="dn c${i}">${T[i].n}</b>`}</span></li>`).join('')}</ul></section>
<aside class="ans-box"><p class="lab">考試點答</p><p class="def">${kw('馬斯洛的需求層次理論按優次將需求有系統地排序，並假設基本需求必先獲得滿足，才會引發更高層次的需求',['按優次','有系統地排序','基本需求必先獲得滿足','更高層次'])}</p><p class="src">2020 評卷參考 卷二 7</p>
<p class="how"><span class="hl">答題句式</span>寫出層次名稱（必須正確，如「<span class="k">安全需求</span>」）（1分）＋ 以理論意思連繫情境（1分）</p>
<p class="pit"><span class="xl">常見錯誤</span>大多數考生未有解釋馬斯洛需求層次理論中「層次」的意思；表現稍遜者未能解釋「安全需求」和「尊重需求」<span class="src">2020 考試報告</span></p></aside>`;
 if(o.reveal){let n=0;const tot=root.querySelectorAll('.pyr .cover').length;root.querySelectorAll('.cover').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('open'))return;b.classList.add('open');b.textContent=b.dataset.n;if(b.closest('.pyr')){n++;document.getElementById('score').textContent=`已揭 ${n}／${tot}`}}))}
}
window.MEM={render};
})();
