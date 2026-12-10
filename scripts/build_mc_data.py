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
        for k, it in enumerate((teach.get(str(c['id'])) or {}).get('items', [])):
            items[it['name']] = {'ci': (k // 3 if c['id'] in kohl else k) % 6, 'ico': icons.get(f"{c['id']}|{it['name']}", '')}
        cons[c['id']] = {'name': short(c['name']), 'full': c['name'], 'sec': c['sec'], 'items': items}
    for q in qs:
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
