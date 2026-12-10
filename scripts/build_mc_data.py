"""Build app/mc/<book>.json for the MC 操練 page.
Source: mc/<book>.json (questions written from 歷屆試題 + 評卷參考 wording, each blind re-answered by a second AI).
Adds, per concept, the short name and per item its 重點卡 colour index + icon (from app/card.js ICONS),
so an item keeps the same colour/icon on the MC page as on its 重點卡."""
import json, re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
icons = json.loads(re.search(r'const ICONS=(\{.*?\});\n', (R/'app/card.js').read_text('utf-8')).group(1))
card_js = (R/'app/card.js').read_text('utf-8')
kohl = {int(m) for m in re.findall(r"(\d+):\{t:'kohl'", card_js)}   # Kohlberg stair: a level and its two stages share one colour
data = json.loads((R/'app/data.json').read_text('utf-8'))
short = lambda n: n.split('（')[0].strip() or n
manifest = {b['id']: {'book': b['id'], 'title': b['title'], 'n': 0} for b in data['books']}
for src in sorted((R/'mc').glob('*.json')):
    book = src.stem
    qs = json.loads(src.read_text('utf-8'))
    tp = R/f'app/teach/{book}.json'
    teach = json.loads(tp.read_text('utf-8'))['concepts'] if tp.exists() else {}
    cons = {}
    for c in data['concepts']:
        if c['b'] != book: continue
        items = {}
        tc = teach.get(str(c['id'])) or {}
        dg = tc.get('diag') if isinstance(tc.get('diag'), dict) else {}
        k = 0   # same rule as card.js diag(): colour = position among non-ghost items of diag.items or items
        for it in (dg.get('items') or tc.get('items') or []):
            if it.get('paper_only') is False: continue
            ci = (k // 3 if c['id'] in kohl and not dg else k) % 6
            items[it['name']] = {'ci': ci, 'ico': it.get('icon') or icons.get(f"{c['id']}|{it['name']}", '')}
            k += 1
        cons[c['id']] = {'name': short(c['name']), 'full': c['name'], 'sec': c['sec'], 'items': items}
    def link(cid, name):
        its = cons[cid]['items']
        if name in its: return name
        n = re.sub(r'[（(].*?[)）]|《|》', '', name)
        hit = [t for t in its if n and (n in t or re.sub(r'[（(].*?[)）]', '', t) in n)]
        return hit[0] if len(hit) == 1 else None
    for q in qs:
        for o in q['options']:
            t = link(q['cid'], o)
            if t and t != o: cons[q['cid']]['items'].setdefault(o, cons[q['cid']]['items'][t])
        if q.get('src_q'): q['src_q'] = q['src_q'].replace('()', '').strip()
        assert q['options'][q['answer']] == q['item'], q['id']
        assert q['cid'] in cons, q['id']
    bk = next(b for b in data['books'] if b['id'] == book)
    secs = {}
    for t in bk.get('sections', []):
        m = re.match(r'^(\d+[A-E]?\.\d+)\s*(.*)$', t)
        if m: secs[m.group(1)] = short(m.group(2)) or m.group(2)
    out = {'book': book, 'title': bk['title'], 'secs': secs,
           'concepts': cons,
           'questions': [{k: q.get(k) for k in ('id','cid','item','kind','src_q','stem','q','options','answer','why','why_src','trap')} for q in qs]}
    (R/f'app/mc/{book}.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',',':')), 'utf-8')
    manifest[book]['n'] = len(qs)
    print(book, len(qs), 'questions')
(R/'app/mc/index.json').write_text(json.dumps(list(manifest.values()), ensure_ascii=False, separators=(',',':')), 'utf-8')
