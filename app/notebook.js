/* 錯題簿／重溫簿 shared store + UI bits for every HMSC page.
   localStorage "hmsc-book-v1" = { key: {k:'mc'|'pp', id, i?, wrong:bool, star:bool, t:addedMs, n:timesWrong} }
     key = 'mc:<mcId>'  (MC 操練題)   or  'pp:<qid>|<partIndex>'  (歷屆試題分題)
   Exposes window.HMBook:
     all(), get(key), set(key, patch), remove(key), count()
     btn(key, meta, opts)  → HTML of the 「加入簿」 button (opens a two-toggle menu: 錯題簿 / 重溫簿)
     navHTML(current)       → the three page tabs for the top bar (主題冊 / MC 操練 / 錯題簿)
     onChange(fn)           → called after any change (also across tabs)
   Buttons are wired by one delegated click handler, so pages only need to print btn() HTML. */
(function(){
const LS='hmsc-book-v1';
let B={};
const load=()=>{try{B=JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){B={}}};
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(B))}catch(e){};fire()};
const subs=[];const fire=()=>{subs.forEach(f=>{try{f()}catch(e){console.error(e)}});paintAll()};
load();
addEventListener('storage',e=>{if(e.key===LS){load();fire()}});

const all=()=>B;
const get=k=>B[k]||null;
function set(k,patch){
  const cur=B[k]||{t:Date.now(),n:0,wrong:false,star:false};
  const nx={...cur,...patch};
  if(!nx.wrong&&!nx.star){delete B[k]}else B[k]=nx;
  save();return B[k]||null}
const remove=k=>{delete B[k];save()};
const count=()=>Object.keys(B).length;
const parseKey=k=>{const m=/^(mc|pp):(.+)$/.exec(k);if(!m)return null;if(m[1]==='mc')return{k:'mc',id:m[2]};const [id,i]=m[2].split('|');return{k:'pp',id,i:+i}};

/* ---- icons (stroke, 24px grid) ---- */
const svg=p=>`<svg class="bk-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
  book:'<path d="M6 3h11a1 1 0 0 1 1 1v17l-6.5-4L5 21V4a1 1 0 0 1 1-1z"/>',
  bookOn:'<path d="M6 3h11a1 1 0 0 1 1 1v17l-6.5-4L5 21V4a1 1 0 0 1 1-1z" fill="currentColor"/>',
  wrong:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  card:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7.5 10h9M7.5 14h5"/>',
  mc:'<circle cx="6.5" cy="7" r="2.2"/><circle cx="6.5" cy="17" r="2.2"/><path d="M11 7h9M11 17h9"/><path d="M5.4 7l.8.8 1.6-1.6"/>'
};
const ico=n=>svg(I[n]);

/* ---- page tabs in the top bar ---- */
function navHTML(cur){
  const n=count();
  const t=(id,href,icon,label)=>`<a class="navtab" href="${href}"${cur===id?' aria-current="page"':''}>${ico(icon)}<span>${label}</span>${id==='book'?`<span class="navn" data-book-count${n?'':' hidden'}>${n}</span>`:''}</a>`;
  return `<nav class="navtabs" aria-label="分頁">${t('cards','index.html','card','主題冊')}${t('mc','mc.html','mc','MC 操練')}${t('book','review.html','book','錯題簿')}</nav>`}

/* ---- 「加入簿」 button + menu ---- */
function state(k){const b=B[k];return b?(b.wrong&&b.star?'both':b.wrong?'wrong':'star'):''}
function btnLabel(k,compact){const s=state(k);
  if(!s)return `${ico('book')}<span class="bk-t">${compact?'加入簿':'加入錯題簿／重溫簿'}</span>`;
  const t=s==='both'?'錯題＋重溫':s==='wrong'?'已在錯題簿':'已在重溫簿';
  return `${ico('bookOn')}<span class="bk-t">${t}</span>`}
function btn(k,meta,opts={}){
  const m=meta?` data-bk-meta="${encodeURIComponent(JSON.stringify(meta))}"`:'';
  return `<button type="button" class="btn bk-btn${opts.cls?' '+opts.cls:''}" data-bk="${k}"${m}${opts.compact?' data-bk-compact':''} aria-haspopup="true" aria-expanded="false" data-bk-s="${state(k)}">${btnLabel(k,opts.compact)}</button>`}
function paintAll(){
  document.querySelectorAll('[data-bk]').forEach(b=>{const k=b.dataset.bk;b.dataset.bkS=state(k);b.innerHTML=btnLabel(k,b.hasAttribute('data-bk-compact'))});
  document.querySelectorAll('[data-book-count]').forEach(s=>{const n=count();s.textContent=n;s.hidden=!n});
}
let menu=null,menuFor=null;
function closeMenu(focus){if(!menu)return;menu.remove();menu=null;if(menuFor){menuFor.setAttribute('aria-expanded','false');if(focus)menuFor.focus()}menuFor=null}
function openMenu(b){
  closeMenu();menuFor=b;b.setAttribute('aria-expanded','true');
  const k=b.dataset.bk,cur=B[k]||{};
  menu=document.createElement('div');menu.className='bk-menu';menu.setAttribute('role','menu');
  menu.innerHTML=`<p class="bk-mh">放入邊本？</p>
   <button type="button" role="menuitemcheckbox" aria-checked="${!!cur.wrong}" data-bk-tog="wrong">${ico('wrong')}<span><b>錯題簿</b><small>答錯／唔識嘅題目</small></span><i aria-hidden="true"></i></button>
   <button type="button" role="menuitemcheckbox" aria-checked="${!!cur.star}" data-bk-tog="star">${ico('star')}<span><b>重溫簿</b><small>想考試前再溫嘅題目</small></span><i aria-hidden="true"></i></button>`;
  document.body.appendChild(menu);
  const r=b.getBoundingClientRect(),mw=menu.offsetWidth,mh=menu.offsetHeight;
  let x=Math.min(Math.max(8,r.right-mw),innerWidth-mw-8),y=r.bottom+6;
  if(y+mh>innerHeight-8)y=Math.max(8,r.top-mh-6);
  menu.style.left=x+'px';menu.style.top=y+'px';
  menu.querySelector('button').focus();
}
document.addEventListener('click',e=>{
  const tog=e.target.closest('[data-bk-tog]');
  if(tog&&menu&&menuFor){const k=menuFor.dataset.bk,f=tog.dataset.bkTog,cur=B[k]||{};
    let meta=null;try{meta=menuFor.dataset.bkMeta?JSON.parse(decodeURIComponent(menuFor.dataset.bkMeta)):null}catch(err){}
    const on=!cur[f];set(k,{...(meta||{}),...parseKey(k),[f]:on});tog.setAttribute('aria-checked',on);return}
  const b=e.target.closest('[data-bk]');
  if(b){e.preventDefault();if(menuFor===b)closeMenu();else openMenu(b);return}
  if(menu&&!e.target.closest('.bk-menu'))closeMenu();
});
document.addEventListener('keydown',e=>{if(menu&&e.key==='Escape'){e.preventDefault();closeMenu(true)}});
addEventListener('resize',()=>closeMenu());
addEventListener('scroll',()=>closeMenu(),true);

window.HMBook={all,get,set,remove,count,btn,navHTML,onChange:f=>subs.push(f),parseKey,ico};
})();
